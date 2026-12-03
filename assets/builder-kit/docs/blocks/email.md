# `email` block

Sends through one of the org's email connectors.

```yaml
- id: notify
  type: email
  with:
    connector-id: postmark-default
    to: ['${ctx.params.userEmail}'] # string or string[]
    subject: '${ctx.composedSubject}'
    body: '${ctx.composedBody}'
    html: true # default false; required with `footer`
    cc: ['ops@example.com']
    from: 'noreply@example.com'
    from-name: '${ctx.params.fromNameTemplate}' # e.g. "${senderName}"
    signal: customer-replied # replies on this connector fire it
    attachments:
      - url: '${ctx.reportUrl}'
        file-name: report.pdf
    template-vars:
      senderName: "${ctx.params.fromName || ''}"
    footer: '${ctx.params.footerConfig}'
    footer-vars:
      propertyManagerFirstName: "${ctx.propertyManager.firstName || ''}"
  out: sendReceipt
```

- `idempotency-key`: optional stable business-delivery key (1–400 characters),
  scoped to the sending org and project. A confirmed send returns its original
  receipt across resets and replacement executions, even if the new request
  differs. Confirmed deliveries are recovered before attachment downloads.
  Use a different key for an intentionally new delivery. Omission keeps
  the per-run key. A stable key cannot be combined with `signal`: reply routing
  belongs to the original execution and is not rebound on recovery. This does not settle uncertain provider outcomes; connector
  retry rules still apply. Deploy the backend recovery endpoint, then the supporting engine, before keyed definitions.
- `signal`: an inbound reply on the same connector fires it, so a later
  `wait` can resume on the reply.
- `to`, `cc`, `bcc`, `attachments` take their literal shape or a template
  resolving to it. Attachments are downloaded and sent inline.
- `confirm`: see [operator confirmation](../yaml.md#operator-confirmation).
- `recipient-policy: primary-only`: refresh registered recipients and send only
  to each stakeholder's explicit primary. A missing primary retains the existing
  confirmation hold even when `confirm` is false; confirming rechecks contacts
  and cannot bypass it. Secondary stakeholder addresses are excluded from CC
  and BCC. Unregistered recipients retain the explicitly supplied primary `to`.
  Omission or `latest-reply` preserves the native email block's supplied addresses.
- `sca-record: true`: once sent, the email joins the SCA conversation of each
  stakeholder whose address is in `to` (not `cc`/`bcc`), as something we
  said. Nothing else changes for that conversation. Use it to tell a
  stakeholder something whose wording must not pass through the SCA composer,
  such as text derived from untrusted input, while the SCA still knows it was
  said. A stakeholder with no live run records nothing.

## Send-time `${name}` substitution

Two layers run:

- `${ctx.X}` — resolved by the engine like any block field.
- `${name}` — filled by the email handler afterwards, from `template-vars`
  (in `subject`, `body`, `from-name`; scalar values; escaped in HTML bodies)
  and `footer-vars` (in every string field of `footer`).

A bare `${name}` written inline is evaluated by the engine first, and a bare
identifier throws `InvalidExpression`. Mark the text
[`!literal`](../yaml.md#literal-text-literal), or source it from ctx with a
whole-template reference (`from-name: '${ctx.params.fromNameTemplate}'`): a
whole template returns its value verbatim, so the inner `${name}` tokens
survive to the handler.

Any `${...}` left after substitution fails the block non-retryably rather than
mailing a placeholder. That includes footer fields with no `footer-vars`.

## Footer

`footer` is rendered by the shared footer renderer and
spliced before the last `</body>` (or appended). Whitespace-only fields are
dropped after substitution. `html: true` is required with `footer`;
otherwise the block fails non-retryably rather than mail literal tags.

Subflows that send email take the footer and sender-name template as params,
pass them through with placeholders intact, and supply `footer-vars` /
`template-vars` at each email block.

## Output

The send record: `{ success, messageId, fromEmail, toEmails, subject, bodyText, sentAt, ... }`. `null` when an operator suppresses a `confirm`.

## On failure

Retried 5 times without sending twice. A `${name}` left unfilled (`UnresolvedTemplateVar`) or a `footer` without `html: true` (`EmailFooterRequiresHtml`) fails at once. Errors from the platform are retried whatever their status, so a bad connector id takes five attempts to fail.

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `idempotency-key` | string \| null | no |  |
| `recipient-policy` | "latest-reply" \| "primary-only" \| string | no |  |
| `connector-id` | string | yes |  |
| `to` | string \| string[] | yes |  |
| `subject` | string | yes |  |
| `body` | string | yes |  |
| `html` | boolean \| string | no |  |
| `cc` | string[] \| string | no |  |
| `bcc` | string[] \| string | no |  |
| `from` | string | no |  |
| `from-name` | string | no |  |
| `signal` | string | no |  |
| `attachments` | object[] \| string | no |  |
| `footer` | object \| string | no |  |
| `template-vars` | object \| string | no |  |
| `footer-vars` | object \| string | no |  |
| `confirm` | boolean \| string | no |  |
| `sca-record` | boolean \| string | no |  |


## Used in

[12-cross-party-relay](../../templates/12-cross-party-relay/README.md), [13-message-triage](../../templates/13-message-triage/README.md)
