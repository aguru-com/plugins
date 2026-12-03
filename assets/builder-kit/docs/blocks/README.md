# Blocks

Each page explains the block, lists its accepted fields and links to the templates that use it.

Every block takes `id` (kebab-case, unique in the definition), `type`, and optionally `label`, `out` (the camelCase ctx key its result lands under) and `if` (skip the block when falsy). See [yaml.md](../yaml.md#common-block-fields).

## Integration

| Block | Calls out | Templates |
| --- | --- | --- |
| [`http`](http.md) | yes | 01-http-basics, 02-http-sync, 04-sca-follow-up-escalation, 05-record-request, 06-scheduled-sweep, 07-connector-actions, 09-document-intake, 11-oauth-client-credentials |
| [`activepiece`](activepiece.md) | yes | 07-connector-actions, 08-connector-chain |
| [`llm`](llm.md) | yes | 09-document-intake, 10-llm-classification, 12-cross-party-relay, 13-message-triage |
| [`email`](email.md) | yes | 12-cross-party-relay, 13-message-triage |
| [`sms`](sms.md) | yes |  |
| [`whatsapp`](whatsapp.md) | yes |  |
| [`messages`](messages.md) | yes |  |

## Data

| Block | Calls out | Templates |
| --- | --- | --- |
| [`js`](js.md) | no | 02-http-sync, 05-record-request, 06-scheduled-sweep |
| [`kv`](kv.md) | no |  |
| [`ledger`](ledger.md) | yes |  |
| [`log`](log.md) | no | 01-http-basics, 02-http-sync, 06-scheduled-sweep |
| [`pdf-fill`](pdf-fill.md) | yes |  |
| [`pdf-render`](pdf-render.md) | yes |  |

## People

| Block | Calls out | Templates |
| --- | --- | --- |
| [`sca`](sca.md) | yes | 03-sca-collect-info, 04-sca-follow-up-escalation, 05-record-request, 06-scheduled-sweep, 09-document-intake |
| [`sca-attribute-message`](sca-attribute-message.md) | yes |  |
| [`case`](case.md) | no |  |
| [`stakeholder`](stakeholder.md) | no |  |
| [`hitl`](hitl.md) | no | 04-sca-follow-up-escalation, 05-record-request, 09-document-intake |

## Control flow

| Block | Calls out | Templates |
| --- | --- | --- |
| [`router`](router.md) | no | 04-sca-follow-up-escalation, 13-message-triage |
| [`loop`](loop.md) | no | 02-http-sync, 06-scheduled-sweep |
| [`parallel`](parallel.md) | no |  |
| [`race`](race.md) | no |  |
| [`state-machine`](state-machine.md) | no | 05-record-request |
| [`subflow`](subflow.md) | no | 01-http-basics |
| [`workflow`](workflow.md) | yes | 06-scheduled-sweep |
| [`wait`](wait.md) | no |  |

## Run-to-run

| Block | Calls out | Templates |
| --- | --- | --- |
| [`signal`](signal.md) | yes |  |
| [`find-waiters`](find-waiters.md) | yes |  |
| [`trigger`](trigger.md) | no |  |

## Platform

| Block | Calls out | Templates |
| --- | --- | --- |
| [`billing`](billing.md) | yes | 06-scheduled-sweep |
