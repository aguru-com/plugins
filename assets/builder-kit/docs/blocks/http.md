# `http` block

```yaml
- id: fetch-user
  type: http
  with:
    method: GET
    url: 'https://api.example.com/users/${ctx.id}'
    headers:
      Authorization: 'Bearer {{ secret("api-token") }}'
    query:
      status: open
      tag: ['a', 'b'] # repeated keys
    body: { x: 1 }
    fail-on-error: false
  out: response
```

| `with` field         | Required | Notes                                                                                                                                         |
| -------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `method`             | no       | `GET` (default), `POST`, `PUT`, `PATCH`, `DELETE`.                                                                                            |
| `url`                | yes      | Absolute URL.                                                                                                                                 |
| `headers`            | no       | Header map; secret references resolve at activity time.                                                                                       |
| `query`              | no       | Arrays repeat the key; `null`/`undefined` are skipped; objects are sent as JSON.                                                              |
| `body`               | no       | JSON by default (`content-type: application/json` unless set).                                                                                |
| `body-type`          | no       | `json` (default) or `form-data`.                                                                                                              |
| `response-type`      | no       | `auto` (default), `json`, `text` or `attachment`. Use an explicit mode for incorrect server labels.                                           |
| `attach-to`          | no       | Inbox message id a stored attachment response is filed under, e.g. the trigger email's.                                                       |
| `redirect`           | no       | `error` (default) or `manual`; automatic following is forbidden.                                                                              |
| `files`              | no       | `form-data` file parts: `{ name, file-name, url, type? }`; `url` may be `attachment:<id>`.                                                    |
| `fail-on-error`      | no       | Default `true`: non-2xx fails the block. `false` returns the response with `success: false`.                                                  |
| `retry-max-attempts` | no       | Temporal's maximum total attempts per HTTP activity or pagination page. Defaults to 5. Set `1` for one attempt or `0` for unlimited attempts. |
| `ledger-once`        | no       | Reserve one outbound POST or PATCH with a ledger entry. Takes `scope`, `key`, `payload` and optional `generation`.                            |
| `pagination`         | no       | See [Pagination](../yaml.md#pagination).                                                                                                                |
| `confirm`            | no       | See [operator confirmation](../yaml.md#operator-confirmation).                                                                                          |

Output: `{ success, statusCode, statusText, headers, body }`. With
`fail-on-error: false`, a network failure or fetch deadline returns
`success: false`, `statusCode: 0` and `body: null` without an activity retry.
A write may already have reached the server. Read back the resource before
retrying. Cancellation propagates. Invalid or blocked requests and response
limits still fail the block.

`ledger-once` checks [the ledger](../ledger.md) before preparing the HTTP request
and uses an atomic append immediately before sending. Keep the scope, key
and payload stable for the same business operation. A new entry permits the
send. Reusing the entry returns status 0 with
`skippedReason: ledger-intent-exists` and `body: null`, even when `fail-on-error`
is true. Reconcile the operation with the upstream service from that result.
The entry can exist even if the worker stopped before sending. Ledger errors
stop the activity before the write. This option requires `POST` or `PATCH` without
pagination and disables the automatic credential refresh and resend on 401.

In `auto`, the
normalized `application/json` and `application/*+json` types parse as JSON.
`text/*`, XML (including `application/*+xml`), JavaScript, form-urlencoded,
GraphQL and SQL decode as UTF-8 text. Other types, including missing or unknown
MIME, persist as inbox attachments inside the activity, unlinked unless
`attach-to` names a message. Their result
adds `bodyType: attachment` and `body: { attachmentId, filename, mimeType, size,
sha256 }`; document bytes and signed URLs never enter workflow state. A caller
expecting text from an unlabelled server must set `response-type: text`.
Bodyless 204/205/304 replies have `body: null`, as does an empty `auto` success
outside JSON and text; an empty success with `response-type: attachment` is an
error. Non-2xx binary replies have no file or body excerpt. Pagination accepts
only `auto` or `json`, and rejects binary pages before uploading anything.

With `redirect: manual` and `fail-on-error: false`, a redirect returns its
status and `headers.location`. A subsequent HTTP block is a new gated request;
credentials are never carried automatically to the next origin. Host allowlists,
hop limits and provider parsing belong in the calling workflow.

- **URLs pass an SSRF gate**: no localhost, private ranges or cloud
  metadata hosts, checked again at socket open.
- **Response limits.** Bodies are capped (`WORKFLOW_HTTP_MAX_RESPONSE_BYTES`,
  8 MiB default; `WORKFLOW_ATTACHMENT_MAX_BYTES` per `files` download). Over
  the cap fails non-retryably as `HTTP_RESPONSE_TOO_LARGE`. See the engine
  activities README's response limits.

```yaml
- id: upload
  type: http
  with:
    method: POST
    url: https://api.example.com/uploads
    body-type: form-data
    body: { LinkedId: '${ctx.params.propertyId}' } # scalars → string parts
    files:
      - name: FileToUpload
        file-name: report.pdf
        url: 'attachment:${ctx.params.attachmentId}'
        type: application/pdf
  out: uploaded
```

## Pagination

Cursor-token paging: each response carries a cursor the next request sends
back as a query param. The engine runs **one activity per page**, so a
retry repeats one page, not the walk.

```yaml
pagination:
  style: token # only style
  items: items # dot-path into body — array merged across pages
  cursor: meta.nextToken # dot-path into body — stops when null/undefined
  cursor-param: nextToken # query param carrying the cursor
  max-pages: 100 # default 100
```

The output adds `pagination: { pagesFetched, totalItems, completed,
stopReason }`; `body` is the last page's with `items` replaced by the merged
array. `completed: false` with `stopReason: max-pages` means more may remain.
A failed page (under `fail-on-error: false`) stops the walk and is returned
with partial metadata.

For `GET` with explicit `response-type: attachment`, `url` also accepts the
file-source format `attachment:<id>`, resolved through the authenticated
backend. The `pdf:<URL>` source is deprecated: render with
[`pdf-render`](../yaml.md#pdf-render) and pass its `attachment:<id>`. The result is a stored attachment with its byte digest, just like an HTTP
attachment response. These sources accept neither query parameters nor
pagination. Authored HTTP headers are not forwarded to the resolved storage
URL. Ordinary HTTP URLs retain their normal request and response behaviour.

## Output

`{ success, statusCode, statusText, headers, body }`. `body` is parsed JSON when the response says it is JSON, otherwise text. With `pagination`, also `pagination: { pagesFetched, totalItems, completed, stopReason }`, and `body` is the last page with its items replaced by all pages' items. `null` when an operator suppresses a `confirm`.

## On failure

5xx, 408, 429 and network errors are retried (5 attempts, backing off to 30 s); other 4xx fail at once. `fail-on-error: false` turns only a non-2xx answer into `success: false`: a blocked address (`HTTP_URL_BLOCKED`), a body over 8 MiB (`HTTP_RESPONSE_TOO_LARGE`), a network error or unparseable JSON still fail the block. `method` must be uppercase.

## Fields accepted by the engine

Generated from the engine schema. The common fields `id`, `type`, `label`, `out` and `if` are in [the index](README.md). A `string` alternative on a structured field is a whole `${...}` expression that resolves to that structure.

`with` fields:

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `method` | "GET" \| "POST" \| "PUT" \| "PATCH" \| "DELETE" \| string | no |  |
| `url` | string | yes |  |
| `headers` | object \| string | no |  |
| `query` | object \| string | no |  |
| `body` | any | no |  |
| `body-type` | "json" \| "form-data" \| string | no |  |
| `response-type` | "auto" \| "text" \| "json" \| "attachment" \| string | no |  |
| `attach-to` | string | no |  |
| `redirect` | "error" \| "manual" \| string | no |  |
| `files` | object[] \| string | no |  |
| `fail-on-error` | boolean \| string | no |  |
| `retry-max-attempts` | integer \| string | no |  |
| `ledger-once` | object | no |  |
| `pagination` | object \| string | no |  |
| `confirm` | boolean \| string | no |  |


## Used in

[01-http-basics](../../templates/01-http-basics/README.md), [02-http-sync](../../templates/02-http-sync/README.md), [04-sca-follow-up-escalation](../../templates/04-sca-follow-up-escalation/README.md), [05-record-request](../../templates/05-record-request/README.md), [06-scheduled-sweep](../../templates/06-scheduled-sweep/README.md), [07-connector-actions](../../templates/07-connector-actions/README.md), [09-document-intake](../../templates/09-document-intake/README.md), [11-oauth-client-credentials](../../templates/11-oauth-client-credentials/README.md)
