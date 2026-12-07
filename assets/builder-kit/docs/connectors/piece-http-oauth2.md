# HTTP (OAuth2)

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-http-oauth2'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Copy the authorize URL, token URL and scopes from the provider's API docs. When you sign in through the provider, add the Redirect URL to its app settings.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `authUrl` | string | yes |  | Authorize URL. Where you sign in to approve access. |
| `tokenUrl` | string | yes |  | Token URL. Where the access token is requested. |
| `scopes` | string | no |  | Scopes. Separate scopes with spaces. Leave empty if your provider does not use scopes; no scope is sent then. |

## Actions

### `send-oauth2-request`

**Send an OAuth2 Request.** Calls any HTTP endpoint with an OAuth 2.0 bearer token injected from the connection, choosing the method (GET/POST/PUT/PATCH/DELETE) and body mode (none, JSON, raw, or form-data), optionally routing through an HTTP proxy or returning the error text instead of throwing when the failsafe option is on. Prefer it over the core HTTP piece Send HTTP Request action only when the target API needs a managed OAuth2 token that Activepieces refreshes; it requires an OAuth2 connection set up with the authorize URL, token URL, and scopes, plus a full request URL. Not idempotent in general: the effect depends on the chosen method, and non-GET calls can create or change data on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The full URL to call, including https:// or http://. |
| `method` | string | yes | `"GET"` | Method. GET reads data, POST creates it. One of `"GET"`, `"POST"`, `"PUT"`, `"PATCH"`, `"DELETE"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Appended to the URL as ?key=value. |
| `body_type` | string | no | `"none"` | Body Type. How to encode the request body. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `use_proxy` | boolean | no | `false` | Use Proxy. Route this request through an HTTP proxy. |
| `proxy_settings` | object | no |  | Proxy Settings. An object whose fields depend on other inputs; the product shows them. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
