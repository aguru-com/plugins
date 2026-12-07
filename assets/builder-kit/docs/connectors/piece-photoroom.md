# Photoroom

AI photo editing: remove backgrounds, generate AI backgrounds, create images from prompts and retouch product photos

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-photoroom'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Create an API key in the [Photoroom API dashboard](https://app.photoroom.com/api-dashboard). Prefix the key with `sandbox_` to make free, watermarked test calls.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API key. |

## Actions

### `removeBackground`

**Remove background.** Removes the background from an input image using the Photoroom segmentation API and writes the cutout to a file. Choose this to isolate a subject or produce a transparent-background version of a photo; for AI backgrounds, shadows or other edits use edit_image instead. Requires the raw image as a file input plus a filename for the generated output. Not idempotent: each call performs a fresh server-side segmentation that produces a new file and consumes Photoroom account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Image file. Files are not supported; an action that needs one fails. |
| `filename` | string | yes |  | Generated filename. Name of the output file, including its extension (for example result.png). |
| `format` | string | no |  | Output Format. Format of the result image. Defaults to PNG. One of `"png"`, `"jpg"`, `"webp"`. |
| `channels` | string | no |  | Channels. Return the full color image (RGBA) or only the alpha mask of the cutout. One of `"rgba"`, `"alpha"`. |
| `bgColor` | string | no |  | Background Color. Fill the background with this color instead of keeping it transparent. Hex code (for example FF0000) or HTML color name (for example red). |
| `size` | string | no |  | Output Size. Maximum size of the result image. Defaults to full. One of `"preview"`, `"medium"`, `"hd"`, `"full"`. |
| `crop` | boolean | no |  | Crop to Subject. Crop the result to the bounding box of the subject. |
| `despill` | boolean | no |  | Despill. Remove colored reflections left on the subject by a green screen background. |

Output fields:

- `fileName`: File Name
- `url`: File URL (url)
- `uncertaintyScore`: Uncertainty Score (number)

### `edit_image`

**Edit Image.** Edits an input image with the Photoroom Image Editing API in a single call: optional background removal, an AI-generated or solid-color or custom-image background, AI shadows, relighting, text removal, upscaling, expand/uncrop, beautify, positioning and export options. Pick this for any photo edit beyond a plain cutout; for a bare background removal prefer removeBackground, and to create an image from only a text prompt use generate_image. Not idempotent: each call produces a new file and consumes Photoroom account credits (an edit call costs more credits than a remove-background call). Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image File. Files are not supported; an action that needs one fails. |
| `filename` | string | yes |  | Generated filename. Name of the output file, including its extension (for example result.png). |
| `removeBackground` | boolean | no | `true` | Remove Background. Remove the original background before applying the other edits. The API enables this by default. |
| `backgroundPrompt` | string | no |  | Background Prompt. Describe the AI background to generate, for example "on a marble table next to a window". Cannot be combined with Background Image. |
| `backgroundColor` | string | no |  | Background Color. Solid background color. Hex code without the hash sign (for example FF0000) or HTML color name (for example red). |
| `backgroundImage` | file | no |  | Background Image. Image to place behind the subject. Cannot be combined with Background Prompt. Files are not supported; an action that needs one fails. |
| `backgroundSeed` | number | no |  | Background Seed. Seed for the AI background generation; reuse a seed from a previous call to get a similar-looking background for the same prompt. |
| `shadowMode` | string | no |  | Shadow. Generate an AI shadow under the subject. One of `"ai.soft"`, `"ai.hard"`, `"ai.floating"`, `"ai.preset-soft"`, `"ai.preset-hard"`, `"ai.auto-with-overrides"`. |
| `lightingMode` | string | no |  | Relight. Adjust the lighting of the image with AI. One of `"ai.auto"`, `"ai.preserve-hue-and-saturation"`, `"ai.optimize-portrait"`. |
| `textRemovalMode` | string | no |  | Text Removal. Remove text found in the image with AI. One of `"ai.artificial"`, `"ai.natural"`, `"ai.all"`. |
| `upscaleMode` | string | no |  | Upscale. Upscale the image up to 4 times its original size. Fast is optimized for speed, Slow for quality. One of `"ai.fast"`, `"ai.slow"`. |
| `expandMode` | string | no |  | Expand. Fill transparent areas created by the output size based on the background content. One of `"ai.auto"`. |
| `uncropMode` | string | no |  | Uncrop. Reconstruct cropped parts of the subject with AI. One of `"ai.auto"`. |
| `beautifyMode` | string | no |  | Beautify. Enhance the aesthetics of a product, food or car image. Works best with Remove Background enabled. One of `"ai.auto"`, `"ai.food"`, `"ai.car"`. |
| `padding` | string | no |  | Padding. Padding around the subject, as a ratio (0 to 0.49), percentage (for example 30%) or pixel value (for example 100px). Ignored on cropped sides of the subject. |
| `margin` | string | no |  | Margin. Margin around the subject, as a ratio (0 to 0.49), percentage (for example 30%) or pixel value (for example 100px). |
| `outputSize` | string | no |  | Output Size. Size of the result: auto, originalImage, croppedSubject, or a custom size like 1600x1600. |
| `exportFormat` | string | no |  | Export Format. Format of the result image. Defaults to PNG. One of `"png"`, `"jpeg"`, `"jpg"`, `"webp"`, `"avif"`. |
| `exportDpi` | number | no |  | Export DPI. Pixel density of the result image, between 72 and 1200 dpi. |

Output fields:

- `fileName`: File Name
- `url`: File URL (url)
- `uncertaintyScore`: Uncertainty Score (number)
- `aiBackgroundSeed`: AI Background Seed (number)

### `generate_image`

**Generate Image.** Generates a brand new image from a text prompt with the Photoroom Image Editing API and writes it to a file; no input image is needed. Use this to create an image from scratch; to modify an existing photo use edit_image instead. Reuse the returned seed to get a similar-looking result for the same prompt. Not idempotent: each call produces a new file and consumes Photoroom account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prompt` | string | yes |  | Prompt. Describe the image to generate. |
| `filename` | string | yes |  | Generated filename. Name of the output file, including its extension (for example result.png). |
| `seed` | number | no |  | Seed. Seed for the image generation; reuse a seed from a previous call to get a similar-looking result for the same prompt. |
| `size` | string | no |  | Image Size. Aspect ratio and resolution of the generated image. One of `"SQUARE_HD"`, `"LANDSCAPE_16_9"`, `"LANDSCAPE_4_3"`, `"PORTRAIT_16_9"`, `"PORTRAIT_4_3"`. |
| `exportFormat` | string | no |  | Export Format. Format of the result image. Defaults to PNG. One of `"png"`, `"jpeg"`, `"jpg"`, `"webp"`, `"avif"`. |

Output fields:

- `fileName`: File Name
- `url`: File URL (url)
- `aiBackgroundSeed`: AI Background Seed (number)

### `get_account_details`

**Get Account Details.** Returns the Photoroom API plan name and the number of images still available in the current subscription period. Use it to check remaining credits before running removeBackground, edit_image or generate_image. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `plan`: Plan
- `images`: Images
- `images.available`: Available Images (number)
- `images.subscription`: Subscription Images (number)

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
