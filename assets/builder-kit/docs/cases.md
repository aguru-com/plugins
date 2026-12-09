# Cases and stakeholder updates — a workflow author's guide

A **case** is the business item a person outside engineering recognises: a
certificate renewal, an insurance claim, a job application. A workflow opens
a case, posts plain-language **updates** to it as work moves, and closes it
when the work is done. The platform projects those updates into a ticket-like
view: external parties read their own slice in a portal; the organization's
operators read every slice in a support console.

This guide covers the concepts, what each audience sees, access, and how to
write good updates. The field-by-field schema of the `case` block is in
the [YAML reference](yaml.md#case). This guide explains how to open a
case, address updates to the right audience and record an outcome.

Any project can open cases for any party in its organization. The property
renewal examples show how a project might update suppliers and property managers.

## The model in one paragraph

The workflow owns the truth; the case surface makes it readable. A workflow
names its case with a **case ref** it mints from business identifiers, then
emits **updates** with the `case` block: each is addressed to one or
more **parties**, optionally sets the case's **status**, and carries a sentence a person
reads. Every update is an immutable case-ledger entry; a backend
read-model indexes the latest facts so lists are cheap. The event append,
projection and recipient grants commit together. There is no separate
ticket state machine: a case is open while its hosting execution is running
or paused, closed when it ends. Addressing a party grants them portal access
to the case. Each party's timeline is the subset of updates addressed to
them; support sees all of it, plus emails, operator activity and any step
the execution is parked on.

## Manifest case definitions

Declare the vocabulary before the first workflow run:

```yaml
kind: project
ref: claims
label: Claims
cases:
  insurance-claim:
    label: Insurance claim
    subject: claim
    statuses:
      opened: { label: Claim received }
      settled: { label: Claim settled }
    roles:
      claimant: { label: Claimant }
    fields:
      amount: { label: Amount, type: number, visibility: portal }
      review-note: { label: Review note, type: string, visibility: support }
```

A `case` block names `definition: insurance-claim`, supplies `ref`,
`status`, `to`, `message` and optional instance facts, and can set
`fields: { amount: 120 }`. Declared roles are stable keys such as `claimant`.
Field types are `string`, `number`, `boolean` and ISO `date`; every field is
optional and defaults to support-only visibility. There are no definition
versions. Imports may add definitions, statuses, roles and optional fields or
correct labels. Existing keys, field types and visibility cannot change or be
removed. Corrected labels apply to existing cases and historical views.
Authors must use a new key for a different meaning.

Every case update names a definition its project's manifest declares; an
update without one fails. Its status, roles and fields must be declared in that
definition too, and a templated status is checked only at run time, so declare
every value a template can produce. The legacy inline `type` is parsed only so
old tagged versions stay readable. A case keeps its definition for life. Manifest
models are on the installed project's payload, so its Cases tab can show types
and statuses before any case exists.

### Idempotency and replacement runs

`with.idempotency-key` optionally names a stable business event within the
case, for example `'appointment-booked:${ctx.appointmentId}'`. Keys are scoped
to the organisation, project and case. The first committed
write wins: the same key returns the original recorded event, including its
identity, timestamp and content, even when a retry supplies different content.
Retry-only fields and recipients are ignored. Requests must still satisfy the
input schema and installation authorisation; recipient existence and manifest
facts are validated only for new events. A duplicate is a read of the saved
event, even from a replacement or closed run; it does not take case ownership.
Changed-content duplicates log a warning with the case/event IDs and the
request's workflow, run and block path, never the payload. Use another key for
a correction or later legitimate event.
Without a key, the workflow/run/activity occurrence deduplicates activity
retries only. A different run can emit the same business event again.

A duplicate never reapplies the projection or grants, so it cannot rewind a
newer status or revive revoked access. An outer ledger producer cannot supply
this atomic guarantee for a nested `case` block.


## Concepts

### Case

One business item, identified by a **case ref** composed from stable domain
identifiers: `renewal:<propertyId>:<eventId>`, `claims:<claimNumber>`.
**Two updates about the same user-recognisable item must use the same ref**;
a divergent ref silently splits one item into two cases. Build it from
identifiers stable for the item's life and unique across items, never from
anything that changes mid-workflow (a supplier, a date) or that two items
share (an address alone). The ref is non-empty text scoped to the
workflow's installed organization and project. The backend assigns a case
UUID for support URLs and portal links. Existing links containing a
legacy ref continue to resolve to the original case.

A case carries a few facts, each authored on the `case` block:

| Fact     | Field        | Meaning                                                                                     |
| -------- | ------------ | ------------------------------------------------------------------------------------------- |
| type     | `definition` | The manifest case definition; surfaces show its label ("Insurance claim").                  |
| status   | `status`     | The business state now: a key the definition declares, shown by its label.                  |
| title    | `title`      | The label people pick the case out by: an address, a claimant's name.                       |
| subject  | `subject`    | The singular noun the surfaces use for these cases. Defaults to the definition's `subject`. |
| due date | `dueDate`    | When the case should be resolved, in its own terms. Support-only.                           |
| outcome  | `outcome`    | How the case ended (`succeeded`, `failed`, `withdrawn`), with an optional `outcomeReason`.  |
| next     | `next`       | What happens next at this stage. Support and member surfaces only.                          |

The hosting execution is **latest-wins**. A declared `status`
replaces the case's status and `next`; omitting `next` beside a status clears
it. Omitting `status` preserves both, and `next` must be omitted too. The
opening update must supply a non-empty status; a timeline-only update to an
unknown case is rejected. A missing key and `undefined` both count as absent;
empty strings and `null` are invalid statuses.
`title`, `subject`, `dueDate` and `outcome` are **preserve-when-absent**: set
them once and later updates need not repeat them; an update that carries one
moves it. "Absent" means omitted or resolving to `undefined`. An empty string
is a value for `title` and `subject` (stored, replacing the old one; surfaces
then fall back to the type, the case ref or the noun "case"), but reads as
absent for `dueDate` and `outcome`. A mixed-text template such as
`"${ctx.a} ${ctx.b}"` renders a missing value as an empty string, so pass
these as whole-string expressions and omit them where you don't mean to set
them. `outcomeReason` moves with `outcome` and is ignored without one (see
the [YAML reference](yaml.md)).

### Party

A party is a backend record per organization and email address with an
opaque, stable id; the same email resolves to the same party across every
case and workflow in the organization. The block resolves emails to ids
through a trusted engine activity, so the output marker and `out` carry only
ids. The address is still recorded in the block's input marker and the
activity's input, so an email-addressed update is not history-free; the
indirection stops later outputs copying it.

A party may carry a **role** ("Supplier", "Property manager") that names
them on the support console. It is stripped from the portal, and the first
role seen per party on a case wins.

### Update

One `case` block executing once is one update: a direct update to one
party or a **broadcast** to several. It is appended to the case ledger and applied to the case read-model.
A `block:case` marker (`block:stakeholder` for the deprecated spelling)
records the activity result for execution inspection.

An update whose every recipient resolves to nothing **fails** the block and
appends nothing. Guard an emit to a party that may be absent (a supplier not
yet chosen) with `if`.

### Status

On the **case**, status is the current state in every list and the portal's
case header. On the **timeline** it is each row's headline, and its wording
picks the row's glyph (see [writing the status](#write-the-status-as-the-headline-it-becomes)). The platform
enforces no vocabulary and has no "terminal" status: a case reads as closed
when its execution ends, so the final update should read as final.

### Timeline

The support console merges three streams per case, ordered by time:

- **Updates** from the case ledger across hosting executions: every
  `block:case` (or legacy `block:stakeholder`) output marker wherever it sits (loops, branches, subflows,
  `sca` callbacks). Each row shows the status label, the `message`, the
  fainter `detail`, and for support, who it was addressed to.
- **Emails** sent and received by the hosting execution's own `email`
  blocks, joined by execution id. SMS and WhatsApp are not on this thread.
- **Operator activity**: notes, links granted, access revoked, a parked step
  answered, the case cancelled, a party answering from the portal.

Above the newest row, support also sees a **pending** row for a step the
execution is parked on (a `hitl` or a confirmation gate) with a **Respond**
button, and a **"What happens next"** block from the current `next`.

The portal shows only updates addressed to the viewing party: no emails,
pending row, recipient labels or operator activity, beyond an anonymised
"Case cancelled" row.

### Hosting execution

The workflow execution currently responsible for the case. The email
thread, pending step, open portal actions and open/closed state come from it.
Stakeholder history remains in the case ledger across host replacements.
A replacement can take over only when the previous host is closed; delayed
writes from a superseded run are rejected. A case has one hosting execution at a time (see
[known limits](#known-limits)).

## Who sees what

| Surface                                | Who                                        | Sees                                                                                                                                                                                                              |
| -------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stakeholder portal** (`/p#<token>`)  | An external party holding a link           | Their cases, labelled with the subject noun; per case the title, type, status, updates addressed to them and open SCA quick-action buttons. Never engine status, roles, other parties, emails, `next` or the ref. |
| **Support console** (`/support/cases`) | Signed-in organization users               | A cross-case queue (status, engine run state, due date, age, facets, search); per case the full timeline, emails, operator activity, pending step, next steps and actions. Also Events and Approvals lenses.      |
| **Member view**                        | The same users, in the product's Cases tab | The same queue without engine run state. A product mode, not an access level.                                                                                                                                     |

The queue's search matches title, type, ref and status as displayed
("awaiting review" finds `awaiting-review`). "Open" means the hosting
execution is running or paused in Temporal.

From a case, operators can respond to the parked step, add a note, read and
reply to its emails, mint a case link or revoke a party's access, and cancel
the case. The Parties lens mints case-agnostic links and revokes all of a
party's links; the Events lens marks rows reviewed.

## The `case` block

The case-open update: a broadcast to two parties by email, carrying every
preserve-when-absent fact.

```yaml
- id: emit-renewal-started
  type: case
  with:
    to:
      - { email: '${ctx.propertyManager?.email}', role: property-manager }
      - { email: '${ctx.supplierChoice.supplier?.email}', role: supplier }
    ref: '${ctx.caseInfo.caseRef}' # minted once
    definition: certificate-renewal # declared in the manifest's `cases`
    title: '${ctx.caseInfo.caseTitle}'
    fields:
      certificate-type: '${ctx.caseInfo.caseType}'
    dueDate: '${ctx.caseInfo.dueDate}'
    status: renewal-started
    message: Certificate renewal started
  out: renewalStarted
```

`out` holds the recorded update with `to` normalised to `[{ id, role? }]`;
read the resolved party ids off it. A skipped emit writes nothing.
Required fields (`to`, `ref`, `definition`, `message`) are checked **after**
interpolation. `status` is optional for an existing case and required by the
backend on its opening update. A committed result carries the effective status without reapplying it on
a duplicate. Legacy timeline reads inherit the last status before selecting
the viewing party's slice.

### How `to` resolves

1. Each `{ email }` entry goes to the trusted resolve activity, which upserts
   a party per `(organization, lower-cased email)`. A blank email resolves to
   nothing; entries with an `id` skip this.
2. Empty ids are dropped and duplicates collapse to the first.
3. An empty list fails the block and appends nothing; guard an emit to a
   party that may be absent with `if`.
4. Otherwise the event, read-model and recipient grants commit together.
   The output marker carries the committed result with ids only; the input
   marker, recorded before resolution, keeps `to` as authored, emails
   included.


## Opening, updating, and closing a case

### Open: mint once, thread everywhere

Compose the ref, type, title, subject and due date **once**, in the root
workflow, and emit the case-open update there. Then bundle what every later
emit needs (the ref, the title, and party ids by role read off the case-open
`out`) into one `caseContext` object threaded through every subflow as a
param. That is the only place email-to-id resolution happens, and the ref is
threaded, never recomputed in a subflow.

Every subflow that emits takes `caseContext` and self-gates on it, so one
invoked without a case context stays inert:

```yaml
- id: emit-work-order-accepted
  type: case
  if: '${ctx.params.caseContext != null}'
  with:
    to:
      - '${ctx.params.caseContext.parties.propertyManager}'
      - '${ctx.params.caseContext.parties.supplier}'
    ref: '${ctx.params.caseContext.caseRef}'
    definition: certificate-renewal
    status: work-order-accepted
    message: '${ctx.params.supplier.name} accepted the work order for ${ctx.params.address}.'
```

Open with a **neutral** status describing what has actually happened
(`renewal-started`), not a request that has not gone out yet: an update that
runs ahead of the workflow misrepresents its state.

### Update: state, audience, and wording

Every update does three things:

- **Moves the case's status for everyone when declared**, even when addressed to one party.
  Omit `status` and `next` to record a fact without changing the business stage.
- **Appends a row** to the timeline of each party addressed. Broadcast
  milestones both sides care about; send back-office states (an invoice
  scanned for QA) to the party who needs them only.
- **Says something**, in `message` and optionally `detail`.

A case is not a mail archive. Email the hosting execution sends and receives
already lands on the support thread, and the SCA keeps its own transcript.
The timeline wants the **fact** that we wrote or heard back, with a bounded
preview in `detail` if it helps.

When an update concerns someone without a case grant, address the party who
needs to know. For example, tell the property manager when the landlord
approves an inspection.

### Close: a final update, then let the execution end

Nothing closes a case except its execution ending. Emit a terminal update
**once**, where the work is genuinely done, then let the execution complete;
without one the case stays labelled with whatever status it last had. Set
`outcome` on that closing emit, and declare `next: []`. Without an outcome
the case is scored from the engine lifecycle, which reads a run that
completes after giving up, or after the need went away, as a success; the
[YAML reference](yaml.md) has the rules.

An operator can also **cancel** a case. That records a "Case cancelled"
activity row (and the chosen outcome, if any) first, then cancels the
hosting execution best-effort: a failed request is logged, not retried, so
the row can precede or outlive the execution stopping. Your workflow's own
cancellation handling runs as usual.

## Cases and the SCA

The [Stakeholder Communications Agent](sca.md) and cases meet in three places.

**Portal buttons come from `sca` slots, not `case` blocks.** When an
`sca` need declares `quick-actions` on a `boolean` or `enum` slot, the portal
offers the same choices as buttons, with a "Needs your response" badge, while
the slot is unfilled. A portal press and an email click settle the same slot.
The portal offers a need's buttons only when the need was registered by the
case's **hosting execution**, so register the need and emit updates from the
same execution, and emit the case-open update **before** the need so the
first quick-action email carries a portal link.

**SCA messages are not on the case's email thread.** The SCA run is a
separate workflow, so its chases and replies appear in the SCA conversation
view only. To show them on the timeline, project them yourself from the `sca`
block's `do` body with a `case` update. Omit **status and next** on
message rows so an asynchronous callback preserves the case's current business
stage. Keep the body preview bounded, pass `scaMessage` so the row
links to the message, and stay inert when the case context or party id is
missing:

```yaml
- id: wait-for-decision
  type: sca
  wait: true
  events: [message:inbound, message:outbound]
  with: # ... the need ...
  out: decision
  do:
    - id: project-scm-case-message
      type: subflow
      ref: renewal-scm-case-message
      params:
        event: '${ctx.event}'
        projection:
          caseContext: '${ctx.params.caseContext}'
          partyId: '${ctx.params.caseContext?.parties?.supplier}'
          recipientLabel: the supplier
```

**A portal answer shows up as activity.** It settles the slot in the SCA run
and lands on the support timeline as a "responded from their portal" row;
your `sca` block sees an ordinary filled slot.

## Access: grants and portal links

Access is a **grant** per party per case, revocable, checked on every portal
read. A party with no valid grant gets not-found, never forbidden, so the
portal never confirms a case exists.

Grants arrive two ways:

- **By addressing.** Every recipient of every update is granted access,
  insert-only: a later update never revives a grant an operator revoked.
- **By an operator minting a case link.** This does revive a revoked grant,
  because the operator's deliberate re-issue wins. The party must already be
  addressed on the case.

A **link** is a bearer credential identifying the party. It is
case-agnostic: it opens every case the party holds a grant on at read time,
including cases granted after it was minted. Its life is capped at 365 days.
Two ways to mint one:

- **An operator**, from a case's Manage parties dialog or the Parties lens,
  choosing the expiry. The console shows the URL to copy and sends nothing.
- **The SCA**, inside its send activity, as the "See all open requests" line
  of a quick-action email, only when the stakeholder resolves to a party
  holding a valid grant. Best-effort: if the mint fails the email goes
  without the line. Its expiry is the earliest of the buttons it
  accompanies. A workflow cannot configure it, and the credential never
  enters workflow state.

Addressing is a grant, so **address only parties who should be able to open
the case**.

## Tips for writing good updates

### Write the status as the headline it becomes

A status's declared label is shown as each row's headline, the list badge and
the portal header. Write the key and label as a short noun phrase in the
case's terms (`awaiting-certificate`, `assessor-appointed`), never engine
lifecycle (`running`, `failed`).

The wording picks the row's glyph: the first keyword family it matches, in
this order.

| Family   | Keywords                                 | Reads as             |
| -------- | ---------------------------------------- | -------------------- |
| error    | `fail`, `error`, `incomplete`            | Something went wrong |
| rejected | `declin`, `reject`, `cancel`             | A "no"               |
| done     | `complete`, `accepted`, `approved`       | A "yes" or a finish  |
| waiting  | `await`, `waiting`, `pending`, `schedul` | Parked on someone    |
| inbound  | `received`, `uploaded`, `scanned`        | Something came in    |
| outbound | `request`, `notif`, `sent`, `remind`     | Something went out   |
| started  | `start`                                  | Opened               |

No match draws a neutral dot: `awaiting-landlord-decision` lands as waiting,
`landlord-decision` does not.

### Message is the sentence; detail is the second line

`message` is a complete sentence addressed to nobody in particular: "The
invoice for 34 Example Road has been received." Name the subject (the
certificate, the address), because a party with several cases reads rows out
of context. `detail` is optional and fainter: a message preview, a contact
line, a validation failure reason. Keep it bounded: it lands verbatim in
Temporal history, so a full email body or a document does not belong there.

### Emit what happened, when it happened

Place each update right after the side effect it reports and gate it on that
side effect: gate a "we've emailed X" update on the send's `out` being
non-null, so a send suppressed at a confirmation gate never claims an email
that did not go out.

### Status is case-wide; slice the timeline, not the state

A direct update with `status` moves the status every party sees. Omit it for
a party-specific fact that does not change stage. If a declared status would
puzzle the others, broadcast one update to all of them, with the
party-specific fact in `detail`: support sees one row, each portal its slice.
Conversely, never broadcast internal states.

### Tell support where a parked case is stuck

Put an update **immediately before** every operator-facing wait (a `hitl`, a
`wait` for a corrected document), replicating that block's guard, so the
queue says where the case is parked. Name the actor from the reader's side.
The live pending row appears only for a `hitl` or a confirmation gate; for a
plain `wait`, the update is the only sign the case is parked.

### Say what happens next

The emit that sets a stage's status is the one place that knows what follows,
so it declares `next`, especially right before a wait whose outcomes fan out:

```yaml
- id: emit-awaiting-landlord-decision
  type: case
  with:
    to: '${ctx.params.caseContext.parties.propertyManager}'
    ref: '${ctx.params.caseContext.caseRef}'
    definition: certificate-renewal
    status: awaiting-landlord-decision
    message: Asked the landlord to approve the inspection.
    next:
      - when: The landlord approves
        result: The workflow raises a work order with the supplier and asks them to accept it.
      - when: The landlord declines
        result: The renewal stops and the property manager is told why.
```

- A bare string is one unconditional step; `next: []` says nothing follows.
- `when` is a bare clause without "If" (the surfaces add it); `result` is a
  full sentence naming its actor. Name the workflow for an automated step
  ("The workflow reminds the landlord") so readers can tell who has to act.
- Up to ten entries; aim for one to four, one per real outcome.
- **Latest-wins beside status**: an update that declares `status` but omits
  `next` clears it. Same status is no
  proof of same stage, so a kept prediction could belong to another wait.
  Declare `next` (or `[]`) on every update that changes stage. Conversation
  projections omit both `status` and `next` to preserve the current stage.
- Never shown on the portal: entries are written for the organization's side
  and may name a party or a check a stakeholder should not see.

### Name blocks the way an operator reads them

The pending row's breadcrumb is the last three block ids on the parked path
("Execute agency › Notify tenant › Wait approval"). Ids like `hitl-2` leak
straight into the console.

### Keep personal details out of the marker

The party-id indirection keeps addresses out of the output marker and `out`;
only the input marker and the resolve activity's input carry them. Do not
undo it by putting an email address, phone number
or document in `message` or `detail`; where a fact genuinely needs one, do it
knowingly and say so in a comment.

## Known limits

- **`action` is not wired.** It rides the marker and forces a single
  recipient, but nothing renders or settles it. A portal-answerable decision
  belongs in an `sca` slot's `quick-actions`.
- **One hosting execution per case.** A second execution emitting on the same
  ref can take over once the previous host closes. The stakeholder ledger
  keeps earlier updates; emails and SCA buttons still belong to the current
  host. Concurrent contributors use subflows on that host.
- **Title, subject and due date cannot be unset** once given (see
  [the case facts](#case)).
- **Subject is latest-wins among the cases on screen.** Each surface takes
  the noun from the most recently started loaded case that set one, and
  pluralises with a naive English rule. Use one noun per organization.
- **The portal shows no emails and no attachments.** A document a party must
  have goes by email or the SCA.
- **"Open" follows Temporal.** A case whose execution was terminated from
  outside is closed with its last status. If Temporal is unreachable the
  open scope fails loud rather than serving a stale list.
- **Legacy rows have approximate times.** Updates recorded before marker
  times were captured get a time spread by history position, which can shift
  as history grows.
- **Party ids must be UUIDs at the projection boundary.** Address by email
  or by an id read off an earlier `out`, never a hand-written id.

## Testing

Run the workflow in a test organization. Open Cases in the support console
and check the status and timeline. Use Manage parties to open a portal link
and check which updates the addressed party can see.

