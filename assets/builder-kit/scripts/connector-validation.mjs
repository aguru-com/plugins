import { literalText } from './template-span.mjs';

/** Pure checks shared by the standalone Builder Kit and MCP; never resolves credentials. */
                                      
         
   
                    
                 
                   
                                                                                
   
  

                                                                 

function isRecord(value         )                                   {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function forEachBlock(
  definition         ,
  visit                                                        ,
)       {
  if (!isRecord(definition)) return;
  function visitList(blocks         , path        )       {
    if (!Array.isArray(blocks)) return;
    blocks.forEach((block, index) => {
      if (!isRecord(block)) return;
      const location = `${path}.${index}`;
      visit(block, location);
      for (const child of executableLists(block, location)) visitList(child.blocks, child.path);
    });
  }
  visitList(definition.blocks, 'blocks');
  if (definition.kind === 'workflow' && isRecord(definition.subflows)) {
    for (const [name, subflow] of Object.entries(definition.subflows)) {
      if (isRecord(subflow)) visitList(subflow.blocks, `subflows.${name}.blocks`);
    }
  }
}

export function checkConnectorBlocks(
  definition         ,
  catalog                  ,
)                        {
  const diagnostics                        = [];
  forEachBlock(definition, (block, path) => {
    if (block.type === 'activepiece' && isRecord(block.with))
      diagnostics.push(...checkConnector(block.with, catalog, `${path}.with`));
  });
  return diagnostics;
}

function checkConnector(
  input                         ,
  catalog                  ,
  path        ,
)                        {
  const piece = staticText(input.piece);
  const version = staticText(input.version);
  const action = staticText(input.action);
  if (typeof piece !== 'string') return [];
  const connector = Object.hasOwn(catalog, piece) ? catalog[piece] : undefined;
  if (!connector) return [{ path: `${path}.piece`, code: 'unknown-connector' }];
  const diagnostics                        = [];
  const issue = (field        , code        ) =>
    diagnostics.push({ path: `${path}.${field}`, code });
  if (version !== connector.version) issue('version', 'connector-version-mismatch');
  const spec =
    typeof action === 'string' && Object.hasOwn(connector.actions, action)
      ? connector.actions[action]
      : undefined;
  if (!spec) {
    issue('action', 'unknown-connector-action');
    return diagnostics;
  }
  return [
    ...diagnostics,
    ...checkConnectorAuth(input, connector.auth, spec.auth, path),
    ...checkConnectorInputs(input.input, spec.inputs, path),
  ];
}

function checkConnectorAuth(
  input                         ,
  supportedAuth                   ,
  requiresAuth         ,
  path        ,
)                        {
  const { credential, auth } = input;
  const diagnostics                        = [];
  const issue = (field        , code        ) =>
    diagnostics.push({ path: `${path}.${field}`, code });
  if (credential !== undefined && auth !== undefined) issue('auth', 'conflicting-auth');
  const authType = staticText(input['auth-type']);
  if (authType !== undefined && (typeof authType !== 'string' || !supportedAuth.includes(authType)))
    issue('auth-type', 'unsupported-auth-type');
  if (requiresAuth && supportedAuth.length > 0 && credential === undefined && auth === undefined)
    issue('credential', 'auth-required');
  return diagnostics;
}

/** Decode only the compiler's string-literal encoding, never evaluate a template. */
function staticText(value         )          {
  return typeof value === 'string' ? (literalText(value) ?? value) : value;
}

/** Match the platform block walker's executable edges; input/return payloads are opaque. */
function executableLists(
  block                         ,
  path        ,
)                                      {
  switch (block.type) {
    case 'loop':
    case 'sca':
    case 'scm':
      return [{ blocks: block.do, path: `${path}.do` }];
    case 'router':
    case 'parallel':
    case 'race':
      return branchLists(block, path);
    case 'state-machine': {
      if (!isRecord(block.with) || !isRecord(block.with.nodes)) return [];
      return Object.entries(block.with.nodes).flatMap(([name, node]) =>
        isRecord(node) ? [{ blocks: node.blocks, path: `${path}.with.nodes.${name}.blocks` }] : [],
      );
    }
    default:
      return [];
  }
}

function branchLists(
  block                         ,
  path        ,
)                                      {
  if (!Array.isArray(block.branches)) return [];
  return block.branches.flatMap((branch, index) => {
    if (!isRecord(branch)) return [];
    const field = block.type === 'router' && !('when' in branch) ? 'else' : 'do';
    return [{ blocks: branch[field], path: `${path}.branches.${index}.${field}` }];
  });
}

function checkConnectorInputs(
  input         ,
  fields                         ,
  path        ,
)                        {
  const diagnostics                        = [];
  const values = input === undefined ? {} : input;
  if (!isRecord(values)) return diagnostics;
  for (const [name, required] of Object.entries(fields)) {
    const value = staticText(values[name]);
    if (
      required &&
      (!Object.hasOwn(values, name) || value === undefined || value === null || value === '')
    )
      diagnostics.push({ path: `${path}.input.${name}`, code: 'required' });
  }
  for (const name of Object.keys(values)) {
    if (!Object.hasOwn(fields, name))
      diagnostics.push({ path: `${path}.input.${name}`, code: 'unknown-input' });
  }
  return diagnostics;
}
