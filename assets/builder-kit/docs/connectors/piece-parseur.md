# Parseur

Parseur is a document/email parsing tool that extracts structured data from emails, attachments, PDFs, invoices, forms, etc. It supports dynamic templates and table fields, and delivers parsed output to integrations (e.g. via webhook or API). This integration enables reactive workflows based on new…

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-parseur'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Create a new API key in Account → API keys in the Parseur app: https://app.parseur.com/account/api-keys

## Actions

### `getParsedDocumentById`

**Get Parsed Document by ID.** Retrieves the parsed/structured data of a single Parseur document by its ID. Use to read back the extracted fields after a document has been processed. Requires the document ID (and the parser/mailbox it belongs to); read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parserId` | string | yes |  | Parser. Select the parser. A value the product loads from the provider, such as an id; write the value itself. |
| `documentId` | string | yes |  | Document. Select the document. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `attached_to`: Attached To
- `id`: ID (number)
- `uuid`: UUID
- `match_master_template`: Match Master Template (boolean)
- `name`: Name
- `ocr_ready_url`: OCR Ready URL (url)
- `original_document_url`: Original Document URL (url)
- `parser`: Mailbox ID (number)
- `processed`: Processed (datetime)
- `received`: Received (datetime)
- `sample_set`: Template Samples
- `status_source`: Status Source
- `status`: Status
- `template`: Template
- `credits_used`: Credits Used (number)
- `conventional_credits_used`: Conventional Credits Used (number)
- `ai_credits_used`: AI Credits Used (number)
- `is_ai_ready`: Is AI Ready (boolean)
- `is_identification_text_final`: Is Identification Text Final (boolean)
- `is_ocr_ready`: Is OCR Ready (boolean)
- `is_spreadsheet`: Is Spreadsheet (boolean)
- `progress`: Progress
- `is_processable`: Is Processable (boolean)
- `is_splittable`: Is Splittable (boolean)
- `is_split`: Is Split (boolean)
- `json_download_url`: JSON Download URL (url)
- `csv_download_url`: CSV Download URL (url)
- `xls_download_url`: Excel Download URL (url)
- `result`: Parsed Data (JSON)
- `content`: Content
- `next_id`: Next Document ID (number)
- `prev_id`: Previous Document ID (number)
- `ocr_page_set`: OCR Page Set
- `ocr_page_set[].image`: Image
- `ocr_page_set[].image.url`: URL (image)
- `ocr_page_set[].image.width`: Width (number)
- `ocr_page_set[].image.height`: Height (number)
- `ocr_page_set[].image.content_type`: Content Type
- `ocr_page_set[].position`: Position (number)
- `ocr_page_set[].included_in_range`: Included In Range (boolean)

### `createDocument`

**Create Document.** Submits a new email-style document to Parseur for parsing by sending its subject, sender/recipient addresses, and HTML or plain-text body. Use to push raw email content into a Parseur mailbox so it can be parsed against templates. Each call creates a separate document, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. The subject of the document/email. |
| `from` | string | yes |  | From. The sender email address. |
| `recipient` | string | yes |  | Recipient. The recipient email address. |
| `to` | string | no |  | To. The "To" email address. |
| `cc` | string | no |  | CC. The "CC" email address. |
| `bcc` | string | no |  | BCC. The "BCC" email address. |
| `body_html` | string | no |  | Body HTML. The HTML content of the document/email. |
| `body_plain` | string | no |  | Body Plain. The plain text content of the document/email. |
| `message_headers` | object | no |  | Message Headers. A JSON object representing the email headers (key-value pairs). |

Output fields:

- `message`: Message
- `DocumentID`: Document ID
- `DocumentIDs`: Document IDs

### `createDocumentFromFile`

**Create Document from File.** Uploads a file (e.g. PDF, image, attachment) into a specified Parseur parser/mailbox as a new document for parsing. Use when the source is a binary file rather than email content. Requires the target parser ID and the file; each upload creates a separate document, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parserId` | string | yes |  | Parser. Select the parser. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. Select the file to upload. Files are not supported; an action that needs one fails. |

Output fields:

- `message`: Message
- `attachments`: Uploaded Files
- `attachments[].name`: File Name
- `attachments[].DocumentID`: Document ID

### `reprocessDocument`

**Reprocess Document.** Re-runs Parseur parsing on an existing document by its ID, typically after a template change so the document is re-evaluated. Requires the document ID and its parser/mailbox. Each call re-triggers processing (and any downstream exports/webhooks), so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parserId` | string | yes |  | Parser. Select the parser. A value the product loads from the provider, such as an id; write the value itself. |
| `documentId` | string | yes |  | Document. Select the document. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `findDocument`

**Find Document.** Lists documents within a given Parseur parser/mailbox, optionally filtered by a case-insensitive name search term; with an empty search it returns all documents in that mailbox. Use to look up a document ID before fetching or reprocessing it. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parserId` | string | yes |  | Parser. Select the parser. A value the product loads from the provider, such as an id; write the value itself. |
| `search` | string | no |  | Search. The search term to filter documents by name. Case insensitive. If empty, all documents are returned. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Documents
- `results[].attached_to`: Attached To
- `results[].id`: ID (number)
- `results[].uuid`: UUID
- `results[].match_master_template`: Match Master Template (boolean)
- `results[].name`: Name
- `results[].ocr_ready_url`: OCR Ready URL (url)
- `results[].original_document_url`: Original Document URL (url)
- `results[].parser`: Mailbox ID (number)
- `results[].processed`: Processed (datetime)
- `results[].received`: Received (datetime)
- `results[].sample_set`: Template Samples
- `results[].status_source`: Status Source
- `results[].status`: Status
- `results[].template`: Template
- `results[].credits_used`: Credits Used (number)
- `results[].conventional_credits_used`: Conventional Credits Used (number)
- `results[].ai_credits_used`: AI Credits Used (number)
- `results[].is_ai_ready`: Is AI Ready (boolean)
- `results[].is_identification_text_final`: Is Identification Text Final (boolean)
- `results[].is_ocr_ready`: Is OCR Ready (boolean)
- `results[].is_spreadsheet`: Is Spreadsheet (boolean)
- `results[].progress`: Progress
- `results[].is_processable`: Is Processable (boolean)
- `results[].is_splittable`: Is Splittable (boolean)
- `results[].is_split`: Is Split (boolean)
- `results[].json_download_url`: JSON Download URL (url)
- `results[].csv_download_url`: CSV Download URL (url)
- `results[].xls_download_url`: Excel Download URL (url)

### `parseur_list_documents`

**List Documents.** Lists documents in one Parseur mailbox, newest first unless Ordering says otherwise, filtered by name, status or received date. Use it to find a document ID for Get Document, Reprocess Document, Skip Document, Copy Document or Delete Document. Set Include Result to "true" to also get each document's parsed data as a JSON string. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `search` | string | no |  | Search. Case-insensitive partial match on the document name. |
| `status` | string | no |  | Status. Only documents in this status. PARSEDOK = parsed, PARSEDKO = failed to parse, QUOTAEXC = out of credits, EXPORTKO = export failed. One of `"INCOMING"`, `"ANALYZING"`, `"PROGRESS"`, `"PARSEDOK"`, `"PARSEDKO"`, `"QUOTAEXC"`, `"SKIPPED"`, `"SPLIT"`, `"DELETED"`, `"EXPORTKO"`, `"TRANSKO"`, `"INVALID"`. |
| `receivedAfter` | string | no |  | Received After. Only documents received after this date, as yyyy-mm-dd. |
| `receivedBefore` | string | no |  | Received Before. Only documents received before this date, as yyyy-mm-dd. |
| `timezone` | string | no |  | Timezone. IANA timezone for the date filters, e.g. "Asia/Singapore". Defaults to UTC. |
| `ordering` | string | no |  | Ordering. Sort field; a leading "-" sorts descending. One of `"name"`, `"-name"`, `"created"`, `"-created"`, `"processed"`, `"-processed"`, `"status"`, `"-status"`. |
| `includeResult` | string | no |  | Include Result. "true" adds each document's parsed data as a JSON string in "result". Defaults to "false". One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response's "total" is the number of pages. |
| `limit` | number | no |  | Limit. Items per page (1-100). Defaults to 25. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Documents
- `results[].attached_to`: Attached To
- `results[].id`: ID (number)
- `results[].uuid`: UUID
- `results[].match_master_template`: Match Master Template (boolean)
- `results[].name`: Name
- `results[].ocr_ready_url`: OCR Ready URL (url)
- `results[].original_document_url`: Original Document URL (url)
- `results[].parser`: Mailbox ID (number)
- `results[].processed`: Processed (datetime)
- `results[].received`: Received (datetime)
- `results[].sample_set`: Template Samples
- `results[].status_source`: Status Source
- `results[].status`: Status
- `results[].template`: Template
- `results[].credits_used`: Credits Used (number)
- `results[].conventional_credits_used`: Conventional Credits Used (number)
- `results[].ai_credits_used`: AI Credits Used (number)
- `results[].is_ai_ready`: Is AI Ready (boolean)
- `results[].is_identification_text_final`: Is Identification Text Final (boolean)
- `results[].is_ocr_ready`: Is OCR Ready (boolean)
- `results[].is_spreadsheet`: Is Spreadsheet (boolean)
- `results[].progress`: Progress
- `results[].is_processable`: Is Processable (boolean)
- `results[].is_splittable`: Is Splittable (boolean)
- `results[].is_split`: Is Split (boolean)
- `results[].json_download_url`: JSON Download URL (url)
- `results[].csv_download_url`: CSV Download URL (url)
- `results[].xls_download_url`: Excel Download URL (url)
- `results[].result`: Parsed Data (JSON)

### `parseur_get_document`

**Get Document.** Gets one Parseur document by ID: its status, the parsed data as a JSON string in "result", the text content and download links. Get the ID from List Documents or Upload File Document. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |

Output fields:

- `attached_to`: Attached To
- `id`: ID (number)
- `uuid`: UUID
- `match_master_template`: Match Master Template (boolean)
- `name`: Name
- `ocr_ready_url`: OCR Ready URL (url)
- `original_document_url`: Original Document URL (url)
- `parser`: Mailbox ID (number)
- `processed`: Processed (datetime)
- `received`: Received (datetime)
- `sample_set`: Template Samples
- `status_source`: Status Source
- `status`: Status
- `template`: Template
- `credits_used`: Credits Used (number)
- `conventional_credits_used`: Conventional Credits Used (number)
- `ai_credits_used`: AI Credits Used (number)
- `is_ai_ready`: Is AI Ready (boolean)
- `is_identification_text_final`: Is Identification Text Final (boolean)
- `is_ocr_ready`: Is OCR Ready (boolean)
- `is_spreadsheet`: Is Spreadsheet (boolean)
- `progress`: Progress
- `is_processable`: Is Processable (boolean)
- `is_splittable`: Is Splittable (boolean)
- `is_split`: Is Split (boolean)
- `json_download_url`: JSON Download URL (url)
- `csv_download_url`: CSV Download URL (url)
- `xls_download_url`: Excel Download URL (url)
- `result`: Parsed Data (JSON)
- `content`: Content
- `next_id`: Next Document ID (number)
- `prev_id`: Previous Document ID (number)
- `ocr_page_set`: OCR Page Set
- `ocr_page_set[].image`: Image
- `ocr_page_set[].image.url`: URL (image)
- `ocr_page_set[].image.width`: Width (number)
- `ocr_page_set[].image.height`: Height (number)
- `ocr_page_set[].image.content_type`: Content Type
- `ocr_page_set[].position`: Position (number)
- `ocr_page_set[].included_in_range`: Included In Range (boolean)

### `parseur_upload_email_document`

**Upload Email Document.** Sends an email or plain-text document to a Parseur mailbox, which parses it and uses one credit. The mailbox is picked by Recipient: its email address, "<email_prefix>@in.parseur.com" with email_prefix from Get Mailbox. Returns the new document's ID in DocumentID; parsing is asynchronous, so read the result later with Get Document. Every call creates another document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recipient` | string | yes |  | Recipient. The mailbox's email address, "<email_prefix>@in.parseur.com". |
| `subject` | string | yes |  | Subject. Email subject. |
| `from` | string | yes |  | From. Sender email address. |
| `to` | string | no |  | To. The email's "To" address. |
| `cc` | string | no |  | CC. The email's "CC" addresses. |
| `bcc` | string | no |  | BCC. The email's "BCC" addresses. |
| `bodyHtml` | string | no |  | Body HTML. HTML body. Set this, Body Plain, or both. |
| `bodyPlain` | string | no |  | Body Plain. Plain-text body. Set this, Body HTML, or both. |

Output fields:

- `message`: Message
- `DocumentID`: Document ID
- `DocumentIDs`: Document IDs

### `parseur_upload_file_document`

**Upload File Document.** Uploads a file (PDF, image, Word, spreadsheet, email file) to a Parseur mailbox, which parses it and uses credits. Returns the new document ID under attachments[].DocumentID; parsing is asynchronous, so read the result later with Get Document. Every call creates another document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `file` | file | yes |  | File. The file to parse. Files are not supported; an action that needs one fails. |

Output fields:

- `message`: Message
- `attachments`: Uploaded Files
- `attachments[].name`: File Name
- `attachments[].DocumentID`: Document ID

### `parseur_reprocess_document`

**Reprocess Document.** Parses an existing Parseur document again, e.g. after its mailbox's fields or templates changed. Uses credits and re-sends the result to the mailbox's webhooks and exports. Asynchronous: read the new result later with Get Document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `parseur_skip_document`

**Skip Document.** Marks a Parseur document as skipped (status SKIPPED), so it is not parsed and uses no more credits. Reprocess Document parses it again. Returns the updated document. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |

Output fields:

- `attached_to`: Attached To
- `id`: ID (number)
- `uuid`: UUID
- `match_master_template`: Match Master Template (boolean)
- `name`: Name
- `ocr_ready_url`: OCR Ready URL (url)
- `original_document_url`: Original Document URL (url)
- `parser`: Mailbox ID (number)
- `processed`: Processed (datetime)
- `received`: Received (datetime)
- `sample_set`: Template Samples
- `status_source`: Status Source
- `status`: Status
- `template`: Template
- `credits_used`: Credits Used (number)
- `conventional_credits_used`: Conventional Credits Used (number)
- `ai_credits_used`: AI Credits Used (number)
- `is_ai_ready`: Is AI Ready (boolean)
- `is_identification_text_final`: Is Identification Text Final (boolean)
- `is_ocr_ready`: Is OCR Ready (boolean)
- `is_spreadsheet`: Is Spreadsheet (boolean)
- `progress`: Progress
- `is_processable`: Is Processable (boolean)
- `is_splittable`: Is Splittable (boolean)
- `is_split`: Is Split (boolean)
- `json_download_url`: JSON Download URL (url)
- `csv_download_url`: CSV Download URL (url)
- `xls_download_url`: Excel Download URL (url)
- `result`: Parsed Data (JSON)
- `content`: Content
- `next_id`: Next Document ID (number)
- `prev_id`: Previous Document ID (number)
- `ocr_page_set`: OCR Page Set
- `ocr_page_set[].image`: Image
- `ocr_page_set[].image.url`: URL (image)
- `ocr_page_set[].image.width`: Width (number)
- `ocr_page_set[].image.height`: Height (number)
- `ocr_page_set[].image.content_type`: Content Type
- `ocr_page_set[].position`: Position (number)
- `ocr_page_set[].included_in_range`: Included In Range (boolean)

### `parseur_copy_document`

**Copy Document.** Copies a Parseur document into another mailbox, where it is parsed again with that mailbox's fields and uses credits. Asynchronous and returns no new ID: find the copy with List Documents on the target mailbox. Every call makes another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |
| `targetMailboxId` | string | yes |  | Target Mailbox ID. Numeric ID of the mailbox to copy into. Use List Mailboxes to find it. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `parseur_delete_document`

**Delete Document.** Permanently deletes a Parseur document and its parsed data; it cannot be restored. Get the ID from List Documents. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |

Output fields:

- `deleted`: Deleted (boolean)
- `documentId`: Document ID

### `parseur_get_document_logs`

**Get Document Logs.** Lists the processing log of one Parseur document: each parse, skip, export or webhook attempt with its status and message. Use it to find out why a document failed to parse or export. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. ID of the document: the numeric "id" from List Documents, or the DocumentID the upload actions return. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response's "total" is the number of pages. |
| `limit` | number | no |  | Limit. Items per page (1-100). Defaults to 25. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Log Entries
- `results[].id`: ID (number)
- `results[].created`: Created (datetime)
- `results[].code`: Code
- `results[].document`: Document (number)
- `results[].document_name`: Document Name
- `results[].parser`: Mailbox ID (number)
- `results[].parser_name`: Mailbox Name
- `results[].template`: Template
- `results[].template_name`: Template Name
- `results[].status`: Status
- `results[].source`: Source
- `results[].payload`: Payload
- `results[].message`: Message
- `results[].initiator`: Initiator
- `results[].initiator_name`: Initiator Name

### `parseur_list_mailboxes`

**List Mailboxes.** Lists the Parseur mailboxes (parsers) in the account with their ID, name, email_prefix and document counts per status. Use it to find the mailbox ID every other mailbox, document and template action takes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Case-insensitive partial match on the mailbox name. |
| `ordering` | string | no |  | Ordering. Sort field; a leading "-" sorts descending. One of `"name"`, `"-name"`, `"document_count"`, `"-document_count"`, `"template_count"`, `"-template_count"`, `"PARSEDOK_count"`, `"-PARSEDOK_count"`, `"PARSEDKO_count"`, `"-PARSEDKO_count"`, `"QUOTAEXC_count"`, `"-QUOTAEXC_count"`, `"EXPORTKO_count"`, `"-EXPORTKO_count"`, `"TRANSKO_count"`, `"-TRANSKO_count"`. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response's "total" is the number of pages. |
| `limit` | number | no |  | Limit. Items per page (1-100). Defaults to 25. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Mailboxes
- `results[].account_uuid`: Account UUID
- `results[].ai_engine`: AI Engine
- `results[].ai_instructions`: AI Instructions
- `results[].attachments_only`: Attachments Only (boolean)
- `results[].attachments_only_override`: Attachments Only Override
- `results[].allowed_extensions`: Allowed Extensions
- `results[].can_transform`: Can Transform (boolean)
- `results[].disable_deskew`: Disable Deskew (boolean)
- `results[].enable_layouted_text`: Enable Layouted Text (boolean)
- `results[].document_count`: Document Count (number)
- `results[].document_per_status_count`: Document Per Status Count
- `results[].document_per_status_count.INCOMING`: INCOMING (number)
- `results[].document_per_status_count.ANALYZING`: ANALYZING (number)
- `results[].document_per_status_count.PROGRESS`: PROGRESS (number)
- `results[].document_per_status_count.PARSEDOK`: PARSEDOK (number)
- `results[].document_per_status_count.PARSEDKO`: PARSEDKO (number)
- `results[].document_per_status_count.QUOTAEXC`: QUOTAEXC (number)
- `results[].document_per_status_count.SKIPPED`: SKIPPED (number)
- `results[].document_per_status_count.SPLIT`: SPLIT (number)
- `results[].document_per_status_count.DELETED`: DELETED (number)
- `results[].document_per_status_count.EXPORTKO`: EXPORTKO (number)
- `results[].document_per_status_count.TRANSKO`: TRANSKO (number)
- `results[].document_per_status_count.INVALID`: INVALID (number)
- `results[].email_prefix`: Email Prefix
- `results[].even_pages`: Even Pages (boolean)
- `results[].force_ocr`: Force OCR (boolean)
- `results[].id`: ID (number)
- `results[].is_master`: Is Master (boolean)
- `results[].csv_download_authenticated`: CSV Download Authenticated
- `results[].json_download_authenticated`: JSON Download Authenticated
- `results[].xls_download_authenticated`: Excel Download Authenticated
- `results[].last_activity`: Last Activity (datetime)
- `results[].master_parser_slug`: Preset
- `results[].name`: Name
- `results[].odd_pages`: Odd Pages (boolean)
- `results[].page_range_set`: Page Range Set
- `results[].parser_object_count`: Field Count (number)
- `results[].parser_object_set_last_modified`: Parser Object Set Last Modified (datetime)
- `results[].process_attachments`: Process Attachments (boolean)
- `results[].retention_policy`: Retention Policy (number)
- `results[].split_keywords`: Split Keywords
- `results[].split_page`: Split Page
- `results[].split_page_range_set`: Split Page Range Set
- `results[].ai_split_instructions`: AI Split Instructions
- `results[].is_ai_split_enabled`: Is AI Split Enabled (boolean)
- `results[].identification_error`: Identification Error
- `results[].template_count`: Template Count (number)
- `results[].webhook_count`: Webhook Count (number)
- `results[].workflow_enabled`: Workflow Enabled (boolean)
- `results[].attachments_field`: Attachments Field (boolean)
- `results[].original_document_field`: Original Document Field (boolean)
- `results[].searchable_pdf_field`: Searchable PDF Field (boolean)
- `results[].headers_field`: Headers Field (boolean)
- `results[].created_field`: Created Field (boolean)
- `results[].created_date_field`: Created Date Field (boolean)
- `results[].created_time_field`: Created Time Field (boolean)
- `results[].received_field`: Received Field (boolean)
- `results[].received_date_field`: Received Date Field (boolean)
- `results[].received_time_field`: Received Time Field (boolean)
- `results[].processed_field`: Processed Field (boolean)
- `results[].processed_date_field`: Processed Date Field (boolean)
- `results[].processed_time_field`: Processed Time Field (boolean)
- `results[].sender_field`: Sender Field (boolean)
- `results[].sender_name_field`: Sender Name Field (boolean)
- `results[].split_page_range_field`: Split Page Range Field (boolean)
- `results[].split_parent_id_field`: Split Parent ID Field (boolean)
- `results[].recipient_field`: Recipient Field (boolean)
- `results[].to_field`: To Field (boolean)
- `results[].cc_field`: CC Field (boolean)
- `results[].bcc_field`: BCC Field (boolean)
- `results[].reply_to_field`: Reply To Field (boolean)
- `results[].recipient_suffix_field`: Recipient Suffix Field (boolean)
- `results[].original_recipient_field`: Original Recipient Field (boolean)
- `results[].subject_field`: Subject Field (boolean)
- `results[].template_field`: Template Field (boolean)
- `results[].html_document_field`: HTML Document Field (boolean)
- `results[].text_document_field`: Text Document Field (boolean)
- `results[].content_field`: Content Field (boolean)
- `results[].last_reply_field`: Last Reply Field (boolean)
- `results[].document_id_field`: Document ID Field (boolean)
- `results[].parent_id_field`: Parent ID Field (boolean)
- `results[].document_url_field`: Document URL Field (boolean)
- `results[].public_document_url_field`: Public Document URL Field (boolean)
- `results[].page_count_field`: Page Count Field (boolean)
- `results[].credit_count_field`: Credit Count Field (boolean)
- `results[].mailbox_id_field`: Mailbox ID Field (boolean)
- `results[].parsing_engine_field`: Parsing Engine Field (boolean)
- `results[].available_webhook_set`: Available Webhook Set
- `results[].available_webhook_set[].id`: ID (number)
- `results[].available_webhook_set[].event`: Event
- `results[].available_webhook_set[].target`: Target (url)
- `results[].available_webhook_set[].name`: Name
- `results[].available_webhook_set[].headers`: Headers
- `results[].available_webhook_set[].category`: Category
- `results[].available_webhook_set[].default_driver_fee_percentage`: Default Driver Fee Percentage
- `results[].available_webhook_set[].parser_field_set`: Parser Field Set
- `results[].webhook_set`: Webhook Set
- `results[].table_set`: Table Set

### `parseur_get_mailbox`

**Get Mailbox.** Gets one Parseur mailbox by ID: its settings, email_prefix (its address is "<email_prefix>@in.parseur.com"), its fields (parser_object_set), tables and webhooks. Read it before Update Mailbox to see the current fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |

Output fields:

- `account_uuid`: Account UUID
- `ai_engine`: AI Engine
- `ai_instructions`: AI Instructions
- `attachments_only`: Attachments Only (boolean)
- `attachments_only_override`: Attachments Only Override
- `allowed_extensions`: Allowed Extensions
- `can_transform`: Can Transform (boolean)
- `disable_deskew`: Disable Deskew (boolean)
- `enable_layouted_text`: Enable Layouted Text (boolean)
- `document_count`: Document Count (number)
- `document_per_status_count`: Document Per Status Count
- `document_per_status_count.INCOMING`: INCOMING (number)
- `document_per_status_count.ANALYZING`: ANALYZING (number)
- `document_per_status_count.PROGRESS`: PROGRESS (number)
- `document_per_status_count.PARSEDOK`: PARSEDOK (number)
- `document_per_status_count.PARSEDKO`: PARSEDKO (number)
- `document_per_status_count.QUOTAEXC`: QUOTAEXC (number)
- `document_per_status_count.SKIPPED`: SKIPPED (number)
- `document_per_status_count.SPLIT`: SPLIT (number)
- `document_per_status_count.DELETED`: DELETED (number)
- `document_per_status_count.EXPORTKO`: EXPORTKO (number)
- `document_per_status_count.TRANSKO`: TRANSKO (number)
- `document_per_status_count.INVALID`: INVALID (number)
- `email_prefix`: Email Prefix
- `even_pages`: Even Pages (boolean)
- `force_ocr`: Force OCR (boolean)
- `id`: ID (number)
- `is_master`: Is Master (boolean)
- `csv_download_authenticated`: CSV Download Authenticated
- `json_download_authenticated`: JSON Download Authenticated
- `xls_download_authenticated`: Excel Download Authenticated
- `last_activity`: Last Activity (datetime)
- `master_parser_slug`: Preset
- `name`: Name
- `odd_pages`: Odd Pages (boolean)
- `page_range_set`: Page Range Set
- `parser_object_count`: Field Count (number)
- `parser_object_set_last_modified`: Parser Object Set Last Modified (datetime)
- `process_attachments`: Process Attachments (boolean)
- `retention_policy`: Retention Policy (number)
- `split_keywords`: Split Keywords
- `split_page`: Split Page
- `split_page_range_set`: Split Page Range Set
- `ai_split_instructions`: AI Split Instructions
- `is_ai_split_enabled`: Is AI Split Enabled (boolean)
- `identification_error`: Identification Error
- `template_count`: Template Count (number)
- `webhook_count`: Webhook Count (number)
- `workflow_enabled`: Workflow Enabled (boolean)
- `attachments_field`: Attachments Field (boolean)
- `original_document_field`: Original Document Field (boolean)
- `searchable_pdf_field`: Searchable PDF Field (boolean)
- `headers_field`: Headers Field (boolean)
- `created_field`: Created Field (boolean)
- `created_date_field`: Created Date Field (boolean)
- `created_time_field`: Created Time Field (boolean)
- `received_field`: Received Field (boolean)
- `received_date_field`: Received Date Field (boolean)
- `received_time_field`: Received Time Field (boolean)
- `processed_field`: Processed Field (boolean)
- `processed_date_field`: Processed Date Field (boolean)
- `processed_time_field`: Processed Time Field (boolean)
- `sender_field`: Sender Field (boolean)
- `sender_name_field`: Sender Name Field (boolean)
- `split_page_range_field`: Split Page Range Field (boolean)
- `split_parent_id_field`: Split Parent ID Field (boolean)
- `recipient_field`: Recipient Field (boolean)
- `to_field`: To Field (boolean)
- `cc_field`: CC Field (boolean)
- `bcc_field`: BCC Field (boolean)
- `reply_to_field`: Reply To Field (boolean)
- `recipient_suffix_field`: Recipient Suffix Field (boolean)
- `original_recipient_field`: Original Recipient Field (boolean)
- `subject_field`: Subject Field (boolean)
- `template_field`: Template Field (boolean)
- `html_document_field`: HTML Document Field (boolean)
- `text_document_field`: Text Document Field (boolean)
- `content_field`: Content Field (boolean)
- `last_reply_field`: Last Reply Field (boolean)
- `document_id_field`: Document ID Field (boolean)
- `parent_id_field`: Parent ID Field (boolean)
- `document_url_field`: Document URL Field (boolean)
- `public_document_url_field`: Public Document URL Field (boolean)
- `page_count_field`: Page Count Field (boolean)
- `credit_count_field`: Credit Count Field (boolean)
- `mailbox_id_field`: Mailbox ID Field (boolean)
- `parsing_engine_field`: Parsing Engine Field (boolean)
- `available_webhook_set`: Available Webhook Set
- `available_webhook_set[].id`: ID (number)
- `available_webhook_set[].event`: Event
- `available_webhook_set[].target`: Target (url)
- `available_webhook_set[].name`: Name
- `available_webhook_set[].headers`: Headers
- `available_webhook_set[].category`: Category
- `available_webhook_set[].default_driver_fee_percentage`: Default Driver Fee Percentage
- `available_webhook_set[].parser_field_set`: Parser Field Set
- `webhook_set`: Webhook Set
- `table_set`: Table Set
- `csv_download`: CSV Download
- `decimal_separator`: Decimal Separator
- `default_language`: Default Language
- `default_timezone`: Default Timezone
- `disable_document_links`: Disable Document Links (boolean)
- `emails_or_domains`: Emails Or Domains
- `expand_result`: Expand Result (boolean)
- `extract_xml_from_comment`: Extract XML From Comment (boolean)
- `input_date_format`: Input Date Format
- `input_date_format_autodetection`: Input Date Format Autodetection (boolean)
- `identification_status`: Identification Status
- `is_transform_enabled`: Is Transform Enabled (boolean)
- `json_download`: JSON Download
- `parser_object_set`: Fields
- `parser_object_set[].id`: ID
- `parser_object_set[].name`: Name
- `parser_object_set[].format`: Format
- `parser_object_set[].choice_set`: Choice Set
- `parser_object_set[].is_required`: Is Required (boolean)
- `parser_object_set[].used_by_ai`: Used By AI (boolean)
- `parser_object_set[].query`: Query
- `parser_object_set[].json_download`: JSON Download
- `parser_object_set[].csv_download`: CSV Download
- `parser_object_set[].xls_download`: Excel Download
- `parser_object_set[].json_download_authenticated`: JSON Download Authenticated
- `parser_object_set[].csv_download_authenticated`: CSV Download Authenticated
- `parser_object_set[].xls_download_authenticated`: Excel Download Authenticated
- `parser_object_set[].type`: Type
- `pdf_conversion_format`: PDF Conversion Format
- `transform`: Transform
- `use_whitelist_instead_of_blacklist`: Use Whitelist Instead Of Blacklist (boolean)
- `template_set_last_modified`: Template Set Last Modified
- `xls_download`: Excel Download

### `parseur_create_mailbox`

**Create Mailbox.** Creates a Parseur mailbox (parser) and returns it with its ID and email_prefix. Start from a ready-made Preset (e.g. invoices) or define Fields yourself. Every call creates another mailbox. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Mailbox name. |
| `preset` | string | no |  | Preset. Ready-made mailbox type whose fields are set up for you, e.g. "invoices". One of `"invoices"`, `"statements"`, `"job-application"`, `"leads"`, `"resume-cv"`, `"food-delivery"`, `"search-alerts"`, `"real-estate"`, `"work-order"`, `"financial-statement"`, `"utility"`, `"contact-list"`, `"delivery-notes"`, `"property-bookings"`, `"job-search"`, `"travel"`, `"automotive"`, `"payslip"`, `"event-ticketing"`. |
| `aiEngine` | string | no |  | AI Engine. Parsing engine. DISABLED uses templates only; GCP_AI_2, GCP_AI_3_TXT and GCP_AI_4 are AI engines (Get Option Values lists them with labels). One of `"DISABLED"`, `"GCP_AI_2"`, `"GCP_AI_3_TXT"`, `"GCP_AI_4"`. |
| `aiInstructions` | string | no |  | AI Instructions. General instructions the AI engine follows for every document in this mailbox. |
| `emailPrefix` | string | no |  | Email Prefix. Part before "@in.parseur.com" in the mailbox's email address. Must be unique across Parseur. |
| `fields` | JSON | no |  | Fields. The mailbox's fields to extract, as a JSON array of objects: {"name": "InvoiceNumber", "format": "ONELINE", "query": "The invoice number"}. format is one of TEXT, ONELINE, DATE, TIME, DATETIME, NUMBER, NAME, ADDRESS, TABLE, LINK. To keep an existing field, include it with its "id" from Get Mailbox. |
| `additionalFields` | JSON | no |  | Additional Settings. Other mailbox settings as a JSON object, using Parseur's field names, e.g. {"retention_policy": 30, "process_attachments": true}. The dedicated inputs override the same keys here. |

Output fields:

- `account_uuid`: Account UUID
- `ai_engine`: AI Engine
- `ai_instructions`: AI Instructions
- `attachments_only`: Attachments Only (boolean)
- `attachments_only_override`: Attachments Only Override
- `allowed_extensions`: Allowed Extensions
- `can_transform`: Can Transform (boolean)
- `disable_deskew`: Disable Deskew (boolean)
- `enable_layouted_text`: Enable Layouted Text (boolean)
- `document_count`: Document Count (number)
- `document_per_status_count`: Document Per Status Count
- `document_per_status_count.INCOMING`: INCOMING (number)
- `document_per_status_count.ANALYZING`: ANALYZING (number)
- `document_per_status_count.PROGRESS`: PROGRESS (number)
- `document_per_status_count.PARSEDOK`: PARSEDOK (number)
- `document_per_status_count.PARSEDKO`: PARSEDKO (number)
- `document_per_status_count.QUOTAEXC`: QUOTAEXC (number)
- `document_per_status_count.SKIPPED`: SKIPPED (number)
- `document_per_status_count.SPLIT`: SPLIT (number)
- `document_per_status_count.DELETED`: DELETED (number)
- `document_per_status_count.EXPORTKO`: EXPORTKO (number)
- `document_per_status_count.TRANSKO`: TRANSKO (number)
- `document_per_status_count.INVALID`: INVALID (number)
- `email_prefix`: Email Prefix
- `even_pages`: Even Pages (boolean)
- `force_ocr`: Force OCR (boolean)
- `id`: ID (number)
- `is_master`: Is Master (boolean)
- `csv_download_authenticated`: CSV Download Authenticated
- `json_download_authenticated`: JSON Download Authenticated
- `xls_download_authenticated`: Excel Download Authenticated
- `last_activity`: Last Activity (datetime)
- `master_parser_slug`: Preset
- `name`: Name
- `odd_pages`: Odd Pages (boolean)
- `page_range_set`: Page Range Set
- `parser_object_count`: Field Count (number)
- `parser_object_set_last_modified`: Parser Object Set Last Modified (datetime)
- `process_attachments`: Process Attachments (boolean)
- `retention_policy`: Retention Policy (number)
- `split_keywords`: Split Keywords
- `split_page`: Split Page
- `split_page_range_set`: Split Page Range Set
- `ai_split_instructions`: AI Split Instructions
- `is_ai_split_enabled`: Is AI Split Enabled (boolean)
- `identification_error`: Identification Error
- `template_count`: Template Count (number)
- `webhook_count`: Webhook Count (number)
- `workflow_enabled`: Workflow Enabled (boolean)
- `attachments_field`: Attachments Field (boolean)
- `original_document_field`: Original Document Field (boolean)
- `searchable_pdf_field`: Searchable PDF Field (boolean)
- `headers_field`: Headers Field (boolean)
- `created_field`: Created Field (boolean)
- `created_date_field`: Created Date Field (boolean)
- `created_time_field`: Created Time Field (boolean)
- `received_field`: Received Field (boolean)
- `received_date_field`: Received Date Field (boolean)
- `received_time_field`: Received Time Field (boolean)
- `processed_field`: Processed Field (boolean)
- `processed_date_field`: Processed Date Field (boolean)
- `processed_time_field`: Processed Time Field (boolean)
- `sender_field`: Sender Field (boolean)
- `sender_name_field`: Sender Name Field (boolean)
- `split_page_range_field`: Split Page Range Field (boolean)
- `split_parent_id_field`: Split Parent ID Field (boolean)
- `recipient_field`: Recipient Field (boolean)
- `to_field`: To Field (boolean)
- `cc_field`: CC Field (boolean)
- `bcc_field`: BCC Field (boolean)
- `reply_to_field`: Reply To Field (boolean)
- `recipient_suffix_field`: Recipient Suffix Field (boolean)
- `original_recipient_field`: Original Recipient Field (boolean)
- `subject_field`: Subject Field (boolean)
- `template_field`: Template Field (boolean)
- `html_document_field`: HTML Document Field (boolean)
- `text_document_field`: Text Document Field (boolean)
- `content_field`: Content Field (boolean)
- `last_reply_field`: Last Reply Field (boolean)
- `document_id_field`: Document ID Field (boolean)
- `parent_id_field`: Parent ID Field (boolean)
- `document_url_field`: Document URL Field (boolean)
- `public_document_url_field`: Public Document URL Field (boolean)
- `page_count_field`: Page Count Field (boolean)
- `credit_count_field`: Credit Count Field (boolean)
- `mailbox_id_field`: Mailbox ID Field (boolean)
- `parsing_engine_field`: Parsing Engine Field (boolean)
- `available_webhook_set`: Available Webhook Set
- `available_webhook_set[].id`: ID (number)
- `available_webhook_set[].event`: Event
- `available_webhook_set[].target`: Target (url)
- `available_webhook_set[].name`: Name
- `available_webhook_set[].headers`: Headers
- `available_webhook_set[].category`: Category
- `available_webhook_set[].default_driver_fee_percentage`: Default Driver Fee Percentage
- `available_webhook_set[].parser_field_set`: Parser Field Set
- `webhook_set`: Webhook Set
- `table_set`: Table Set
- `csv_download`: CSV Download
- `decimal_separator`: Decimal Separator
- `default_language`: Default Language
- `default_timezone`: Default Timezone
- `disable_document_links`: Disable Document Links (boolean)
- `emails_or_domains`: Emails Or Domains
- `expand_result`: Expand Result (boolean)
- `extract_xml_from_comment`: Extract XML From Comment (boolean)
- `input_date_format`: Input Date Format
- `input_date_format_autodetection`: Input Date Format Autodetection (boolean)
- `identification_status`: Identification Status
- `is_transform_enabled`: Is Transform Enabled (boolean)
- `json_download`: JSON Download
- `parser_object_set`: Fields
- `parser_object_set[].id`: ID
- `parser_object_set[].name`: Name
- `parser_object_set[].format`: Format
- `parser_object_set[].choice_set`: Choice Set
- `parser_object_set[].is_required`: Is Required (boolean)
- `parser_object_set[].used_by_ai`: Used By AI (boolean)
- `parser_object_set[].query`: Query
- `parser_object_set[].json_download`: JSON Download
- `parser_object_set[].csv_download`: CSV Download
- `parser_object_set[].xls_download`: Excel Download
- `parser_object_set[].json_download_authenticated`: JSON Download Authenticated
- `parser_object_set[].csv_download_authenticated`: CSV Download Authenticated
- `parser_object_set[].xls_download_authenticated`: Excel Download Authenticated
- `parser_object_set[].type`: Type
- `pdf_conversion_format`: PDF Conversion Format
- `transform`: Transform
- `use_whitelist_instead_of_blacklist`: Use Whitelist Instead Of Blacklist (boolean)
- `template_set_last_modified`: Template Set Last Modified
- `xls_download`: Excel Download

### `parseur_update_mailbox`

**Update Mailbox.** Changes the settings you set on a Parseur mailbox and leaves the rest as they are. Fields replaces the whole field list, so read the current list with Get Mailbox first and include every field to keep. Returns the updated mailbox. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `name` | string | no |  | Name. New mailbox name. |
| `aiEngine` | string | no |  | AI Engine. Parsing engine. DISABLED uses templates only; GCP_AI_2, GCP_AI_3_TXT and GCP_AI_4 are AI engines (Get Option Values lists them with labels). One of `"DISABLED"`, `"GCP_AI_2"`, `"GCP_AI_3_TXT"`, `"GCP_AI_4"`. |
| `aiInstructions` | string | no |  | AI Instructions. General instructions the AI engine follows for every document in this mailbox. |
| `emailPrefix` | string | no |  | Email Prefix. Part before "@in.parseur.com" in the mailbox's email address. Must be unique across Parseur. |
| `fields` | JSON | no |  | Fields. The mailbox's fields to extract, as a JSON array of objects: {"name": "InvoiceNumber", "format": "ONELINE", "query": "The invoice number"}. format is one of TEXT, ONELINE, DATE, TIME, DATETIME, NUMBER, NAME, ADDRESS, TABLE, LINK. To keep an existing field, include it with its "id" from Get Mailbox. |
| `additionalFields` | JSON | no |  | Additional Settings. Other mailbox settings as a JSON object, using Parseur's field names, e.g. {"retention_policy": 30, "process_attachments": true}. The dedicated inputs override the same keys here. |

Output fields:

- `account_uuid`: Account UUID
- `ai_engine`: AI Engine
- `ai_instructions`: AI Instructions
- `attachments_only`: Attachments Only (boolean)
- `attachments_only_override`: Attachments Only Override
- `allowed_extensions`: Allowed Extensions
- `can_transform`: Can Transform (boolean)
- `disable_deskew`: Disable Deskew (boolean)
- `enable_layouted_text`: Enable Layouted Text (boolean)
- `document_count`: Document Count (number)
- `document_per_status_count`: Document Per Status Count
- `document_per_status_count.INCOMING`: INCOMING (number)
- `document_per_status_count.ANALYZING`: ANALYZING (number)
- `document_per_status_count.PROGRESS`: PROGRESS (number)
- `document_per_status_count.PARSEDOK`: PARSEDOK (number)
- `document_per_status_count.PARSEDKO`: PARSEDKO (number)
- `document_per_status_count.QUOTAEXC`: QUOTAEXC (number)
- `document_per_status_count.SKIPPED`: SKIPPED (number)
- `document_per_status_count.SPLIT`: SPLIT (number)
- `document_per_status_count.DELETED`: DELETED (number)
- `document_per_status_count.EXPORTKO`: EXPORTKO (number)
- `document_per_status_count.TRANSKO`: TRANSKO (number)
- `document_per_status_count.INVALID`: INVALID (number)
- `email_prefix`: Email Prefix
- `even_pages`: Even Pages (boolean)
- `force_ocr`: Force OCR (boolean)
- `id`: ID (number)
- `is_master`: Is Master (boolean)
- `csv_download_authenticated`: CSV Download Authenticated
- `json_download_authenticated`: JSON Download Authenticated
- `xls_download_authenticated`: Excel Download Authenticated
- `last_activity`: Last Activity (datetime)
- `master_parser_slug`: Preset
- `name`: Name
- `odd_pages`: Odd Pages (boolean)
- `page_range_set`: Page Range Set
- `parser_object_count`: Field Count (number)
- `parser_object_set_last_modified`: Parser Object Set Last Modified (datetime)
- `process_attachments`: Process Attachments (boolean)
- `retention_policy`: Retention Policy (number)
- `split_keywords`: Split Keywords
- `split_page`: Split Page
- `split_page_range_set`: Split Page Range Set
- `ai_split_instructions`: AI Split Instructions
- `is_ai_split_enabled`: Is AI Split Enabled (boolean)
- `identification_error`: Identification Error
- `template_count`: Template Count (number)
- `webhook_count`: Webhook Count (number)
- `workflow_enabled`: Workflow Enabled (boolean)
- `attachments_field`: Attachments Field (boolean)
- `original_document_field`: Original Document Field (boolean)
- `searchable_pdf_field`: Searchable PDF Field (boolean)
- `headers_field`: Headers Field (boolean)
- `created_field`: Created Field (boolean)
- `created_date_field`: Created Date Field (boolean)
- `created_time_field`: Created Time Field (boolean)
- `received_field`: Received Field (boolean)
- `received_date_field`: Received Date Field (boolean)
- `received_time_field`: Received Time Field (boolean)
- `processed_field`: Processed Field (boolean)
- `processed_date_field`: Processed Date Field (boolean)
- `processed_time_field`: Processed Time Field (boolean)
- `sender_field`: Sender Field (boolean)
- `sender_name_field`: Sender Name Field (boolean)
- `split_page_range_field`: Split Page Range Field (boolean)
- `split_parent_id_field`: Split Parent ID Field (boolean)
- `recipient_field`: Recipient Field (boolean)
- `to_field`: To Field (boolean)
- `cc_field`: CC Field (boolean)
- `bcc_field`: BCC Field (boolean)
- `reply_to_field`: Reply To Field (boolean)
- `recipient_suffix_field`: Recipient Suffix Field (boolean)
- `original_recipient_field`: Original Recipient Field (boolean)
- `subject_field`: Subject Field (boolean)
- `template_field`: Template Field (boolean)
- `html_document_field`: HTML Document Field (boolean)
- `text_document_field`: Text Document Field (boolean)
- `content_field`: Content Field (boolean)
- `last_reply_field`: Last Reply Field (boolean)
- `document_id_field`: Document ID Field (boolean)
- `parent_id_field`: Parent ID Field (boolean)
- `document_url_field`: Document URL Field (boolean)
- `public_document_url_field`: Public Document URL Field (boolean)
- `page_count_field`: Page Count Field (boolean)
- `credit_count_field`: Credit Count Field (boolean)
- `mailbox_id_field`: Mailbox ID Field (boolean)
- `parsing_engine_field`: Parsing Engine Field (boolean)
- `available_webhook_set`: Available Webhook Set
- `available_webhook_set[].id`: ID (number)
- `available_webhook_set[].event`: Event
- `available_webhook_set[].target`: Target (url)
- `available_webhook_set[].name`: Name
- `available_webhook_set[].headers`: Headers
- `available_webhook_set[].category`: Category
- `available_webhook_set[].default_driver_fee_percentage`: Default Driver Fee Percentage
- `available_webhook_set[].parser_field_set`: Parser Field Set
- `webhook_set`: Webhook Set
- `table_set`: Table Set
- `csv_download`: CSV Download
- `decimal_separator`: Decimal Separator
- `default_language`: Default Language
- `default_timezone`: Default Timezone
- `disable_document_links`: Disable Document Links (boolean)
- `emails_or_domains`: Emails Or Domains
- `expand_result`: Expand Result (boolean)
- `extract_xml_from_comment`: Extract XML From Comment (boolean)
- `input_date_format`: Input Date Format
- `input_date_format_autodetection`: Input Date Format Autodetection (boolean)
- `identification_status`: Identification Status
- `is_transform_enabled`: Is Transform Enabled (boolean)
- `json_download`: JSON Download
- `parser_object_set`: Fields
- `parser_object_set[].id`: ID
- `parser_object_set[].name`: Name
- `parser_object_set[].format`: Format
- `parser_object_set[].choice_set`: Choice Set
- `parser_object_set[].is_required`: Is Required (boolean)
- `parser_object_set[].used_by_ai`: Used By AI (boolean)
- `parser_object_set[].query`: Query
- `parser_object_set[].json_download`: JSON Download
- `parser_object_set[].csv_download`: CSV Download
- `parser_object_set[].xls_download`: Excel Download
- `parser_object_set[].json_download_authenticated`: JSON Download Authenticated
- `parser_object_set[].csv_download_authenticated`: CSV Download Authenticated
- `parser_object_set[].xls_download_authenticated`: Excel Download Authenticated
- `parser_object_set[].type`: Type
- `pdf_conversion_format`: PDF Conversion Format
- `transform`: Transform
- `use_whitelist_instead_of_blacklist`: Use Whitelist Instead Of Blacklist (boolean)
- `template_set_last_modified`: Template Set Last Modified
- `xls_download`: Excel Download

### `parseur_copy_mailbox`

**Copy Mailbox.** Copies a Parseur mailbox with its settings, fields and templates (not its documents) into a new mailbox. Asynchronous and returns no new ID: find the copy with List Mailboxes. Every call makes another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `parseur_delete_mailbox`

**Delete Mailbox.** Permanently deletes a Parseur mailbox with all its documents, templates and parsed data; it cannot be restored. Get the ID from List Mailboxes. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `parseur_get_mailbox_schema`

**Get Mailbox Schema.** Gets the JSON schema of the parsed data one Parseur mailbox produces: every field and table column with its type. Use it to know which keys a document's parsed result will have. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |

Output fields:

- `type`: Type
- `properties`: Fields (an object whose keys vary)
- `properties.type`: Type

### `parseur_list_custom_downloads`

**List Custom Downloads.** Lists the custom downloads of one Parseur mailbox: saved CSV and Excel exports of its parsed data, each with its columns and its csv_download and xls_download links. Use it to get a download link or a custom download ID for Update or Delete Custom Download. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response's "total" is the number of pages. |
| `limit` | number | no |  | Limit. Items per page (1-100). Defaults to 25. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Custom Downloads
- `results[].id`: ID (number)
- `results[].name`: Name
- `results[].type`: Type
- `results[].parser_id`: Mailbox ID (number)
- `results[].items`: Items
- `results[].csv_download`: CSV Download
- `results[].xls_download`: Excel Download

### `parseur_create_custom_download`

**Create Custom Download.** Creates a custom download on a Parseur mailbox: a saved CSV and Excel export of the chosen columns. Returns it with its ID and its csv_download and xls_download links. Type PARSER_FIELD needs Table Field ID. Every call creates another download. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `name` | string | yes |  | Name. Name of the download. |
| `type` | string | yes |  | Type. PARSER exports the mailbox's fields, one row per document; PARSER_FIELD exports one table field, one row per table row (needs Table Field ID). One of `"PARSER"`, `"PARSER_FIELD"`. |
| `tableFieldId` | string | no |  | Table Field ID. ID of the table field to export, from the mailbox's parser_object_set in Get Mailbox. Only for Type PARSER_FIELD. |
| `items` | array | yes |  | Columns. Field names to include as columns, in order, e.g. ["InvoiceNumber", "Total"]. Get Mailbox Schema lists them. |

Output fields:

- `id`: ID (number)
- `name`: Name
- `type`: Type
- `parser_id`: Mailbox ID (number)
- `items`: Items
- `csv_download`: CSV Download
- `xls_download`: Excel Download

### `parseur_update_custom_download`

**Update Custom Download.** Changes the name, type or columns you set on a Parseur custom download and leaves the rest as they are. Columns replaces the whole column list. Get both IDs from List Custom Downloads. Returns the updated download. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `customDownloadId` | string | yes |  | Custom Download ID. Numeric ID of the custom download. Use List Custom Downloads to find it. |
| `name` | string | no |  | Name. New name of the download. |
| `type` | string | no |  | Type. PARSER exports the mailbox's fields, one row per document; PARSER_FIELD exports one table field, one row per table row (needs Table Field ID). One of `"PARSER"`, `"PARSER_FIELD"`. |
| `tableFieldId` | string | no |  | Table Field ID. ID of the table field to export, from the mailbox's parser_object_set in Get Mailbox. Only for Type PARSER_FIELD. |
| `items` | array | no |  | Columns. Field names to include as columns, in order, e.g. ["InvoiceNumber", "Total"]. Get Mailbox Schema lists them. |

Output fields:

- `id`: ID (number)
- `name`: Name
- `type`: Type
- `parser_id`: Mailbox ID (number)
- `items`: Items
- `csv_download`: CSV Download
- `xls_download`: Excel Download

### `parseur_delete_custom_download`

**Delete Custom Download.** Permanently deletes a custom download from a Parseur mailbox; its links stop working. The parsed data itself is kept. Get both IDs from List Custom Downloads. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `customDownloadId` | string | yes |  | Custom Download ID. Numeric ID of the custom download. Use List Custom Downloads to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `mailboxId`: Mailbox ID
- `customDownloadId`: Custom Download ID

### `parseur_list_templates`

**List Templates.** Lists the templates of one Parseur mailbox with their ID, name, engine, status (DRAFT or PROD) and document count. Templates are made in the Parseur app; use this to get a template ID for Get, Copy or Delete Template. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox ID. Numeric ID of the Parseur mailbox (parser), e.g. "123456". Use List Mailboxes to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response's "total" is the number of pages. |
| `limit` | number | no |  | Limit. Items per page (1-100). Defaults to 25. |

Output fields:

- `count`: Items on This Page (number)
- `current`: Page (number)
- `total`: Total Pages (number)
- `results`: Templates
- `results[].id`: ID (number)
- `results[].name`: Name
- `results[].parser`: Mailbox ID (number)
- `results[].engine`: Engine
- `results[].action`: Action
- `results[].status`: Status
- `results[].margin`: Margin
- `results[].margin.default`: Default
- `results[].margin.default.lower`: Lower (number)
- `results[].margin.default.upper`: Upper (number)
- `results[].document_count`: Document Count (number)
- `results[].last_activity`: Last Activity (datetime)
- `results[].decimal_separator`: Decimal Separator
- `results[].input_date_format`: Input Date Format

### `parseur_get_template`

**Get Template.** Gets one Parseur template by ID with its settings and the fields it extracts (template_object_set). Get the ID from List Templates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `templateId` | string | yes |  | Template ID. Numeric ID of the template. Use List Templates to find it. |

Output fields:

- `id`: ID (number)
- `name`: Name
- `parser`: Mailbox ID (number)
- `engine`: Engine
- `action`: Action
- `status`: Status
- `margin`: Margin
- `margin.default`: Default
- `margin.default.lower`: Lower (number)
- `margin.default.upper`: Upper (number)
- `document_count`: Document Count (number)
- `last_activity`: Last Activity (datetime)
- `decimal_separator`: Decimal Separator
- `input_date_format`: Input Date Format
- `template_object_set`: Template Fields
- `template_object_set[].parser_field`: Parser Field
- `template_object_set[].parser_field.id`: ID
- `template_object_set[].parser_field.format`: Format
- `template_object_set[].parser_field.is_required`: Is Required (boolean)
- `template_object_set[].parser_field.used_by_ai`: Used By AI (boolean)
- `template_object_set[].parser_field.choice_set`: Choice Set
- `template_object_set[].parser_field.name`: Name
- `template_object_set[].parser_field.query`: Query
- `template_object_set[].parser_field.type`: Type
- `template_object_set[].parser_field.static_value`: Static Value
- `template_object_set[].upper_left_relative_field`: Upper Left Relative Field
- `template_object_set[].lower_right_relative_field`: Lower Right Relative Field
- `template_object_set[].format`: Format
- `template_object_set[].id`: ID
- `template_object_set[].is_required`: Is Required (boolean)
- `template_object_set[].name`: Name
- `template_object_set[].relative_box`: Relative Box
- `template_object_set[].relative_box.left_x`: Left X (number)
- `template_object_set[].relative_box.upper_y`: Upper Y (number)
- `template_object_set[].relative_box.right_x`: Right X (number)
- `template_object_set[].relative_box.lower_y`: Lower Y (number)
- `template_object_set[].relative_box.start_page_index`: Start Page Index (number)
- `template_object_set[].relative_box.end_page_index`: End Page Index (number)
- `template_object_set[].type`: Type
- `template_object_set[].template_object_set`: Template Fields
- `sample_set`: Sample Documents
- `sample_set[].id`: Document ID (number)
- `sample_set[].name`: Name
- `sample_set[].comment`: Comment
- `sample_set[].is_ocr_ready`: Is OCR Ready (boolean)
- `sample_set[].ocr_ready_url`: OCR Ready URL (url)
- `sample_set[].ocr_page_set`: Pages
- `sample_set[].ocr_page_set[].image`: Image
- `sample_set[].ocr_page_set[].image.url`: URL (image)
- `sample_set[].ocr_page_set[].image.width`: Width (number)
- `sample_set[].ocr_page_set[].image.height`: Height (number)
- `sample_set[].ocr_page_set[].image.content_type`: Content Type
- `sample_set[].ocr_page_set[].position`: Position (number)
- `sample_set[].ocr_page_set[].included_in_range`: Included In Range (boolean)
- `template_static_object_set`: Static Fields
- `unused_parser_object_set`: Unused Mailbox Fields

### `parseur_copy_template`

**Copy Template.** Copies a Parseur template into another mailbox (or the same one). Asynchronous and returns no new ID: find the copy with List Templates on the target mailbox. Every call makes another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `templateId` | string | yes |  | Template ID. Numeric ID of the template. Use List Templates to find it. |
| `targetMailboxId` | string | yes |  | Target Mailbox ID. Numeric ID of the mailbox to copy into. Use List Mailboxes to find it. |

Output fields:

- `notification_set`: Notifications
- `notification_set.info`: Messages

### `parseur_delete_template`

**Delete Template.** Permanently deletes a Parseur template; documents it matched are kept. It cannot be restored. Get the ID from List Templates. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `templateId` | string | yes |  | Template ID. Numeric ID of the template. Use List Templates to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `templateId`: Template ID

### `parseur_get_option_values`

**Get Option Values.** Lists every value Parseur accepts for its choice fields, each as a [value, label] pair: document statuses, AI engines, sort orders, field formats and more. Use it to pick valid values for List Documents, Create Mailbox or Update Mailbox. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `choices`: Choices
- `choices.['document.status']`: Document Status
- `choices.['document.status_source']`: Document Status Source
- `choices.['parser.ai_engine']`: Parser AI Engine
- `choices.['parser.ordering']`: Parser Ordering
- `choices.['parser.default_language']`: Parser Default Language
- `choices.['parser.pdf_conversion_format']`: Parser PDF Conversion Format
- `choices.['parser.identification_status']`: Parser Identification Status
- `choices.['parser.supported_documents']`: Parser Supported Documents
- `choices.['parser.supported_documents'].documents`: Documents
- `choices.['parser.supported_documents'].documents.extensions`: Extensions
- `choices.['parser.supported_documents'].documents.label`: Label
- `choices.['parser.supported_documents'].spreadsheets`: Spreadsheets
- `choices.['parser.supported_documents'].spreadsheets.extensions`: Extensions
- `choices.['parser.supported_documents'].spreadsheets.label`: Label
- `choices.['parser.supported_documents'].presentations`: Presentations
- `choices.['parser.supported_documents'].presentations.extensions`: Extensions
- `choices.['parser.supported_documents'].presentations.label`: Label
- `choices.['parser.supported_documents'].emails`: Emails
- `choices.['parser.supported_documents'].emails.extensions`: Extensions
- `choices.['parser.supported_documents'].emails.label`: Label
- `choices.['parser.supported_documents'].web`: Web
- `choices.['parser.supported_documents'].web.extensions`: Extensions
- `choices.['parser.supported_documents'].web.label`: Label
- `choices.['parser.supported_documents'].images_scans`: Images Scans
- `choices.['parser.supported_documents'].images_scans.extensions`: Extensions
- `choices.['parser.supported_documents'].images_scans.label`: Label
- `choices.['parser.supported_documents'].calendars`: Calendars
- `choices.['parser.supported_documents'].calendars.extensions`: Extensions
- `choices.['parser.supported_documents'].calendars.label`: Label
- `choices.['parser.supported_documents'].archives`: Archives
- `choices.['parser.supported_documents'].archives.extensions`: Extensions
- `choices.['parser.supported_documents'].archives.label`: Label
- `choices.['parser_field.format']`: Parser Field Format
- `choices.['template.action']`: Template Action
- `choices.['template.status']`: Template Status
- `choices.['template.merge_row_behavior']`: Template Merge Row Behavior
- `choices.['template_field.format']`: Template Field Format
- `choices.['template_object.errors.code']`: Template Object Errors Code
- `choices.['account.auto_subscription_feature']`: Account Auto Subscription Feature
- `choices.['account.decimal_separator']`: Account Decimal Separator
- `choices.['account.default_timezone']`: Account Default Timezone
- `choices.['account.input_date_format']`: Account Input Date Format
- `choices.['user.roles']`: User Roles
- `choices.['user.permissions']`: User Permissions
- `choices.['webhook.status']`: Webhook Status
- `choices.['webhook.event']`: Webhook Event
- `choices.['log.status']`: Log Status
- `choices.['log.source']`: Log Source
- `choices.['parser.master']`: Parser Master
- `mappings`: Mappings
- `mappings.['field.format']`: Field Format
- `mappings.['field.format'].TEXT`: TEXT
- `mappings.['field.format'].ONELINE`: ONELINE
- `mappings.['field.format'].TABLE`: TABLE
- `mappings.['field.format'].TXT`: TXT
- `mappings.['field.format'].TXT.TEXT`: TEXT
- `mappings.['field.format'].TXT.ONELINE`: ONELINE
- `mappings.['field.format'].TXT.TABLE`: TABLE
- `mappings.['field.format'].OCR`: OCR
- `mappings.['field.format'].OCR.TABLE`: TABLE
- `max_field_lengths`: Max Field Lengths
- `max_field_lengths.email`: Email (number)
- `max_field_lengths.name`: Name (number)
- `max_table_depth`: Max Table Depth (number)
- `max_generate_fields_documents`: Max Generate Fields Documents (number)
- `email_domain`: Email Domain
- `extra_fields`: Extra Fields
- `extra_fields[].name`: Name
- `extra_fields[].label`: Label
- `extra_fields[].info`: Info
- `master_parser_set`: Master Parser Set
- `master_parser_set[].slug`: Slug
- `master_parser_set[].name`: Name
- `master_parser_set[].description`: Description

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
