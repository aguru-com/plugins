# `pdf-fill` block

Fills a fillable PDF form and stores the result as an inbox attachment, for
prescribed forms whose wording must not change.

```yaml
- id: fill-notice
  type: pdf-fill
  with:
    template: '${config.noticeTemplateUrl}' # https URL or attachment:<id>
    file-name: 'Notice-${params.tenancyId}.pdf'
    fields:
      Text Field 109: '${ctx.tenantNames}'
    checkboxes:
      Check Box 37: true
    flatten: true
  out: notice # { attachmentId, filename, mimeType, size, sha256 }
```

| `with` field | Required | Notes                                                                                     |
| ------------ | -------- | ----------------------------------------------------------------------------------------- |
| `template`   | yes      | The form: an `https://` URL (through the SSRF gate) or `attachment:<id>`.                 |
| `file-name`  | yes      | Name the filled PDF is stored under.                                                      |
| `fields`     | no       | Text field name → string. A number must be formatted first; a non-string fails the block. |
| `checkboxes` | no       | Checkbox field name → boolean.                                                            |
| `flatten`    | no       | Default `false`. `true` burns the values into the page so the form can't be edited.       |

- **Field names are the template's own**, often generic (`Text Field 109`).
  An unknown name or a name of the wrong field type fails the block without
  retry, so a template revision that renames its fields is caught on the
  first run.
- **Fields left out keep whatever the template holds.** A template that
  is an already filled form (`attachment:<id>`) carries its old values
  through; pass `''` for each field that must come out blank.
- **The same template and values always give the same bytes**, so a retry
  stores an identical file.
- **The form's standard font draws Latin-1 only.** Text outside it, such as
  `Ł`, fails the block without retry rather than producing a blank field.
- Pass the result on as `attachment:${ctx.notice.attachmentId}`, to an
  `email` attachment or an `http` `files` upload.

## Output

`{ attachmentId, filename, mimeType, size, sha256 }` of the filled PDF, stored as an inbox attachment; pass it on as `attachment:<attachmentId>`.

## On failure

A field or checkbox name the template does not have, a template that is not a PDF, or text the form's font cannot draw (characters outside Latin-1) fails at once, without retry (`PDF_FILL_FAILED`). Downloading the template and storing the result are retried 5 times.

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `template` | string | yes |  |
| `file-name` | string | yes |  |
| `fields` | object \| string | no |  |
| `checkboxes` | object \| string | no |  |
| `flatten` | boolean \| string | no |  |
