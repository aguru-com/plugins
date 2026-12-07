# Knack

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-knack'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API Key. Your Knack API Key available in the Settings section of the Builder. |
| `applicationId` | string | yes |  | Application ID. Your Application ID available in the Settings section of the Builder. |

## Actions

### `create_record`

**Create Record.** Creates a new record into a specified object/table. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object` | string | yes |  | Object. A value the product loads from the provider, such as an id; write the value itself. |
| `recordFields` | object | yes |  | Record Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Record ID

### `delete_record`

**Delete Record.** Permanently deletes a single record from a Knack object (table), identified by its record ID. Use when removing a known row. A record ID that does not exist returns a not-found error with the Knack message. Returns delete and deleted (both true) and the record ID. Not idempotent: the record is removed on the first successful call and repeating it fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object` | string | yes |  | Object. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. The ID of the record to delete. |

Output fields:

- `delete`: Delete (boolean)
- `deleted`: Deleted (boolean)
- `id`: Record ID

### `find_record`

**Find Record.** Finds a single record using field value. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object` | string | yes |  | Object. A value the product loads from the provider, such as an id; write the value itself. |
| `fieldId` | string | yes |  | Field ID. Field to find the record by. A value the product loads from the provider, such as an id; write the value itself. |
| `fieldValue` | string | yes |  | Field Value. The value to search for in the specified field. |

Output fields:

- `found`: Found (boolean)
- `record`: Record
- `record.id`: Record ID
- `message`: Message

### `update_record`

**Update Record.** Updates an existing record. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object` | string | yes |  | Object. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. The ID of the record to update. |
| `recordFields` | object | yes |  | Record Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Record ID

### `list_objects`

**List Objects (Agent).** Lists every object (table) in the connected Knack app with its key (e.g. "object_1") and name. Call this first to resolve an object key for the other Knack tools. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `objects`: Objects
- `objects[].key`: Object Key
- `objects[].name`: Object Name

### `get_object_fields`

**Get Object Fields (Agent).** Returns the fields of one Knack object: field key (e.g. "field_12"), name, type, whether it is required or unique, and the allowed options for multiple-choice fields. Use it to map human field names to the field keys that Search, Create and Update Record (Agent) expect. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object_key` | string | yes |  | Object Key. Knack object key such as object_1, from List Objects (Agent). |

Output fields:

- `object_key`: Object Key
- `name`: Object Name
- `fields`: Fields
- `fields[].key`: Field Key
- `fields[].name`: Field Name
- `fields[].type`: Field Type
- `fields[].required`: Required (boolean)
- `fields[].unique`: Unique (boolean)
- `fields[].options`: Options

### `search_records`

**Search Records (Agent).** Searches a Knack object with filter rules and returns one page of records (ID plus field values keyed by "field_N" and "field_N_raw") with total counts. Each rule is {"field":"field_N","operator":"is","value":"..."}; operators include "is", "is not", "contains", "does not contain", "starts with", "ends with", "is blank", "is not blank", "higher than", "lower than", "is before", "is after". Get field keys from Get Object Fields (Agent). Leave rules empty to list records. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object_key` | string | yes |  | Object Key. Knack object key such as object_1, from List Objects (Agent). |
| `match` | string | no |  | Match. Whether a record must match all rules ("and") or any rule ("or"). One of `"and"`, `"or"`. |
| `rules` | JSON | no |  | Filter Rules. JSON array of {"field", "operator", "value"} rule objects. |
| `sort_field` | string | no |  | Sort Field. Field key to sort by, e.g. "field_1". |
| `sort_order` | string | no |  | Sort Order. One of `"asc"`, `"desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |
| `rows_per_page` | number | no |  | Rows Per Page. Records per page, 1 to 1000. Defaults to 25. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `records[].fields`: Fields (an object whose keys vary)
- `total_records`: Total Records (number)
- `total_pages`: Total Pages (number)
- `current_page`: Current Page (number)

### `get_record`

**Get Record (Agent).** Fetches one record from a Knack object by its record ID. Returns the ID and the field values keyed by field key: "field_N" is the formatted value and "field_N_raw" the structured value. Use Get Object Fields (Agent) to translate keys to names. A missing ID returns a not-found error. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object_key` | string | yes |  | Object Key. Knack object key such as object_1, from List Objects (Agent). |
| `record_id` | string | yes |  | Record ID. The 24-character record ID, e.g. from Search Records (Agent). |

Output fields:

- `id`: Record ID
- `fields`: Fields (an object whose keys vary)

### `create_record_ai`

**Create Record (Agent).** Creates a new record in a Knack object. Pass field values as a JSON object keyed by field key (e.g. {"field_1": "Jane", "field_3": 42}); get keys and allowed options from Get Object Fields (Agent). Multiple-choice takes the option text, yes/no takes true/false, connection fields take an array of record IDs, name fields take {"first","last"}, email fields take {"email"}. Knack accepts any value for a choice field without validating it, so use values from the options returned by Get Object Fields (Agent). Returns the new record ID and stored values. Not idempotent: each call inserts another record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object_key` | string | yes |  | Object Key. Knack object key such as object_1, from List Objects (Agent). |
| `fields` | JSON | yes |  | Fields. JSON object keyed by Knack field key, e.g. {"field_1": "Jane"}. |

Output fields:

- `id`: Record ID
- `fields`: Fields (an object whose keys vary)

### `update_record_ai`

**Update Record (Agent).** Updates an existing Knack record by ID. Send only the fields to change as a JSON object keyed by field key (e.g. {"field_2": "Active"}); fields not sent are left unchanged. Value formats match Create Record (Agent). Knack accepts any value for a choice field without validating it, so use values from the options returned by Get Object Fields (Agent). A missing record ID returns a not-found error. Idempotent: sending the same values again yields the same record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `object_key` | string | yes |  | Object Key. Knack object key such as object_1, from List Objects (Agent). |
| `record_id` | string | yes |  | Record ID. The 24-character ID of the record to update. |
| `fields` | JSON | yes |  | Fields. JSON object of the fields to change, keyed by Knack field key. |

Output fields:

- `id`: Record ID
- `fields`: Fields (an object whose keys vary)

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
