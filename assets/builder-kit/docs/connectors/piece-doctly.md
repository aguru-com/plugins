# Doctly AI

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-doctly'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> You can obtain API key from [API Settings](https://doctly.ai/keys).

## Actions

### `convert-pdf-to-text`

**Convert PDF to Text.** Converts PDF document to text file with markdown formatting. Needs authentication.

Kind: read.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Document File. Files are not supported; an action that needs one fails. |

Output fields:

- `markdownText`: Markdown Text
- `id`: Document ID
- `file_name`: File Name
- `file_size`: File Size (filesize)
- `page_count`: Page Count (number)
- `status`: Status
- `accuracy`: Accuracy
- `created_at`: Created At (datetime)
- `extractor_id`: Extractor ID
- `extractor`: Extractor
- `user_id`: Uploader ID
- `user`: Uploader
- `feedback_type`: Feedback Type
- `feedback_text`: Feedback Text
- `progress`: Progress
- `progress.percent`: Percent (number)
- `progress.phase`: Phase
- `progress.message`: Message
- `progress.completed_units`: Completed Units (number)
- `progress.total_units`: Total Units (number)
- `progress.unit`: Unit
- `progress.stage`: Stage
- `progress.updated_at`: Updated At (datetime)
- `output_file_name`: Output File Name
- `output_file_url`: Output File URL (url)
- `download_url`: Download URL (url)
- `file_url`: Uploaded File URL (url)

### `doctly_list_documents`

**List Documents.** Lists the account's documents with their id, status and extractor, filtered by file name, extractor, uploader or date. Returns one page and the total count; pass skip to read the next page. Use Get Document to read one document's output. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to match in the file name. |
| `extractorId` | string | no |  | Extractor ID. Only documents run through this extractor (UUID). Use List Extractors to find it. |
| `noExtractor` | string | no |  | No Extractor. Set to true for plain markdown conversions only. Defaults to false. One of `"true"`, `"false"`. |
| `userId` | string | no |  | User ID. Only documents uploaded by this user (UUID). |
| `userEmail` | string | no |  | User Email. Only documents uploaded by the user with this email. |
| `dateFrom` | string | no |  | Date From. Only documents created on or after this date, e.g. 2026-01-31. |
| `dateTo` | string | no |  | Date To. Only documents created on or before this date, e.g. 2026-01-31. |
| `limit` | number | no |  | Limit. Max documents to return (1-100). Defaults to 50. |
| `skip` | number | no |  | Skip. How many documents to skip, for paging. Defaults to 0. |

Output fields:

- `data`: Documents
- `data[].id`: Document ID
- `data[].file_name`: File Name
- `data[].file_size`: File Size (filesize)
- `data[].page_count`: Page Count (number)
- `data[].status`: Status
- `data[].accuracy`: Accuracy
- `data[].created_at`: Created At (datetime)
- `data[].extractor_id`: Extractor ID
- `data[].extractor`: Extractor
- `data[].user_id`: Uploader ID
- `data[].user`: Uploader
- `data[].feedback_type`: Feedback Type
- `data[].feedback_text`: Feedback Text
- `data[].progress`: Progress
- `data[].progress.percent`: Percent (number)
- `data[].progress.phase`: Phase
- `data[].progress.message`: Message
- `data[].progress.completed_units`: Completed Units (number)
- `data[].progress.total_units`: Total Units (number)
- `data[].progress.unit`: Unit
- `data[].progress.stage`: Stage
- `data[].progress.updated_at`: Updated At (datetime)
- `count`: Total Count (number)

### `doctly_convert_document`

**Convert Document.** Uploads a PDF, DOCX or image to Doctly and starts converting it to markdown; returns the new document id and its status right away. Poll Get Document with that id until status is COMPLETED to read the markdown. Spends credits per page; each call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The document to process: a PDF, DOCX or image, as a file or a public URL. Files are not supported; an action that needs one fails. |
| `accuracy` | string | no |  | Accuracy. "lite" is faster and cheaper, "ultra" is more accurate. Defaults to the account setting. One of `"lite"`, `"ultra"`. |
| `pageSeparator` | string | no |  | Page Separator. Whether to mark page breaks in the markdown. Defaults to true. One of `"true"`, `"false"`. |
| `skipImages` | string | no |  | Skip Images. Whether to leave out descriptions of images. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `id`: Document ID
- `file_name`: File Name
- `file_size`: File Size (filesize)
- `page_count`: Page Count (number)
- `status`: Status
- `accuracy`: Accuracy
- `created_at`: Created At (datetime)

### `doctly_get_document`

**Get Document.** Reads one document by id: its status (QUEUED, PENDING, PROCESSING, COMPLETED, FAILED, EXPIRED) and, once COMPLETED, its output (markdown for a conversion, extracted data for an extractor run). Use it to poll a document started by Convert Document or Run Extractor; it checks once and never waits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. Document ID (UUID). Returned by Convert Document, Run Extractor and List Documents. |

Output fields:

- `id`: Document ID
- `file_name`: File Name
- `file_size`: File Size (filesize)
- `page_count`: Page Count (number)
- `status`: Status
- `accuracy`: Accuracy
- `created_at`: Created At (datetime)
- `extractor_id`: Extractor ID
- `extractor`: Extractor
- `extractor.id`: Extractor ID
- `extractor.name`: Name
- `extractor.slug`: Slug
- `extractor.description`: Description
- `extractor.cost_type`: Cost Type
- `extractor.cost_credits`: Cost (Credits) (number)
- `extractor.edit_policy`: Edit Policy
- `extractor.is_locked`: Locked (boolean)
- `extractor.is_deletable_by_user`: Deletable (boolean)
- `extractor.is_referenced`: Referenced (boolean)
- `extractor.builder_session_id`: Builder Session ID
- `extractor.preview_renderer`: Preview Renderer
- `user_id`: Uploader ID
- `user`: Uploader
- `feedback_type`: Feedback Type
- `feedback_text`: Feedback Text
- `progress`: Progress
- `progress.percent`: Percent (number)
- `progress.phase`: Phase
- `progress.message`: Message
- `progress.completed_units`: Completed Units (number)
- `progress.total_units`: Total Units (number)
- `progress.unit`: Unit
- `progress.stage`: Stage
- `progress.updated_at`: Updated At (datetime)
- `output_file_name`: Output File Name
- `output_file_url`: Output File URL (url)
- `download_url`: Download URL (url)
- `file_url`: Uploaded File URL (url)
- `output`: Output

### `doctly_delete_document`

**Delete Document.** Permanently deletes one document and its uploaded and output files; this cannot be undone. Get the id from List Documents. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `documentId` | string | yes |  | Document ID. Document ID (UUID). Returned by Convert Document, Run Extractor and List Documents. |

Output fields:

- `message`: Message

### `doctly_list_extractors`

**List Extractors.** Lists the account's active extractors with their id, slug, name, cost and whether they can be edited or deleted. Returns one page and the total count; pass skip to read the next page. Run Extractor takes the slug; the other extractor actions take the id. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max extractors to return (1-100). Defaults to 50. |
| `skip` | number | no |  | Skip. How many extractors to skip, for paging. Defaults to 0. |

Output fields:

- `data`: Extractors
- `data[].id`: Extractor ID
- `data[].name`: Name
- `data[].slug`: Slug
- `data[].description`: Description
- `data[].cost_type`: Cost Type
- `data[].cost_credits`: Cost (Credits) (number)
- `data[].edit_policy`: Edit Policy
- `data[].is_locked`: Locked (boolean)
- `data[].is_deletable_by_user`: Deletable (boolean)
- `data[].is_referenced`: Referenced (boolean)
- `data[].builder_session_id`: Builder Session ID
- `data[].preview_renderer`: Preview Renderer
- `count`: Total Count (number)

### `doctly_run_extractor`

**Run Extractor.** Starts running an extractor on a PDF, DOCX or image to pull out structured data; returns the new document id and its status right away. Poll Get Document with that id until status is COMPLETED to read the extracted data. Takes the extractor's slug from List Extractors. Spends credits; each call creates a new document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `slug` | string | yes |  | Extractor Slug. The extractor's slug, e.g. "invoice-parser". Use List Extractors to find it. |
| `file` | file | yes |  | File. The document to process: a PDF, DOCX or image, as a file or a public URL. Files are not supported; an action that needs one fails. |
| `inputs` | JSON | no |  | Inputs. Optional runtime inputs the extractor defines, as a JSON object. |

Output fields:

- `id`: Document ID
- `file_name`: File Name
- `file_size`: File Size (filesize)
- `page_count`: Page Count (number)
- `status`: Status
- `created_at`: Created At (datetime)
- `extractor_id`: Extractor ID
- `extractor`: Extractor
- `extractor.id`: Extractor ID
- `extractor.name`: Name
- `extractor.slug`: Slug
- `extractor.description`: Description
- `extractor.cost_type`: Cost Type
- `extractor.cost_credits`: Cost (Credits) (number)
- `extractor.edit_policy`: Edit Policy
- `extractor.is_locked`: Locked (boolean)
- `extractor.is_deletable_by_user`: Deletable (boolean)
- `extractor.is_referenced`: Referenced (boolean)
- `extractor.builder_session_id`: Builder Session ID
- `extractor.preview_renderer`: Preview Renderer

### `doctly_get_extractor`

**Get Extractor.** Reads one extractor by id: its name, slug, cost and whether it can be edited, remixed or deleted. Get the id from List Extractors. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |

Output fields:

- `id`: Extractor ID
- `name`: Name
- `slug`: Slug
- `description`: Description
- `cost_type`: Cost Type
- `cost_credits`: Cost (Credits) (number)
- `edit_policy`: Edit Policy
- `is_locked`: Locked (boolean)
- `is_deletable_by_user`: Deletable (boolean)
- `is_referenced`: Referenced (boolean)
- `builder_session_id`: Builder Session ID
- `preview_renderer`: Preview Renderer

### `doctly_update_extractor`

**Update Extractor.** Changes an extractor's name, slug or description; fields left out stay as they are. Changing the slug changes what Run Extractor takes. Get the id from List Extractors. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |
| `name` | string | no |  | Name. New name, up to 255 characters. |
| `slug` | string | no |  | Slug. New slug, 3 to 100 characters, e.g. "invoice-parser". |
| `description` | string | no |  | Description. New description, up to 1000 characters. |

Output fields:

- `id`: Extractor ID
- `name`: Name
- `slug`: Slug
- `description`: Description
- `cost_type`: Cost Type
- `cost_credits`: Cost (Credits) (number)
- `edit_policy`: Edit Policy
- `is_locked`: Locked (boolean)
- `is_deletable_by_user`: Deletable (boolean)
- `is_referenced`: Referenced (boolean)
- `builder_session_id`: Builder Session ID
- `preview_renderer`: Preview Renderer

### `doctly_remix_extractor`

**Remix Extractor.** Creates a new, editable copy of an extractor in the account and returns it. Fails when the extractor's edit policy is NO_EDIT. Get the id from List Extractors; each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |

Output fields:

- `id`: Extractor ID
- `name`: Name
- `slug`: Slug
- `description`: Description
- `cost_type`: Cost Type
- `cost_credits`: Cost (Credits) (number)
- `edit_policy`: Edit Policy
- `is_locked`: Locked (boolean)
- `is_deletable_by_user`: Deletable (boolean)
- `is_referenced`: Referenced (boolean)
- `builder_session_id`: Builder Session ID
- `preview_renderer`: Preview Renderer

### `doctly_get_extractor_upgrade_info`

**Get Extractor Upgrade Info.** Checks whether a newer catalog version of an extractor is available, and which version it is on now. Call before Upgrade Extractor. Get the id from List Extractors. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |

Output fields:

- `can_upgrade`: Can Upgrade (boolean)
- `latest_version`: Latest Version
- `current_source_catalog_version`: Current Catalog Version

### `doctly_upgrade_extractor`

**Upgrade Extractor.** Upgrades an extractor to the latest catalog version and returns the updated extractor; this changes how future runs extract data. Check Get Extractor Upgrade Info first. Get the id from List Extractors. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |

Output fields:

- `id`: Extractor ID
- `name`: Name
- `slug`: Slug
- `description`: Description
- `cost_type`: Cost Type
- `cost_credits`: Cost (Credits) (number)
- `edit_policy`: Edit Policy
- `is_locked`: Locked (boolean)
- `is_deletable_by_user`: Deletable (boolean)
- `is_referenced`: Referenced (boolean)
- `builder_session_id`: Builder Session ID
- `preview_renderer`: Preview Renderer

### `doctly_delete_extractor`

**Delete Extractor.** Removes an extractor from the account so it no longer appears or runs (Doctly deactivates it). Only extractors marked deletable by the user can be deleted. Get the id from List Extractors. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `extractorId` | string | yes |  | Extractor ID. Extractor ID (UUID). Use List Extractors to find it. |

Output fields:

- `message`: Message

### `doctly_get_usage`

**Get Usage.** Reads the account's current credit balance, auto top-up settings, and credits, pages and documents used per month, with totals and the 30-day burn rate. Use it to check whether there are enough credits before converting or extracting. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `months` | number | no |  | Months. How many calendar months to include, counting the current one (1-36). Defaults to 12. |

Output fields:

- `current_balance`: Current Balance (Credits) (number)
- `start_month`: Start Month
- `end_month`: End Month
- `auto_topup_enabled`: Auto Top-Up Enabled (boolean)
- `auto_topup_threshold_credits`: Auto Top-Up Threshold (Credits) (number)
- `monthly`: Monthly Usage
- `monthly[].month`: Month
- `monthly[].credits_used`: Credits Used (number)
- `monthly[].pages_processed`: Pages Processed (number)
- `monthly[].documents_processed`: Documents Processed (number)
- `totals`: Totals
- `totals.credits_used`: Credits Used (number)
- `totals.pages_processed`: Pages Processed (number)
- `totals.documents_processed`: Documents Processed (number)
- `burn`: Burn Rate
- `burn.daily_avg_credits_30d`: Daily Average Credits (30 Days) (number)
- `burn.days_remaining`: Days Remaining (number)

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
