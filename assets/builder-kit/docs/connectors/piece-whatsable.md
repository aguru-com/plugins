# Whatsable

Send WhatsApp messages from your WhatsAble account

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-whatsable'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Log in to your WhatsAble dashboard.
> 2. Open **API keys** in the sidebar.
> 3. Select **Reveal** on a key, or **Create API key**, and copy it.
>
> You need a Pro or Agency plan and a connected WhatsApp number.

## Actions

### `sendMessage`

**Send Message.** Sends a WhatsApp text message to a single recipient through a connected Whatsable (WhatsApp Business) account. Use to deliver a one-off outbound message; requires the recipient phone number and the message text. Not idempotent: each call sends a new message, so repeating it delivers duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `to` | string | yes |  | To. Phone number with country code, starting with +. |
| `text` | string | yes |  | Message. Delivers only if the recipient messaged you in the last 24 hours. |
