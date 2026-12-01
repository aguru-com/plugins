# `pdf-render` block

Renders a web page or an email to PDF with Cloudflare Browser Rendering and
stores it as an inbox attachment.

```yaml
- id: render-invoice
  type: pdf-render
  with:
    message: '${ctx.email.messageId}' # or url: https://… / attachment:<id>
    file-name: 'Invoice-${ctx.invoiceNumber}.pdf'
    attach-to: '${ctx.email.messageId}'
  out: invoice # { attachmentId, filename, mimeType, size, sha256 }
```

| `with` field | Required | Notes                                                                                       |
| ------------ | -------- | ------------------------------------------------------------------------------------------- |
| `url`        | one of   | An `https://` page, or `attachment:<id>` of an HTML file.                                   |
| `message`    | one of   | Inbox message id in the run's org reach; its HTML body is rendered.                         |
| `file-name`  | yes      | Name the PDF is stored under.                                                               |
| `attach-to`  | no       | Inbox message id the PDF is filed under, e.g. the trigger email's. Omitted: stored unfiled. |

- **Scripts never run**, so a page that builds itself in JavaScript renders
  blank. Remote images and stylesheets still load, from Cloudflare's network,
  so an email's open-tracking pixel fires.
- **A message renders its HTML body as stored.** Inline images it references
  as `cid:` attachments do not load and show as broken images.
- **Pages and markup stay out of history.** The worker hands Cloudflare the URL
  (an attachment's as a presigned link) or the message's stored HTML; only the
  attachment's metadata returns.
- A `url` that is neither `https://` nor `attachment:<id>`, a message without
  HTML, a reply that is not a PDF, or a worker without Cloudflare credentials
  fails without retry.
- Each run renders again: the same page can give different bytes. Guard a
  filing on what the PDF stands for (the page URL), never on its attachment
  id.

## Output

`{ attachmentId, filename, mimeType, size, sha256 }` of the rendered PDF, stored as an inbox attachment; pass it on as `attachment:<attachmentId>`.

## On failure

A `url` that is neither `https://` nor `attachment:<id>` (`PDF_RENDER_INVALID_SOURCE`), a `message` with no HTML body (`PDF_RENDER_NO_HTML`), a renderer reply that is not a PDF (`PDF_RENDER_INVALID`) or a worker without Cloudflare credentials (`PDF_RENDER_UNCONFIGURED`) fails at once, without retry. Rendering and storing are retried 5 times.

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `url` | string | no |  |
| `message` | string | no |  |
| `file-name` | string | yes |  |
| `attach-to` | string | no |  |
