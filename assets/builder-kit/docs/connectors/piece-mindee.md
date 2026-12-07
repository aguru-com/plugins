# Mindee

Document automation API

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-mindee'
```

Categories: ARTIFICIAL_INTELLIGENCE, PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Sign in to the Mindee platform at [app.mindee.com](https://app.mindee.com).
> 2. Open **API Keys** and create a key.
> 3. Copy the key and paste it here.
>
> Keys from the legacy platform (platform.mindee.com) only work with the **Predict Document (Legacy v1)** action.

## Actions

### `extract_document`

**Extract Document.** Extract structured data (for example invoice totals, receipt line items, ID details) from a document with a Mindee extraction model. Returns the fields defined in the model data schema as name to value pairs. Waits up to 4 minutes; if Mindee is still processing, the step fails with the job ID so you can collect it later with Get Job Status and Get Result. Each run spends Mindee page credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. Your Mindee Extraction model. Models are created at app.mindee.com. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The document to process (PDF, JPEG, PNG, WEBP, TIFF or HEIC). Files are not supported; an action that needs one fails. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |
| `rag` | boolean | no | `false` | Use RAG. Use the RAG documents uploaded for this model to improve accuracy. |
| `raw_text` | boolean | no | `false` | Include Raw Text. Also return the full text of the document. |
| `confidence` | boolean | no | `false` | Include Confidence. Return a confidence level (Certain, High or Medium) for each top-level field. |
| `text_context` | string | no |  | Text Context. Optional hint for the model for this document, for example "This is a grocery receipt.". |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `fields`: Extracted Fields (an object whose keys vary)
- `field_confidence`: Field Confidence (an object whose keys vary)
- `raw_text`: Raw Text
- `rag_document_id`: Matched RAG Document ID

### `classify_document`

**Classify Document.** Identify which document type (from the classes configured in a Mindee classification model) a file is. Returns document_type. Waits up to 4 minutes; if Mindee is still processing, the step fails with the job ID so you can collect it later with Get Job Status and Get Result. Each run spends Mindee page credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. Your Mindee Classification model. Models are created at app.mindee.com. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The document to process (PDF, JPEG, PNG, WEBP, TIFF or HEIC). Files are not supported; an action that needs one fails. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `document_type`: Document Type
- `fields`: Extracted Fields (an object whose keys vary)

### `crop_document`

**Crop Document.** Detect the separate objects in one image or page (for example several receipts or cards scanned together) with a Mindee crop model. Returns each object type, page and polygon. Waits up to 4 minutes; if Mindee is still processing, the step fails with the job ID so you can collect it later with Get Job Status and Get Result. Each run spends Mindee page credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. Your Mindee Crop model. Models are created at app.mindee.com. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The document to process (PDF, JPEG, PNG, WEBP, TIFF or HEIC). Files are not supported; an action that needs one fails. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `crops`: Crops
- `crops[].object_type`: Object Type
- `crops[].page`: Page Index (number)
- `crops[].polygon`: Polygon
- `crops[].fields`: Extracted Fields (an object whose keys vary)

### `ocr_document`

**Read Document Text (OCR).** Read the full text of a document page by page with a Mindee OCR model. Returns the text and per-page content. Waits up to 4 minutes; if Mindee is still processing, the step fails with the job ID so you can collect it later with Get Job Status and Get Result. Each run spends Mindee page credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. Your Mindee OCR model. Models are created at app.mindee.com. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The document to process (PDF, JPEG, PNG, WEBP, TIFF or HEIC). Files are not supported; an action that needs one fails. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `text`: Full Text
- `pages`: Pages
- `pages[].page`: Page Index (number)
- `pages[].content`: Content
- `pages[].word_count`: Word Count (number)

### `split_document`

**Split Document.** Find the separate documents inside one multi-page file with a Mindee split model. Returns each document type with its 0-based start and end page. Waits up to 4 minutes; if Mindee is still processing, the step fails with the job ID so you can collect it later with Get Job Status and Get Result. Each run spends Mindee page credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. Your Mindee Split model. Models are created at app.mindee.com. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The document to process (PDF, JPEG, PNG, WEBP, TIFF or HEIC). Files are not supported; an action that needs one fails. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `splits`: Documents
- `splits[].document_type`: Document Type
- `splits[].start_page`: Start Page Index (number)
- `splits[].end_page`: End Page Index (number)
- `splits[].page_count`: Page Count (number)
- `splits[].fields`: Extracted Fields (an object whose keys vary)

### `get_job_status`

**Get Job Status.** Check a Mindee processing job by job_id (returned when an extract/classify/crop/OCR/split run hit its wait limit). When status is Processed it returns product and inference_id for Get Result. Read-only, free, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `job_id` | string | yes |  | Job ID. |

Output fields:

- `job_id`: Job ID
- `status`: Status
- `completed`: Completed (boolean)
- `product`: Product
- `inference_id`: Inference ID
- `model_id`: Model ID
- `filename`: File Name
- `alias`: Alias
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `error`: Error

### `get_result`

**Get Result.** Get the result of a finished Mindee inference by product (extraction, classification, crop, ocr, split) and inference_id (from Get Job Status). Returns the same shape as the run actions. Only for runs that returned completed=false: once a result has been fetched, Mindee may delete the job and inference (depending on the account data retention setting) and this returns not found. Read-only, free. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `product` | string | yes | `"extraction"` | Product. The Mindee product that ran the inference. One of `"extraction"`, `"classification"`, `"crop"`, `"ocr"`, `"split"`. |
| `inference_id` | string | yes |  | Inference ID. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `fields`: Extracted Fields (an object whose keys vary)
- `field_confidence`: Field Confidence (an object whose keys vary)
- `raw_text`: Raw Text (Extraction)
- `rag_document_id`: Matched RAG Document ID (Extraction)
- `document_type`: Document Type (Classification)
- `crops`: Crops
- `crops[].object_type`: Object Type
- `crops[].page`: Page Index (number)
- `crops[].polygon`: Polygon
- `crops[].fields`: Extracted Fields (an object whose keys vary)
- `text`: Full Text
- `pages`: Pages
- `pages[].page`: Page Index (number)
- `pages[].content`: Content
- `pages[].word_count`: Word Count (number)
- `splits`: Documents
- `splits[].document_type`: Document Type
- `splits[].start_page`: Start Page Index (number)
- `splits[].end_page`: End Page Index (number)
- `splits[].page_count`: Page Count (number)
- `splits[].fields`: Extracted Fields (an object whose keys vary)

### `list_models`

**List Models.** List the Mindee models available to this API key, optionally filtered by name or model_type (extraction, classification, crop, ocr, split). Use it to find the model_id the run actions need. Read-only, free, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_type` | string | no |  | Model Type. One of `"extraction"`, `"classification"`, `"crop"`, `"ocr"`, `"split"`. |
| `name` | string | no |  | Name Contains. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `per_page` | number | no | `50` | Per Page. Between 1 and 100. |

Output fields:

- `models`: Models
- `models[].id`: Model ID
- `models[].name`: Name
- `models[].model_type`: Model Type
- `models[].webhooks`: Webhooks
- `models[].webhooks[].id`: Webhook ID
- `models[].webhooks[].name`: Name
- `models[].webhooks[].url`: URL (url)
- `page`: Page (number)
- `per_page`: Per Page (number)
- `total_items`: Total Items (number)
- `total_pages`: Total Pages (number)

### `upload_rag_document`

**Upload RAG Document.** Upload a reference document to a Mindee extraction model for retrieval-augmented extraction. Creates a new RAG document on every run. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. The extraction model the RAG documents belong to. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The reference document (PDF or image). Files are not supported; an action that needs one fails. |

Output fields:

- `id`: RAG Document ID
- `model_id`: Model ID
- `filename`: File Name
- `status`: Status
- `created_at`: Created At (datetime)
- `total_matches`: Times Matched (number)
- `last_match_at`: Last Matched At (datetime)
- `annotation`: Annotation
- `annotation.fields`: Annotated Fields (an object whose keys vary)

### `get_rag_document`

**Get RAG Document.** Get one Mindee RAG document by ID with its status (Processing, Failed, Draft, Active), match count and field annotation. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | RAG Document ID. |

Output fields:

- `id`: RAG Document ID
- `model_id`: Model ID
- `filename`: File Name
- `status`: Status
- `created_at`: Created At (datetime)
- `total_matches`: Times Matched (number)
- `last_match_at`: Last Matched At (datetime)
- `annotation`: Annotation
- `annotation.fields`: Annotated Fields (an object whose keys vary)

### `update_rag_document`

**Update RAG Document.** Update a Mindee RAG document: set status to Active (used in matching; Mindee requires at least one annotation field with "selected": true) or Draft (ignored), and/or replace its annotation ({"fields": {"<field>": {"value": ..., "selected": true}}}). Setting the same values again has the same effect, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | RAG Document ID. |
| `status` | string | no |  | Status. Active documents are used for matching; Draft documents are ignored. One of `"Active"`, `"Draft"`. |
| `annotation` | JSON | no |  | Annotation. Optional. Replaces the field annotation of the document. |

Output fields:

- `id`: RAG Document ID
- `model_id`: Model ID
- `filename`: File Name
- `status`: Status
- `created_at`: Created At (datetime)
- `total_matches`: Times Matched (number)
- `last_match_at`: Last Matched At (datetime)
- `annotation`: Annotation
- `annotation.fields`: Annotated Fields (an object whose keys vary)

### `delete_rag_document`

**Delete RAG Document.** Permanently delete a Mindee RAG document by ID. It can not be restored; a second call fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_id` | string | yes |  | RAG Document ID. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: RAG Document ID

### `search_rag_documents`

**Search RAG Documents.** List the RAG documents of one Mindee extraction model (model_id required), optionally filtered by file name, with paging. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model. The extraction model the RAG documents belong to. A value the product loads from the provider, such as an id; write the value itself. |
| `filename` | string | no |  | File Name Contains. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `per_page` | number | no | `50` | Per Page. Between 1 and 100. |

Output fields:

- `rag_documents`: RAG Documents
- `rag_documents[].id`: RAG Document ID
- `rag_documents[].model_id`: Model ID
- `rag_documents[].filename`: File Name
- `rag_documents[].status`: Status
- `rag_documents[].created_at`: Created At (datetime)
- `rag_documents[].total_matches`: Times Matched (number)
- `rag_documents[].last_match_at`: Last Matched At (datetime)
- `page`: Page (number)
- `per_page`: Per Page (number)
- `total_items`: Total Items (number)
- `total_pages`: Total Pages (number)

### `mindee_predict_document`

**Predict Document (Legacy v1).** Legacy Mindee v1 prediction for existing flows: parses a receipt, invoice, passport, bank account details, proof of address or financial document with a v1 API key. Read-only analysis, idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_name` | string | yes | `"mindee"` | Account Name. Keep "mindee" for the off-the-shelf APIs. |
| `api_name` | string | yes | `"invoices/v4"` | API Name. The Mindee v1 API to use. One of `"invoices/v4"`, `"expense_reports/v5"`, `"financial_document/v1"`, `"passport/v1"`, `"bank_account_details/v1"`, `"proof_of_address/v1"`, `"invoices/v3"`, `"expense_reports/v4"`. |
| `upload` | file | no |  | File. The document to parse. Leave empty to use File URL or Base64 instead. Files are not supported; an action that needs one fails. |
| `file` | string | no |  | File URL or Base64. An http(s) URL or Base64 string, used when File is empty. |

Output fields:

- `document.id`: Document ID
- `document.name`: File Name
- `document.n_pages`: Page Count (number)
- `document.inference.product.name`: Product
- `document.inference.product.version`: Product Version
- `document.inference.prediction`: Prediction (an object whose keys vary)
- `document.inference.pages`: Page Predictions
- `document.inference.pages[].id`: Page Index (number)
- `document.inference.pages[].prediction`: Prediction (an object whose keys vary)
- `api_request.status`: Request Status

### `extract_document_ai`

**Extract Document (AI).** Extract structured data (for example invoice totals, receipt line items, ID details) from a document with a Mindee extraction model. Returns the fields defined in the model data schema as name to value pairs. Waits up to 4 minutes; if Mindee is still processing it returns completed=false and a job_id for Get Job Status and Get Result. Each run spends Mindee page credits. Get the model ID from List Models (model_type extraction). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee Extraction model, from List Models. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the document. Mindee downloads it directly. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |
| `rag` | boolean | no | `false` | Use RAG. Use the RAG documents uploaded for this model to improve accuracy. |
| `raw_text` | boolean | no | `false` | Include Raw Text. Also return the full text of the document. |
| `confidence` | boolean | no | `false` | Include Confidence. Return a confidence level (Certain, High or Medium) for each top-level field. |
| `text_context` | string | no |  | Text Context. Optional hint for the model for this document, for example "This is a grocery receipt.". |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `fields`: Extracted Fields (an object whose keys vary)
- `field_confidence`: Field Confidence (an object whose keys vary)
- `raw_text`: Raw Text
- `rag_document_id`: Matched RAG Document ID

### `classify_document_ai`

**Classify Document (AI).** Identify which document type (from the classes configured in a Mindee classification model) a file is. Returns document_type. Waits up to 4 minutes; if Mindee is still processing it returns completed=false and a job_id for Get Job Status and Get Result. Each run spends Mindee page credits. Get the model ID from List Models (model_type classification). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee Classification model, from List Models. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the document. Mindee downloads it directly. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `document_type`: Document Type
- `fields`: Extracted Fields (an object whose keys vary)

### `crop_document_ai`

**Crop Document (AI).** Detect the separate objects in one image or page (for example several receipts or cards scanned together) with a Mindee crop model. Returns each object type, page and polygon. Waits up to 4 minutes; if Mindee is still processing it returns completed=false and a job_id for Get Job Status and Get Result. Each run spends Mindee page credits. Get the model ID from List Models (model_type crop). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee Crop model, from List Models. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the document. Mindee downloads it directly. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `crops`: Crops
- `crops[].object_type`: Object Type
- `crops[].page`: Page Index (number)
- `crops[].polygon`: Polygon
- `crops[].fields`: Extracted Fields (an object whose keys vary)

### `ocr_document_ai`

**Read Document Text (OCR) (AI).** Read the full text of a document page by page with a Mindee OCR model. Returns the text and per-page content. Waits up to 4 minutes; if Mindee is still processing it returns completed=false and a job_id for Get Job Status and Get Result. Each run spends Mindee page credits. Get the model ID from List Models (model_type ocr). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee OCR model, from List Models. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the document. Mindee downloads it directly. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `text`: Full Text
- `pages`: Pages
- `pages[].page`: Page Index (number)
- `pages[].content`: Content
- `pages[].word_count`: Word Count (number)

### `split_document_ai`

**Split Document (AI).** Find the separate documents inside one multi-page file with a Mindee split model. Returns each document type with its 0-based start and end page. Waits up to 4 minutes; if Mindee is still processing it returns completed=false and a job_id for Get Job Status and Get Result. Each run spends Mindee page credits. Get the model ID from List Models (model_type split). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee Split model, from List Models. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the document. Mindee downloads it directly. |
| `alias` | string | no |  | Alias. Optional tag of your own (for example an internal document ID). Mindee returns it with the job and result. |

Output fields:

- `completed`: Completed (boolean)
- `status`: Status
- `message`: Message
- `product`: Product
- `job_id`: Job ID
- `inference_id`: Inference ID
- `model_id`: Model ID
- `alias`: Alias
- `file`: File
- `file.name`: File Name
- `file.page_count`: Page Count (number)
- `file.mime_type`: MIME Type
- `splits`: Documents
- `splits[].document_type`: Document Type
- `splits[].start_page`: Start Page Index (number)
- `splits[].end_page`: End Page Index (number)
- `splits[].page_count`: Page Count (number)
- `splits[].fields`: Extracted Fields (an object whose keys vary)

### `upload_rag_document_ai`

**Upload RAG Document (AI).** Upload a reference document (downloaded from a public https:// URL, max 50 MB; private or local addresses are refused) to a Mindee extraction model so runs with rag=true can match it. Needs the extraction model_id from List Models. Not idempotent: each call creates another RAG document; delete extras with Delete RAG Document. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model_id` | string | yes |  | Model ID. UUID of a Mindee extraction model. |
| `file_url` | string | yes |  | File URL. Public https:// URL of the reference document. |

Output fields:

- `id`: RAG Document ID
- `model_id`: Model ID
- `filename`: File Name
- `status`: Status
- `created_at`: Created At (datetime)
- `total_matches`: Times Matched (number)
- `last_match_at`: Last Matched At (datetime)
- `annotation`: Annotation
- `annotation.fields`: Annotated Fields (an object whose keys vary)

### `custom_api_call`

**Custom API Call.** Send any request to the Mindee API with the connection key, for endpoints the other actions do not cover. Only https://api-v2.mindee.net (v2, relative paths) and https://api.mindee.net (v1) are allowed. Returns status, headers and body. Can spend credits or change data depending on the endpoint. Needs authentication.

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
