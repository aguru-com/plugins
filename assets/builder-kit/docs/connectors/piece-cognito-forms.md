# Cognito Forms

Online form builder for collecting and managing submissions.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-cognito-forms'
```

Categories: PRODUCTIVITY, FORMS_AND_SURVEYS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> 1. Sign in to Cognito Forms as an organization owner or admin.
> 2. Click your organization's name in the top left corner, then click **Settings**.
> 3. Open **Integrations** and click **+ New API Key**.
> 4. Give the key the scopes you need (**Read** to look up forms and entries, **Write** to create or update entries, **Delete** to delete entries) and access to the forms you want to use.
> 5. Copy the key and paste it here. Cognito Forms only shows it once.
>
> The Cognito Forms API needs a paid plan.

## Actions

### `create_entry`

**Create Entry.** Creates a new entry (form submission) in a Cognito Forms form using fields picked from the form. Not idempotent: each call creates a separate entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form. Pick the form. Only forms the API key has access to are listed. A value the product loads from the provider, such as an id; write the value itself. |
| `entryData` | object | yes |  | Fields. An object whose fields depend on other inputs; the product shows them. |

### `update_entry`

**Update Entry.** Updates an existing Cognito Forms entry by entry ID with the fields filled in; empty fields are left unchanged. Idempotent: repeating with the same values leaves the entry in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form. Pick the form. Only forms the API key has access to are listed. A value the product loads from the provider, such as an id; write the value itself. |
| `entryId` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). You can map it from a trigger or a "Create Entry" step. |
| `entryData` | object | yes |  | Fields. An object whose fields depend on other inputs; the product shows them. |

### `delete_entry`

**Delete Entry.** Permanently deletes one Cognito Forms entry by form and entry ID. Idempotent: deleting an entry that no longer exists succeeds with already_deleted true. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form. Pick the form. Only forms the API key has access to are listed. A value the product loads from the provider, such as an id; write the value itself. |
| `entryId` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12) of the entry to delete. |

Output fields:

- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)
- `form_id`: Form ID
- `entry_id`: Entry ID

### `get_entry`

**Get Entry.** Retrieves one Cognito Forms entry by form and entry ID. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form. Pick the form. Only forms the API key has access to are listed. A value the product loads from the provider, such as an id; write the value itself. |
| `entryId` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). |

### `create_entry_ai`

**Create Entry (by Form ID).** Creates a new entry (submission) in a Cognito Forms form. Call "Get Form Schema" first to learn the field names and types, then pass the values as a JSON object keyed by field name; complex fields (Name, Address, choice lists, tables) take nested objects or arrays. Not idempotent: every call creates another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `fields` | JSON | yes |  | Fields. Field values keyed by field name, for example {"Name": {"First": "Ada", "Last": "Lovelace"}, "Email": "ada@example.com"}. |

Output fields:

- `entry_id`: Entry ID
- `entry_number`: Entry Number (number)
- `status`: Status
- `version`: Version (number)
- `date_created`: Date Created (datetime)
- `date_submitted`: Date Submitted (datetime)
- `date_updated`: Date Updated (datetime)
- `admin_link`: Admin Link (url)
- `public_link`: Public Link (url)
- `internal_link`: Internal Link (url)
- `form_id`: Form ID
- `form_name`: Form Name
- `fields`: Fields

### `update_entry_ai`

**Update Entry (by IDs).** Updates an existing Cognito Forms entry. Only the fields in the JSON object change; send a field as null or "" to clear it. Use "Get Form Schema" for field names. Fails for entries with a paid order. Idempotent: the same values give the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `entry_id` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). |
| `fields` | JSON | yes |  | Fields. Field values to change, keyed by field name. Fields not listed keep their value; null or "" clears a field. |

Output fields:

- `entry_id`: Entry ID
- `entry_number`: Entry Number (number)
- `status`: Status
- `version`: Version (number)
- `date_created`: Date Created (datetime)
- `date_submitted`: Date Submitted (datetime)
- `date_updated`: Date Updated (datetime)
- `admin_link`: Admin Link (url)
- `public_link`: Public Link (url)
- `internal_link`: Internal Link (url)
- `form_id`: Form ID
- `form_name`: Form Name
- `fields`: Fields

### `get_entry_ai`

**Get Entry (by IDs).** Retrieves one Cognito Forms entry by form ID and entry number or ID, returning its status, dates, links and field values under "fields". Read-only and idempotent. There is no search; you need the entry ID (for example from a trigger). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `entry_id` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). |

Output fields:

- `entry_id`: Entry ID
- `entry_number`: Entry Number (number)
- `status`: Status
- `version`: Version (number)
- `date_created`: Date Created (datetime)
- `date_submitted`: Date Submitted (datetime)
- `date_updated`: Date Updated (datetime)
- `admin_link`: Admin Link (url)
- `public_link`: Public Link (url)
- `internal_link`: Internal Link (url)
- `form_id`: Form ID
- `form_name`: Form Name
- `fields`: Fields

### `delete_entry_ai`

**Delete Entry (by IDs).** Permanently deletes one Cognito Forms entry by form ID and entry number or ID. Cannot be undone. Idempotent: if the entry is already gone the call succeeds with already_deleted true. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `entry_id` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). |

Output fields:

- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)
- `form_id`: Form ID
- `entry_id`: Entry ID

### `list_forms`

**List Forms.** Lists all non-archived Cognito Forms forms the API key can access, with each form ID, name and internal name. Use it to find the form ID other actions need. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `count`: Count (number)
- `forms`: Forms
- `forms[].id`: Form ID
- `forms[].name`: Name
- `forms[].internal_name`: Internal Name

### `get_form_schema`

**Get Form Schema.** Returns the field list of one Cognito Forms form (name, type, required, read-only, allowed values) plus the raw JSON schema. Call it before creating or updating an entry to know the exact field names and value shapes. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |

Output fields:

- `form_id`: Form ID
- `field_count`: Field Count (number)
- `fields`: Fields
- `fields[].name`: Name
- `fields[].title`: Title
- `fields[].type`: Type
- `fields[].required`: Required (boolean)
- `fields[].read_only`: Read Only (boolean)
- `fields[].description`: Description
- `fields[].allowed_values`: Allowed Values
- `raw_schema`: Raw Schema

### `set_form_availability`

**Set Form Availability.** Sets when a Cognito Forms form's public link accepts entries: an optional start and end date-time plus the message shown outside that window. Omitting both dates makes the form available all the time. Replaces the previous availability settings. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `start` | ISO date-time string | no |  | Available From. When the form starts accepting entries. Empty means no start limit. |
| `end` | ISO date-time string | no |  | Available Until. When the form stops accepting entries. Leave empty for no end limit. |
| `message` | string | no |  | Not Available Message. Shown to people who open the form outside the availability window. |

Output fields:

- `form_id`: Form ID
- `availability_start`: Available From (datetime)
- `availability_end`: Available Until (datetime)
- `not_available_message`: Not Available Message

### `get_entry_document`

**Get Entry Document.** Generates the document for one Cognito Forms entry using a template number (1 is the form's first document template) and returns it as a file. Needs a plan with document templates. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `form_id` | string | yes |  | Form ID. The form ID or internal name, as returned by "List Forms". |
| `entry_id` | string | yes |  | Entry ID. The entry number (for example 12) or the full entry ID (for example 5-12). |
| `template_number` | number | yes | `1` | Template Number. The document template number (the first template is 1). |

Output fields:

- `file`: File (url)
- `file_id`: File ID
- `file_name`: File Name
- `content_type`: Content Type
- `size`: Size (filesize)
- `url`: Temporary Download Link (url)

### `download_file`

**Download File.** Downloads one file stored in Cognito Forms by its file ID: the "Id" of an item in an entry's File Upload field, the "Id" of a Signature field's PngFile or SvgFile (from Get Entry), or the file_id returned by Get Entry Document and returns it as a file. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_id` | string | yes |  | File ID. The "Id" of an uploaded file or a signature's PngFile from an entry. |

Output fields:

- `file`: File (url)
- `file_id`: File ID
- `file_name`: File Name
- `content_type`: Content Type
- `size`: Size (filesize)
- `url`: Temporary Download Link (url)

### `custom_api_call`

**Custom API Call.** Send any request to the Cognito Forms API (https://www.cognitoforms.com/api) with the connection key, for endpoints the other actions do not cover. Returns status, headers and body. Can change or delete data depending on the method and path. Needs authentication.

Kind: write, not safe to repeat.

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
