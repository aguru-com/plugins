---
name: e2e
description: Prepare or run a repeatable end-to-end test of an Aguru workflow in the sandbox organization, including deployed workflows with no local source. Required after any change to what a workflow does; use when a workflow is built or changed, or when the user asks to test it end to end.
---

Resolve the Aguru workspace before following this procedure. It is the folder
containing the builder kit's AGENTS.md, docs/, schema/, templates/, and
scripts/check-definitions.mjs. Read that AGENTS.md explicitly and run commands
from that folder. Use absolute paths for project folders outside the workspace.
If no workspace exists, use the setup skill bundled with this plugin first.
Do not copy the kit over an existing repository or edit the installed plugin.

Run `pnpm check <changed-yaml-files>` after writing definitions and before deploying.
Explicit user instructions take precedence over this procedure. Reuse existing
authorization for deployment or live runs when it covers the target and effects.
Connectivity is required for live operations; missing credentials do not block
local authoring and validation. Template tests are maintained by Aguru; follow
AGENTS.md's live-run verification rule for the workflows you author.


# End-to-end test

Read `docs/e2e.md` first. This skill tests the workflow as deployed; it never
changes it. Whatever the run turns up mid-test is a finding to report, not
something to patch around: never edit the YAML to make a run pass, then call
the test passed.

## Read the workflow and save its test procedure

For an existing deployment, discover the project and read the complete bundle
with Aguru Authoring's `get_project_bundle`, including all pages. Trace the
selected entry point through its called workflows and connectors before
choosing the test inputs and expected effects. A workflow name or summary
alone is insufficient.

Reuse the project's E2E skill if it covers the selected path. Otherwise, when
testing a deployed workflow from a fresh workspace, create a workflow-specific
`SKILL.md` and scenario alongside any reusable helpers. Read
`docs/e2e.md#workflow-specific-skills` for what to derive from the bundle and
what to confirm with the user. Save the procedure even if execution is blocked,
and mark the missing setup explicitly.

## Agree on the scenario

Use the scenario the user named or an applicable fixture. If neither tells
you what to exercise, ask which path and outcome they want to see. Offer
options based on the deployed workflow when you can identify them.

If the scenario depends on a third-party system and the setup is unclear,
ask how to access its test environment and how to find, create or reset test
data. Check for an available sandbox connector or a setup workflow first.
For a renewal, ask which path to exercise and how to prepare a test event in
the partner's sandbox. Ask for specific record IDs only if they are
still needed after choosing how to prepare the data. Use configured
credentials or a sign-in flow and keep secrets out of chat.

Ask these planning questions even if the Aguru preflight or a missing client
capability blocks execution. Use the answers the user already gave you.

## Make partner setup repeatable

When a scenario needs to prepare, reset or verify third-party data, reuse an
existing helper or setup/verify workflow. If none fits and the user has shown
how to access the test system, write a small reusable script alongside the
scenario when the client has a writable workspace. An empty workspace is enough.
Record the command and its inputs in the scenario's notes so the next run can
reuse it. Read credentials from the configured connector or environment.
Require an explicit test target and record scope, fail before writes if they
cannot be verified, and make repeated setup safe for those records. See
`docs/e2e.md#partner-data-setup-and-verify-workflows`.

## Before starting

1. **Key.** Use `AGURU_API_KEY` from `.env`. If there is none, issue one with
   the Aguru MCP tool `issue_e2e_access_token` in the sandbox organization,
   or ask the user to create one (`docs/e2e.md#the-key`). Save it to `.env`;
   never print it. The MCP connection and this key are separate credentials:
   a sandbox MCP connection proves nothing about the key.
2. **Select the definition.** Use the current deployment to test a deployed
   workflow. For authorized local changes, first verify
   `GET /sandbox-testing/organization` returns `data.isSandbox: true` for the
   deploy key, then deploy the changes with the `deploy` skill.
3. **Save the scenarios.** For workflow changes, write one scenario per ending
   of each affected use case in `<project>/e2e/`. For a test of the current
   deployment, save at least the selected scenario. Use `.test` addresses for
   every stakeholder. For a staged workflow, include one hold-and-resume and
   one correction loop. See the format in `docs/e2e.md`.
4. **Run preflight.** Use
   `pnpm e2e preflight <scenario.e2e.yaml> --installation <installation-uuid>`
   with the same API URL and key that the run will use. Resolve blockers and
   confirm runtime recipients, approvals, and the partner test account where
   reported. Stop if readiness cannot be verified. See
   `docs/e2e.md#sandbox-preflight`.
5. **Review SCA and partner settings.** Use the report and the user's scenario
   setup to finish the checks in `docs/e2e.md#sca-settings`. If approval is
   needed, arrange an operator to review the exact draft.
6. **Partner data.** If the scenario writes to the integration partner or
   has a `setup` workflow, confirm with the user that the project's
   installation points at the partner's test environment and test account,
   and that the scenario's records are test data
   (`docs/e2e.md#partner-data-setup-and-verify-workflows`). Confirm the scope
   of any partner reset before doing it. Without those confirmations, do
   not start.
7. **Stakeholders start clean.** For each scenario address,
   `POST /sandbox-testing/stakeholders/reset` with `{ "email": ... }`, so an
   earlier test's replies cannot answer this one. A 409 names runs still
   waiting on that stakeholder: show the user and ask before cancelling any.
8. **Prepare the test records.** Run the agreed setup helper or workflow, if
   any, and wait for it to finish before starting the scenario.

Say what you expect before you start: the path, each stakeholder exchange,
and the result.

## Run the scenario

1. Start the run with the scenario's params; keep the execution id.
2. Every 10 seconds until the run ends, read:
   - `GET /executions/:id`: status and `activeWaitPoints` (forms, signals);
   - `GET /executions/:id/stakeholder-waits`: conversations it waits on.
3. **For each stakeholder wait**, read their messages
   (`GET /scm/:stakeholderId/correspondence`) and find the newest outbound.
   Reply **once per outbound message**: keep the `id` of every outbound you
   have answered, and if the newest one is among them, do nothing and keep
   polling. SCA waits for a quiet spell before it reads a reply, so the same
   wait and outbound stay visible for minutes after you answer; replying
   again would stack replies and push its reading back. Draft the reply as
   that stakeholder:
   - Answer what the outbound and the need's `goal` and `slots` ask, in the
     persona's words. A slot that needs an explicit decision (accept,
     consent) needs it stated plainly; "noted" settles nothing.
   - The persona decides the content. To exercise a failure, the reply or
     document must fail unambiguously.
   - For a document, read the block that reads it (an `llm` block's `schema`
     and prompt) and include every field it checks, with values consistent
     with the run (names, addresses, references the outbound used). Write
     the text, render it with `pnpm make-pdf`, and attach it base64-encoded.
   - Send it with `POST /sandbox-testing/replies` from the stakeholder's
     address, with the outbound's `messageIdHeader` as `inReplyTo` so it
     threads to that email. Record the outbound's `id` as answered once the
     route returns 200. A 409 means it reached no conversation: diagnose, do
     not resend blindly.
4. A follow-up question after a reply is normal: answer it the same way.
5. **For each form** the scenario lists, answer it with the scenario's
   values (`POST /executions/:id/signals`, as the `run` skill describes). A
   form the scenario does not list is a finding: report it, do not invent an
   answer.
6. A run quiet for several minutes with no new outbound and no wait is
   worth diagnosing from the history (`GET /executions/:id/history`).

## Check and report

When the run ends:

1. Compare status, result and the path through the blocks with `expect`,
   and check each `checks` line against the history and messages.
2. Run the scenario's verify script or `verify` workflow, if any, and compare what it
   returns with what the run should have written.
3. Report per scenario: passed or failed, each check with its evidence
   (execution id, the block, the value), every reply and document you sent,
   and anything unexpected.

Call the change done only when every scenario it touches has passed. A
scenario that could not run is a gap you report, never a pass.
