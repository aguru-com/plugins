# PDFMonkey

Generate PDF documents from templates and JSON data.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pdfmonkey'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your PDFMonkey secret API key. In PDFMonkey, open [My Account](https://dashboard.pdfmonkey.io/account) and copy the API Secret Key.

## Actions

### `generateDocument`

**Generate Document.** Generates a PDF document in PDFMonkey from a template picked in a dropdown and a JSON payload, with optional meta, file name and draft or pending status; can wait for the finished file. Each call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_template_id` | string | yes |  | Template ID. A value the product loads from the provider, such as an id; write the value itself. |
| `payload` | JSON | yes |  | Payload. Data to use for the Document generation. |
| `meta` | JSON | no |  | Meta. Meta-Data to attach to the Document. |
| `fileName` | string | no |  | Custom File Name. |
| `status` | string | no | `"draft"` | Document Status. Draft only saves the document; Pending generates the file right away. One of `"draft"`, `"pending"`. |
| `wait_for_completion` | boolean | no | `false` | Wait for Completion. Generate now and wait (up to 7 minutes) until the file is ready, so the output has the download URL. Overrides Document Status. |

Output fields:

- `document.id`: Document ID
- `document.status`: Status
- `document.filename`: File Name
- `document.download_url`: Download URL (url)
- `document.public_share_link`: Public Share Link (url)
- `document.preview_url`: Preview URL (url)
- `document.failure_cause`: Failure Cause
- `document.output_type`: Output Type
- `document.document_template_id`: Template ID
- `document.document_template_identifier`: Template Name
- `document.meta`: Meta (JSON)
- `document.app_id`: Workspace ID
- `document.created_at`: Created At (datetime)
- `document.updated_at`: Updated At (datetime)

### `generate_document_ai`

**Generate Document (AI).** Generates a PDF (or image) in PDFMonkey from a template ID and a JSON payload, with optional meta and file name. By default it waits up to 4 minutes and returns the finished document with status "success" and its download URL (valid 1 hour). If it is still "pending" or "generating" after 4 minutes, it returns the document ID with that status instead of failing: call Get Document (AI) with that ID later rather than generating again; set wait_for_completion=false to only queue it and poll Get Document (AI). Get the template ID from List Templates and the expected payload fields from Get Template. Every call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_id` | string | yes |  | Template ID. The template ID (a UUID). Use List Templates to find it. |
| `payload` | JSON | yes |  | Payload. The data merged into the template, as a JSON object, e.g. {"clientName": "Jane Doe", "total": 120}. |
| `meta` | JSON | no |  | Meta. Optional metadata to keep with the document, as a JSON object. It is returned with the document and in triggers. |
| `file_name` | string | no |  | Custom File Name. Name of the generated file, e.g. "Invoice 2026-001.pdf". Stored as the _filename meta key. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 4 minutes for the file and return its download URL; if it is not ready by then, return the document ID and current status. |

Output fields:

- `id`: Document ID
- `status`: Status
- `filename`: File Name
- `download_url`: Download URL (url)
- `public_share_link`: Public Share Link (url)
- `preview_url`: Preview URL (url)
- `failure_cause`: Failure Cause
- `output_type`: Output Type
- `document_template_id`: Template ID
- `document_template_identifier`: Template Name
- `meta`: Meta (JSON)
- `app_id`: Workspace ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `findDocument`

**Find Document.** Gets a PDFMonkey document picked in a dropdown, with its status, payload, generation logs and download URL. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `document.id`: Document ID
- `document.status`: Status
- `document.filename`: File Name
- `document.download_url`: Download URL (url)
- `document.public_share_link`: Public Share Link (url)
- `document.preview_url`: Preview URL (url)
- `document.failure_cause`: Failure Cause
- `document.output_type`: Output Type
- `document.document_template_id`: Template ID
- `document.meta`: Meta (JSON)
- `document.app_id`: Workspace ID
- `document.created_at`: Created At (datetime)
- `document.updated_at`: Updated At (datetime)
- `document.payload`: Payload (JSON)
- `document.generation_logs`: Generation Logs
- `document.generation_logs[].type`: Type
- `document.generation_logs[].message`: Message
- `document.generation_logs[].timestamp`: Time

### `get_document_ai`

**Get Document (AI).** Gets one PDFMonkey document by document ID: status (draft, pending, generating, success, failure), failure cause, file name, template, meta and a download URL valid for 1 hour once status is "success". Use it to check whether generation finished. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The document ID (a UUID), e.g. from Generate Document or List Documents. |

Output fields:

- `id`: Document ID
- `status`: Status
- `filename`: File Name
- `download_url`: Download URL (url)
- `public_share_link`: Public Share Link (url)
- `preview_url`: Preview URL (url)
- `failure_cause`: Failure Cause
- `output_type`: Output Type
- `document_template_id`: Template ID
- `document_template_identifier`: Template Name
- `meta`: Meta (JSON)
- `app_id`: Workspace ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `list_documents`

**List Documents.** Lists PDFMonkey documents one page (up to 24) at a time, optionally filtered by template ID, status (draft, pending, generating, success, failure), a file name search or an updated-since date. Returns has_more; ask for the next page to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_id` | string | no |  | Template ID. Only documents made from this template. Use List Templates to find the ID. |
| `status` | string | no |  | Status. One of `"draft"`, `"pending"`, `"generating"`, `"success"`, `"failure"`. |
| `search` | string | no |  | Search. A document ID (exact match) or part of a file name. |
| `updated_since` | ISO date-time string | no |  | Updated Since. Only documents updated after this date and time. |
| `page` | number | no | `1` | Page. Page number, starting at 1. Each page has up to 24 documents. |

Output fields:

- `documents`: Documents
- `documents[].id`: Document ID
- `documents[].status`: Status
- `documents[].filename`: File Name
- `documents[].download_url`: Download URL (url)
- `documents[].public_share_link`: Public Share Link (url)
- `documents[].preview_url`: Preview URL (url)
- `documents[].failure_cause`: Failure Cause
- `documents[].output_type`: Output Type
- `documents[].document_template_id`: Template ID
- `documents[].document_template_identifier`: Template Name
- `documents[].meta`: Meta (JSON)
- `documents[].app_id`: Workspace ID
- `documents[].created_at`: Created At (datetime)
- `documents[].updated_at`: Updated At (datetime)
- `page`: Page (number)
- `total_pages`: Total Pages (number)
- `has_more`: Has More (boolean)

### `update_document`

**Update Document.** Updates a PDFMonkey document by document ID: replaces its payload and/or meta, sets a new file name or template, and with generate=true queues it for (re)generation. Fields left empty are not changed; a new file name keeps the other meta keys. Use Get Document afterwards to see when generation finished. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The document ID (a UUID), e.g. from Generate Document or List Documents. |
| `template_id` | string | no |  | Template ID. Switch the document to another template. Leave empty to keep the current one. |
| `payload` | JSON | no |  | Payload. New data for the document, as a JSON object. Replaces the whole payload. Leave empty to keep it. |
| `meta` | JSON | no |  | Meta. New metadata, as a JSON object. Replaces all meta keys. Leave empty to keep it. |
| `file_name` | string | no |  | Custom File Name. Name of the generated file, e.g. "Invoice 2026-001.pdf". Stored as the _filename meta key. |
| `generate` | boolean | no | `false` | Generate Now. Queue the document for generation after the update (sets its status to pending). |

Output fields:

- `id`: Document ID
- `status`: Status
- `filename`: File Name
- `download_url`: Download URL (url)
- `public_share_link`: Public Share Link (url)
- `preview_url`: Preview URL (url)
- `failure_cause`: Failure Cause
- `output_type`: Output Type
- `document_template_id`: Template ID
- `document_template_identifier`: Template Name
- `meta`: Meta (JSON)
- `app_id`: Workspace ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `download_document`

**Download Document.** Downloads the generated PDF (or image) of a PDFMonkey document by document ID and returns it as a file. The document must have status "success"; otherwise it fails and says the current status. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The document ID (a UUID), e.g. from Generate Document or List Documents. |
| `file_name` | string | no |  | File Name. Name for the downloaded file. Defaults to the document file name. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)
- `content_type`: Content Type
- `document_id`: Document ID
- `document_template_id`: Template ID
- `document_template_identifier`: Template Name
- `status`: Status

### `deleteDocument`

**Delete Document.** Permanently deletes a PDFMonkey document picked in a dropdown, together with its file. Irreversible; a second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Status
- `message`: Message
- `document_id`: Document ID

### `delete_document_ai`

**Delete Document (AI).** Permanently deletes a PDFMonkey document and its generated file by document ID. Irreversible. A second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The document ID (a UUID), e.g. from Generate Document or List Documents. |

Output fields:

- `success`: Deleted (boolean)
- `document_id`: Document ID

### `list_templates`

**List Templates.** Lists the PDFMonkey templates of every workspace the API key can access (or of one workspace ID) with its ID, name, output type (pdf or image) and folder. Use it to find the template ID needed by Generate Document or Get Template. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspace_id` | string | no |  | Workspace ID. Only templates of this workspace. Leave empty to list the templates of every workspace you can access. |

Output fields:

- `templates`: Templates
- `templates[].id`: Template ID
- `templates[].identifier`: Name
- `templates[].output_type`: Output Type
- `templates[].edition_mode`: Edition Mode
- `templates[].template_folder_id`: Folder ID
- `templates[].app_id`: Workspace ID
- `templates[].created_at`: Created At (datetime)
- `templates[].updated_at`: Updated At (datetime)
- `templates[].template_folder_identifier`: Folder Name
- `templates[].pdf_engine_name`: PDF Engine
- `templates[].is_draft`: Has Unpublished Changes (boolean)
- `truncated`: Truncated (boolean)

### `get_template`

**Get Template.** Gets one PDFMonkey template by template ID, including its published HTML/Liquid body and its sample (test) data. Read the sample data to learn which payload fields Generate Document expects. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_id` | string | yes |  | Template ID. The template ID (a UUID). Use List Templates to find it. |

Output fields:

- `id`: Template ID
- `identifier`: Name
- `output_type`: Output Type
- `edition_mode`: Edition Mode
- `template_folder_id`: Folder ID
- `app_id`: Workspace ID
- `pdf_engine_id`: PDF Engine ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `body_draft`: Draft Body (HTML/Liquid) (html)
- `sample_data`: Sample Data (JSON)
- `body`: Body (HTML/Liquid) (html)
- `scss_style`: Styles
- `ttl`: Retention (Seconds) (number)
- `preview_url`: Preview URL (url)

### `get_current_user`

**Get Account Info.** Gets the connected PDFMonkey account: name, email, plan, billing interval and available_documents (documents it can still generate in the current period). Use it before a large batch to check the remaining quota. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `company_name`: Company
- `current_plan`: Plan
- `current_plan_interval`: Billing Interval
- `available_documents`: Available Documents (number)
- `paying_customer`: Paying Customer (boolean)
- `share_links`: Share Links Enabled (boolean)
- `trial_ends_on`: Trial Ends On (date)
- `lang`: Language
- `created_at`: Created At (datetime)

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
