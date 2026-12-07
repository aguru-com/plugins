# Stability AI

Generate, edit, upscale and restyle images with Stability AI models such as Stable Image Ultra, Core and Stable Diffusion 3.5.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-stability-ai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Create or copy an API key at https://platform.stability.ai/account/keys.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `api_key` | string | yes |  | API Key. |

## Actions

### `generate_image`

**Generate Image.** Creates one image from an English text prompt with a current Stability AI model and saves it as a file. Pick Ultra for the highest quality (8 credits), Core for fast and cheap results (3 credits), or an SD 3.5 model (Large 6.5, Large Turbo 4, Medium 3.5 credits). To change an existing image use Image to Image. A CONTENT_FILTERED finish reason means the image was blurred by moderation and still charged. Each call is charged and returns a new image. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"core"` | Model. Ultra: 8 credits. Core: 3 credits. SD 3.5 Large: 6.5, Large Turbo: 4, Medium: 3.5 credits. One of `"ultra"`, `"core"`, `"sd3.5-large"`, `"sd3.5-large-turbo"`, `"sd3.5-medium"`. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `aspect_ratio` | string | no |  | Aspect Ratio. Width-to-height ratio of the generated image. Stability AI uses 1:1 when this is empty. One of `"21:9"`, `"16:9"`, `"3:2"`, `"5:4"`, `"1:1"`, `"4:5"`, `"2:3"`, `"9:16"`, `"9:21"`. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `cfg_scale` | number | no |  | CFG Scale. SD 3.5 models only (1 to 10): how strictly the image follows the prompt. Leave empty for Ultra and Core. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `image_to_image`

**Image to Image.** Creates a new image that starts from an input image and follows an English prompt; Strength sets how far it may drift from the original (0 keeps it, 1 ignores it). Use Generate Image when there is no starting image, and the Edit actions (Inpaint, Search and Replace) for targeted changes. Costs 8 credits on Ultra, 3.5 to 6.5 on SD 3.5. A CONTENT_FILTERED finish reason means the image was blurred and still charged. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"sd3.5-large"` | Model. Ultra: 8 credits. SD 3.5 Large: 6.5, Large Turbo: 4, Medium: 3.5 credits. One of `"ultra"`, `"sd3.5-large"`, `"sd3.5-large-turbo"`, `"sd3.5-medium"`. |
| `image` | file | yes |  | Image. The starting image (JPEG, PNG or WebP). Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `strength` | number | yes |  | Strength. From 0 to 1. 0 returns an image close to the input, 1 almost ignores it. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `cfg_scale` | number | no |  | CFG Scale. SD 3.5 models only (1 to 10): how strictly the image follows the prompt. Leave empty for Ultra. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `upscale_image`

**Upscale Image.** Enlarges an image and returns the result as a file. Fast mode (2 credits) makes it 4x larger but only accepts inputs of at most 1,048,576 pixels (e.g. 1024x1024), so 1536x1536 images from Generate Image Core or Ultra must use Conservative mode (40 credits), which outputs 4 megapixels, needs an English prompt describing the image and keeps details close to the original. Output defaults to WebP because PNG results can exceed the Activepieces file size limit (10 MB on Cloud). For low-resolution images that need heavy reimagining use Creative Upscale. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | string | yes | `"fast"` | Mode. Fast: 2 credits, 4x size, input at most 1,048,576 pixels (1024x1024), so 1536x1536 Core or Ultra images are too large. Conservative: 40 credits, 4 megapixel output, requires a prompt. One of `"fast"`, `"conservative"`. |
| `image` | file | yes |  | Image. Fast: 32 to 1536 px per side and at most 1,048,576 pixels in total (for example 1024x1024). Conservative: at least 64 px per side and 4,096 to 9,437,184 pixels. Files are not supported; an action that needs one fails. |
| `prompt` | string | no |  | Prompt. Conservative mode only, required there: an English description of the image. |
| `negative_prompt` | string | no |  | Negative Prompt. Conservative mode only: what you do not want in the output. |
| `creativity` | number | no |  | Creativity. Conservative mode only, 0.2 to 0.5: how much new detail may be added. Stability AI uses 0.35 when empty. |
| `seed` | number | no |  | Seed. Conservative mode only: 0 to 4294967294 for repeatable results. Leave empty or 0 for random. |
| `output_format` | string | no | `"webp"` | Output Format. File type of the upscaled image. Defaults to WebP: a 4x PNG can exceed the Activepieces file size limit (10 MB on Cloud), in which case the credits are charged but the file cannot be saved. One of `"webp"`, `"jpeg"`, `"png"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `creative_upscale`

**Creative Upscale.** Starts a Stability AI job that upscales a low-resolution or degraded image (up to 1 megapixel) to about 4K while reimagining details from an English prompt; costs 60 credits. With Wait for Result "yes" it checks every 10 seconds until 4 minutes after the job was sent and returns the image; otherwise, or if it is still running, it returns a generation ID to pass to Get Generation Result. Output defaults to WebP because PNG results can exceed the Activepieces file size limit (10 MB on Cloud). Use Upscale Image for cheaper upscales that keep the original details. Each call starts and charges a new job. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. Image to upscale: 4,096 to 1,048,576 pixels in total. Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `creativity` | number | no |  | Creativity. 0.1 to 0.5: how much new detail may be added. Stability AI uses 0.3 when empty. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no | `"webp"` | Output Format. File type of the upscaled image. Defaults to WebP: a 4x PNG can exceed the Activepieces file size limit (10 MB on Cloud), in which case the credits are charged but the file cannot be saved. One of `"webp"`, `"jpeg"`, `"png"`. |
| `wait_for_result` | string | yes | `"yes"` | Wait for Result. Yes: check every 10 seconds for up to 4 minutes after the job is sent and return the image when it is ready. No: return the generation ID right away; use Get Generation Result to fetch the image later. One of `"yes"`, `"no"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `status`: Status
- `generationId`: Generation ID
- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `get_generation_result`

**Get Generation Result.** Checks a background Stability AI job started by Creative Upscale or Replace Background and Relight, using its 64-character generation ID. Returns status in-progress while the job runs, or complete with the saved image file. Free and safe to repeat; poll no more than once every 10 seconds. A 404 means the ID is unknown, older than 24 hours, or belongs to another API key. The file format was chosen when the job started; a result over the Activepieces file size limit (10 MB on Cloud) cannot be saved. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `generation_id` | string | yes |  | Generation ID. The 64-character generation ID returned by Creative Upscale or Replace Background and Relight. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `status`: Status
- `generationId`: Generation ID
- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `erase_object`

**Erase Object.** Removes the masked area of an image (objects, blemishes, text) and fills it in to match the surroundings; costs 5 credits. Needs a mask image, or an image whose transparent pixels mark the area. To replace something with new content use Inpaint or Search and Replace. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to clean up. Files are not supported; an action that needs one fails. |
| `mask` | file | no |  | Mask. Black and white image of the same size: white marks what to erase. If empty, the transparent pixels of the image are used. Files are not supported; an action that needs one fails. |
| `grow_mask` | number | no |  | Grow Mask. 0 to 20 pixels to expand and soften the mask edges. Stability AI uses 5 when empty. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `inpaint`

**Inpaint.** Redraws the masked part of an image to match an English prompt and keeps the rest; costs 5 credits. Needs a mask image, or an image whose transparent pixels mark the area. When the object can be named instead of masked use Search and Replace; to only remove something use Erase Object. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to edit. Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `mask` | file | no |  | Mask. Black and white image of the same size: white marks what to redraw. If empty, the transparent pixels of the image are used. Files are not supported; an action that needs one fails. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `grow_mask` | number | no |  | Grow Mask. 0 to 100 pixels to expand and soften the mask edges. Stability AI uses 5 when empty. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `outpaint`

**Outpaint.** Extends an image outward by the given number of pixels on the left, right, top (Up) or bottom (Down) side and fills the new area to match; at least one side must be above 0, at most 2000 each. An optional English prompt guides the new content. Costs 4 credits; each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to extend. Files are not supported; an action that needs one fails. |
| `left` | number | no |  | Left. Pixels to add on the left side, 0 to 2000. |
| `right` | number | no |  | Right. Pixels to add on the right side, 0 to 2000. |
| `up` | number | no |  | Up. Pixels to add on the up side, 0 to 2000. |
| `down` | number | no |  | Down. Pixels to add on the down side, 0 to 2000. |
| `prompt` | string | no |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `creativity` | number | no |  | Creativity. 0 to 1: how much new detail may be invented in the added area. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `search_and_replace`

**Search and Replace.** Finds the object named in Search Prompt and replaces it with what the English Prompt describes, without a mask; costs 5 credits. To change only its color use Search and Recolor; to work with a hand-drawn mask use Inpaint. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to edit. Files are not supported; an action that needs one fails. |
| `search_prompt` | string | yes |  | Search Prompt. Short description of the object to replace, for example "glasses". |
| `prompt` | string | yes |  | Prompt. English description of what to put in its place. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `grow_mask` | number | no |  | Grow Mask. 0 to 20 pixels to expand and soften the detected area. Stability AI uses 3 when empty. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `search_and_recolor`

**Search and Recolor.** Finds the object named in Select Prompt and recolors it as the English Prompt describes, keeping its shape; costs 5 credits. To swap the object for something else use Search and Replace. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to edit. Files are not supported; an action that needs one fails. |
| `select_prompt` | string | yes |  | Select Prompt. Short description of the object to recolor, for example "car". |
| `prompt` | string | yes |  | Prompt. English description of the new colors, for example "a bright red car". |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `grow_mask` | number | no |  | Grow Mask. 0 to 20 pixels to expand and soften the detected area. Stability AI uses 3 when empty. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `remove_background`

**Remove Background.** Removes the background of an image and returns the subject on a transparent PNG or WebP; costs 5 credits. The input must be 4,096 to 4,194,304 pixels. To put the subject on a new background use Replace Background and Relight. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. The image to cut out: 4,096 to 4,194,304 pixels in total. Files are not supported; an action that needs one fails. |
| `output_format` | string | no |  | Output Format. File type of the image with the background removed. Stability AI uses PNG when this is empty. One of `"png"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `replace_background_and_relight`

**Replace Background and Relight.** Starts a Stability AI job that keeps the subject of a photo, replaces the background from an English Background Prompt or a Background Reference image (one is required) and relights the scene; costs 8 credits. To only change the lighting, set Keep Original Background to "true" and describe the lighting in Background Prompt. With Wait for Result "yes" it checks every 10 seconds until 4 minutes after the job was sent and returns the image; otherwise, or if it is still running, it returns a generation ID for Get Generation Result. To only cut out the subject use Remove Background. Each call starts and charges a new job. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject_image` | file | yes |  | Subject Image. Photo containing the subject to keep. Files are not supported; an action that needs one fails. |
| `background_prompt` | string | no |  | Background Prompt. English description of the new background, or only of the lighting when Keep Original Background is Yes. Required unless you give a Background Reference. |
| `background_reference` | file | no |  | Background Reference. Image whose look the new background should follow. Required unless you give a Background Prompt. Files are not supported; an action that needs one fails. |
| `foreground_prompt` | string | no |  | Foreground Prompt. Description of the subject, to stop the background from changing it. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `preserve_original_subject` | number | no |  | Preserve Original Subject. 0 to 1: how closely the subject keeps its original look. Stability AI uses 0.6 when empty. |
| `original_background_depth` | number | no |  | Original Background Depth. 0 to 1: how much the new background follows the depth of the original. Stability AI uses 0.5 when empty. |
| `keep_original_background` | string | no |  | Keep Original Background. Yes: keep the original background and only change the lighting. Stability AI still needs a Background Prompt or Background Reference, so describe the lighting you want in Background Prompt. One of `"true"`, `"false"`. |
| `light_source_direction` | string | no |  | Light Source Direction. Where the light comes from. One of `"left"`, `"right"`, `"above"`, `"below"`. |
| `light_reference` | file | no |  | Light Reference. Image whose lighting the result should follow. Files are not supported; an action that needs one fails. |
| `light_source_strength` | number | no |  | Light Source Strength. 0 to 1. Needs a Light Reference or a Light Source Direction. Stability AI uses 0.3 when empty. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `wait_for_result` | string | yes | `"yes"` | Wait for Result. Yes: check every 10 seconds for up to 4 minutes after the job is sent and return the image when it is ready. No: return the generation ID right away; use Get Generation Result to fetch the image later. One of `"yes"`, `"no"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `status`: Status
- `generationId`: Generation ID
- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `sketch_to_image`

**Sketch to Image.** Turns a rough sketch or line art into a finished image that follows its outlines and an English prompt; costs 5 credits. For a photo or 3D render whose overall structure should be kept use Structure to Image. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. A sketch or line drawing to turn into a finished image. Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `control_strength` | number | no |  | Control Strength. 0 to 1: how closely the result follows the input image. Stability AI uses 0.7 when empty. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `structure_to_image`

**Structure to Image.** Creates a new image that keeps the layout and shapes of an input image (photo, render, sculpture) while following an English prompt; costs 5 credits. For rough drawings use Sketch to Image; to copy only the look of an image use Style Guide. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image. An image whose layout and shapes the result should keep. Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `control_strength` | number | no |  | Control Strength. 0 to 1: how closely the result follows the input image. Stability AI uses 0.7 when empty. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `style_guide`

**Style Guide.** Generates a new image from an English prompt that copies the style (colors, texture, mood) of a reference image; costs 5 credits. To restyle an existing image while keeping its content use Style Transfer. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Style Image. The image whose style to copy. Files are not supported; an action that needs one fails. |
| `prompt` | string | yes |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `aspect_ratio` | string | no |  | Aspect Ratio. Width-to-height ratio of the generated image. Stability AI uses 1:1 when this is empty. One of `"21:9"`, `"16:9"`, `"3:2"`, `"5:4"`, `"1:1"`, `"4:5"`, `"2:3"`, `"9:16"`, `"9:21"`. |
| `fidelity` | number | no |  | Fidelity. 0 to 1: how closely the result matches the style of the image. Stability AI uses 0.5 when empty. |
| `style_preset` | string | no |  | Style Preset. Guides the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `style_transfer`

**Style Transfer.** Applies the visual style of a Style Image to an Init Image while keeping the content and layout of the Init Image; an optional English prompt adds guidance. Costs 8 credits. To create a brand-new image in a given style use Style Guide. Each call is charged. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `init_image` | file | yes |  | Init Image. The image whose content to keep. Files are not supported; an action that needs one fails. |
| `style_image` | file | yes |  | Style Image. The image whose style to apply. Files are not supported; an action that needs one fails. |
| `prompt` | string | no |  | Prompt. What you want to see in the output image. Write it in English: Stability AI moderation may refuse non-English prompts with a 403 error, at no charge. |
| `negative_prompt` | string | no |  | Negative Prompt. What you do not want to see in the output image. |
| `style_strength` | number | no |  | Style Strength. 0 to 1: how strongly the style is applied. Stability AI uses 1 when empty. |
| `composition_fidelity` | number | no |  | Composition Fidelity. 0 to 1: how closely the layout of the Init Image is kept. Stability AI uses 0.9 when empty. |
| `change_strength` | number | no |  | Change Strength. 0.1 to 1: how much the Init Image may change. Stability AI uses 0.9 when empty. |
| `seed` | number | no |  | Seed. Value from 0 to 4294967294 that makes results repeatable. Leave empty or use 0 for a random seed. |
| `output_format` | string | no |  | Output Format. File type of the generated image. Stability AI uses PNG when this is empty. One of `"png"`, `"jpeg"`, `"webp"`. |
| `output_file_name` | string | no |  | Output File Name. Name for the saved image. The extension is added from the output format. Leave empty for an automatic name. |

Output fields:

- `fileName`: File Name
- `url`: Image (image)
- `mimeType`: MIME Type
- `seed`: Seed (number)
- `finishReason`: Finish Reason
- `requestId`: Request ID

### `get_account_balance`

**Get Account Balance.** Returns how many Stability AI credits the connected account has left (1 credit = $0.01). Use before costly generations to check there is enough balance. Free and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `credits`: Credits (number)

### `get_account_details`

**Get Account Details.** Returns the user ID, email, profile picture and organizations (with role and default flag) of the connected Stability AI account. Use Get Account Balance for the credit balance. Free and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `email`: Email (email)
- `profilePicture`: Profile Picture (image)
- `organizations`: Organizations
- `organizations[].id`: Organization ID
- `organizations[].name`: Name
- `organizations[].role`: Role
- `organizations[].isDefault`: Default (boolean)

### `list_engines`

**List Engines.** Lists the legacy REST v1 engines (ID, name, description, type) the connected Stability AI API key can use, for example to check whether a legacy engine ID is still available. To create images use Generate Image, which picks its model directly. Free and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].id`: Engine ID
- `[].name`: Name
- `[].description`: Description
- `[].type`: Type

### `text-to-image`

**Text to Image.** Generates one or more images from a text prompt with the legacy Stable Diffusion XL 1.0 engine (REST v1). Prefer Generate Image for Stable Image Ultra, Core or SD 3.5. Costs about 0.9 credits per image at up to 30 steps; each call generates new images and is charged again. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prompt` | string | yes |  | Prompt. The text to transform in image. |
| `cfg_scale` | number | no | `7` | cfg_scale. How strictly the diffusion process adheres to the prompt text (higher values keep your image closer to your prompt). 1–35; 0 or empty uses the default (7). |
| `height` | number | no |  | height. Height of the image in pixels. SDXL 1.0 accepts only these width x height pairs: 1024x1024, 1152x896, 896x1152, 1216x832, 832x1216, 1344x768, 768x1344, 1536x640, 640x1536. Defaults to 1024. |
| `width` | number | no |  | width. Width of the image in pixels. Must form an allowed SDXL 1.0 pair with the height (see height). Defaults to 1024. |
| `samples` | string | no |  | samples. Number of images to generate (MIN:1; MAX:10). Defaults to 1. |
| `steps` | number | no |  | steps. Number of diffusion steps to run (MIN:10; MAX:50). Defaults to 50. Each image costs 0.9 credits up to 30 steps and 0.9 x steps / 30 credits above that. |
| `weight` | number | no | `1` | weight. Weight of the prompt. Defaults to 1. |
| `clip_guidance_preset` | string | no |  | clip_guidance_preset. One of `"NONE"`, `"FAST_BLUE"`, `"FAST_GREEN"`, `"SIMPLE"`, `"SLOW"`, `"SLOWER"`, `"SLOWEST"`. |
| `style_preset` | string | no |  | style_preset. Pass in a style preset to guide the image model towards a particular style. One of `"enhance"`, `"anime"`, `"photographic"`, `"digital-art"`, `"comic-book"`, `"fantasy-art"`, `"line-art"`, `"analog-film"`, `"neon-punk"`, `"isometric"`, `"low-poly"`, `"origami"`, `"modeling-compound"`, `"cinematic"`, `"3d-model"`, `"pixel-art"`, `"tile-texture"`. |
| `engine_id` | string | yes |  | Engine ID. Stable Diffusion XL 1.0 is the only engine Stability AI still documents for this endpoint. One of `"stable-diffusion-xl-1024-v1-0"`. |

Output fields:

- `[].image`: Image (image)
- `[].seed`: Seed (number)
- `[].finishReason`: Finish Reason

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
