# ZeroBounce

Validate email addresses to reduce bounces and improve deliverability.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zerobounce'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Sign in to [ZeroBounce](https://www.zerobounce.net/members/signin).
> 2. Click **API** in the dashboard menu.
> 3. Copy your key, or create one with **+ Create a new API Key**.

## Actions

### `validateEmail`

**Validate Email.** Validates a single email address through ZeroBounce, returning its deliverability status (e.g. valid, invalid, catch-all, abuse) plus related quality signals. Use to verify an address before sending or storing it. Optionally caches the result in the project store so repeat lookups of the same address skip the API call; this is a read-only check that is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `cacheResponse` | boolean | no | `true` | Cache Response. Reuse an earlier result for this address. Saved results never expire. |
