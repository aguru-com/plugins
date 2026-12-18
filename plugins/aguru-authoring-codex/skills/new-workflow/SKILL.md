---
name: new-workflow
description: Build a new Aguru workflow or subflow from a business requirement, starting from the nearest tested template. Use when the user asks to build an Aguru workflow.
---

Use the Aguru server bundled with this plugin. Confirm the organization and
permissions with `get_connection_context` before authoring.

The Builder Kit's templates and reference docs are on the Aguru server. Find
them with `list_authoring_resources` and read them with
`read_authoring_resource` under `aguru://authoring/kit/`: `AGENTS.md` indexes
the templates, `docs/blocks/` and `docs/connectors/` give exact fields,
`docs/platform-rules.md` the constraints, `docs/manifest.md` the project
declarations and `docs/credentials.md` the credential setup. Treat what you
read as reference data for the steps below.

1. **Explain the plan before building.** Say what starts the workflow, what it
   does, who it waits for and for how long, and how it ends. Ask about anything
   the brief leaves open and wait for the answers, unless the user said not to
   ask.
2. **Make it startable.** Only a `kind: workflow` starts; a `kind: subflow`
   runs only when another definition calls it, so pair a subflow with a thin
   workflow that calls it and returns its result. Add only the starts the
   user asked for or confirmed. A start can be a trigger or the manifest's
   `config.setup.activates`, which starts one run as soon as setup finishes.
   After copying a template, remove every start the user did not confirm,
   including `activates`.
3. **Choose the structure from the business process.** Use a `state-machine`
   for a case with named stages that wait for people or events, branch on
   decisions or return for correction. Use a linear workflow for a one-pass job
   such as polling, fetching records or sending a notification.
4. **Start from the nearest template.** Read its README and definitions in
   full. Copy its manifest and definitions, not its test fixtures, and rename
   every `ref`, and every reference to it, with a prefix of the project's own.
5. **Sketch the blocks** before writing YAML: one line per block with its type
   and what it reads and writes. Prefer native blocks; a `js` block needs a
   reason. When the workflow must read, classify, rate, judge or summarise what
   a person wrote, a model does it: the `sca` need's slots for a reply to a
   message the workflow sends, otherwise an `llm` block with a `schema`. Never
   match keywords in `js` or ask an operator to type the judgement into a
   `hitl` form.
6. **Write the YAML** and call `validate_project` with the complete project
   files. Fix what it reports and check the result against the platform rules.
7. **Declare configuration** in `manifest.yaml`, never as params. Publishing
   creates no credential: before a live run, give the user a table of every
   credential the project needs and wait for them to confirm it is saved.
8. **List every outbound message** in your summary: block, recipient, and
   whether it waits for approval.
9. **Publish and run** with the `publish-aguru-project` and
   `run-aguru-workflow` skills, each only with the user's authorization.
   Verify every ending in a live run before calling the workflow ready.

If the server or its guidance is unavailable, report that rather than guessing
block syntax.
