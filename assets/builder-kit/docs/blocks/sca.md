# `sca` block

Registers a typed need with the stakeholder communication workflow. This is
the field reference; concepts, conversation behaviour and authoring advice
are in the [SCA guide](../sca.md).

The block's earlier name `scm` is still accepted and behaves identically, as
are `scm-attribute-message`, an email block's `scm-record` and a case
event's `scmMessage`. Write the `sca` names in new work.

```yaml
- id: collect-certificate
  type: sca
  wait: true
  events: [message:outbound]
  with:
    stakeholder: { id: '${ctx.supplier.id}' }
    goal: Collect the signed gas safety certificate
    email:
      vars:
        certificateName: '${ctx.certificate.name}'
        propertyAddress: '${ctx.property.address}'
      template: !literal
        initial:
          subject: 'Certificate requested: ${certificateName} at ${propertyAddress}'
          body: '<p>Please reply with the signed ${certificateName} certificate for ${propertyAddress} attached.</p>'
    impersonate:
      id: '${ctx.propertyManager.id}'
      from-name: '${ctx.params.emailFromName}'
      email-footer: '${ctx.params.emailFooter}'
      email-footer-vars:
        propertyManagerFirstName: "${ctx.propertyManager.firstName || ''}"
    slots:
      - name: certificate
        kind: attachment
        description: The signed gas safety certificate, as a PDF.
    outcomes: [[certificate]]
    timeout: 30d
  out: result
  do:
    - id: record-sent-message
      type: log
      with:
        message: '${ctx.event.data.subject}: ${ctx.event.data.bodyText}'
```

Block-level fields:

| Field          | Notes                                                                                                                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wait`         | `true` parks until the need ends and writes the result to `out`. Default `false`: `do` runs per event in the background.                                                                  |
| `one-need-per` | Expression appended to the need id (`<ref>.<id>#<value>`) so coexisting registrations are separate needs. Key on something stable across restarts.                                        |
| `events`       | Progress events delivered to `do`: omitted/`[]` none, `true` all, or a list of `need:activated`, `message:inbound`, `message:outbound` (`need:buffered` is accepted and never delivered). |
| `do`           | Runs per event, sequentially in FIFO order, with the event at `ctx.event`. Terminal events always run.                                                                                    |
| `out` / `as`   | One or the other: `out` writes the result to the enclosing scope (with `wait: true`); `as` only names the binding inside `do`.                                                            |

`cancel-listeners: { when-filled: [slot, ...], blocks: ["ref.id", ...] }`
cancels matching active listening fibers at fulfilled callback delivery, including
their pending approvals. See [listener lifetimes](../sca.md#ending-listeners-when-a-result-arrives).

A non-waiting `sca` block inside a `loop` or another `sca` block's `do`
without `one-need-per` is rejected at import (`unkeyed-repeated-scm-need`).

`with` fields:

| Field           | Notes                                                                                                                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `stakeholder`   | `{ id }`, `{ emails: [...] }` or `{ phones: [...] }`, plus optional name fields. Contacts are `{ value, is-primary }`.                                                                                                                    |
| `goal`          | Model-facing context; never shown to the recipient.                                                                                                                                                                                       |
| `label`         | How the recipient knows the request, at most 100 characters. Heads its section when one email covers several needs; defaults to the deprecated `email.subject`, else a generated label.                                                   |
| `slots`         | What to collect; see below.                                                                                                                                                                                                               |
| `outcomes`      | Alternative completion sets: non-empty arrays of declared slot names. Fulfilled when every gating slot in any one set is filled.                                                                                                          |
| `briefs`        | **Deprecated**; see below. `{ name, value, description? }` said unprompted; hold the need open until conveyed.                                                                                                                            |
| `references`    | `{ name, value, description? }` used only to answer a question.                                                                                                                                                                           |
| `email`         | `{ send?, vars?, template, cc?, recipient-policy? }`; see [Email templates](../yaml.md#email-templates). **Deprecated**: `{ subject, body?, must? }`, where `subject`/`body` are a final string or `{ template, vars }`; `must: true` needs `body`. |
| `whatsapp`      | Accepted and ignored: SCA conversations are email only.                                                                                                                                                                                   |
| `impersonate`   | `{ id, from-name?, email-footer?, email-footer-vars? }`: sender presentation only. There is no `from-email`; the connector's sender is always used.                                                                                       |
| `timeout`       | Duration until the need is abandoned.                                                                                                                                                                                                     |
| `deadline`      | Absolute deadline, alternative to `timeout`.                                                                                                                                                                                              |
| `follow-up`     | Reminder budget, geometric or `sequence` (not both), with `on-exhaustion: abandon \| hold \| escalate` and optional `weekdays`.                                                                                                           |
| `mode`          | `listen`: hear the stakeholder without conversing. `slots: []`, nothing to ask or tell, no `impersonate`, `events` including `message:inbound`, and a `timeout` or `deadline`; see the [SCA guide](../sca.md#listening-without-conversing).  |
| `escalation`    | `{ mode: notify, steps: [{ after, email: { to, subject, body } }] }`. See below.                                                                                                                                                          |
| `history-scope` | `since-registration` admits only messages and files after registration.                                                                                                                                                                   |

**Deprecated: `email.subject`, `email.body`, `email.must` and `briefs`.**
Write the wording in [`email.template`](../yaml.md#email-templates) instead; none of
them may appear beside it. They stay accepted while needs registered with them
are live. `subject`/`body` templates resolve flat `${name}` placeholders from
`vars` (scalars) before registration; a missing variable fails registration.
With one active need its subject is used exactly; with several, the composer
merges them into one subject of at most 100 characters. Without one, SCA
writes its own.

**`escalation`** requires `follow-up.on-exhaustion: escalate` and a `timeout`
or `deadline` (an escalated need waits out its deadline). `escalate` without
`escalation` abandons at exhaustion. Each step's `after` is the gap from the
previous notification (the first from exhaustion); `body` is required, since
no composer writes it. Escalations are never parked for approval.

```yaml
timeout: 30d
follow-up:
  maximum-attempts: 5
  initial-interval: 2d
  backoff-coefficient: 1
  on-exhaustion: escalate
escalation:
  mode: notify
  steps:
    - after: 0d
      email:
        to: '${ctx.params.propertyManager.email}'
        subject: Work-order decision needed
        body: <p>The supplier has not responded. Please help resolve this.</p>
```

## Email templates

The author writes every email of a need as a template, and SCA fills and sends
it; no model writes a request or a reminder. A need carries one template, the
wording shared by every need of its kind, and its own `vars`, the values that
differ.

```yaml
email:
  send: grouped
  vars:
    certificateName: '${params.certificate.name}'
    propertyAddress: '${params.address}'
    workOrderNumber: '${ctx.workOrder.number}'
  template: !literal # its `${name}` placeholders are filled by SCA, not the engine
    initial:
      subject: 'Certificate requested: ${certificateName} at ${propertyAddress}'
      body: |
        <p>Please arrange the ${certificateName} inspection at <strong>${propertyAddress}</strong>
        and reply with the completed certificate attached (PDF preferred).</p>
        <p>Work order: ${workOrderNumber}</p>
    initial-many:
      subject: 'Certificates requested for ${count} properties'
      body: |
        <p>Please arrange the inspections below and reply with each certificate attached.</p>
        <table>
          <tr><th>Property</th><th>Certificate</th><th>Work order</th></tr>
          ${items}
        </table>
    item: '<tr><td>${propertyAddress}</td><td>${certificateName}</td><td>${workOrderNumber}</td></tr>'
    follow-up:
      subject: 'Reminder: ${certificateName} certificate for ${propertyAddress}'
      body: '<p>We have not yet received the certificate for ${propertyAddress}. Please reply with it attached.</p>'
    follow-up-many:
      subject: 'Reminder: certificates outstanding for ${count} properties'
      body: '<p>We have not yet received the certificates below.</p><table>${items}</table>'
```

| Field                     | Notes                                                                                        |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| `send`                    | `grouped` (default) or `single`; see below.                                                  |
| `vars`                    | Scalars filling the template's `${name}` placeholders: a map, or one expression yielding it. |
| `template.initial`        | Required. `{ subject, body }` of a first request for this need alone.                        |
| `template.initial-many`   | `{ subject, body }` of a first request for several needs of this template.                   |
| `template.follow-up`      | `{ subject, body }` of a reminder for this need alone.                                       |
| `template.follow-up-many` | `{ subject, body }` of a reminder for several needs of this template.                        |
| `template.item`           | One need's entry in a `-many` body. Required with a `-many` part, and only with one.         |
| `cc`, `recipient-policy`  | Who receives the need's emails, as for any need.                                             |

**Placeholders.** `initial`, `follow-up` and `item` name only `vars`. A
`-many` part words several needs at once, so it names only `${count}`, the
number of needs, and `${items}`, their `item`s in order, which its body must
contain; `vars` may not declare either name. A placeholder nothing fills
fails the import when the template and the `vars` names are written out, and
registration otherwise. Values are inserted as written, markup included.

**Writing the template.** Mark template text
[`!literal`](../yaml.md#literal-text-literal), so the engine leaves its placeholders
for SCA; untagged, a bare `${name}` is evaluated and fails registration. A
template or part sourced whole from settings needs no tag:
`initial: '${config.llArrangesAsk}'` takes the subject and body an agency
saved, and a whole template returns its value with its `${name}` placeholders
intact. `vars` resolve like any field.

**Fallbacks.** Only `initial` is required:

| Part left out                    | Sent instead                                                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `initial-many`, `follow-up-many` | The one-need text, once per need, each under its subject as a heading.                                           |
| `follow-up`                      | The `initial` text again; the email says "We are following up on our earlier request." once, after the greeting. |

**Grouped or single.** Set per need, so a landlord's courtesy letter can go
alone while the same landlord's certificate reminders are merged.

| `send`              | First request                                               | Reminders                                            |
| ------------------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| `grouped` (default) | Shares one email with the stakeholder's other grouped needs | Shares one email with the other needs due a reminder |
| `single`            | Always an email of its own                                  | Always an email of its own                           |

A `single` email is the whole letter: its template writes its own greeting and
sign-off, and SCA adds only the footer. It declares no `-many` part or `item`,
and, since SCA cannot add a line to it, it words its reminder in `follow-up`
unless its `follow-up` policy sends none (`sequence: []`).

Grouped needs share one email, so a grouped body holds no greeting or
sign-off. Needs whose template text is identical before `vars` are filled
form one group, worded by `initial`/`follow-up` when it holds one need and by
the `-many` parts when it holds several. SCA adds:

- the greeting, once, from the recipient's name;
- the closing line "Thanks," and the footer;
- a bold heading above each group, its subject, when the email holds more
  than one group;
- the email subject: the group's subject, or with several groups the first
  one plus "and N other requests";
- the reply buttons;
- on a need's last reminder, its section set apart and followed once by SCA's
  standard final-reminder sentence.

**Sending.** A grouped email is held for approval like any draft when the
organisation requires it, one email at a time; a `single` letter, which SCA
adds nothing to, is always sent. A templated need never shares an email with a
need the model words. A reply never re-asks a templated need: its `follow-up`
template chases it, timed from the reply.

**Layouts.** What `item` holds and what the `-many` body wraps around
`${items}` choose the layout: a table row inside `<table>` for many needs with
the same few short fields, a labelled block per need for many or long fields,
or an `<li>` inside a list for one sentence per need. SCA inserts the
template's HTML as written, so style it yourself, inline: some email clients
drop `<style>` blocks. More than about five columns reads poorly on a phone.

```yaml
# Table: many needs with the same few short fields.
template: !literal
  initial-many:
    subject: 'Certificates requested for ${count} properties'
    body: |
      <p>Please arrange the inspections below.</p>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr>
          <th align="left" style="border:1px solid #ccc">Property</th>
          <th align="left" style="border:1px solid #ccc">Work order</th>
        </tr>
        ${items}
      </table>
  item: |
    <tr>
      <td style="border:1px solid #ccc">${propertyAddress}</td>
      <td style="border:1px solid #ccc">${workOrderNumber}</td>
    </tr>
```

```yaml
# Form: one labelled block per need, for many or long fields.
template: !literal
  initial-many:
    subject: 'Access details needed for ${count} properties'
    body: '<p>Please confirm access for the properties below.</p>${items}'
  item: |
    <p style="margin:0 0 12px">
      <strong>${propertyAddress}</strong><br>
      Work order: ${workOrderNumber}<br>
      Access notes: ${accessNotes}
    </p>
```

```yaml
# List: one sentence per need.
template: !literal
  initial-many:
    subject: 'Corrected certificates requested for ${count} properties'
    body: '<p>Please reply with a corrected certificate for each.</p><ul>${items}</ul>'
  item: '<li>${propertyAddress} (${certificateName}): ${issues}</li>'
```

Each example shows only the `-many` part and `item`; a template also needs
`initial`.

**Outside the template.** `goal` holds notes for the model and is never sent;
`references` hold facts given only when the recipient asks; a slot's
`description` tells the model how to read a reply.

## Slots

| Field                  | Notes                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `name`                 | Key in the result's `slots` map.                                                                                            |
| `kind`                 | `string`, `number`, `boolean`, `date`, `enum`, `attachment`.                                                                |
| `description`          | How the model reads a reply for this slot. **Deprecated use**: a need without `email.template` is asked for in these words. |
| `required`             | `false` asks without gating on the answer, chasing it, or abandoning over it. Without `outcomes`, `true` slots are ANDed.   |
| `options`              | `enum` values.                                                                                                              |
| `default`              | See [SCA slot defaults](../yaml.md#sca-slot-defaults).                                                                                |
| `self-checks`          | Yes/no questions the extractor answers per proposed value; an unclear or negative answer becomes a clarification.           |
| `validate`             | wfexpr predicate over `value`. Requires `validate-description`.                                                             |
| `validate-description` | The sentence a refusal is built from — never the expression.                                                                |
| `must-be-future`       | `date` slots: reject past dates in replies.                                                                                 |
| `mime-types`           | `attachment` slots. Default `application/pdf`, `image/*`.                                                                   |
| `quick-actions`        | `boolean`/`enum` one-click choices; see [Quick actions](../yaml.md#quick-actions).                                                    |

**Slot values are typed.** A `boolean` slot resolves to a real boolean, a
`number` to a number, `string`/`date` (ISO-8601)/`enum` to strings, and an
`attachment` to inbox metadata `{ id, filename, mimeType, size }` (never
model-supplied names). Compare with `=== true` and do arithmetic directly. A
proposed value of the wrong kind is refused, never coerced.

**`validate` is fail-closed and model-blind.** A value the expression
rejects, a value of the wrong kind, or an expression that errors becomes a
clarification instead of a write. A `validate` that does not parse fails at
registration. The extractor never sees the expression; `self-checks` remain
the way to make the model weigh a judgement call. `validate-description` is
required because the refusal is worded from it, and only the author knows
whether an expression holds something internal (an allow-list of codes).

```yaml
slots:
  - name: epcUrl
    kind: string
    description: The official gov.uk EPC certificate URL
    validate: "value.startsWith('https://www.gov.uk/')"
    validate-description: the link must be on the official gov.uk register
```

**Optional slots in an outcome.** Mark a slot `required: false` to ask for it
alongside the gating ones without waiting on it. An outcome whose members are
all `required: false` gates nothing: the need is fulfilled at registration
and nobody is contacted.

```yaml
slots:
  - name: agencyArrangementAccepted
    kind: boolean
    description: Please confirm you are happy for us to arrange the inspection.
  - name: selectedService
    kind: enum
    required: false
    description: Please let us know which of the offered service options you would like.
    options: ['${ctx.services[0]}', '${ctx.services[1]}']
    default: '${ctx.services[0]}'
outcomes:
  - [agencyArrangementAccepted, selectedService]
```

**Result.** With `wait: true`, `ctx[out]` and the block's output marker hold
`{ needId, outcome, slots }`; the terminal event runs `do` first, after any
progress events queued ahead of it. Shape and outcomes: [SCA guide](../sca.md).

## SCA slot defaults

A default fills an unanswered slot **in the returned result only**. While the
need runs, the slot stays unanswered, so a required slot still needs an answer
for its outcome to complete.

- Any non-attachment slot may declare one, required or not.
- It must match the slot's `kind`, be one of an `enum`'s `options`, and pass
  the slot's `validate` — checked at registration. `must-be-future` checks
  replies, not defaults.
- A stakeholder answer always wins; the default applies wherever nothing was
  captured, including a slot asked about and given up on.
- With `outcomes: [[appointmentDate, selectedService], [certificate]]`, a
  certificate completes the second set and the result's `selectedService`
  takes its default. An abandoned need stays abandoned with defaults filled;
  a canceled need gets none.
- For a slot no outcome requires, the opening message asks for it and says
  what will be assumed. Required slots' defaults are never advertised as
  permission to skip.
- A defaulted slot arrives as `{ status: "filled", value, isDefaulted: true }`;
  check `isDefaulted` where assumed and stated must differ.

## Quick actions

```yaml
slots:
  - name: accepted
    kind: boolean
    description: Please confirm whether you are able to accept the work order.
    self-checks:
      - Did the supplier explicitly accept or decline the work order?
    quick-actions:
      heading: Do you accept the ${ctx.certificate.name} work order for ${ctx.address}?
      choices:
        - { value: true, label: Accept work order }
        - { value: false, label: Decline work order }
```

- A nonblank `heading` and at least one choice, each with a nonblank `label`.
  `boolean` values are real YAML booleans; `enum` values are strings from
  `options`.
- The heading is recipient-facing: it titles a single decision, heads each
  slot's buttons when an email carries several, and is the confirmation
  page's context — so name the subject in it.
- Buttons accelerate; the prose still asks and a free-text reply still works.
  A subset of values is allowed, but buttons read as the whole answer space,
  so offer every real answer unless steering is intended.
- **One declaration, two surfaces**: the email links and the stakeholder
  portal buttons come from the same declaration, retire together when the
  slot settles, and a press racing a click on the other surface is rejected
  as a duplicate.
- A decision answerable from the portal belongs here, not in a `stakeholder`
  block's `action`, which is wired to nothing.
- The email footer adds a "See all open requests" portal link when the
  stakeholder's party has a valid case grant. That is backend policy; the
  block cannot enable, word or scope it.

## Output

With `wait: true`: `{ needId, outcome, slots }`, each slot `{ status: filled|missing, value, isDefaulted }`. Without `wait`, nothing reaches the enclosing scope; `out` only names the event inside `do`.

## On failure

Fails without retry when the org's SCA is not configured (`ScmNotConfigured`), the stakeholder cannot be found, the same need is already live (`ScmDuplicateLiveNeed`), or a subject, body, default or escalation step is invalid. An error inside `do` fails the run with `wait: true`; **without `wait`, it is recorded and the run carries on.**

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

Block fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `cancel-listeners` | object | no |  |
| `wait` | boolean \| string | no |  |
| `one-need-per` | string | no |  |
| `events` | true \| ("need:buffered" \| "need:activated" \| "message:inbound" \| "message:outbound")[] | no |  |
| `as` | string | no |  |
| `do` | object[] | no |  |

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `stakeholder` | object \| string | yes |  |
| `goal` | string | yes |  |
| `label` | string | no |  |
| `history-scope` | "since-registration" | no |  |
| `email` | object \| string | no |  |
| `whatsapp` | object \| string | no |  |
| `slots` | object[] \| string | yes |  |
| `outcomes` | string[][] \| string | no |  |
| `briefs` | object[] \| string | no |  |
| `references` | object[] \| string | no |  |
| `timeout` | string | no |  |
| `deadline` | string | no |  |
| `follow-up` | object \| string | no |  |
| `escalation` | object \| string | no |  |
| `impersonate` | object \| string | no |  |
| `mode` | "listen" | no |  |


## Used in

[03-sca-collect-info](../../templates/03-sca-collect-info/README.md), [04-sca-follow-up-escalation](../../templates/04-sca-follow-up-escalation/README.md), [05-record-request](../../templates/05-record-request/README.md), [06-scheduled-sweep](../../templates/06-scheduled-sweep/README.md), [09-document-intake](../../templates/09-document-intake/README.md)
