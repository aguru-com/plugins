import { readFileSync } from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { checkConnectorBlocks } from './connector-validation.mjs';
import { checkStartInputs } from './start-input-validation.mjs';
import { parseWorkflowYaml } from './workflow-yaml.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SCHEMA_BY_KIND = {
  project: 'schema/project-manifest.schema.json',
  workflow: 'schema/workflow.schema.json',
  subflow: 'schema/subflow.schema.json',
  test: 'schema/workflow-test.schema.json',
};
const MAX_ERRORS = 8;
const CONNECTORS = JSON.parse(readFileSync(path.join(ROOT, 'schema/connectors.json'), 'utf8'));

// ajv knows no `uuid` format; the `pattern` zod emits beside it still holds a literal to the shape.
const ajv = new Ajv2020({ allErrors: true, strict: false, formats: { uuid: true } });
const schemas = Object.fromEntries(
  Object.entries(SCHEMA_BY_KIND).map(([kind, file]) => [
    kind,
    JSON.parse(readFileSync(path.join(ROOT, file), 'utf8')),
  ]),
);
const validators = Object.fromEntries(
  Object.entries(schemas).map(([kind, schema]) => [kind, ajv.compile(schema)]),
);
const blockValidators = compileBlockValidators(schemas.workflow);
const validateLlmModel = ajv.compile(
  JSON.parse(readFileSync(path.join(ROOT, 'schema/llm-model.schema.json'), 'utf8')),
);

const isHook = process.argv.includes('--hook');
const files = isHook ? [hookFilePath()] : process.argv.slice(2);
const problems = files.filter((file) => /\.ya?ml$/.test(file)).flatMap(checkFile);
if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(isHook ? 2 : 1);
}

function hookFilePath() {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  return input.tool_input?.file_path ?? '';
}

function checkFile(file) {
  let doc;
  try {
    doc = parseWorkflowYaml(readFileSync(file, 'utf8'), { merge: false });
  } catch (error) {
    return [`${file}: not valid YAML: ${error.message}`];
  }
  const kind = definitionKind(file, doc);
  if (kind === null) return [];
  if (!Object.hasOwn(validators, kind)) {
    return [`${file}: kind must be workflow or subflow, got ${JSON.stringify(doc.kind)}`];
  }
  // The platform ignores this legacy manifest field before strict validation.
  if (kind === 'project') delete doc.workflows;
  const validate = validators[kind];
  if (validate(doc)) return checkValidDocument(file, kind, doc);
  const blockErrors =
    kind === 'test' || kind === 'project' ? [] : collectBlocks(doc).flatMap(checkBlock);
  const details = blockErrors.length > 0 ? blockErrors : describeErrors(validate.errors, '');
  return [`${file} does not match ${SCHEMA_BY_KIND[kind]}:`, ...details.slice(0, MAX_ERRORS)];
}

function checkValidDocument(file, kind, doc) {
  const connectorErrors =
    kind === 'test' || kind === 'project'
      ? []
      : checkConnectorBlocks(doc, CONNECTORS).map(({ path, code }) => `  ${path}: ${code}`);
  if (connectorErrors.length > 0)
    return [`${file} uses connectors wrongly:`, ...connectorErrors.slice(0, MAX_ERRORS)];
  const modelErrors = kind === 'project' ? checkLlmModelDefaults(doc) : [];
  if (modelErrors.length > 0)
    return [`${file} declares invalid LLM_MODEL defaults:`, ...modelErrors.slice(0, MAX_ERRORS)];
  const startErrors = checkStartInputs(doc).map(
    ({ path, code, message }) => `  ${path}: ${code}: ${message}`,
  );
  if (startErrors.length === 0) return [];
  return [`${file} cannot be started as declared:`, ...startErrors.slice(0, MAX_ERRORS)];
}

function definitionKind(file, doc) {
  if (/\.test\.ya?ml$/.test(file)) return 'test';
  const isRecord = doc !== null && typeof doc === 'object' && !Array.isArray(doc);
  if (!isRecord) return null;
  if (Object.hasOwn(validators, doc.kind)) return doc.kind;
  return Object.hasOwn(doc, 'ref') ? String(doc.kind) : null;
}

function compileBlockValidators(workflowSchema) {
  const resolve = (schema) =>
    schema.$ref ? resolve(workflowSchema.$defs[schema.$ref.replace('#/$defs/', '')]) : schema;
  const blocks = resolve(workflowSchema.properties.blocks.items);
  const variants = blocks.anyOf ?? blocks.oneOf;
  if (!variants) throw new Error('workflow schema: blocks.items holds neither anyOf nor oneOf');
  return new Map(
    variants.flatMap((ref) => {
      const variant = resolve(ref);
      const validateBlock = ajv.compile({ ...variant, $defs: workflowSchema.$defs });
      return blockTypeNames(resolve(variant.properties.type)).map((name) => [name, validateBlock]);
    }),
  );
}

/** A renamed block type lists its current name first, then the one it replaced. */
function blockTypeNames(type) {
  return type.enum ?? [type.const];
}

function collectBlocks(node) {
  if (Array.isArray(node)) return node.flatMap(collectBlocks);
  if (node === null || typeof node !== 'object') return [];
  const own = typeof node.id === 'string' && typeof node.type === 'string' ? [node] : [];
  return [...own, ...Object.values(node).flatMap(collectBlocks)];
}

function checkBlock(block) {
  const validate = blockValidators.get(block.type);
  if (!validate) {
    // A replaced name shares its validator with the current one, listed before it.
    const validatorsSeen = new Set();
    const known = [...blockValidators]
      .filter(([, validator]) => validatorsSeen.size !== validatorsSeen.add(validator).size)
      .map(([name]) => name)
      .join(', ');
    return [`  block ${block.id}: unknown type "${block.type}". The engine accepts: ${known}`];
  }
  if (validate(block)) return [];
  return describeErrors(validate.errors, `block ${block.id}`);
}

function checkLlmModelDefaults(manifest) {
  const { env = [], install = [], setup } = manifest.config ?? {};
  return [
    ...checkConfigSteps(env, 'config.env'),
    ...checkConfigSteps(install, 'config.install'),
    ...checkConfigSteps(setup?.steps ?? [], 'config.setup.steps'),
  ];
}

function checkConfigSteps(steps, prefix) {
  return steps.flatMap((step, index) =>
    checkConfigFields(step.fields, `${prefix}.${index}.fields`),
  );
}

function checkConfigFields(fields, prefix) {
  return Object.entries(fields).flatMap(([name, field]) => {
    const location = `${prefix}.${name}`;
    const isInvalidDefault =
      field.type === 'LLM_MODEL' &&
      field.defaultValue !== undefined &&
      !validateLlmModel(field.defaultValue);
    const own = isInvalidDefault
      ? describeErrors(validateLlmModel.errors, `${location}.defaultValue`)
      : [];
    const nested = field.properties
      ? checkConfigFields(field.properties, `${location}.properties`)
      : [];
    return [...own, ...nested];
  });
}

function describeErrors(errors, prefix) {
  const specific = errors.filter((error) => !['anyOf', 'oneOf', 'const'].includes(error.keyword));
  const shown = specific.length > 0 ? specific : errors;
  const lines = shown.map((error) => `  ${prefix}${error.instancePath || '/'}: ${error.message}`);
  return [...new Set(lines)];
}
