/**
 * @file Parsing and printing a workflow definition's YAML. Every reader and
 * writer of one goes through these functions, so none can drop the
 * definition's tags; kept out of `types/` so the workflow bundle never loads
 * `yaml`.
 */

import {
  isCollection,
  isScalar,
  parse,
  parseAllDocuments,
  Scalar,
  stringify,
  visit,
                     
                         
                       
                    
                 
                     
            
                   
                       
               
               
} from 'yaml';
import { stringifyString,                       } from 'yaml/util';
import { literalTemplate, literalText, WFEXPR_MAX_LENGTH } from './template-span.mjs';

/**
 * Marks a value the engine must not evaluate: a string, or every string in a
 * mapping or list. Stored compiled (`literalTemplate`), since definitions are
 * stored as JSON and no tag survives parsing.
 */
const LITERAL_TAG = '!literal';

                                         

function compileLiteral(text        , onError         )         {
  const template = literalTemplate(text);
  // The `${` and `}` around the expression are not part of what wfexpr parses.
  if (template.length - 3 > WFEXPR_MAX_LENGTH)
    onError(`${LITERAL_TAG} text is too long for the engine to evaluate`);
  return template;
}

/**
 * Values only; a key is a name. A nested `!literal` has compiled its own. An
 * alias is refused: it would bring in its anchor's value unmarked.
 */
function compileCollection                                           (
  collection   ,
  onError         ,
)    {
  visit(collection, {
    Alias: () => {
      onError(`${LITERAL_TAG} cannot hold an alias; write the value out`);
    },
    Collection: (_key, node) =>
      node !== collection && node.tag === LITERAL_TAG ? visit.SKIP : undefined,
    Scalar: (key, node) => {
      if (key === 'key' || node.tag === LITERAL_TAG || typeof node.value !== 'string') return;
      node.value = compileLiteral(node.value, onError);
    },
  });
  return collection;
}

/** The collection as written: its compiled strings read back, to print under its own tag. */
function writtenCopy(collection                   )                    {
  const copy = collection.clone();
  // `clone` keeps the node's class; yaml types it only as the base one.
  if (!isCollection(copy)) throw new TypeError('a cloned collection is no longer one');
  visit(copy, {
    Collection: (_key, node) =>
      node !== copy && node.tag === LITERAL_TAG ? visit.SKIP : undefined,
    Scalar: (key, node) => {
      if (key === 'key' || typeof node.value !== 'string') return;
      const text = literalText(node.value);
      if (text === null) return;
      node.value = text;
      // Already decoded: prevent tag inference from interpreting the text a second time.
      node.tag = 'tag:yaml.org,2002:str';
    },
  });
  return copy;
}

/** yaml picks a node's tag by name alone, so a tagged mapping or list is printed here too. */
function printLiteral(
  item                            ,
  ctx                  ,
  onComment             ,
  onChompKeep             ,
)         {
  if (isScalar(item)) {
    const value = String(item.value);
    return stringifyString(new Scalar(literalText(value) ?? value), ctx, onComment, onChompKeep);
  }
  return writtenCopy(item).toString(ctx, onComment, onChompKeep);
}

const literalScalar            = {
  tag: LITERAL_TAG,
  resolve: compileLiteral,
  // Printed back as the text it stands for, so export and projection round-trip.
  identify: (value) => typeof value === 'string' && literalText(value) !== null,
  stringify: printLiteral,
};

const literalMap                = {
  tag: LITERAL_TAG,
  collection: 'map',
  resolve: compileCollection,
};

const literalSeq                = {
  tag: LITERAL_TAG,
  collection: 'seq',
  resolve: compileCollection,
};

/**
 * Ahead of the schema's own: printing picks the first tag that identifies a
 * value, and yaml's string tag claims every string, a compiled literal included.
 */
function withWorkflowYamlTags(tags      )       {
  return [literalScalar, literalMap, literalSeq, ...tags];
}

export function parseWorkflowYaml(
  text        ,
  options                                                               = {},
)          {
  return parse(text, { ...options, customTags: withWorkflowYamlTags });
}

/** Every document of a multi-document file, with its parse errors. */
export function parseWorkflowYamlDocuments(
  text        ,
  options                                                 = {},
) {
  return parseAllDocuments(text, { ...options, customTags: withWorkflowYamlTags });
}

export function stringifyWorkflowYaml(
  value         ,
  options                   
                   
                  
                       
                    = {},
)         {
  return stringify(value, { ...options, customTags: withWorkflowYamlTags });
}
