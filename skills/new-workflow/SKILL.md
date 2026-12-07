---
name: new-workflow
description: Start a new Aguru workflow or subflow from the nearest tested template and verify it with live runs. Use when the user asks to build an Aguru workflow.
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


# New workflow

1. **Explain your plan before building.** Say in plain words what starts
   the workflow, what it does, who it waits for and for how long, and how it
   ends. Ask 2–3 questions about anything the brief leaves open, and wait for
   the answers, unless the user said not to ask.

   **Every result must be startable.** Only a `kind: workflow` can be
   started; a `kind: subflow` runs only when another definition calls it.
   What starts the use case decides the entry: a person or an API call with
   params, a schedule, or an incoming event. Add only the starts the user
   asked for or confirmed: no `schedule` trigger, `setup.activates` or extra
   trigger for testing on your own initiative, and remove any a copied
   template brings. `setup.activates` starts one run as soon as setup
   finishes, before any schedule fires. When the user asks for a
   subflow, or the logic belongs in one, also write a thin `kind: workflow`
   that calls it and returns its result, as template 01's
   `acme-show-job.yaml` does. A subflow alone can be deployed but never run.

2. **Choose the workflow structure from the business process.** Default to a
   `state-machine` for a business case with named stages that can pause for
   people or external events, branch on decisions, or return for correction.
   Start from the Record Request template (05). For each stage, sketch what
   it waits for, what allows it to advance, where it goes for rework, and how
   it can close. Use a linear workflow for a one-pass job such as polling,
   fetching records, or sending a notification. If you choose a linear
   workflow for a staged case, explain how it resumes and handles rework.
3. **Pick the nearest template** from `templates/` (the table in
   `AGENTS.md`). Read its README and YAML in full.
4. **Copy the template's folder**, entry workflow included and `test/` left
   out, into a new folder named after the workflow. Rename every `ref`, and
   every reference to it, with a prefix of your project's own
   (`<project>-...`). Refs identify definitions within a project. A complete project deployment
   updates matching refs only in that project. Keep the selected project ID
   when starting a workflow; a ref can exist in several projects.
5. **Plan the stakeholder conversations.** For each stakeholder, write out in
   order what they receive and what they're asked to do. When one message can
   carry the evidence and ask for a complete decision, design that message
   first. If an answer needs a conditional detail, ask for it in the same
   reply. Plan to follow up in the same thread if the reply is missing or
   incomplete. For any separate message, explain why the recipient needs it.
   A message whose reply you will read is an `sca` need; an `email` block
   is only for a one-off message. When one person's reply informs a message
   to another, pass extracted facts, never their words (template 12).
6. **Sketch the blocks** before writing YAML: one line per block with its
   type and what it reads and writes. Check each type's page in
   `docs/blocks/`. Prefer native blocks; a `js` block needs a reason.
   Wherever the brief says read, classify, rate, judge, suggest or summarise,
   a model does it, never keyword matching in `js` or a score an operator
   types into a `hitl`. For a reply to a message you send, the `sca` need
   reads it: an `enum` slot for a category, a typed slot for each fact, and
   an `llm` block after the need, working from those slots, for a summary,
   suggestion or plan. Any other text goes to an `llm` block with a
   `schema`, a fallback and a check before any message
   (`docs/platform-rules.md`, template 13). For a
   third-party service, find its connector in `docs/connectors/README.md`
   and pick the action from its page (template 07).
   For each API you call with `http`, find how it authenticates (its OpenAPI
   `securitySchemes` or its authentication docs) and pick the credential and
   header from the table in `docs/credentials.md`. An API that hands out a
   client id and secret takes a refreshing Bearer Token (template 11), never
   a token request written in YAML.
7. **Write the YAML.** Run `pnpm check <changed-yaml-files>` after edits and
   fix what it reports. Re-read `docs/platform-rules.md` against what you wrote;
   for a schedule, its rule on params and idempotency.
8. **Declare configuration** in `manifest.yaml`: per-org values the setup
   wizard asks for go in `setup`, everything else in `install`. Never make a
   config value a param. Concluding setup starts `activates` once with no
   params, so a workflow started per record, with params, gets no wizard: its
   fields go in `install`. See `docs/manifest.md`.
   For an `llm` block, follow template 10's complete setup example: declare
   an `LLM_MODEL` field in `env` and pass it whole to `model`; its `api-key`
   names a provider-key credential the org stores.
   Deployment provisions no credential. Before a live run, give the user a
   setup table for every credential the project needs, including those a
   refreshing credential's token request names, as `docs/credentials.md`
   describes, and wait for them to confirm it is saved
   (and, for a refreshing one, that **Test Connection** passed). Deploy
   lists any the org does not hold yet in `missingCredentials`.
9. **List every outbound message** in your summary to the user: block,
   recipient, and whether it waits for approval. Check each body holds only
   what its recipient should read (`docs/platform-rules.md`).
10. **Finish with the `deploy` and `run` skills.** Verify each ending in a live
    run. For a staged case, also exercise one hold-and-resume path and one
    correction loop before calling the workflow ready.
11. **Then the `e2e` skill, which is mandatory.** Write a scenario for each
    ending in `<project>/e2e/` and run them in the sandbox, playing every
    stakeholder. The workflow is ready only when they pass.
