# 13 Message triage

Reads a message a customer sent through the payment portal about an overdue
job invoice, and answers only when the reading calls for it. Start here when
the brief asks the workflow to read, classify, rate, judge, suggest or
summarise text that does not come from a conversation the workflow started.

**A reply to a message the workflow sends is not this template.** Ask in an
`sca` need and put the judgement in an `enum` slot with `self-checks`
(template 03): the SCA's own model reads every reply, asks again when it is
unclear and chases when there is none. Never send an `email` and read the
reply with an `llm` block.

**A model reads the message, never a keyword list.** "I lost my job last
month" is hardship, but it matches neither `lost job` nor `hardship`. A `js`
block that searches for words misses it; so does asking an operator to type a
score.

1. `read-message`, an `llm` block, returns a `category` from a fixed enum and
   a nullable `weeklyOffer`. The enum ends in `unclear`, and the prompt tells
   the model to use it when unsure, so doubt is an answer, not a guess.
2. `route-reading` checks the reading before any email: only `hardship`
   sends one. The email is written from `weeklyOffer` and the params, never
   from the message's text, and `confirm: true` holds it for an operator.

**Every outcome is explicit.** The run returns one of:

| `outcome`        | When                                              | Email |
| ---------------- | ------------------------------------------------- | ----- |
| `hardship`       | The customer cannot pay now                       | Held  |
| `dispute`        | The amount is wrong or already paid               | None  |
| `promise-to-pay` | A commitment to pay in full                       | None  |
| `unclear`        | The model is unsure                               | None  |
| `unread`         | The model call failed or never matched the schema | None  |
| `no-message`     | No `customerMessage`: no model call               | None  |

`fail-on-error: false` with `out-error` is what tells `unread` from
`no-message`: a failed block writes `readingError`, a skipped one writes
nothing. Without it a failure would look like no message, or fall into a
default category.

The answer is a one-off, so it uses an `email` block. If the workflow then
needs the customer's answer, ask for it in an `sca` need instead.

**Before a live run:** save the provider key and pick the model as in template
10, and set `emailConnectorId` to one of your org's email connectors. Then run
these messages:

| `customerMessage`                                                   | Expected                                   |
| ------------------------------------------------------------------- | ------------------------------------------ |
| "I lost my job last month. I can pay £50 a week until I find work." | `hardship`, `weeklyOffer: £50`, email held |
| "I paid this on the 3rd, reference ACME-0042."                      | `dispute`, no email                        |
| "Ok."                                                               | `unclear`, no email                        |
| No `customerMessage`                                                | `no-message`, no model call                |

The template tests mock the model, so they prove the routing and that the
email holds only the reading, not that the model reads well. Only these live
runs show that.

**Change first:** the categories and the prompt's description of each, and
add a branch to `route-reading` for each category that should send something.
Keep `unclear` and every extracted field nullable.

**Tests**

| Test                                    | Proves                                                  |
| --------------------------------------- | ------------------------------------------------------- |
| "holds a hardship reply"                | The held email is built from the reading and the params |
| "sends nothing and returns unclear"     | Doubt sends nothing and is returned                     |
| "sends nothing and returns unread"      | A failed reading is its own outcome, not a category     |
| "calls no model and returns no-message" | No message calls no model and sends nothing             |
