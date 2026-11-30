/** @file The spans of a mixed `${...}` template, the whole-template test and the literal encoding, shared by interpolation, the analyzer, the import gate and the YAML tags so none can disagree on one expression vs a mixed template. */

const SPAN_OPEN = '${';
const SPAN_CLOSE = '}';

/** `start` and `end` (exclusive) bound `${...}` in the source. */
                               
                
              
                     
 

/**
 * Each span in source order. A span ends at the first `}`, so an expression
 * cannot hold one, and needs one character before it. Scans by index: the
 * equivalent regex, `/\$\{([^}]+)\}/g`, is quadratic on a run of unclosed `${`.
 */
export function templateSpans(value        )                 {
  return [...scanSpans(value)];
}

/** A string is a template once it holds one span; an unclosed or empty `${` stays literal. */
export function isTemplate(value        )          {
  return scanSpans(value).next().done !== true;
}

/** Lazy, so `isTemplate` stops at the first span. */
function* scanSpans(value        )                                {
  let open = value.indexOf(SPAN_OPEN);
  while (open !== -1) {
    const close = value.indexOf(SPAN_CLOSE, open + SPAN_OPEN.length);
    // No `}` left, so no later `${` closes either.
    if (close === -1) return;
    if (close === open + SPAN_OPEN.length) {
      open = value.indexOf(SPAN_OPEN, open + 1);
      continue;
    }
    yield {
      start: open,
      end: close + SPAN_CLOSE.length,
      expression: value.slice(open + SPAN_OPEN.length, close),
    };
    open = value.indexOf(SPAN_OPEN, close + SPAN_CLOSE.length);
  }
}

/** `null` for a mixed template (including an unbalanced `}` after a span) or an empty wrapper. */
export function wholeTemplate(source        )                {
  const trimmed = source.trim();
  if (!trimmed.startsWith(SPAN_OPEN) || !trimmed.endsWith(SPAN_CLOSE)) return null;
  const inner = trimmed.slice(SPAN_OPEN.length, -SPAN_CLOSE.length);
  if (inner.length === 0) return null;
  return hasBalancedBraces(inner) ? inner : null;
}

function hasBalancedBraces(source        )          {
  let depth = 0;
  for (const char of source) {
    if (char === '{') depth++;
    if (char === '}') depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

/** wfexpr's bound on one expression's source; a longer one is refused before parsing. */
export const WFEXPR_MAX_LENGTH = 10_000;

const LITERAL_QUOTE = '"';

/**
 * `text` as a whole template the engine evaluates to `text` itself: a JSON
 * string literal, its braces escaped so no scanner finds a span or a
 * `{{ secret }}` inside it. A whole template's value is never scanned again,
 * so any `${name}` in `text` survives evaluation.
 */
export function literalTemplate(text        )         {
  const literal = JSON.stringify(text)
    .replaceAll('{', String.raw`\u007b`)
    .replaceAll('}', String.raw`\u007d`);
  return SPAN_OPEN + literal + SPAN_CLOSE;
}

/** The text a {@link literalTemplate} stands for; `null` for any other value. */
export function literalText(value        )                {
  if (!value.startsWith(SPAN_OPEN + LITERAL_QUOTE) || !value.endsWith(LITERAL_QUOTE + SPAN_CLOSE))
    return null;
  const literal = value.slice(SPAN_OPEN.length, -SPAN_CLOSE.length);
  if (literal.includes('{') || literal.includes('}')) return null;
  try {
    const text          = JSON.parse(literal);
    return typeof text === 'string' ? text : null;
  } catch {
    return null;
  }
}
