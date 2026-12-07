# PandaDoc

Create, send and track documents, proposals and e-signatures.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pandadoc'
```

Categories: CONTENT_AND_FILES, PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your PandaDoc API key.
>
> 1. In PandaDoc, open **Settings > Integrations > API** (the Developer Dashboard).
> 2. Copy the **Sandbox** key for testing or the **Production** key for live documents.
> 3. Paste it here.
>
> Sandbox keys are limited to 10 requests per minute and can only send documents to email addresses in your own domain.

## Actions

### `createDocumentFromTemplate`

**Create Document from Template.** Create a new PandaDoc document from a template, with recipients, merge-field values, variables, folder, tags and metadata. Not idempotent: each call creates another document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_uuid` | string | yes |  | Template. Select a template from your PandaDoc workspace. Type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Document Name. Name the document you are creating. |
| `recipients` | array | yes |  | Recipients. People who will receive the document. Use the role names defined in the template so they get the right fields. Each item: { `email`?, `phone`?, `first_name`?, `last_name`?, `role`?, `custom_role`?, `signing_order`? }. |
| `fields` | object | no |  | Template Fields. Values for the template fields that have a merge field name. Leave a field empty to keep its default. An object whose fields depend on other inputs; the product shows them. |
| `tokens` | array | no |  | Variables/Tokens. Pass values for the variables in the template. Each item: { `name`, `value` }. |
| `folder_uuid` | string | no |  | Folder. Select a folder from your PandaDoc workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `tags` | array | no |  | Tags. Tag the document for filtering and organization. Each item: { `tag`?, `custom_tag`? }. |
| `metadata` | object | no |  | Metadata. Additional data in key-value format to associate with document. |
| `wait_until_ready` | boolean | no | `false` | Wait Until Ready to Send. PandaDoc prepares new documents in the background. Turn this on to wait (up to 90 seconds) until the document is in draft, so a following Send Document step does not fail. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version

### `createAttachment`

**Create Attachment.** Attach a file to an existing PandaDoc document, from a public URL or a file. Not idempotent: each call adds another attachment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document. Select a document. The newest documents are listed first; type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `source` | string | no |  | File URL. Public URL of the file to attach. Leave empty when you use the File field instead. |
| `file` | file | no |  | File. A file from a previous step to attach. Used instead of the File URL when both are set. Files are not supported; an action that needs one fails. |
| `name` | string | no |  | Attachment Name. Optional name to set for the uploaded file. |

Output fields:

- `uuid`: Attachment ID
- `name`: Name
- `date_created`: Created At (datetime)
- `type`: Type
- `created_by`: Created By
- `created_by.email`: Email (email)
- `created_by.first_name`: First Name
- `created_by.last_name`: Last Name

### `createOrUpdateContact`

**Create or Update Contact.** Create a PandaDoc contact, or update the selected one. Not idempotent in create mode: each call without a contact creates another one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | no |  | Contact ID (for Update). Select a contact to update. Leave empty to create a new contact. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. An email address of the contact. |
| `first_name` | string | no |  | First Name. Contact's first name. |
| `last_name` | string | no |  | Last Name. Contact's last name. |
| `company` | string | no |  | Company. Contact's company name. |
| `job_title` | string | no |  | Job Title. Select a common job title or choose "Other" to enter a custom title. One of `"CEO"`, `"CTO"`, `"CFO"`, `"COO"`, `"President"`, `"Vice President"`, `"Director"`, `"Manager"`, `"Sales Manager"`, `"Sales Representative"`, `"Account Manager"`, `"Business Development Manager"`, `"Marketing Manager"`, `"Marketing Coordinator"`, `"Software Engineer"`, `"Senior Software Engineer"`, `"Lead Developer"`, `"DevOps Engineer"`, `"Data Scientist"`, `"Product Manager"`, `"IT Manager"`, `"Operations Manager"`, `"Project Manager"`, `"Program Manager"`, `"Business Analyst"` and 11 more. |
| `custom_job_title` | string | no |  | Custom Job Title. Enter a custom job title (only used if "Other" is selected above) |
| `industry` | string | no |  | Industry. Select an industry or choose "Other" to enter a custom industry. One of `"Technology"`, `"Software"`, `"Financial Services"`, `"Healthcare"`, `"Manufacturing"`, `"Retail"`, `"E-commerce"`, `"Education"`, `"Consulting"`, `"Real Estate"`, `"Construction"`, `"Legal Services"`, `"Marketing & Advertising"`, `"Media & Entertainment"`, `"Telecommunications"`, `"Transportation & Logistics"`, `"Energy & Utilities"`, `"Automotive"`, `"Aerospace & Defense"`, `"Pharmaceuticals"`, `"Biotechnology"`, `"Insurance"`, `"Banking"`, `"Investment"`, `"Non-Profit"` and 6 more. |
| `custom_industry` | string | no |  | Custom Industry. Enter a custom industry (only used if "Other" is selected above) |
| `phone` | string | no |  | Phone. A phone number. |
| `country` | string | no |  | Country. Select a country or choose "Other" to enter a custom country. One of `"United States"`, `"Canada"`, `"United Kingdom"`, `"Australia"`, `"Germany"`, `"France"`, `"Spain"`, `"Italy"`, `"Netherlands"`, `"Sweden"`, `"Norway"`, `"Denmark"`, `"Finland"`, `"Brazil"`, `"Mexico"`, `"Japan"`, `"South Korea"`, `"China"`, `"India"`, `"Singapore"`, `"Switzerland"`, `"Austria"`, `"Belgium"`, `"Poland"`, `"Ireland"` and 5 more. |
| `custom_country` | string | no |  | Custom Country. Enter your country name (only used if "Other" is selected above) |
| `state` | string | no |  | State/Province. Select a state/province or choose "Other" to enter a custom value. One of `"Alabama"`, `"Alaska"`, `"Arizona"`, `"Arkansas"`, `"California"`, `"Colorado"`, `"Connecticut"`, `"Delaware"`, `"Florida"`, `"Georgia"`, `"Hawaii"`, `"Idaho"`, `"Illinois"`, `"Indiana"`, `"Iowa"`, `"Kansas"`, `"Kentucky"`, `"Louisiana"`, `"Maine"`, `"Maryland"`, `"Massachusetts"`, `"Michigan"`, `"Minnesota"`, `"Mississippi"`, `"Missouri"` and 49 more. |
| `custom_state` | string | no |  | Custom State/Province. Enter your state/province name (only used if "Other" is selected above) |
| `street_address` | string | no |  | Street Address. A street address. |
| `city` | string | no |  | City. A city name. |
| `postal_code` | string | no |  | Postal Code. A postal code. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `company`: Company
- `job_title`: Job Title
- `phone`: Phone
- `street_address`: Street Address
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country`: Country

### `findDocument`

**Find Document(s).** Search PandaDoc documents with filters (text, status, template, folder, contact, tag, dates, metadata). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | no |  | Search Query. Search documents by name or reference number. |
| `id` | string | no |  | Document ID. Search for document by its specific ID. |
| `status` | string | no |  | Status. Filter documents by status. One of `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`. |
| `status__ne` | string | no |  | Exclude Status. Exclude documents with this status. One of `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`. |
| `template_id` | string | no |  | Template. Filter by parent template (cannot be used with Form) A value the product loads from the provider, such as an id; write the value itself. |
| `form_id` | string | no |  | Form. Select a form from your PandaDoc workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `folder_uuid` | string | no |  | Folder. Select a folder from your PandaDoc workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_id` | string | no |  | Contact. Select a contact from your PandaDoc workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `membership_id` | string | no |  | Member. Select a workspace member. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | string | no |  | Tag. Select a common tag or choose "Custom" to enter your own. One of `"contract"`, `"proposal"`, `"quote"`, `"invoice"`, `"agreement"`, `"nda"`, `"employment"`, `"vendor"`, `"client"`, `"urgent"`, `"priority"`, `"review"`, `"approval"`, `"legal"`, `"finance"`, `"hr"`, `"sales"`, `"marketing"`, `"template"`, `"final"`, `"draft"`, `"custom"`. |
| `custom_tag` | string | no |  | Custom Tag. Enter a custom tag (only used if "Custom" is selected above) |
| `created_from` | ISO date-time string | no |  | Created From. Include only documents created on or after this date. |
| `created_to` | ISO date-time string | no |  | Created To. Include only documents created before this date. |
| `completed_from` | ISO date-time string | no |  | Completed From. Include only documents completed on or after this date. |
| `completed_to` | ISO date-time string | no |  | Completed To. Include only documents completed before this date. |
| `modified_from` | ISO date-time string | no |  | Modified From. Include only documents modified on or after this date. |
| `modified_to` | ISO date-time string | no |  | Modified To. Include only documents modified before this date. |
| `deleted` | boolean | no |  | Only Deleted Documents. When on, returns only deleted documents instead of active ones. |
| `count` | number | no |  | Results Count. Number of documents to return (default: 50, max: 100) |
| `page` | number | no |  | Page Number. Page number for pagination (starts with 1) |
| `order_by` | string | no |  | Order By. Sort results by field. One of `"date_status_changed"`, `"date_created"`, `"-date_created"`, `"date_modified"`, `"-date_modified"`, `"name"`, `"-name"`. |
| `metadata` | object | no |  | Metadata Filters. Filter by metadata key-value pairs. Use format: {"key": "value"}. |

Output fields:

- `results`: Documents
- `results[].id`: Document ID
- `results[].name`: Name
- `results[].status`: Status
- `results[].date_created`: Created At (datetime)
- `results[].date_modified`: Modified At (datetime)
- `results[].date_sent`: Sent At (datetime)
- `results[].date_completed`: Completed At (datetime)
- `results[].expiration_date`: Expires At (datetime)
- `results[].version`: Version

### `getDocumentAttachments`

**Get Document Attachment.** Get the details of one attachment on a PandaDoc document. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document. Select a document. The newest documents are listed first; type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `attachment_id` | string | yes |  | Attachment. Select an attachment from the document. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `uuid`: Attachment ID
- `name`: Name
- `date_created`: Created At (datetime)
- `type`: Type
- `created_by`: Created By
- `created_by.email`: Email (email)
- `created_by.first_name`: First Name
- `created_by.last_name`: Last Name

### `getDocumentDetails`

**Get Document.** Get the full details of one PandaDoc document: status, recipients, fields, tokens and metadata. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document. Select a document. The newest documents are listed first; type to search by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `ref_number`: Reference Number
- `folder_uuid`: Folder ID
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `date_sent`: Sent At (datetime)
- `date_completed`: Completed At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version
- `template`: Template
- `template.id`: Template ID
- `template.name`: Template Name
- `created_by`: Created By
- `created_by.email`: Email (email)
- `created_by.first_name`: First Name
- `created_by.last_name`: Last Name
- `grand_total`: Grand Total
- `grand_total.amount`: Amount
- `grand_total.currency`: Currency
- `tags`: Tags
- `metadata`: Metadata (an object whose keys vary)
- `tokens`: Tokens
- `tokens[].name`: Name
- `tokens[].value`: Value
- `recipients`: Recipients
- `recipients[].id`: Recipient ID
- `recipients[].email`: Email (email)
- `recipients[].first_name`: First Name
- `recipients[].last_name`: Last Name
- `recipients[].role`: Role
- `recipients[].recipient_type`: Recipient Type
- `recipients[].has_completed`: Has Completed (boolean)
- `recipients[].signing_order`: Signing Order (number)
- `recipients[].contact_id`: Contact ID
- `recipients[].shared_link`: Signing Link (url)
- `fields`: Fields
- `fields[].uuid`: Field UUID
- `fields[].name`: Name
- `fields[].merge_field`: Merge Field
- `fields[].type`: Type
- `fields[].value`: Value
- `fields[].is_filled`: Is Filled (boolean)

### `downloadDocument`

**Download Document.** Download a PandaDoc document as a PDF file, optionally watermarked, as separate files, or as the protected (certified) copy of a completed document. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document. Select a document. The newest documents are listed first; type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `protected_copy` | boolean | no | `false` | Download Protected (Completed) Copy. Download the certified, tamper-protected PDF of a completed document. Only works for completed documents; watermark options are ignored. |
| `separate_files` | boolean | no | `false` | Download as Separate Files. Download document bundle as a zip archive of separate PDFs (1 file per section) |
| `watermark_text` | string | no |  | Watermark Text. Select common watermark text or choose "Custom" to enter your own. One of `"CONFIDENTIAL"`, `"DRAFT"`, `"COPY"`, `"SAMPLE"`, `"FOR REVIEW ONLY"`, `"INTERNAL USE ONLY"`, `"PROPRIETARY"`, `"PRELIMINARY"`, `"FINAL"`, `"APPROVED"`, `"VOID"`, `"DUPLICATE"`, `"NOT FOR DISTRIBUTION"`, `"TRADE SECRET"`, `"custom"`. |
| `custom_watermark_text` | string | no |  | Custom Watermark Text. Enter custom watermark text (only used if "Custom" is selected above) |
| `watermark_color` | string | no |  | Watermark Color. Select a watermark color or use custom HEX code. One of `"#FF0000"`, `"#0000FF"`, `"#00FF00"`, `"#000000"`, `"#808080"`, `"#FF7F00"`, `"#800080"`, `"custom"`. |
| `custom_watermark_color` | string | no |  | Custom Watermark Color. Enter a custom HEX color code (e.g., #FF5733). Only used if "Custom HEX Code" is selected above. |
| `watermark_font_size` | number | no |  | Watermark Font Size. Font size of the watermark text. |
| `watermark_opacity` | number | no |  | Watermark Opacity. Opacity of the watermark (0.0 to 1.0) |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `protected`: Protected Copy (boolean)

### `send_document`

**Send Document.** Send a PandaDoc document that is in draft status to its recipients by email, with an optional subject and message. Silent sends without emailing (useful with signing links). Fails with a conflict if the document is still uploading or already sent. Not idempotent: each call sends again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `subject` | string | no |  | Email Subject. |
| `message` | string | no |  | Email Message. |
| `silent` | boolean | no | `false` | Silent (No Email). Send without emailing recipients, for example when you share a signing link yourself. |
| `sender_email` | string | no |  | Sender Email. Email of a workspace member to send as. Leave empty to send as the API key owner. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `date_sent`: Sent At (datetime)
- `date_completed`: Completed At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version
- `recipients`: Recipients
- `recipients[].id`: Recipient ID
- `recipients[].email`: Email (email)
- `recipients[].first_name`: First Name
- `recipients[].last_name`: Last Name
- `recipients[].role`: Role
- `recipients[].recipient_type`: Recipient Type
- `recipients[].has_completed`: Has Completed (boolean)
- `recipients[].signing_order`: Signing Order (number)
- `recipients[].contact_id`: Contact ID
- `recipients[].shared_link`: Signing Link (url)

### `create_document_from_file`

**Create Document from File.** Create a PandaDoc document from a PDF/DOCX file or public URL, with recipients. If the PDF has PandaDoc field tags, every tag must get a value in Field Values (keyed by tag name) and recipient roles must match the tag roles; set Parse Form Fields for PDFs with fillable form fields instead. By default waits until the document is ready to send. Not idempotent: each call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Document Name. |
| `file` | file | no |  | File. A PDF or DOCX file. Used instead of File URL when both are set. Files are not supported; an action that needs one fails. |
| `url` | string | no |  | File URL. Public URL of a PDF or DOCX file. |
| `recipients` | array | yes |  | Recipients. People who will receive the document. Each needs an email (or phone). Role must match a role name in the template or file. Each item: { `email`?, `phone`?, `first_name`?, `last_name`?, `role`?, `signing_order`? }. |
| `fields` | object | no |  | Field Values. Values for fields, keyed by merge field name, for example {"client_name": "Jane Doe", "agree": true}. Get merge field names from Get Template Details. |
| `parse_form_fields` | boolean | no | `false` | Parse Form Fields. Turn on for PDFs with fillable form fields; leave off for PDFs with PandaDoc field tags. |
| `folder_id` | string | no |  | Folder ID. |
| `tags` | array | no |  | Tags. |
| `metadata` | object | no |  | Metadata. |
| `wait_until_ready` | boolean | no | `true` | Wait Until Ready to Send. Wait (up to 90 seconds) until PandaDoc finishes preparing the document, so it can be sent right away. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `date_sent`: Sent At (datetime)
- `date_completed`: Completed At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version

### `create_signing_link`

**Create Signing Link.** Create a temporary signing session link for one recipient (by email) of a PandaDoc document that has already been sent (silent send is fine). Share the URL with that recipient only; it expires after Lifetime seconds (default 3600). Each call creates a new session. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `recipient_email` | string | yes |  | Recipient Email. Must be a recipient of the document. |
| `lifetime` | number | no |  | Lifetime (Seconds). How long the link stays valid. Default 3600 (1 hour). |

Output fields:

- `url`: Signing Link (url)
- `session_id`: Session ID
- `expires_at`: Expires At (datetime)
- `document_id`: Document ID
- `recipient_email`: Recipient Email (email)

### `send_document_reminder`

**Send Document Reminder.** Send a manual reminder email for a sent PandaDoc document. With no recipient IDs it reminds every recipient who has not finished; otherwise only the listed recipient IDs (from Get Document). Per-recipient results tell you who was reminded. Not idempotent: each call emails again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `recipient_ids` | array | no |  | Recipient IDs. Leave empty to remind all pending recipients. |
| `subject` | string | no |  | Email Subject. |
| `message` | string | no |  | Email Message. |

Output fields:

- `document_id`: Document ID
- `results`: Results
- `results[].recipient_id`: Recipient ID
- `results[].email_status`: Email Status
- `results[].email_detail`: Email Detail
- `results[].sms_status`: SMS Status
- `results[].sms_detail`: SMS Detail

### `update_document_status`

**Update Document Status.** Manually change a PandaDoc document status to completed, paid, voided or declined (for example void a sent contract), with an optional private note and optional email to recipients. Only these four targets are allowed by PandaDoc. Idempotent for the same target status. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `status` | string | yes |  | New Status. One of `2`, `10`, `11`, `12`. |
| `note` | string | no |  | Private Note. |
| `notify_recipients` | boolean | no | `false` | Notify Recipients. |

Output fields:

- `id`: Document ID
- `status`: New Status
- `previous_status`: Previous Status

### `delete_document`

**Delete Document.** Delete a PandaDoc document by ID. It moves to the PandaDoc trash and disappears from searches and signing. A document that no longer exists (404) is reported as already deleted; PandaDoc answers 403 for a document already in its trash, which is reported as an error that says so. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)
- `already_deleted`: Was Already Deleted (boolean)

### `move_document_to_folder`

**Move Document to Folder.** Move a PandaDoc document into a documents folder by folder ID (from List Document Folders or Create Document Folder). Idempotent: moving again to the same folder changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `folder_id` | string | yes |  | Folder ID. |

Output fields:

- `id`: Document ID
- `folder_id`: Folder ID
- `moved`: Moved (boolean)

### `add_document_recipient`

**Add Document Recipient.** Add an existing PandaDoc contact (by contact ID from Find Contacts or Create Contact) as a recipient of a document that is still in draft. Not idempotent: adding the same contact twice can create a duplicate recipient. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `contact_id` | string | yes |  | Contact ID. |

Output fields:

- `document_id`: Document ID
- `contact_id`: Contact ID
- `recipient_id`: Recipient ID

### `list_document_fields`

**List Document Fields.** List every field on a PandaDoc document (text, date, checkbox, signature...) with its merge field name, value, whether it is filled, and which recipient it is assigned to. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |

Output fields:

- `document_id`: Document ID
- `fields`: Fields
- `fields[].uuid`: Field UUID
- `fields[].name`: Name
- `fields[].merge_field`: Merge Field
- `fields[].type`: Type
- `fields[].value`: Value
- `fields[].is_filled`: Is Filled (boolean)
- `fields[].assigned_to_email`: Assigned To (Email) (email)
- `fields[].assigned_to_role`: Assigned To (Role)
- `count`: Count (number)

### `list_templates`

**List Templates.** List PandaDoc templates, optionally filtered by name text, tag or folder ID. Returns template IDs to use with Create Document from Template and Get Template Details. Up to 100 per page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Text. Matches template name. |
| `tag` | string | no |  | Tag. |
| `folder_id` | string | no |  | Folder ID. |
| `count` | number | no |  | Results per Page. 1 to 100, default 50. |
| `page` | number | no |  | Page. Starts at 1. |

Output fields:

- `templates`: Templates
- `templates[].id`: Template ID
- `templates[].name`: Name
- `templates[].date_created`: Created At (datetime)
- `templates[].date_modified`: Modified At (datetime)
- `templates[].version`: Version
- `count`: Count (number)

### `get_template_details`

**Get Template Details.** Get one PandaDoc template by ID with its recipient roles, fields (with merge field names) and variables/tokens. Call it before Create Document from Template to learn which roles and field names to pass. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_id` | string | yes |  | Template ID. |

Output fields:

- `id`: Template ID
- `name`: Name
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `version`: Version
- `folder_uuid`: Folder ID
- `tags`: Tags
- `roles`: Roles
- `roles[].id`: Role ID
- `roles[].name`: Role Name
- `roles[].signing_order`: Signing Order (number)
- `fields`: Fields
- `fields[].uuid`: Field UUID
- `fields[].name`: Name
- `fields[].merge_field`: Merge Field
- `fields[].type`: Type
- `fields[].value`: Value
- `fields[].is_filled`: Is Filled (boolean)
- `fields[].assigned_to_email`: Assigned To (Email) (email)
- `fields[].assigned_to_role`: Assigned To (Role)
- `tokens`: Tokens
- `tokens[].name`: Name
- `tokens[].value`: Value

### `list_document_folders`

**List Document Folders.** List PandaDoc document folders at the top level or inside a parent folder ID. Returns folder IDs for Move Document to Folder and search filters. Up to 100 per page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parent_folder_id` | string | no |  | Parent Folder ID. Leave empty for top-level folders. |
| `count` | number | no |  | Results per Page. 1 to 100, default 50. |
| `page` | number | no |  | Page. Starts at 1. |

Output fields:

- `folders`: Folders
- `folders[].uuid`: Folder ID
- `folders[].name`: Name
- `folders[].date_created`: Created At (datetime)
- `folders[].has_folders`: Has Subfolders (boolean)
- `folders[].has_items`: Has Documents (boolean)
- `count`: Count (number)

### `create_document_folder`

**Create Document Folder.** Create a PandaDoc documents folder, at the top level or inside a parent folder ID. Check List Document Folders first: PandaDoc allows duplicate names, so this is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Folder Name. |
| `parent_folder_id` | string | no |  | Parent Folder ID. Leave empty to create a top-level folder. |

Output fields:

- `uuid`: Folder ID
- `name`: Name
- `date_created`: Created At (datetime)
- `parent_uuid`: Parent Folder ID

### `find_contacts`

**Find Contacts.** Find PandaDoc contacts by exact email address, or list all contacts when Email is empty. Use it before Create Contact to avoid duplicates and to get contact IDs. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. Exact email to match. Leave empty to list all contacts. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].company`: Company
- `contacts[].job_title`: Job Title
- `contacts[].phone`: Phone
- `contacts[].street_address`: Street Address
- `contacts[].city`: City
- `contacts[].state`: State
- `contacts[].postal_code`: Postal Code
- `contacts[].country`: Country
- `count`: Count (number)

### `delete_contact`

**Delete Contact.** Permanently delete a PandaDoc contact by contact ID. Documents already sent to the contact are not affected. Safe to retry: an already deleted contact is reported as such. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)
- `already_deleted`: Was Already Deleted (boolean)

### `create_document_from_template`

**Create Document from Template (AI).** Create a PandaDoc document from a template ID (find it with List Templates). Recipients need an email and a role that exists in the template (see Get Template Details); field values are keyed by merge field name; tokens fill template variables. By default waits until the document is in draft so Send Document can follow. Not idempotent: every call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_id` | string | yes |  | Template ID. |
| `name` | string | yes |  | Document Name. |
| `recipients` | array | yes |  | Recipients. People who will receive the document. Each needs an email (or phone). Role must match a role name in the template or file. Each item: { `email`?, `phone`?, `first_name`?, `last_name`?, `role`?, `signing_order`? }. |
| `fields` | object | no |  | Field Values. Values for fields, keyed by merge field name, for example {"client_name": "Jane Doe", "agree": true}. Get merge field names from Get Template Details. |
| `tokens` | object | no |  | Variables. Template variables as name/value pairs, for example {"Client.Company": "Acme"}. |
| `folder_id` | string | no |  | Folder ID. |
| `tags` | array | no |  | Tags. |
| `metadata` | object | no |  | Metadata. Key-value pairs stored on the document. |
| `wait_until_ready` | boolean | no | `true` | Wait Until Ready to Send. Wait (up to 90 seconds) until PandaDoc finishes preparing the document, so it can be sent right away. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `date_sent`: Sent At (datetime)
- `date_completed`: Completed At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version

### `add_document_attachment`

**Add Document Attachment (AI).** Attach a file to a PandaDoc document, either from a public URL or from a file produced by an earlier step. Attachments are extra files shown with the document, not pages of it. Not idempotent: each call adds another attachment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `url` | string | no |  | File URL. Public URL of the file. Leave empty when passing File. |
| `file` | file | no |  | File. Files are not supported; an action that needs one fails. |
| `name` | string | no |  | Attachment Name. |

Output fields:

- `uuid`: Attachment ID
- `name`: Name
- `date_created`: Created At (datetime)
- `type`: Type
- `created_by_email`: Created By (Email) (email)

### `create_contact`

**Create Contact (AI).** Create a new contact in the PandaDoc address book. Check Find Contacts by email first: this always creates a new record and is not idempotent. To change an existing contact use Update Contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `company` | string | no |  | Company. |
| `job_title` | string | no |  | Job Title. |
| `phone` | string | no |  | Phone. |
| `street_address` | string | no |  | Street Address. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `postal_code` | string | no |  | Postal Code. |
| `country` | string | no |  | Country. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `company`: Company
- `job_title`: Job Title
- `phone`: Phone
- `street_address`: Street Address
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country`: Country

### `update_contact`

**Update Contact (AI).** Change fields of an existing PandaDoc contact by contact ID (get it from Find Contacts). Only the fields you pass are changed; empty values are ignored. Idempotent: repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. |
| `email` | string | no |  | Email. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `company` | string | no |  | Company. |
| `job_title` | string | no |  | Job Title. |
| `phone` | string | no |  | Phone. |
| `street_address` | string | no |  | Street Address. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `postal_code` | string | no |  | Postal Code. |
| `country` | string | no |  | Country. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `company`: Company
- `job_title`: Job Title
- `phone`: Phone
- `street_address`: Street Address
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country`: Country

### `download_document`

**Download Document (AI).** Download a PandaDoc document as a PDF file that later steps can use. Set Protected Copy for the certified PDF of a completed document (fails if it is not completed). Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |
| `protected_copy` | boolean | no | `false` | Protected Copy. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `protected`: Protected Copy (boolean)
- `document_id`: Document ID

### `search_documents`

**Search Documents (AI).** Find PandaDoc documents by name or reference number, status (draft, sent, viewed, completed, voided, declined, paid...), template ID, folder ID, contact ID, tag, created/modified dates or metadata. Newest first. Returns up to 100 per page; use Page for more. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Text. Matches document name or reference number. |
| `status` | string | no |  | Status. One of `"draft"`, `"sent"`, `"completed"`, `"uploaded"`, `"error"`, `"viewed"`, `"waiting_approval"`, `"approved"`, `"rejected"`, `"waiting_pay"`, `"paid"`, `"voided"`, `"declined"`, `"external_review"`, `"signed"`. |
| `template_id` | string | no |  | Template ID. |
| `folder_id` | string | no |  | Folder ID. |
| `contact_id` | string | no |  | Contact ID. |
| `tag` | string | no |  | Tag. |
| `created_from` | ISO date-time string | no |  | Created From. |
| `created_to` | ISO date-time string | no |  | Created To. |
| `modified_from` | ISO date-time string | no |  | Modified From. |
| `modified_to` | ISO date-time string | no |  | Modified To. |
| `metadata` | object | no |  | Metadata. Match documents whose metadata has these key-value pairs. |
| `count` | number | no |  | Results per Page. 1 to 100, default 50. |
| `page` | number | no |  | Page. Starts at 1. |

Output fields:

- `documents`: Documents
- `documents[].id`: Document ID
- `documents[].name`: Name
- `documents[].status`: Status
- `documents[].date_created`: Created At (datetime)
- `documents[].date_modified`: Modified At (datetime)
- `documents[].date_sent`: Sent At (datetime)
- `documents[].date_completed`: Completed At (datetime)
- `documents[].expiration_date`: Expires At (datetime)
- `documents[].version`: Version
- `count`: Count (number)

### `list_document_attachments`

**List Document Attachments (AI).** List every attachment on one PandaDoc document with its ID, name, type, creator and creation date. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |

Output fields:

- `document_id`: Document ID
- `attachments`: Attachments
- `attachments[].uuid`: Attachment ID
- `attachments[].name`: Name
- `attachments[].date_created`: Created At (datetime)
- `attachments[].type`: Type
- `attachments[].created_by_email`: Created By (Email) (email)
- `count`: Count (number)

### `get_document`

**Get Document (AI).** Get one PandaDoc document by ID: status, dates, recipients (with who has completed), fields with values, tokens, tags, metadata and totals. Use it to check whether a document is ready, sent or signed. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | Document ID. The PandaDoc document ID, for example from Search Documents or a create step. |

Output fields:

- `id`: Document ID
- `name`: Name
- `status`: Status
- `date_created`: Created At (datetime)
- `date_modified`: Modified At (datetime)
- `date_sent`: Sent At (datetime)
- `date_completed`: Completed At (datetime)
- `expiration_date`: Expires At (datetime)
- `version`: Version
- `ref_number`: Reference Number
- `folder_uuid`: Folder ID
- `template_id`: Template ID
- `template_name`: Template Name
- `created_by_email`: Created By (Email) (email)
- `sent_by_email`: Sent By (Email) (email)
- `grand_total_amount`: Grand Total
- `grand_total_currency`: Currency
- `tags`: Tags
- `metadata`: Metadata (an object whose keys vary)
- `tokens`: Tokens
- `tokens[].name`: Name
- `tokens[].value`: Value
- `recipients`: Recipients
- `recipients[].id`: Recipient ID
- `recipients[].email`: Email (email)
- `recipients[].first_name`: First Name
- `recipients[].last_name`: Last Name
- `recipients[].role`: Role
- `recipients[].recipient_type`: Recipient Type
- `recipients[].has_completed`: Has Completed (boolean)
- `recipients[].signing_order`: Signing Order (number)
- `recipients[].contact_id`: Contact ID
- `recipients[].shared_link`: Signing Link (url)
- `fields`: Fields
- `fields[].uuid`: Field UUID
- `fields[].name`: Name
- `fields[].merge_field`: Merge Field
- `fields[].type`: Type
- `fields[].value`: Value
- `fields[].is_filled`: Is Filled (boolean)
- `fields[].assigned_to_email`: Assigned To (Email) (email)
- `fields[].assigned_to_role`: Assigned To (Role)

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
