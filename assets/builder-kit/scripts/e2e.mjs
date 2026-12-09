import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import Ajv from 'ajv';
import { parse } from 'yaml';

const USAGE =
  'Usage: pnpm e2e preflight <scenario.e2e.yaml> --installation <uuid> [--expect-revision <sha>] [--acknowledge-confirmations]';
const TEST_EMAIL = /^[^\s@,<>]+@[^\s@,<>]+\.test$/i;

async function runCli() {
  const { positionals, values } = parseArgs({
    options: {
      installation: { type: 'string' },
      'expect-revision': { type: 'string' },
      'acknowledge-confirmations': { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
    allowPositionals: true,
  });
  if (values.help) {
    console.log(USAGE);
    return;
  }
  const [command, file] = positionals;
  if (command !== 'preflight' || positionals.length !== 2 || !values.installation) {
    throw new Error(USAGE);
  }

  const scenario = await readScenario(file);
  const hasExportedKey = process.env.AGURU_API_KEY !== undefined;
  if (existsSync('.env')) process.loadEnvFile('.env');
  const apiKey = process.env.AGURU_API_KEY?.trim();
  if (!apiKey)
    throw new Error('Set AGURU_API_KEY to an access token for the sandbox organization.');
  const origin = readApiOrigin(process.env.AGURU_API_URL);
  const wire = JSON.parse(
    await readFile(new URL('../schema/e2e-preflight-api.json', import.meta.url), 'utf8'),
  );
  if (wire.method !== 'get') throw new Error('The preflight contract must use GET.');
  const ajv = new Ajv({ validateFormats: false, removeAdditional: 'all' });
  const validateParams = ajv.compile(wire.params);
  const validateResponse = ajv.compile(wire.response);

  const endpoint = { wire, origin, apiKey, hasExportedKey, validateResponse };
  const findings = checkStakeholders(scenario.stakeholders);
  const runs = [];
  const expectedRevision = values['expect-revision'];
  for (const workflow of new Set([scenario.workflow, scenario.setup, scenario.verify])) {
    if (workflow === undefined) continue;
    const params = { workflow, installationId: values.installation };
    if (!validateParams(params)) throw new Error('Invalid workflow ref or installation UUID.');

    const report = await fetchReport(endpoint, params);
    if (report.refusal) {
      findings.push(report.refusal);
      continue;
    }
    const { findings: workflowFindings, ...run } = report.data;
    findings.push(...compareRun({ run, firstRun: runs[0], scenario, expectedRevision }));
    runs.push(run);
    findings.push(...workflowFindings);
  }
  printReport({ runs, findings }, values['acknowledge-confirmations'] === true);
}

function printReport({ runs, findings }, isAcknowledgeRequested) {
  let status = 'ready';
  if (findings.length > 0) status = 'needs-confirmation';
  if (findings.some((finding) => finding.status === 'blocked')) status = 'blocked';
  const areConfirmationsAcknowledged = status === 'needs-confirmation' && isAcknowledgeRequested;
  console.log(
    JSON.stringify(
      { status, confirmationsAcknowledged: areConfirmationsAcknowledged, runs, findings },
      null,
      2,
    ),
  );
  process.exitCode = status === 'ready' || areConfirmationsAcknowledged ? 0 : 1;
}

async function fetchReport({ wire, origin, apiKey, hasExportedKey, validateResponse }, params) {
  const { workflow, installationId } = params;
  const url = new URL(`/api${wire.path}`, origin);
  url.search = new URLSearchParams(params).toString();
  const response = await fetch(url, {
    method: 'GET',
    redirect: 'error',
    headers: { authorization: `Bearer ${apiKey}`, accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  }).catch(() => {
    throw new Error('Could not reach the Aguru preflight endpoint.');
  });
  if (!response.ok) {
    const guidance = await describeRefusal(response, hasExportedKey);
    return {
      refusal: {
        status: 'blocked',
        workflow,
        message: `Readiness check returned HTTP ${response.status}. ${guidance}`,
      },
    };
  }
  const result = await response.json().catch(() => {
    throw new Error('The Aguru preflight endpoint returned invalid JSON.');
  });
  if (
    !validateResponse(result) ||
    result.data.workflow !== workflow ||
    result.data.installationId.toLowerCase() !== installationId.toLowerCase()
  ) {
    throw new Error(
      'The server did not return a valid readiness report for this workflow and installation.',
    );
  }
  return { data: result.data };
}

function compareRun({ run, firstRun, scenario, expectedRevision }) {
  const { workflow } = run;
  const findings = [];
  const revision = run.projectVersionSha ?? run.definitionsDigest;
  if (
    expectedRevision &&
    (run.projectVersionSha || workflow === scenario.workflow) &&
    revision !== expectedRevision
  ) {
    findings.push({
      status: 'blocked',
      workflow,
      message: 'The deployed revision differs from the expected revision.',
    });
  }
  if (
    firstRun &&
    (firstRun.projectId !== run.projectId ||
      firstRun.orgId !== run.orgId ||
      firstRun.projectVersionSha !== run.projectVersionSha)
  ) {
    findings.push({
      status: 'blocked',
      workflow,
      message: 'The project, organization or deployed version changed during preflight.',
    });
  }
  return findings;
}

async function describeRefusal(response, hasExportedKey) {
  switch (response.status) {
    case 401:
      return 'Check that AGURU_API_KEY is a valid, unexpired sandbox access token.';
    case 403: {
      const details = await response.json().catch(() => null);
      const message =
        typeof details?.message === 'string'
          ? details.message
          : 'Check that the key belongs to a sandbox and has the required read scopes.';
      const source = hasExportedKey
        ? ' The exported AGURU_API_KEY takes precedence over .env.'
        : ' Check the AGURU_API_KEY in .env.';
      return (/[.!?]$/.test(message) ? message : `${message}.`) + source;
    }
    case 404:
      return 'Check that the server supports E2E preflight and the workflow belongs to this sandbox installation.';
    case 400:
    case 409: {
      const details = await response.json().catch(() => null);
      return typeof details?.message === 'string'
        ? details.message
        : 'Check the workflow ref, deployed definition, and installation.';
    }
    default:
      return 'The Aguru API could not complete the readiness check.';
  }
}

async function readScenario(file) {
  let scenario;
  try {
    scenario = parse(await readFile(file, 'utf8'));
  } catch {
    throw new Error('Could not read the scenario as YAML.');
  }
  if (
    !scenario ||
    typeof scenario !== 'object' ||
    typeof scenario.workflow !== 'string' ||
    !scenario.workflow.trim() ||
    [scenario.setup, scenario.verify].some(
      (ref) => ref !== undefined && (typeof ref !== 'string' || !ref.trim()),
    )
  ) {
    throw new Error(
      'The scenario must name a workflow and use workflow refs for any setup and verify steps.',
    );
  }
  return scenario;
}

function checkStakeholders(stakeholders) {
  if (stakeholders === undefined) return [];
  if (!stakeholders || typeof stakeholders !== 'object' || Array.isArray(stakeholders)) {
    return [{ status: 'blocked', message: 'Scenario stakeholders must be a mapping.' }];
  }
  return Object.values(stakeholders).flatMap((stakeholder) =>
    typeof stakeholder?.email === 'string' && TEST_EMAIL.test(stakeholder.email)
      ? []
      : [
          {
            status: 'blocked',
            message: 'Every scenario stakeholder must use a .test email address.',
          },
        ],
  );
}

function readApiOrigin(value = 'https://api.aguru.com') {
  const url = URL.parse(value);
  const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(url?.hostname);
  if (
    !url ||
    (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLoopback)) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    !['/', '/api', '/api/'].includes(url.pathname)
  ) {
    throw new Error('AGURU_API_URL must be an HTTPS Aguru API origin or a loopback HTTP address.');
  }
  return url.origin;
}

try {
  await runCli();
} catch (error) {
  console.error(`Preflight blocked. ${error.message}`);
  process.exitCode = 1;
}
