# Platform rules

Facts the platform enforces that you cannot see from the outside. Each one has
cost someone a day. Read this before writing a workflow, and again when
something behaves in a way the reference does not explain.

## Runs and definitions

- **Deploy a complete project bundle** with `aguru project deploy <dir>` (or
  MCP `deploy_project`). Matching refs update within that project. Omitted
  definitions are deleted if they never ran; otherwise they are archived and
  their triggers removed, preserving their runs. Include every definition
  you intend to retain and review removals before deploying.
- **A run keeps the definition it started with.** A re-import changes only
  runs started afterwards. A run still going, parked ones included, cannot move to a new
  definition. Restart-with-new-definition accepts only a run that failed, was
  cancelled, was terminated or timed out, and starts it again from the top.
- **Config is live.** An installation edit reaches running runs between
  blocks. Computed values (a loop's items, a `wait` deadline, a finished
  block's output) stay as they were.
- **Concluding setup starts `setup.activates` once, with no params.** Point
  it only at a workflow that needs none. A schedule is a `type: schedule`
  trigger on the workflow it starts.
- **A schedule starts its run with no params.** A workflow with a
  `type: schedule` trigger declares every param `required: false`, and reads
  the firing's time from `ctx.trigger.scheduledStartTime` (template 06). Give
  it no `idempotency`: each firing already starts one run per installation,
  and a retried firing joins it. `pnpm check` and deploy refuse a required
  param or a key over params on such a workflow.
- **A delay is a `wait`.** "Wait three days" or "wait until the renewal
  date" is a `wait` with `duration`, or `timeout` when a signal may end it
  early. An `hitl` is a decision by a person: say in `reason` who makes it,
  and give it a `timeout` with a path for when nobody answers.
- **An idempotency key is placeholders, not an expression.** Only
  `${params.<path>}`, `${trigger.<path>}` and `${ctx.<path>}` are filled in;
  `||`, calls, `new Date()` and `config` fail the check.
- **An org's customised config survives a re-import.** Changing a
  `defaultValue` in the manifest does not reach an org that already set the
  field.

## Limits

- **A `js` block has 5 seconds and 32 MB.** It has no network or filesystem;
  use `http`.
- **An `http` response is capped at 8 MiB** and fails the block, without
  retries, when over.
- **`http` cannot reach private addresses.** localhost, private ranges and
  cloud metadata hosts are refused, so a live run needs your API on a public
  address.

## Expressions

- `${...}` is wfexpr, not JavaScript. No `Date`, `Math`, `JSON`, regexes,
  spreads or template literals; `Number`, `String` and `Boolean` are the only
  calls. Move such work into a `js` block. See [wfexpr.md](wfexpr.md).
- **Precompute strings for prompts.** A method call on a value inside a long
  prompt template, such as `.join(", ")`, can leave the block dispatched but
  never finished. Build the string in a `js` block and interpolate the
  result.
- `'${expr}'` alone keeps the value's type; `'text ${expr}'` makes a string.
  `null` and `undefined` render as empty strings.
- `when:` belongs only to `router` branches. On any other block it is
  ignored and the block always runs; use `if:`.

## Schemas and data

- **`required` defaults to true** and is set per property, not as a list on
  the parent. Optional means the key may be absent, not `null`.
- **Gate on emptiness, not truthiness.** `[]` is truthy and `""` falsy; write
  `x != null && x.length > 0` when that is what you mean.
- **An `llm` block's model sees only the properties its schema declares.**
  Declare every field you read from its output.
- **External APIs often send numeric ids; subflow params are strings.**
  Convert with `String(...)` where the value enters your workflow.
- **A misspelled key in a manifest field definition is dropped silently**
  (`defaultValue`, `description`, `required`...). Copy field shapes from a
  template; see [manifest.md](manifest.md).
- **YAML merge keys (`<<:`) are not supported.** Plain anchors and aliases
  are.
- **The engine reports a malformed block as "Invalid input"** without saying
  which field. Run `node scripts/check-definitions.mjs <file>` for a specific
  message; the edit hook does it for you.

## Judgement belongs to a model, never to keywords

When the brief asks the workflow to read, classify, rate, judge, suggest or
summarise what a person wrote, a model does it. Which block depends on where
the text comes from:

- **A reply to a message the workflow sends is an `sca` need.** The SCA's
  own model reads every reply, asks again when the answer is unclear, and
  chases when there is none; never add an `email` and an `llm` block to read
  a conversation by hand. Choose by what the workflow needs from the reply:
  an `enum` slot with `self-checks` for a category (template 03), a typed
  slot for each fact, such as an offered amount. An `enum` returns only its
  declared choices, so when the workflow also needs a generated summary,
  suggestion or plan, add an `llm` block with a `schema` after the need,
  working from the filled slots.
- **Any other text is read by an `llm` block with a `schema`** (template
  13): a param, a `listen`-mode inbound message, a document, or records to
  rate or summarise.

For both:

- **Never match keywords or regexes in a `js` block.** People say the same
  thing in words no list anticipates: "I lost my job last month" matches
  neither `lost job` nor `hardship`.
- **Never ask an operator to type the judgement** into a `hitl` field. A
  `hitl` is for a decision the brief gives a person, not for a reading the
  brief gives the workflow.

For an `llm` block:

- **The schema ends in an explicit doubt value.** Give the category an enum
  with `unclear` (or `other`) and tell the model to use it when unsure. Make
  every extracted fact nullable.
- **A failed reading is its own outcome.** Set `fail-on-error: false` and
  `out-error` so a provider failure or an exhausted schema retry ends in an
  `unread` outcome for an operator, never in a default category.
- **Check the reading before it reaches a message.** A `router` or `if` on
  the schema's fields decides which message, if any, goes out; the message
  is written from those fields. `unclear`, `unread` and categories with no
  message send nothing and are returned as outcomes.
- **Empty text never reaches the model.** Skip the `llm` block with `if`
  when there is nothing to read; "no message" is its own outcome.

## Subflows

- Declare `kind: subflow` and shape the output with `return`; the caller sees
  only that value, or `null` without one.
- Declare every param a subflow reads. An undeclared one is rejected at
  import, and a typo in one runs with a blank value.
- A subflow sees only its params and its own blocks, never the caller's ctx.
  Config is the exception: every subflow reads `config` directly. Never pass
  config as a param.

## Secrets and connectors

- **Refer to secrets by name**: `{{ secret("acme-api-token") }}`. Never put a
  value in YAML. The engine never sees it; the value is substituted just
  before the request leaves.
- **`secret()` returns the bare value.** Write the header and its prefix
  yourself (`Authorization: 'Bearer {{ secret("x") }}'`); an API Key's
  Header Name is not applied by `http`. See [credentials.md](credentials.md).
- **No credential is provisioned for you.** Neither deploy nor the manifest
  creates one; a person saves it in the product before the first live run.
- **A refreshing token and the API must be the same environment.** A token
  from a sandbox token endpoint fails with `401` against production.
- An `llm` block's `model.api-key` and a send block's `connector-id` name
  records in your org. Deploy reports an `api-key` your org does not hold,
  and a start refuses it unless allowed; a `connector-id`, or a name read
  from config, is looked up only when the block runs.

## Third-party connectors

- **Use a connector from [connectors/README.md](connectors/README.md).** The
  schema check catches an unknown package, action or input.
- **Only actions run.** Connector triggers are not available, nor actions
  that need files, waitpoints (approval buttons that wait for a click) or a
  native driver. Start runs and wait with native blocks.
- **Inputs the product loads from the provider** (channels, users, lists) are
  written as the value itself, usually an id.
- **Set `auth-type` when a connector has several methods.** Without it the
  platform guesses from the credential's shape.
- **A credential is looked up when the block runs**, in the org that runs it.
  Read its key from config, never a param. Browser-saved credentials cannot
  be used.
- **Retries can repeat a provider side effect.** A failed attempt is
  retried; a message may be posted twice.
- **The output is the connector's own shape.** Read one real run's output
  before reading fields from it; a text action's result can carry invisible
  characters.

## Messages to people outside the org

**Use an `sca` block for a conversation; use `email` only for one message
whose reply you will not act on.** If you will read the reply, chase a
missing one or answer a question, it is a conversation.

| Need                                                                     | Use     |
| ------------------------------------------------------------------------ | ------- |
| Ask for information, a decision or a file                                | `sca`   |
| Tell someone something, and handle their questions or objections         | `sca`   |
| Remind them until they answer, or escalate when they do not              | `sca`   |
| Send a one-off notice, receipt or summary, expecting no reply to process | `email` |

The `sca` block gives a conversation what an `email` block leaves to you:

- one thread per person, shared by every workflow talking to them;
- replies read into typed answers, with clarification when one is vague;
- reminders, deadlines and escalation;
- approval of composed messages, on by default;
- facts in `references` given only when asked, and the reply's text never
  treated as instructions.

An `email` block sends once. It reads no reply, chases nothing and is held
for approval only with `confirm: true`. Building a conversation from `email`
blocks, `wait` and your own reply parsing rebuilds the `sca` block without
its safeguards.

**Every outbound message is read by its recipient in full.** These rules hold
for `email`, `sms`, `whatsapp` and the `sca` block's templates alike:

- **Write only what the recipient should read.** Approval does not hide
  anything: an approved message goes out exactly as shown. Guidance for the
  operator ("check the agreement before approving") goes in the workflow's
  `description` or README, never in the message.
- **Never put one person's words in a message to someone else.** A reply can
  carry a budget, contact details, something they asked to keep private, or
  insults. Extract the facts the other side needs into nullable fields with
  an `llm` block and write the message from those fields (template 12).
- **Missing stays missing.** When nobody answered, the value is `null` and
  the message says so, or is not sent. Never fill it with a guess, a score or
  test data. Keep example data out of the path a real run takes.
- **Hold generated or relayed messages for approval.** Set `confirm: true`
  on an `email`, `sms` or `whatsapp` block whose text comes from a model or
  another person. An `sca` need's configured `email.body` is sent without
  approval.
- **Say which messages wait for approval** when you hand a workflow over:
  list each outbound block, its recipient and whether it is held.

## Stakeholder conversations (SCA)

- **The org needs an LLM connector and an email connector** on the SCA page,
  or every `sca` block fails with `ScmNotConfigured`.
- **Approval is on by default.** A first run that "does nothing" usually has
  a draft waiting on the Approvals page.
- **`slots` is required**, even for a need that only conveys briefs:
  write `slots: []`.
- **Mark `email.template` text `!literal`,** or take it whole from params or
  config. Untagged, `${name}` is read as an expression first and fails.
- **An `initial-many` or `follow-up-many` part names only `${count}` and
  `${items}`;** per-need values go in `item`. A placeholder nothing fills fails
  the import, or registration when `vars` is one expression.
- **Name the subject in every description, self-check and quick-action
  heading.** The SCA reads the whole conversation history, so "I accept"
  from an earlier request can otherwise answer this one.
- **A non-waiting `sca` block that can run several times at once needs
  `one-need-per`**, keyed on the thing (a job id), never a position or a
  timestamp.

## Verifying workflows

Use `pnpm check <files>` to validate the YAML. Deploy and run the workflow in
a test organization to verify its branches and integrations with test data.
