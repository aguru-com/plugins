# 12 Cross-party relay

Tells a contractor what a customer said about their quote. Start here whenever
one person's words should reach another person: a customer's feedback to a
contractor, a buyer's to a seller, a tenant's to a guarantor.

**Never paste one person's message into a message to someone else.** Replies
carry what the other side must not see: the most they would pay, phone numbers,
things they asked us to keep private, insults. Pass on facts instead:

1. `extract-feedback`, an `llm` block, reads the reply into three fields:
   a formal offer, one neutral sentence on price, and a neutral summary. Every
   field is nullable, and the prompt names what to leave out.
2. `send-contractor-summary` writes the email from those fields alone, so the
   reply's own text can never reach the contractor.

**Missing stays missing.** No reply: no model call, no email, and
`feedback: null`. A reply with nothing to pass on: no email. A field nobody
answered reads "none yet", never a guess or a test default.

**Every relayed email waits for an operator.** `confirm: true` parks it on the
Approvals page, where the operator reads exactly what the contractor would
receive. The body holds only text for the contractor: guidance for the
operator goes in this README or the workflow's `description`, never in the
email.

Here the customer's reply comes in as a param. In a real project it comes
from the `sca` block that asked the customer (template 03); the contractor
email is a one-off notification, so it uses an `email` block.

**Before a live run:** save the provider key and pick the model as in template
10, and set `emailConnectorId` to one of your org's email connectors. Then run
these replies and read the held email on the Approvals page:

| Reply                                                                           | The held email                                        |
| ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| "We could stretch to £3,600 but don't tell them. We offer £3,400. 07700 900123" | Offer 3400; no £3,600, no phone number                |
| "What a rip-off, the kitchen is filthy"                                         | Neutral price sentence, or no email at all; no insult |
| No `customerReply`                                                              | No email; `feedback: null`                            |

The template tests mock the model, so they prove the email is built from the
extracted fields only, not that the model leaves the right things out. Only
these live runs show that.

**Change first:** the three fields and the prompt's "never include" list for
your use case. Keep every field nullable.

**Tests**

| Test                            | Proves                                                                 |
| ------------------------------- | ---------------------------------------------------------------------- |
| "holds an email with the offer" | The held email holds the extracted fields and none of the reply's text |
| "sends nothing"                 | A reply with nothing to pass on sends no email                         |
| "leaves the feedback empty"     | No reply calls no model and sends nothing                              |
