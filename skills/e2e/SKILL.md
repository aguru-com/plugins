---
name: e2e
description: Test an Aguru workflow end to end in the sandbox organization, playing every stakeholder it talks to with generated replies and documents. Required after any change to what a workflow does; use when a workflow is built or changed, or when the user asks to test it end to end.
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

## Before starting

1. **Key.** Use `AGURU_API_KEY` from `.env`. If there is none, issue one with
   the Aguru MCP tool `issue_e2e_access_token` in the sandbox organization,
   or ask the user to create one (`docs/e2e.md#the-key`). Save it to `.env`;
   never print it. The MCP connection and this key are separate credentials:
   a sandbox MCP connection proves nothing about the key.
2. **Sandbox preflight.** With the same `AGURU_API_URL` and `AGURU_API_KEY`
   that deploy and start will use, `GET /sandbox-testing/organization`
   (`docs/e2e.md#sandbox-preflight`). Continue only on `isSandbox: true`;
   anything else means stop and tell the user. Run it every time, also when
   reusing a key, and before anything is deployed or started.
3. **SCA ready.** Ask the user to confirm, in the sandbox's SCA settings, an
   email connector with a sender address, a model, and outbound approval off
   (`docs/e2e.md#sca-settings`). No special test connector is needed.
4. **Deploy** the current folder (the `deploy` skill), so the run uses what
   you are testing.
5. **Scenarios.** One per ending of each use case the change touches, in
   `<project>/e2e/`. Write any that are missing (format in `docs/e2e.md`),
   with `.test` addresses for every stakeholder. For a staged workflow,
   include one hold-and-resume and one correction loop.
6. **Stakeholders start clean.** For each scenario address,
   `POST /sandbox-testing/stakeholders/reset` with `{ "email": ... }`, so an
   earlier test's replies cannot answer this one. A 409 names runs still
   waiting on that stakeholder: show the user and ask before cancelling any.
7. **Partner data.** If the scenario writes to the integration partner or
   has a `setup` workflow, ask the user to confirm that the project's
   installation points at the partner's test environment and test account,
   and that the scenario's records are test data
   (`docs/e2e.md#partner-data-setup-and-verify-workflows`). Without that yes,
   do not start. Then start the `setup` workflow, if any, and wait for it to
   complete.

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
2. Start the scenario's `verify` workflow, if any, and compare what it
   returns with what the run should have written.
3. Report per scenario: passed or failed, each check with its evidence
   (execution id, the block, the value), every reply and document you sent,
   and anything unexpected.

Call the change done only when every scenario it touches has passed. A
scenario that could not run is a gap you report, never a pass.
