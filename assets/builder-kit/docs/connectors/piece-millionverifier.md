# MillionVerifier

MillionVerifier is an email verifier service and API

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-millionverifier'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: MillionVerifier API Key

> API Key for MillionVerifier.
>
> API key you can find on this page: https://app.millionverifier.com/api
>
> **Test API key for development:** `API_KEY_FOR_TEST`. This API key will return random results.

## Actions

### `verifyEmail`

**Verify Email.** Validates a single email address against the MillionVerifier real-time API, returning its deliverability status (e.g. deliverable, undeliverable, risky). Use to check whether an email is valid and safe to send to before adding it to a list or sending mail. Requires one email address; the call is read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email Address. The email address to verify. |
| `timeout` | number | no | `10` | Timeout. Timeout in seconds (default: 10) |

Output fields:

- `email`: Email (email)
- `result`: Result
- `subresult`: Sub-Result
- `quality`: Quality
- `resultcode`: Result Code (number)
- `free`: Free Email Provider (boolean)
- `role`: Role Address (boolean)
- `didyoumean`: Did You Mean
- `credits`: Credits Remaining (number)
- `error`: Error

### `millionverifier_verify_email`

**Verify Email.** Verifies a single email address in real time and returns its result (ok, catch_all, unknown, disposable, invalid), quality and whether it is a free or role address. Spends one credit per call. For many addresses use Upload Emails for Bulk Verification instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address to verify, e.g. "jane@example.com". |
| `timeout` | number | no |  | Timeout. Seconds to wait for the recipient mail server, between 2 and 60. Defaults to 20. |

Output fields:

- `email`: Email (email)
- `result`: Result
- `subresult`: Sub-Result
- `quality`: Quality
- `resultcode`: Result Code (number)
- `free`: Free Email Provider (boolean)
- `role`: Role Address (boolean)
- `didyoumean`: Did You Mean
- `credits`: Credits Remaining (number)
- `executiontime`: Execution Time (Seconds) (number)
- `livemode`: Live Mode (boolean)
- `error`: Error

### `millionverifier_get_credits`

**Get Credits.** Returns the account's remaining verification credits. Check it before Upload Emails for Bulk Verification, which spends one credit per unique email. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `credits`: Credits Remaining (number)
- `bulk_credits`: Bulk Credits Remaining (number)
- `renewing_credits`: Renewing Credits (number)
- `plan`: Plan (number)

### `millionverifier_upload_file`

**Upload Emails for Bulk Verification.** Uploads a list of email addresses as one file and starts bulk verification, returning the file_id and its status. Spends one credit per unique email; check Get Credits first. Verification runs in the background: poll Get Bulk File until status is "finished", then use Download Bulk Report. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emails` | array | yes |  | Emails. The email addresses to verify, one per item. |
| `fileName` | string | no |  | File Name. Name for the uploaded file, shown in MillionVerifier and usable with List Bulk Files. Defaults to "emails.txt". |

Output fields:

- `file_id`: File ID
- `file_name`: File Name
- `status`: Status
- `percent`: Percent Complete (number)
- `total_rows`: Total Rows (number)
- `unique_emails`: Unique Emails (number)
- `verified`: Verified (number)
- `unverified`: Unverified (number)
- `ok`: Good (number)
- `catch_all`: Catch-All (number)
- `disposable`: Disposable (number)
- `invalid`: Invalid (number)
- `unknown`: Unknown (number)
- `reverify`: Re-verify (number)
- `credit`: Credits Used (number)
- `estimated_time_sec`: Estimated Time Left (Seconds) (number)
- `createdate`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `error`: Error

### `millionverifier_get_file`

**Get Bulk File.** Returns one bulk verification file: its status, percent done and counts per result. Call it to poll an upload until status is "finished", then use Download Bulk Report. Reads the status once; it does not wait. Deleted files are still returned here; List Bulk Files leaves them out. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. ID of a bulk file, e.g. "32502003". Upload Emails for Bulk Verification and List Bulk Files return it as file_id. |

Output fields:

- `file_id`: File ID
- `file_name`: File Name
- `status`: Status
- `percent`: Percent Complete (number)
- `total_rows`: Total Rows (number)
- `unique_emails`: Unique Emails (number)
- `verified`: Verified (number)
- `unverified`: Unverified (number)
- `ok`: Good (number)
- `catch_all`: Catch-All (number)
- `disposable`: Disposable (number)
- `invalid`: Invalid (number)
- `unknown`: Unknown (number)
- `reverify`: Re-verify (number)
- `credit`: Credits Used (number)
- `estimated_time_sec`: Estimated Time Left (Seconds) (number)
- `createdate`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `error`: Error

### `millionverifier_list_files`

**List Bulk Files.** Lists bulk verification files with their status and result counts, one page at a time (up to 50). Filter by file IDs, name, status, dates or progress; page with offset. Use it to find a file_id for Get Bulk File, Download Bulk Report, Stop Bulk File or Delete Bulk File. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Files per page, 1 to 50. Defaults to 50. |
| `offset` | number | no |  | Offset. Number of files to skip, for paging. Defaults to 0. |
| `fileIds` | array | no |  | File IDs. Only these file IDs, e.g. ["32502003"]. |
| `name` | string | no |  | Name. Only files whose name contains this text. |
| `statuses` | array | no |  | Statuses. Only files in these states: in_progress, error, finished, canceled, paused, in_queue_to_start. One of `"in_progress"`, `"error"`, `"finished"`, `"canceled"`, `"paused"`, `"in_queue_to_start"`. |
| `createdFrom` | string | no |  | Created From. Only files created after this time, format "yyyy-MM-dd HH:mm:ss" (UTC), e.g. "2026-01-01 00:00:00". |
| `createdTo` | string | no |  | Created To. Only files created before this time, format "yyyy-MM-dd HH:mm:ss". |
| `updatedFrom` | string | no |  | Updated From. Only files updated after this time, format "yyyy-MM-dd HH:mm:ss". |
| `updatedTo` | string | no |  | Updated To. Only files updated before this time, format "yyyy-MM-dd HH:mm:ss". |
| `percentFrom` | number | no |  | Percent From. Only files at least this percent done (0-100). |
| `percentTo` | number | no |  | Percent To. Only files at most this percent done (0-100). |
| `hasError` | string | no |  | Has Error. Only files that failed ("true") or did not fail ("false"). Leave empty for both. One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `files[].file_id`: File ID
- `files[].file_name`: File Name
- `files[].status`: Status
- `files[].percent`: Percent Complete (number)
- `files[].total_rows`: Total Rows (number)
- `files[].unique_emails`: Unique Emails (number)
- `files[].verified`: Verified (number)
- `files[].unverified`: Unverified (number)
- `files[].ok`: Good (number)
- `files[].catch_all`: Catch-All (number)
- `files[].disposable`: Disposable (number)
- `files[].invalid`: Invalid (number)
- `files[].unknown`: Unknown (number)
- `files[].reverify`: Re-verify (number)
- `files[].credit`: Credits Used (number)
- `files[].estimated_time_sec`: Estimated Time Left (Seconds) (number)
- `files[].createdate`: Created At (datetime)
- `files[].updated_at`: Updated At (datetime)
- `files[].error`: Error
- `total`: Total Matching Files (number)

### `millionverifier_download_report`

**Download Bulk Report.** Downloads the verification results of a bulk file as rows, one per email, filtered by result. Use it once Get Bulk File reports status "finished" (or after Stop Bulk File). Statuses, Free and Role apply only with filter "custom". Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. ID of a bulk file, e.g. "32502003". Upload Emails for Bulk Verification and List Bulk Files return it as file_id. |
| `filter` | string | yes |  | Filter. Which results to include: ok, ok_and_catch_all, unknown, invalid, all, custom. "custom" uses Statuses, Free and Role. One of `"ok"`, `"ok_and_catch_all"`, `"unknown"`, `"invalid"`, `"all"`, `"custom"`. |
| `statuses` | array | no |  | Statuses. With filter "custom" only: results to include, from ok, catch_all, unknown, invalid, disposable. Empty includes all. One of `"ok"`, `"catch_all"`, `"unknown"`, `"invalid"`, `"disposable"`. |
| `free` | string | no |  | Free. With filter "custom" only: "true" for free-provider emails only, "false" to exclude them. Empty includes both. One of `"true"`, `"false"`. |
| `role` | string | no |  | Role. With filter "custom" only: "true" for role emails (info@, sales@) only, "false" to exclude them. Empty includes both. One of `"true"`, `"false"`. |

Output fields:

- `rows`: Rows
- `rows[].email`: Email (email)
- `rows[].result`: Result
- `rows[].quality`: Quality
- `rows[].free`: Free Email Provider
- `rows[].role`: Role Address
- `count`: Row Count (number)

### `millionverifier_stop_file`

**Stop Bulk File.** Cancels a bulk verification file that is still in progress; it cannot be resumed. Results for emails already verified can be fetched with Download Bulk Report a few seconds later. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. ID of a bulk file, e.g. "32502003". Upload Emails for Bulk Verification and List Bulk Files return it as file_id. |

Output fields:

- `result`: Result

### `millionverifier_delete_file`

**Delete Bulk File.** Permanently deletes a bulk verification file and its results; this cannot be undone. Download Bulk Report first if the results are still needed. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. ID of a bulk file, e.g. "32502003". Upload Emails for Bulk Verification and List Bulk Files return it as file_id. |

Output fields:

- `result`: Result

### `custom_api_call`

**Custom API Call.** Make a custom API call to a specific endpoint. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | object | yes |  | . An object whose fields depend on other inputs; the product shows them. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Appended to the URL as ?key=value. |
| `body_type` | string | no | `"none"` | Body Type. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `response_is_binary` | boolean | no | `false` | Response is Binary. Enable for files like PDFs, images, etc. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `followRedirects` | boolean | no | `false` | Follow redirects. Follow 3xx redirects instead of returning them as the response. |
