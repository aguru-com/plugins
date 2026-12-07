# Bannerbear

Automate image generation

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-bannerbear'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Bannerbear API key. Both key types work:
> - **V5 key** (starts with `bb_ak_v5_`): in Bannerbear open **Settings → API Keys** and create a key.
> - **V2 project key** (older accounts): open your project, then **Settings → API Key**.
>
> Master keys are not supported.

## Actions

### `bannerbear_create_image`

**Create Image.** Renders a new image (or PDF) from a Bannerbear template picked from a dropdown, with one input group per template layer. Agents should use Create Image from JSON instead. Each call submits a new render and uses a credit. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template` | string | yes |  | Template. The Bannerbear template to use. A value the product loads from the provider, such as an id; write the value itself. |
| `template_version` | number | no |  | Template version. Render a specific template version. Leave empty for latest. |
| `modifications` | object | yes |  | Template modifications. Values for each template layer. Empty fields are skipped. An object whose fields depend on other inputs; the product shows them. |
| `transparent` | boolean | no |  | Transparent background. Render a PNG with a transparent background. |
| `render_pdf` | boolean | no |  | Render a PDF. Also render a PDF (uses extra credits). |
| `metadata` | string | no |  | Metadata. Any text to store with the image, e.g. a record ID. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 2 minutes for the render; else return pending. |

Output fields:

- `uid`: Image ID
- `status`: Status
- `template_uid`: Template ID
- `image_url`: Image URL (url)
- `image_url_png`: PNG URL (url)
- `image_url_jpg`: JPG URL (url)
- `pdf_url`: PDF URL (url)
- `metadata`: Metadata
- `error`: Error
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `timed_out`: Still Rendering (Wait Timed Out) (boolean)

### `create_image_from_json`

**Create Image from JSON.** Render an image from a Bannerbear template ID and a JSON array of layer modifications. Call Get Template first to learn the layer names. Each call starts a new render and uses a credit, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_uid` | string | yes |  | Template ID. The template UID, from List Templates. |
| `modifications` | JSON | yes | `[{"name":"title","text":"Hello world"}]` | Layer Modifications. JSON array, one object per layer, each with "name". |
| `transparent` | boolean | no |  | Transparent Background. Render a PNG with a transparent background. |
| `render_pdf` | boolean | no |  | Render a PDF. Also render a PDF (uses extra credits). |
| `metadata` | string | no |  | Metadata. Any text to store with the image, e.g. a record ID. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 2 minutes for the render; else return pending. |

Output fields:

- `uid`: Image ID
- `status`: Status
- `template_uid`: Template ID
- `image_url`: Image URL (url)
- `image_url_png`: PNG URL (url)
- `image_url_jpg`: JPG URL (url)
- `pdf_url`: PDF URL (url)
- `metadata`: Metadata
- `error`: Error
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `timed_out`: Still Rendering (Wait Timed Out) (boolean)

### `get_image`

**Get Image.** Fetch one Bannerbear image by its ID to read its status and file URLs. Use after a create action returned status "pending". Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image_uid` | string | yes |  | Image ID. The image UID returned by Create Image. |

Output fields:

- `uid`: Image ID
- `status`: Status
- `template_uid`: Template ID
- `image_url`: Image URL (url)
- `image_url_png`: PNG URL (url)
- `image_url_jpg`: JPG URL (url)
- `pdf_url`: PDF URL (url)
- `metadata`: Metadata
- `error`: Error
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)

### `list_images`

**List Images.** List Bannerbear images page by page (1-100 per page). Use Get Image when you already have an ID. Check has_more and raise page to read further. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `limit` | number | no | `25` | Per Page. Images per page, 1 to 100. |

Output fields:

- `items`: Images
- `items[].uid`: Image ID
- `items[].status`: Status
- `items[].template_uid`: Template ID
- `items[].image_url`: Image URL (url)
- `items[].image_url_png`: PNG URL (url)
- `items[].image_url_jpg`: JPG URL (url)
- `items[].pdf_url`: PDF URL (url)
- `items[].metadata`: Metadata
- `items[].error`: Error
- `items[].self`: API URL (url)
- `items[].created_at`: Created At (datetime)
- `items[].completed_at`: Completed At (datetime)
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `list_templates`

**List Templates.** List Bannerbear image templates with their IDs, optionally filtered by name or tag. Use it to find a template ID for Create Image from JSON, then Get Template for its layers. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name Contains. Only templates whose name contains this text. |
| `tag` | string | no |  | Tag. Only templates with this tag. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |

Output fields:

- `items`: Templates
- `items[].uid`: Template ID
- `items[].name`: Name
- `items[].width`: Width (number)
- `items[].height`: Height (number)
- `items[].preview_url`: Preview (image)
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `get_template`

**Get Template.** Fetch one Bannerbear image template by ID, including its layers (name and type). Call this before Create Image from JSON to know which layer names to modify. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_uid` | string | yes |  | Template ID. The template UID, from List Templates. |

Output fields:

- `uid`: Template ID
- `name`: Name
- `width`: Width (number)
- `height`: Height (number)
- `preview_url`: Preview (image)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `layers`: Layers
- `layers[].name`: Layer Name
- `layers[].id`: Layer ID
- `layers[].type`: Layer Type

### `update_template`

**Update Template.** Update a Bannerbear template name, tags, or metadata (V2) / description (V5). Fields left empty are not changed; tags replace the full list. Setting the same values again changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_uid` | string | yes |  | Template ID. The template UID, from List Templates. |
| `name` | string | no |  | Name. New template name. |
| `tags` | array | no |  | Tags. Replaces all tags. Leave empty to keep current tags. |
| `metadata` | string | no |  | Metadata (V2 keys only). Text stored with the template. |
| `description` | string | no |  | Description (V5 keys only). Template description. |

Output fields:

- `uid`: Template ID
- `name`: Name
- `width`: Width (number)
- `height`: Height (number)
- `preview_url`: Preview (image)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `layers`: Layers
- `layers[].name`: Layer Name
- `layers[].id`: Layer ID
- `layers[].type`: Layer Type

### `create_screenshot`

**Create Screenshot.** Capture a screenshot of a public web page with Bannerbear. Only works with V2 API keys; V5 keys get an error. Each call starts a new capture and uses a credit. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | Page URL. The web page to capture. |
| `width` | number | no |  | Width. Browser width in pixels. Default 1200. |
| `height` | number | no |  | Height. Browser height in pixels. Empty = full page. |
| `mobile` | boolean | no |  | Mobile. Use a mobile user agent. |
| `language` | string | no |  | Language. Browser language code. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 2 minutes for the render; else return pending. |

Output fields:

- `uid`: Screenshot ID
- `status`: Status
- `url`: Page URL (url)
- `screenshot_image_url`: Screenshot URL (url)
- `width`: Width (number)
- `height`: Height (number)
- `mobile`: Mobile (boolean)
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `timed_out`: Still Rendering (Wait Timed Out) (boolean)

### `create_collection`

**Create Collection.** Render one image per template in a Bannerbear template set, applying the same layer modifications to all. Only works with V2 API keys. Each call starts new renders and uses one credit per template. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_set` | string | yes |  | Template Set. The template set to render as a collection. A value the product loads from the provider, such as an id; write the value itself. |
| `modifications` | JSON | yes | `[{"name":"title","text":"Hello world"}]` | Layer Modifications. JSON array, one object per layer, each with "name". |
| `metadata` | string | no |  | Metadata. Any text to store with the collection. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 2 minutes for the render; else return pending. |

Output fields:

- `uid`: Collection ID
- `status`: Status
- `template_set`: Template Set ID
- `images`: Images
- `images[].uid`: Image ID
- `images[].status`: Status
- `images[].template_uid`: Template ID
- `images[].image_url`: Image URL (url)
- `metadata`: Metadata
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `timed_out`: Still Rendering (Wait Timed Out) (boolean)

### `create_animated_gif`

**Create Animated GIF.** Render an animated GIF from a Bannerbear template where each frame is its own list of layer modifications. Only works with V2 API keys. Each call starts a new render and uses credits. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `template_uid` | string | yes |  | Template ID. The template UID, from List Templates. |
| `frames` | JSON | yes | `[[{"name":"title","text":"Frame 1"}],[{"name":"title","text":"Frame 2"}]]` | Frames. JSON array of frames; each frame is an array of layers. |
| `fps` | number | no |  | Frames per Second. Playback speed, e.g. 1. |
| `loop` | boolean | no | `true` | Loop. Loop the GIF forever. |
| `metadata` | string | no |  | Metadata. Any text to store with the GIF. |
| `wait_for_completion` | boolean | no | `true` | Wait for Completion. Wait up to 2 minutes for the render; else return pending. |

Output fields:

- `uid`: GIF ID
- `status`: Status
- `template_uid`: Template ID
- `image_url`: GIF URL (url)
- `fps`: Frames per Second (number)
- `metadata`: Metadata
- `self`: API URL (url)
- `created_at`: Created At (datetime)
- `timed_out`: Still Rendering (Wait Timed Out) (boolean)

### `get_account`

**Get Account.** Read the Bannerbear plan, credit quota and usage for the connected key. Use to check remaining credits before rendering. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `uid`: Account ID
- `api_version`: API Version
- `plan`: Plan
- `project_name`: Project / Workspace
- `api_usage`: Credits Used (number)
- `api_quota`: Credit Quota (number)
- `api_remaining`: Credits Remaining (number)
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
