# GraphQL

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-graphql'
```

Categories: CORE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

None.

## Actions

### `send_request`

**Send Request.** Sends an arbitrary GraphQL query or mutation to any GraphQL endpoint, optionally through an HTTP proxy, with a failsafe mode that returns the error message instead of throwing. Use it for GraphQL APIs that have no dedicated Activepieces piece, and prefer the HTTP piece for plain REST endpoints. The piece carries no auth, so any token must be passed manually in Headers; not idempotent, since the query field can carry a mutation.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `method` | string | yes | `"POST"` | Method. Most GraphQL APIs expect POST. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `url` | string | yes |  | URL. Your GraphQL endpoint, including https://. |
| `queryParams` | object | no |  | Query params. Appended to the URL as a query string. |
| `headers` | object | no |  | Headers. Sent with the request as key-value pairs. |
| `query` | string | yes |  | Query. A query or mutation. Use $name for values from Variables. |
| `variables` | JSON | no |  | Variables. A JSON object with a value for each $name in the query. |
| `use_proxy` | boolean | no | `false` | Use Proxy. Route this request through an HTTP proxy. |
| `proxy_settings` | object | no |  | Proxy Settings. An object whose fields depend on other inputs; the product shows them. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
