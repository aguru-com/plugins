# End-to-end testing

An end-to-end (e2e) test runs a workflow's use case on the platform, in your
sandbox organization, against the real integration partner, a real model and
real SCA conversations. You play every person the workflow talks to: you read
what it sent them and reply as they would, with the documents they would send.

**It is part of building a workflow, not an extra.** A change that alters what
a workflow does is not done until the e2e scenario of each use case it touches
has run and its outcome is reported. That covers new or changed branches, SCA
needs, messages, prompts and document reading, external writes, and timing. A
schema check proves structure; it cannot prove that a supplier's reply settles
a need or that a certificate passes the scan. If the run cannot happen (no
sandbox, no credentials), say so as a gap. Never report a workflow as working
without it.

## Only in the sandbox

Run e2e tests only in your sandbox organization (the one named
`<your org> Sandbox`). The platform enforces it: the e2e key and the routes
that reply as a stakeholder or reset one refuse a production organization.

## The key

- **Through the Aguru MCP connection:** connect it to the sandbox organization
  and call `issue_e2e_access_token`.
- **In the product:** in the sandbox organization, Settings → Access Tokens,
  with the scopes `workflows:read`, `workflows:write`, `executions:read`,
  `executions:write`, `projects:read`, `projects:write`, `installations:read`.

Save it to `.env` (gitignored) as `AGURU_API_KEY`, never print it, and send it
as `Authorization: Bearer $AGURU_API_KEY` to routes under `$AGURU_API_URL/api`.
An MCP-issued key lasts 7 days, and issuing a new one revokes the previous one.

## Sandbox preflight

Use the same `AGURU_API_URL` and `AGURU_API_KEY` as the test. The MCP connection
and the key in `.env` can belong to different organizations. Exported variables
take precedence over `.env`, so check both when switching environments.

```sh
pnpm e2e preflight e2e/visit-agreed.e2e.yaml --installation <installation-uuid>
```

Choose the deployed installation in the key's own sandbox. The command checks
the scenario's main, setup and verification workflows with GET requests to the
Aguru API. It reports the organization, installation, project version and
definition digest. Pass `--expect-revision <sha>` to check the deployed commit
or, for an unversioned main workflow, the digest from an earlier report.

The report includes the startup credential checks for the deployed definition
registry, named message connectors and sender, effective SCA model and approval
mode, and literal test email recipients the platform can verify, including CC
and BCC. It treats each branch conservatively. Dynamic addresses and connectors,
operator approvals, and partner test-account and record selection may require
confirmation. Confirm every recipient that the actual execution will resolve,
including addresses read from partner records or stakeholder settings. The
report does not exercise partner APIs or validate provider credentials.

By default, exit code 0 means ready and exit code 1 means blocked or awaiting
confirmation. If the report says `needs-confirmation`, resolve each finding
with the user. Rerun with `--acknowledge-confirmations` if you need a successful
exit code after that review. The report still lists the confirmations, and a
blocker always exits with code 1. Complete these checks before resetting
stakeholders, running setup, or starting a workflow. Rerun without the flag
after changing the deployment, its settings, or the scenario. An Aguru server
without the preflight route returns a blocker. To check sandbox identity alone, use
`GET /sandbox-testing/organization` and require `data.isSandbox: true`.

## SCA settings

Check the sandbox's SCA settings before the first test; replies and outbound
mail both need them:

- **An email connector with a sender address.** Without one, every reply
  returns 409. Any connector works: mail to `.test` addresses is captured
  after the connector is chosen and never reaches its provider, so no special
  test connector is needed.
- **A model** for SCA to draft and read messages with.
- **Outbound approval off.** SCA holds each outbound draft for an operator by
  default, and an API key cannot approve one; with approval on, the run stops
  at the first message until someone approves it on the Approvals page.

## Test addresses

Give every stakeholder in a scenario an address on a `.test` domain
(`supplier@acme.test`). In the sandbox, a message whose every recipient is on
`.test` is stored as sent and never delivered, so no one real is mailed and the
test reads it back from the platform. One real address in a message sends it
for real.

## Scenarios

Write one scenario per ending of each use case in
`<project>/e2e/<name>.e2e.yaml`:

```yaml
workflow: acme-record-request
params: { jobId: '1042' }
setup: acme-e2e-setup # optional: a workflow that prepares the partner's data
setupParams: { jobId: '1042' }
stakeholders:
  site-contact:
    email: contact@acme.test
    persona: Site manager. Answers with the access code, and sends the gas
      certificate when asked.
  supplier:
    email: supplier@acme.test
    persona: Accepts the job, then sends a certificate that fails inspection.
forms:
  approve-quote: { approved: true }
expect:
  status: completed
  result: { status: closed }
  path: [fetch-job, ask-contact, write-back]
  checks:
    - the supplier's first email names job 1042
verify: acme-e2e-verify # optional: a workflow that checks the partner's data
verifyParams: { jobId: '1042' }
```

A persona states what the person does and what they send, so the intent is
repeatable while the wording changes on every run. `result` lists exact values
only for fields that cannot vary (enums, ids, booleans); state anything a model
words, such as a free-text slot, as a `checks` line instead. Never use real people's
addresses, and never make a persona contradict itself.

## Workflow-specific skills

An empty workspace is enough. Find the deployed project, keep its ID, and
retrieve the manifest and active definitions with Aguru Authoring's
`get_project_bundle`. Follow its page cursors and assemble the complete bundle.
Use the revision to identify what the test procedure was built against. Read
the start parameters, selected branches and called workflows, integration
reads and writes, waits, and the outputs or external state that prove the
scenario worked.

When no existing procedure covers the scenario, create a workspace skill at
`.agents/skills/<workflow-ref>-e2e/SKILL.md` for Codex or
`.claude/skills/<workflow-ref>-e2e/SKILL.md` for Claude Code. Put the scenario and any shared scripts
or fixtures in the working folder and link them from the skill. Record the project and workflow refs, source revision,
scenario inputs, test account and record selection, partner setup and
verification commands, and expected results. Include the waits or human
interactions the selected path actually uses. Before reusing the procedure
against a different revision, check the selected path for changes to its
inputs, side effects, and expected results.

The bundle supplies connector declarations and references. For saved values,
credentials, and partner test tooling, use a configured test connection or
ask the user how to access and prepare the test records. Use the workflow
calls and the partner's documented test API to design the reset. A write in
the workflow is evidence of that operation, not evidence that it can be
reversed. If the partner's reset contract is unknown, record the missing
operation as a blocker and continue drafting the scenario without it.

For example, a routing workflow's procedure should identify the actual deployed
trigger, record the test input that reaches the selected routing branch, and
check the resulting destination using the integration that owns that state.
The procedure should name how to establish a clean test input on each run
when the connected system supports it.

## Partner data: setup and verify workflows

Agree on how to reach the partner's test environment and how to identify,
create or reset the scenario's records. Reuse an existing helper if it covers
the scenario. For a deployed project with no local source, save the scenario
and any new helper in the working folder so later runs can repeat the setup.
Document the invocation and input values, including the test target and record
scope. Keep credentials in the connector or environment. Before a script
writes, require it to verify the test target and record scope. Scope resets to
the agreed records and make setup safe to rerun after a partial failure.

When a test needs data in place at the integration partner (a job, an event
due on a date) or must check what the run wrote there using the project's
saved connectors, use a small
`kind: workflow` in the same project: `<project>-e2e-setup` and
`<project>-e2e-verify`. They use the project's connectors and saved
credentials, so no partner secret ever reaches your machine, and they are
deployed with the project. Build them from the same `http` blocks the
workflow uses; `verify` returns the fields to check.

The sandbox check and `.test` mail capture cover Aguru only; they do not
constrain where the installation's partner URL and credentials point. Before
starting a scenario that writes to the partner, by its `setup` workflow or by
the workflow itself, confirm with the user that the installation points at
the partner's test environment and test account, and that the scenario's
records are test data. Without that confirmation, do not start it.

## Routes

| Step                                | Route                                                                      |
| ----------------------------------- | -------------------------------------------------------------------------- |
| Start a run                         | `pnpm exec aguru execution start <ref> --params '<json>'`                  |
| Status, history, form waits         | `GET /executions/:id`, `GET /executions/:id/history`                       |
| Which stakeholders the run waits on | `GET /executions/:id/stakeholder-waits`                                    |
| What was sent to a stakeholder      | `GET /scm/:stakeholderId/correspondence`                                   |
| Reply as a stakeholder              | `POST /sandbox-testing/replies`                                            |
| Answer a form                       | `POST /executions/:id/signals` (see the `run` skill)                       |
| Check the key's org is a sandbox    | `GET /sandbox-testing/organization`                                        |
| Clear a stakeholder before a test   | `POST /sandbox-testing/stakeholders/reset` with `{ "email": "<address>" }` |

`stakeholder-waits` lists each conversation the run is parked on, with this
run's open need: its `goal`, the `slots` it still needs, and its `outcomes`.
A run waiting on a reply shows nothing in `activeWaitPoints`; this route is
where that wait appears.

A reply's body:

```json
{
  "from": "supplier@acme.test",
  "subject": "Re: Gas safety check at 4 Mill Lane",
  "text": "Yes, we'll take this on. Certificate and invoice attached.",
  "inReplyTo": "<the outbound message's messageIdHeader>",
  "attachments": [
    { "filename": "cert.pdf", "contentType": "application/pdf", "contentBase64": "JVBERi0..." }
  ]
}
```

It goes through the same routing as real mail. `from` must be a stakeholder
of the organization, and `inReplyTo` threads it to the email it answers. A 200
means the reply reached that stakeholder's conversation; a 409 means it was
stored but reached none, so diagnose before replying again.

Reply once per outbound message. SCA reads a reply only after a quiet spell
(five minutes by default), so the run's wait and the outbound you answered
stay visible meanwhile; each extra reply restarts that spell and changes the
conversation the scenario tests. Remember which outbound messages you have
answered and wait for a new one.

## Documents

Generate any document a persona sends: write its text, then render it with
`pnpm make-pdf <in.txt> <out.pdf>`. Make it carry every field the workflow
reads, as the block that reads it declares (an `llm` block's `schema` and
prompt). To test a rejection, make the failing field unambiguous; an
ambiguous document tests the model's judgement, not the branch.
