# QR Code

Make QR code images from text or links.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-qrcode'
```

Categories: CORE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

None.

## Actions

### `text_to_qrcode`

**Generate QR Code.** Encodes a text string (URL, plain text, or any short payload) into a QR code image and returns it as a PNG file; this piece has no counterpart action for decoding or reading a QR code. Takes only the text content - no size, margin, or color options - and throws if the content exceeds the QR format's few-kilobyte capacity ceiling; deterministic and idempotent.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text or Link. Encoded into a PNG image file. About 2,300 characters at most. |
