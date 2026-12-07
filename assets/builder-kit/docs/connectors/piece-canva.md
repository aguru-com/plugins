# Canva

Create, export and organize Canva designs and assets

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-canva'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> To connect Canva, follow these steps:
> 1. Go to https://www.canva.com/developers/integrations and sign in.
> 2. Click **Create an integration** and fill in the app name and description.
> 3. Under **Configure** → **Authentication**, set the redirect URL to the one shown above.
> 4. Under **Configure** → **Scopes**, enable: `design:content:read`, `design:content:write`, `design:meta:read`, `asset:read`, `asset:write`, `folder:read`, `folder:write`, `profile:read`.
> 5. Copy the **Client ID** and **Client secret** and paste them above.

## Actions

### `create_design`

**Create Design.** Creates a new Canva design from a preset type or custom pixel size. Human step; agents use canva_create_design. Not idempotent: each run creates another design. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designTypeOption` | string | yes | `"preset"` | Design Type. Choose a preset design type or custom dimensions. One of `"preset"`, `"custom"`. |
| `presetName` | string | no |  | Preset Design Type. Used when Design Type is Preset. One of `"doc"`, `"whiteboard"`, `"presentation"`, `"email"`. |
| `customWidth` | number | no |  | Custom Width (pixels). Used when Design Type is Custom size. 40-8000. Width x height must not exceed 25,000,000. |
| `customHeight` | number | no |  | Custom Height (pixels). Used when Design Type is Custom size. 40-8000. |
| `title` | string | no |  | Design Title. Optional name for the design (1-255 characters). Canva picks one if empty. |
| `assetId` | string | no |  | Image Asset. Optional image from your Canva library to add to the design. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `design`: Design
- `design.id`: Design ID
- `design.title`: Title
- `design.urls`: Links
- `design.urls.edit_url`: Edit URL (url)
- `design.urls.view_url`: View URL (url)
- `design.owner`: Owner
- `design.owner.user_id`: User ID
- `design.owner.team_id`: Team ID
- `design.page_count`: Page Count (number)
- `design.design_types`: Design Types
- `design.created_at`: Created At (Unix seconds) (number)
- `design.updated_at`: Updated At (Unix seconds) (number)
- `design.thumbnail`: Thumbnail
- `design.thumbnail.url`: Thumbnail URL (image)
- `design.thumbnail.width`: Thumbnail Width (number)
- `design.thumbnail.height`: Thumbnail Height (number)
- `message`: Message

### `get_design`

**Get Design.** Gets one Canva design by ID. Human step; agents use canva_get_design. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design. The design to look up. Type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `design`: Design
- `design.id`: Design ID
- `design.title`: Title
- `design.urls`: Links
- `design.urls.edit_url`: Edit URL (url)
- `design.urls.view_url`: View URL (url)
- `design.owner`: Owner
- `design.owner.user_id`: User ID
- `design.owner.team_id`: Team ID
- `design.page_count`: Page Count (number)
- `design.design_types`: Design Types
- `design.created_at`: Created At (Unix seconds) (number)
- `design.updated_at`: Updated At (Unix seconds) (number)
- `design.thumbnail`: Thumbnail
- `design.thumbnail.url`: Thumbnail URL (image)
- `design.thumbnail.width`: Thumbnail Width (number)
- `design.thumbnail.height`: Thumbnail Height (number)
- `message`: Message

### `upload_asset`

**Upload Asset.** Uploads a file to the Canva library. Human step; agents use canva_upload_asset_from_url. Not idempotent: each run creates another asset. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Asset File. Images (max 50MB): JPG, JPEG, PNG, HEIC, GIF, TIFF, WEBP. Videos (max 500MB): M4V, MKV, MP4, MPEG, MOV, WEBM. Files are not supported; an action that needs one fails. |
| `assetName` | string | yes |  | Asset Name. Name for the asset (max 50 characters). |
| `waitForCompletion` | boolean | no | `true` | Wait for Completion. Wait until Canva finishes the job and return the result. Turn off to return the job ID right away and check it later with Get Job Status. |
| `maxWaitSeconds` | number | no | `120` | Maximum Wait (seconds). How long to wait for Canva before failing with the job ID (5-300, default 120). |

Output fields:

- `success`: Success (boolean)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `job`: Job
- `job.id`: Job ID
- `job.status`: Status
- `job.asset`: Asset
- `job.asset.id`: Asset ID
- `job.asset.name`: Name
- `job.asset.type`: Type
- `job.asset.tags`: Tags
- `job.asset.import_status`: Import Status
- `job.asset.import_status.state`: State
- `job.asset.import_status.error`: Error
- `job.asset.import_status.error.code`: Error Code
- `job.asset.import_status.error.message`: Error Message
- `job.asset.created_at`: Created At (Unix seconds) (number)
- `job.asset.updated_at`: Updated At (Unix seconds) (number)
- `job.asset.thumbnail`: Thumbnail
- `job.asset.thumbnail.url`: Thumbnail URL (image)
- `job.asset.thumbnail.width`: Thumbnail Width (number)
- `job.asset.thumbnail.height`: Thumbnail Height (number)
- `file_info`: File Info
- `file_info.name`: File Name
- `file_info.size_mb`: Size (MB) (number)
- `file_info.type`: Asset Type
- `file_info.format`: Format
- `message`: Message

### `import_design`

**Import Design.** Imports a file as a new Canva design. Human step; agents use canva_import_design_from_url. Not idempotent: each run creates new designs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Design File. Supported: AI, PSD, KEY, NUMBERS, PAGES, XLS, XLSX, PPT, PPTX, DOC, DOCX, ODG, ODP, ODS, ODT, PDF. Files are not supported; an action that needs one fails. |
| `designTitle` | string | yes |  | Design Title. Title for the imported design (max 50 characters). |
| `autoDetectMimeType` | boolean | no | `true` | Auto-detect File Type. Let Canva detect the file type. Turn off to send the type based on the file extension. |
| `waitForCompletion` | boolean | no | `true` | Wait for Completion. Wait until Canva finishes the job and return the result. Turn off to return the job ID right away and check it later with Get Job Status. |
| `maxWaitSeconds` | number | no | `120` | Maximum Wait (seconds). How long to wait for Canva before failing with the job ID (5-300, default 120). |

Output fields:

- `success`: Success (boolean)
- `designs`: Imported Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `job`: Job
- `job.id`: Job ID
- `job.status`: Status
- `job.result`: Result
- `job.result.designs`: Designs
- `job.result.designs[].id`: Design ID
- `job.result.designs[].title`: Title
- `job.result.designs[].urls`: Links
- `job.result.designs[].urls.edit_url`: Edit URL (url)
- `job.result.designs[].urls.view_url`: View URL (url)
- `job.result.designs[].owner`: Owner
- `job.result.designs[].owner.user_id`: User ID
- `job.result.designs[].owner.team_id`: Team ID
- `job.result.designs[].page_count`: Page Count (number)
- `job.result.designs[].design_types`: Design Types
- `job.result.designs[].created_at`: Created At (Unix seconds) (number)
- `job.result.designs[].updated_at`: Updated At (Unix seconds) (number)
- `job.result.designs[].thumbnail`: Thumbnail
- `job.result.designs[].thumbnail.url`: Thumbnail URL (image)
- `job.result.designs[].thumbnail.width`: Thumbnail Width (number)
- `job.result.designs[].thumbnail.height`: Thumbnail Height (number)
- `file_info`: File Info
- `file_info.title`: Title
- `file_info.size_mb`: Size (MB) (number)
- `file_info.format`: Format
- `file_info.extension`: Extension
- `file_info.mime_type`: MIME Type
- `message`: Message

### `export_design`

**Export Design.** Exports a Canva design to files. Human step; agents use canva_export_design. Not idempotent: each run starts a new export job. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design. The design to export. Type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `exportFormat` | string | yes |  | Export Format. The file format to export to. One of `"pdf"`, `"jpg"`, `"png"`, `"gif"`, `"pptx"`, `"mp4"`. |
| `exportQuality` | string | no | `"regular"` | Export Quality. Pro quality can fail if the design has premium elements you have not licensed. One of `"regular"`, `"pro"`. |
| `pages` | array | no |  | Specific Pages. Page numbers to export (first page is 1). Leave empty for all pages. |
| `jpegQuality` | number | no | `80` | JPEG Quality. JPG only: compression quality from 1 to 100 (default 80). |
| `pdfSize` | string | no | `"a4"` | PDF Paper Size. PDF only, Canva Docs only. One of `"a4"`, `"a3"`, `"letter"`, `"legal"`. |
| `mp4Quality` | string | no | `"horizontal_1080p"` | MP4 Quality. MP4 only: orientation and resolution. One of `"horizontal_480p"`, `"horizontal_720p"`, `"horizontal_1080p"`, `"horizontal_4k"`, `"vertical_480p"`, `"vertical_720p"`, `"vertical_1080p"`, `"vertical_4k"`. |
| `customWidth` | number | no |  | Custom Width (pixels). JPG, PNG and GIF only (40-25000). Leave empty for the design size. |
| `customHeight` | number | no |  | Custom Height (pixels). JPG, PNG and GIF only (40-25000). Leave empty for the design size. |
| `pngLossless` | boolean | no | `true` | PNG Lossless. PNG only: export without compression. Lossy PNG needs a Canva Pro plan. |
| `pngTransparentBackground` | boolean | no | `false` | PNG Transparent Background. PNG only: transparent background (Canva Pro feature). |
| `pngSingleImage` | boolean | no | `false` | PNG Merge Pages. PNG only: merge a multi-page design into one image. |
| `waitForCompletion` | boolean | no | `true` | Wait for Completion. Wait until Canva finishes the job and return the result. Turn off to return the job ID right away and check it later with Get Job Status. |
| `maxWaitSeconds` | number | no | `120` | Maximum Wait (seconds). How long to wait for Canva before failing with the job ID (5-300, default 120). |

Output fields:

- `success`: Success (boolean)
- `download_urls`: Download URLs (valid 24 hours)
- `job`: Job
- `job.id`: Job ID
- `job.status`: Status
- `job.urls`: Download URLs
- `export_info`: Export Info
- `export_info.design_id`: Design ID
- `export_info.format`: Format
- `export_info.quality`: Quality
- `export_info.pages`: Pages
- `export_info.dimensions`: Dimensions
- `message`: Message

### `move_folder_item`

**Move Folder Item.** Moves a Canva design or image into a folder. Human step; agents use canva_move_folder_item. Repeating the same move leaves the item in the same folder. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `to_folder_id` | string | yes |  | Destination Folder. The folder to move the item to. A value the product loads from the provider, such as an id; write the value itself. |
| `item_type` | string | yes | `"design"` | Item Type. The kind of item to move. One of `"design"`, `"image"`. |
| `item_id` | string | yes |  | Item to Move. The design or image to move. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `moved_item_id`: Moved Item ID
- `destination_folder_id`: Destination Folder ID
- `message`: Message

### `find_design`

**Find Design.** Searches Canva designs. Human step; agents use canva_list_designs. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Query. Keywords to search designs by. Leave empty to list all designs. |
| `ownership` | string | no | `"any"` | Ownership. Which designs to include. One of `"any"`, `"owned"`, `"shared"`. |
| `sort_by` | string | no | `"modified_descending"` | Sort By. How to order the results. One of `"modified_descending"`, `"relevance"`, `"modified_ascending"`, `"title_ascending"`, `"title_descending"`. |
| `limit` | number | no | `20` | Result Limit. How many designs to return (1-100, default 20). |
| `continuation` | string | no |  | Continuation Token. Token from a previous run to get the next page. |

Output fields:

- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `total_found`: Designs Returned (number)
- `has_more`: Has More (boolean)
- `continuation_token`: Continuation Token
- `search_query`: Search Query
- `ownership_filter`: Ownership Filter
- `sort_order`: Sort Order
- `design_ids`: Design IDs
- `design_titles`: Design Titles

### `get_folder`

**Get Folder.** Gets one Canva folder by ID. Human step; agents use canva_list_folder_items. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folder_id` | string | yes |  | Folder. The folder to look up. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `folder`: Folder
- `folder.id`: Folder ID
- `folder.name`: Name
- `folder.created_at`: Created At (Unix seconds) (number)
- `folder.updated_at`: Updated At (Unix seconds) (number)
- `folder.thumbnail`: Thumbnail
- `folder.thumbnail.url`: Thumbnail URL (image)
- `folder.thumbnail.width`: Thumbnail Width (number)
- `folder.thumbnail.height`: Thumbnail Height (number)
- `folder_id`: Folder ID
- `folder_name`: Folder Name
- `created_date`: Created (datetime)
- `updated_date`: Updated (datetime)
- `has_thumbnail`: Has Thumbnail (boolean)
- `thumbnail_url`: Thumbnail URL (image)

### `get_asset`

**Get Asset.** Gets one Canva library asset by ID. Human step; agents use canva_get_asset. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `asset_id` | string | yes |  | Asset. The asset to look up. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `asset_id`: Asset ID
- `asset_name`: Asset Name
- `asset_type`: Asset Type
- `tags_count`: Tag Count (number)
- `tags_list`: Tags (comma separated)
- `created_date`: Created (datetime)
- `updated_date`: Updated (datetime)
- `has_thumbnail`: Has Thumbnail (boolean)
- `thumbnail_url`: Thumbnail URL (image)
- `thumbnail_dimensions`: Thumbnail Dimensions
- `is_imported_successfully`: Imported Successfully (boolean)
- `import_status_state`: Import Status
- `import_error_message`: Import Error Message

### `list_folder_items`

**List Folder Items.** Lists items in a Canva folder. Human step; agents use canva_list_folder_items. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | yes |  | Folder. The folder to list. A value the product loads from the provider, such as an id; write the value itself. |
| `itemTypes` | array | no |  | Item Types. Only return these kinds of items. Leave empty for designs, folders and images. One of `"design"`, `"folder"`, `"image"`. |
| `sortBy` | string | no | `"modified_descending"` | Sort By. How to order the items. One of `"modified_descending"`, `"modified_ascending"`, `"created_descending"`, `"created_ascending"`, `"title_ascending"`, `"title_descending"`. |
| `limit` | number | no | `50` | Limit. How many items to return (1-100, default 50). |
| `continuation` | string | no |  | Continuation Token. Token from a previous run to get the next page. |

Output fields:

- `items`: Items
- `items[].type`: Item Type
- `items[].id`: Item ID
- `items[].name`: Name
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].thumbnail_url`: Thumbnail URL (image)
- `items[].edit_url`: Edit URL (url)
- `items[].view_url`: View URL (url)
- `items[].tags`: Tags
- `has_more`: Has More (boolean)
- `continuation`: Continuation Token

### `create_folder`

**Create Folder.** Creates a Canva folder. Human step; agents use canva_create_folder. Not idempotent: each run creates another folder, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Folder Name. Name of the new folder (1-255 characters). |
| `parentFolderId` | string | yes |  | Parent Folder. Where to create the folder. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `folder`: Folder
- `folder.id`: Folder ID
- `folder.name`: Name
- `folder.created_at`: Created At (Unix seconds) (number)
- `folder.updated_at`: Updated At (Unix seconds) (number)
- `folder.thumbnail`: Thumbnail
- `folder.thumbnail.url`: Thumbnail URL (image)
- `folder.thumbnail.width`: Thumbnail Width (number)
- `folder.thumbnail.height`: Thumbnail Height (number)

### `get_job_status`

**Get Job Status.** Checks a Canva async job. Human step; agents use canva_get_export_job, canva_get_asset_upload_job or canva_get_import_job. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobType` | string | yes |  | Job Type. The action that started the job. One of `"export"`, `"asset_upload"`, `"url_asset_upload"`, `"import"`, `"url_import"`. |
| `jobId` | string | yes |  | Job ID. The job ID returned by the action that started the job. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_list_designs`

**List Designs.** Searches the user's Canva designs by keyword (title or content), or lists all designs when query is empty. Returns up to limit designs (1-100) with IDs, titles, edit/view links and page counts, plus a continuation token when more exist. Use this to find a design ID before canva_get_design, canva_export_design or canva_move_folder_item. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Query. Search words (max 255 characters). Empty lists all designs. |
| `ownership` | string | no |  | Ownership. any, owned or shared. Default any. One of `"any"`, `"owned"`, `"shared"`. |
| `sortBy` | string | no |  | Sort By. Default relevance. One of `"relevance"`, `"modified_descending"`, `"modified_ascending"`, `"title_ascending"`, `"title_descending"`. |
| `limit` | number | no |  | Limit. Designs per page, 1-100. Default 25. |
| `continuation` | string | no |  | Continuation. Continuation token from the previous page. |

Output fields:

- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `has_more`: Has More (boolean)
- `continuation`: Continuation Token

### `canva_get_design`

**Get Design.** Returns metadata for one Canva design: title, owner, temporary edit/view links (valid 30 days), page count and thumbnail. Needs the design ID; use canva_list_designs to find it. Fails with 404 when the design does not exist or is not shared with the user. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design ID. The Canva design ID. |

Output fields:

- `design`: Design
- `design.id`: Design ID
- `design.title`: Title
- `design.urls`: Links
- `design.urls.edit_url`: Edit URL (url)
- `design.urls.view_url`: View URL (url)
- `design.owner`: Owner
- `design.owner.user_id`: User ID
- `design.owner.team_id`: Team ID
- `design.page_count`: Page Count (number)
- `design.design_types`: Design Types
- `design.created_at`: Created At (Unix seconds) (number)
- `design.updated_at`: Updated At (Unix seconds) (number)
- `design.thumbnail`: Thumbnail
- `design.thumbnail.url`: Thumbnail URL (image)
- `design.thumbnail.width`: Thumbnail Width (number)
- `design.thumbnail.height`: Thumbnail Height (number)

### `canva_create_design`

**Create Design.** Creates a new blank Canva design. Give either presetName (doc, whiteboard, presentation, email) or width and height in pixels (40-8000 each, area at most 25,000,000), and optionally a title and an image assetId to place in it. Returns the design with its ID and edit link. Untouched blank designs are deleted by Canva after 7 days. To turn an existing file into a design use canva_import_design_from_url instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presetName` | string | no |  | Preset Name. Preset design type. Leave empty when giving width and height. One of `"doc"`, `"whiteboard"`, `"presentation"`, `"email"`. |
| `width` | number | no |  | Width. Custom width in pixels (40-8000). Needs height too. |
| `height` | number | no |  | Height. Custom height in pixels (40-8000). Needs width too. |
| `title` | string | no |  | Title. Design title, 1-255 characters. |
| `assetId` | string | no |  | Asset ID. Optional image asset ID to insert. |

Output fields:

- `design`: Design
- `design.id`: Design ID
- `design.title`: Title
- `design.urls`: Links
- `design.urls.edit_url`: Edit URL (url)
- `design.urls.view_url`: View URL (url)
- `design.owner`: Owner
- `design.owner.user_id`: User ID
- `design.owner.team_id`: Team ID
- `design.page_count`: Page Count (number)
- `design.design_types`: Design Types
- `design.created_at`: Created At (Unix seconds) (number)
- `design.updated_at`: Updated At (Unix seconds) (number)
- `design.thumbnail`: Thumbnail
- `design.thumbnail.url`: Thumbnail URL (image)
- `design.thumbnail.width`: Thumbnail Width (number)
- `design.thumbnail.height`: Thumbnail Height (number)

### `canva_export_design`

**Export Design.** Exports a Canva design to pdf, jpg, png, gif, pptx or mp4. Starts an export job and waits up to about 25 seconds. If status is success, urls holds one download link per page (valid 24 hours). If status is still in_progress, call canva_get_export_job with job_id. Fails when Canva reports the job failed (for example license_required for premium elements; retry with exportQuality regular). Call canva_get_export_formats first if unsure which formats a design supports. Each call starts a new job. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design ID. The Canva design ID. |
| `format` | string | yes |  | Format. Export file type. One of `"pdf"`, `"jpg"`, `"png"`, `"gif"`, `"pptx"`, `"mp4"`. |
| `pages` | array | no |  | Pages. Page numbers to export, first page is 1. Empty exports all pages. |
| `exportQuality` | string | no |  | Export Quality. regular (default) or pro. One of `"regular"`, `"pro"`. |
| `jpgQuality` | number | no |  | JPG Quality. jpg only, 1-100. Default 80. |
| `width` | number | no |  | Width. jpg, png or gif only: width in pixels (40-25000). |
| `height` | number | no |  | Height. jpg, png or gif only: height in pixels (40-25000). |
| `pdfSize` | string | no |  | PDF Size. pdf only, Canva Docs only. Default a4. One of `"a4"`, `"a3"`, `"letter"`, `"legal"`. |
| `mp4Quality` | string | no |  | MP4 Quality. mp4 only. Default horizontal_1080p. One of `"horizontal_480p"`, `"horizontal_720p"`, `"horizontal_1080p"`, `"horizontal_4k"`, `"vertical_480p"`, `"vertical_720p"`, `"vertical_1080p"`, `"vertical_4k"`. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_get_export_job`

**Get Export Job.** Checks an export job started by canva_export_design. status is in_progress, success or failed. On success, urls holds the download links (valid 24 hours, one per page). On failure, error_code and error_message say why. Wait a few seconds between checks while in_progress. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobId` | string | yes |  | Job ID. The job_id returned when the job was started. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_upload_asset_from_url`

**Upload Asset From URL.** Adds an image or video from a public URL to the user's Canva library (videos up to 100MB). Starts an upload job and waits up to about 25 seconds. If status is success, asset holds the new asset and its ID. If still in_progress, call canva_get_asset_upload_job with job_id. Fails when Canva reports the upload failed (file_too_big, fetch_failed, import_failed). Each call creates another asset. To turn a document into an editable design use canva_import_design_from_url instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. Public http(s) URL of the file (8-2048 characters). |
| `name` | string | yes |  | Name. Asset name, 1-255 characters. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_get_asset_upload_job`

**Get Asset Upload Job.** Checks an asset upload job started by canva_upload_asset_from_url. status is in_progress, success or failed. On success, asset holds the new asset with its ID. On failure, error_code and error_message say why. Wait a few seconds between checks while in_progress. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobId` | string | yes |  | Job ID. The job_id returned when the job was started. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_import_design_from_url`

**Import Design From URL.** Turns a file at a public URL (PDF, PPTX, DOCX, XLSX, Keynote, Pages, Numbers, PSD, AI, OpenDocument) into a new editable Canva design. Starts an import job and waits up to about 25 seconds. If status is success, designs holds the new design(s). If still in_progress, call canva_get_import_job with job_id. Fails when Canva reports the import failed. Each call creates new designs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. Public http(s) URL of the file (max 2048 characters). |
| `title` | string | yes |  | Title. Title for the new design, 1-255 characters. |
| `mimeType` | string | no |  | MIME Type. Optional MIME type of the file. Canva detects it when empty. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_get_import_job`

**Get Import Job.** Checks a design import job started by canva_import_design_from_url. status is in_progress, success or failed. On success, designs holds the new design(s); large files can be split into several designs. On failure, error_code and error_message say why. Wait a few seconds between checks while in_progress. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobId` | string | yes |  | Job ID. The job_id returned when the job was started. |

Output fields:

- `job_type`: Job Type
- `job_id`: Job ID
- `status`: Status
- `urls`: Download URLs (valid 24 hours)
- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)
- `designs`: Designs
- `designs[].id`: Design ID
- `designs[].title`: Title
- `designs[].urls`: Links
- `designs[].urls.edit_url`: Edit URL (url)
- `designs[].urls.view_url`: View URL (url)
- `designs[].owner`: Owner
- `designs[].owner.user_id`: User ID
- `designs[].owner.team_id`: Team ID
- `designs[].page_count`: Page Count (number)
- `designs[].design_types`: Design Types
- `designs[].created_at`: Created At (Unix seconds) (number)
- `designs[].updated_at`: Updated At (Unix seconds) (number)
- `designs[].thumbnail`: Thumbnail
- `designs[].thumbnail.url`: Thumbnail URL (image)
- `designs[].thumbnail.width`: Thumbnail Width (number)
- `designs[].thumbnail.height`: Thumbnail Height (number)
- `error_code`: Error Code
- `error_message`: Error Message

### `canva_list_folder_items`

**List Folder Items.** Lists the items in a Canva folder, one page at a time: each item has type (design, folder, image), id and name. Use folderId "root" for the top level of Projects and "uploads" for the Uploads folder; pass a returned folder id to go deeper. Video assets are not listed by Canva. Use the continuation token for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | yes |  | Folder ID. Folder ID, or root, or uploads. |
| `itemTypes` | array | no |  | Item Types. Any of design, folder, image. Empty returns all three. |
| `sortBy` | string | no |  | Sort By. Default modified_descending. One of `"modified_descending"`, `"modified_ascending"`, `"created_descending"`, `"created_ascending"`, `"title_ascending"`, `"title_descending"`. |
| `limit` | number | no |  | Limit. Items per page, 1-100. Default 50. |
| `continuation` | string | no |  | Continuation. Continuation token from the previous page. |

Output fields:

- `items`: Items
- `items[].type`: Item Type
- `items[].id`: Item ID
- `items[].name`: Name
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].thumbnail_url`: Thumbnail URL (image)
- `items[].edit_url`: Edit URL (url)
- `items[].view_url`: View URL (url)
- `items[].tags`: Tags
- `has_more`: Has More (boolean)
- `continuation`: Continuation Token

### `canva_create_folder`

**Create Folder.** Creates a folder and returns its ID. parentFolderId is "root" for the top level of Projects, "uploads" for the Uploads folder, or another folder ID. Canva allows duplicate names, so each call creates another folder; check canva_list_folder_items first to reuse an existing one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Folder name, 1-255 characters. |
| `parentFolderId` | string | yes |  | Parent Folder ID. root, uploads, or a folder ID. |

Output fields:

- `folder`: Folder
- `folder.id`: Folder ID
- `folder.name`: Name
- `folder.created_at`: Created At (Unix seconds) (number)
- `folder.updated_at`: Updated At (Unix seconds) (number)
- `folder.thumbnail`: Thumbnail
- `folder.thumbnail.url`: Thumbnail URL (image)
- `folder.thumbnail.width`: Thumbnail Width (number)
- `folder.thumbnail.height`: Thumbnail Height (number)

### `canva_move_folder_item`

**Move Folder Item.** Moves a design, image asset or folder (by itemId) into the folder toFolderId ("root" for the top level of Projects). Videos are not supported. Fails when the item is in several folders; that item must be moved in the Canva app. Repeating the same move leaves the item where it is. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. ID of the design, image or folder to move. |
| `toFolderId` | string | yes |  | To Folder ID. Destination folder ID, or root. |

Output fields:

- `success`: Success (boolean)
- `moved_item_id`: Moved Item ID
- `destination_folder_id`: Destination Folder ID
- `message`: Message

### `canva_get_asset`

**Get Asset.** Returns one image or video from the Canva library: name, type, tags, timestamps and thumbnail. Needs the asset ID (from canva_list_folder_items or canva_upload_asset_from_url). Assets are media, not designs; use canva_get_design for designs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. The Canva asset ID. |

Output fields:

- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)

### `canva_update_asset`

**Update Asset.** Changes the name and/or tags of an image or video in the Canva library. tags REPLACES all existing tags (send the full list); set clearTags to remove every tag. Omitted fields are left unchanged. Returns the updated asset. Repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. The Canva asset ID. |
| `name` | string | no |  | Name. New name, max 50 characters. Empty leaves it unchanged. |
| `tags` | array | no |  | Tags. Full replacement list of tags (max 50). Empty leaves tags unchanged. |
| `clearTags` | boolean | no | `false` | Clear Tags. Remove all tags from the asset. |

Output fields:

- `asset`: Asset
- `asset.id`: Asset ID
- `asset.name`: Name
- `asset.type`: Type
- `asset.tags`: Tags
- `asset.import_status`: Import Status
- `asset.import_status.state`: State
- `asset.import_status.error`: Error
- `asset.import_status.error.code`: Error Code
- `asset.import_status.error.message`: Error Message
- `asset.created_at`: Created At (Unix seconds) (number)
- `asset.updated_at`: Updated At (Unix seconds) (number)
- `asset.thumbnail`: Thumbnail
- `asset.thumbnail.url`: Thumbnail URL (image)
- `asset.thumbnail.width`: Thumbnail Width (number)
- `asset.thumbnail.height`: Thumbnail Height (number)

### `canva_get_design_pages`

**Get Design Pages.** Lists pages of a Canva design: page number, page ID, design type, width/height in pixels (bounded designs only) and a thumbnail URL valid 15 minutes. Use offset (first page 1, max 500) and limit (1-200, default 50) for long designs. Some design types (for example Canva Docs) have no pages and return an empty list. This Canva API is in preview and may change. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design ID. The Canva design ID. |
| `offset` | number | no |  | Offset. First page number to return, 1-500. Default 1. |
| `limit` | number | no |  | Limit. How many pages to return, 1-200. Default 50. |

Output fields:

- `pages`: Pages
- `pages[].page_number`: Page Number (number)
- `pages[].id`: Page ID
- `pages[].design_type`: Design Type
- `pages[].width`: Width (px) (number)
- `pages[].height`: Height (px) (number)
- `pages[].thumbnail_url`: Thumbnail URL (image)

### `canva_get_export_formats`

**Get Export Formats.** Returns which export formats a design supports (for example pdf, jpg, png, gif, pptx, mp4, svg). For each format, all_pages is true when every page supports it, otherwise page_numbers lists the pages that do. Call this before canva_export_design when unsure; canva_export_design accepts pdf, jpg, png, gif, pptx and mp4. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `designId` | string | yes |  | Design ID. The Canva design ID. |

Output fields:

- `formats`: Formats
- `formats[].format`: Format
- `formats[].all_pages`: Supported By All Pages (boolean)
- `formats[].page_numbers`: Supported Page Numbers

### `canva_delete_asset`

**Delete Asset.** Deletes one image or video from the user's Canva library by asset ID (moves it to Canva's trash). Only use when the user clearly asked to delete that asset; confirm the ID with canva_get_asset first. Not idempotent: a second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assetId` | string | yes |  | Asset ID. The Canva asset ID to delete. |

Output fields:

- `deleted`: Deleted (boolean)
- `asset_id`: Asset ID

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
