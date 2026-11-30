                                    
                                                                    
               
                  
  

/**
 * `${ctx.<path>}` and the bare `${params.<path>}` / `${trigger.<path>}` alias
 * coin the same key. Closed at those roots: `config` resolves only after the
 * workflowId is coined, so it would mint ids from `undefined`.
 *
 * `[\w.]+` admits no JS expression; anything else stays literal and is
 * rejected. The capture keeps the author's spelling for error messages.
 */
export const IDEMPOTENCY_PLACEHOLDER_RE = /\$\{\s*(ctx\.[\w.]+|(?:params|trigger)\.[\w.]+)\s*\}/g;

const CTX_PREFIX = 'ctx.';
const SCHEDULE_TRIGGER_FIELDS = new Set([
  'trigger.id',
  'trigger.type',
  'trigger.scheduledStartTime',
]);

function isRecord(value         )                                   {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function checkStartInputs(definition         )                         {
  if (!isRecord(definition) || definition.kind !== 'workflow') return [];
  const triggers = isRecord(definition.triggers) ? definition.triggers : {};
  const scheduleKey = Object.entries(triggers).find(
    ([, trigger]) => isRecord(trigger) && trigger.type === 'schedule',
  )?.[0];
  const diagnostics                         = [];
  if (scheduleKey !== undefined && isRecord(definition.params)) {
    for (const [name, schema] of Object.entries(definition.params)) {
      if (isRecord(schema) && schema.required === false) continue;
      diagnostics.push({
        code: 'scheduled-required-param',
        path: `params.${name}`,
        message: `Param "${name}" is required, but schedule trigger "${scheduleKey}" starts every run with no params. Mark it \`required: false\` and fall back to a value the run can derive, such as \`trigger.scheduledStartTime\``,
      });
    }
  }
  const key = isRecord(definition.idempotency) ? definition.idempotency.key : undefined;
  if (typeof key !== 'string') return diagnostics;
  if (key.replace(IDEMPOTENCY_PLACEHOLDER_RE, '').includes('${')) {
    diagnostics.push({
      code: 'unresolvable-idempotency-key',
      path: 'idempotency.key',
      message: `Idempotency key "${key}" holds an expression the start cannot resolve: only plain \`\${params.<path>}\`, \`\${trigger.<path>}\` and \`\${ctx.<path>}\` placeholders are substituted, with no operators, calls or \`config\``,
    });
    return diagnostics;
  }
  if (scheduleKey === undefined) return diagnostics;
  const unsuppliedReference = [...key.matchAll(IDEMPOTENCY_PLACEHOLDER_RE)]
    .map(([, reference]) => reference)
    .find((reference) => !SCHEDULE_TRIGGER_FIELDS.has(reference.replace(CTX_PREFIX, '')));
  if (unsuppliedReference !== undefined) {
    diagnostics.push({
      code: 'unresolvable-idempotency-key',
      path: 'idempotency.key',
      message: `Idempotency key "${key}" reads \`${unsuppliedReference}\`, which schedule trigger "${scheduleKey}" never supplies: a firing passes only \`trigger.id\`, \`trigger.type\` and \`trigger.scheduledStartTime\`. Remove \`idempotency\`: a scheduled start is already keyed by trigger, installation and firing time`,
    });
  }
  return diagnostics;
}
