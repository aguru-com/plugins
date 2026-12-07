---
name: add-sca-need
description: Design an Aguru sca block (a stakeholder conversation need). Use when an Aguru workflow must ask a person outside the org for information, a decision or a file, or tell them something.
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


# Add an SCA need

Read `docs/sca.md` and templates 03 and 04 first.

1. **Finish the sentence** "we need ___ from ___ about ___". The second blank
   is the stakeholder; the third is the subject you will name everywhere.
   Write out in order what the stakeholder receives and what they're asked to
   do. Design the first message to carry the evidence and ask for the complete
   decision whenever it can. Explain why the recipient needs each separate
   message.
2. **Slots: what to learn.** One slot per fact, typed (`string`, `number`,
   `boolean`, `date`, `enum`, `attachment`). Mutually exclusive answers go in
   one `boolean` or `enum`, never one slot per answer.
3. **Descriptions are the questions** the person reads. Write each as the
   polite sentence you would send, naming the subject (a reference, an
   address, a date). Ask for conditional details in the same reply as the
   decision. For example, "Can you take job WO-001? If yes, please include
   the date you can start."
4. **Self-checks** for every judgement call: "Did they name one specific
   date?", "Is this a decision, not an acknowledgement?". Pin the value
   mapping for booleans ("true for yes").
5. **`validate`** for mechanical rules (formats, ranges), with a
   `validate-description` written to the person.
6. **Outcomes:** each list is one way the need can be done. List real
   alternatives separately (`[[date], [declined]]`). When a detail is required
   for one answer, make that detail part of the corresponding outcome. For
   example, the `date` slot's self-check must confirm acceptance of the job
   and a specific start date, while an explicit decline needs no date.
7. **Email template: what the person reads.** `email.template` words the
   first request and the reminders, with its text under `!literal` and its
   `${name}` placeholders filled from `email.vars`. Put the facts to say
   unprompted in it, including the evidence needed to decide. Use
   **references** for facts to give only when asked. A need that only tells
   (`slots: []`) still uses `briefs`: a templated need sends only while it
   has something to ask.
8. **When to stop:** always a `timeout` or `deadline`, and a `follow-up`
   ladder with `on-exhaustion` (`abandon`, `hold` or `escalate`).
   Keep missing or incomplete answers with the open need so SCA can ask for
   what is still needed. Use SCA's clarification in the same email thread
   when a reply is incomplete, and its `follow-up` policy when there is no
   reply. Scheduled reminders send fresh emails within the SCA conversation.
9. **Wait or not:** `wait: true` parks the workflow until the need ends.
   `wait: false` lets it move on; then, if the block can run several times at
   once, add `one-need-per` keyed on the thing (a job id).
10. **Several needs, one email.** Needs declaring the same template go out
    together: add `initial-many` and `follow-up-many` with an `item` per need
    to list them, else each gets its own section. A need that must go alone
    declares `send: single` and a `follow-up`. Layouts and rules:
    `docs/yaml.md#email-templates`.
11. **Validate:** run `pnpm check <changed-yaml-files>` and fix every schema
    error before deployment.
12. **Live runs** (the `run` skill) to your own address: verify each configured ending,
    including abandonment, and inspect the block's input and output. Expect
    the first email to wait on the Approvals page: approval is on by default.
13. **E2e test** (the `e2e` skill, mandatory): in the sandbox, reply as the
    stakeholder for each ending of the need, including an incomplete answer
    that should draw a follow-up question.
