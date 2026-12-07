# Eden AI

Eden AI is a platform that provides a range of AI services, including text generation, summarization, translation, and more.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-eden-ai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: Eden AI API Key

> You can obtain your API key from your [Eden AI dashboard](https://app.edenai.run/admin/api-settings/features-preferences).

## Actions

### `generate_text`

**Generate Text.** Generate a chat/LLM completion from a prompt through Eden AI, routing to a chosen provider (OpenAI, Anthropic, Google, Meta, Mistral, and others) with optional system prompt, model override, temperature, and fallback providers. Choose it for one-shot text generation when you want provider flexibility behind a single call rather than calling a specific LLM piece directly. Requires a provider and prompt; optionally pass an image URL for vision-capable models. Generative and non-deterministic, but stateless — repeating the call creates no extra side effect. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `prompt` | string | yes |  | Prompt. What you want the AI to answer or do. |
| `system_prompt` | string | no |  | System Prompt. Sets the assistant's role, tone and rules. |
| `model` | string | no |  | Model. Leave empty to use a default model for the provider. |
| `temperature` | number | no | `0.7` | Temperature. From 0 to 2. Higher values give more varied replies. |
| `max_completion_tokens` | number | no | `1000` | Maximum Tokens. Longest reply allowed, in tokens. |
| `reasoning_effort` | string | no |  | Reasoning Effort. How long the model thinks first. Only for reasoning models. A value the product loads from the provider, such as an id; write the value itself. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Values the product loads from the provider, such as ids; write an array of them. |
| `include_image` | boolean | no | `false` | Include Image. Sends an image with the prompt. Needs a vision model. |
| `image_url` | string | no |  | Image URL. Public link to the image. Used when Include Image is on. |

### `summarize_text`

**Summarize Text.** Summarize a block of text into a configurable number of sentences via Eden AI, routed to a chosen provider. Use it to condense articles, documents, or other long-form text. Requires a provider and the text; language defaults to auto-detection. Read-only analysis that produces no persistent resource, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to summarize. |
| `output_sentences` | number | no | `3` | Number of Sentences. How long the summary is, from 1 to 20 sentences. |
| `language` | string | no | `"auto-detect"` | Language. Language of the text. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `extract_keywords`

**Extract Keywords.** Extract important keywords and their relative importance from a text via Eden AI, routed to a chosen provider. Use it to surface the salient terms of a passage for tagging, indexing, or downstream analysis. Requires a provider and the text; language defaults to auto-detection. Read-only analysis with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to extract keywords from. |
| `language` | string | no | `"auto-detect"` | Language. Language of the text. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `detect_language`

**Detect Language.** Detect the language(s) of a text with confidence scores via Eden AI, routed to a chosen provider. Use it to identify the language of incoming text before branching, translating, or routing. Requires a provider and the text. Read-only analysis with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text whose language you want to know. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `extract_entities`

**Extract Named Entities.** Run named-entity recognition over a text via Eden AI, routed to a chosen provider, returning detected entities with their category and importance. Use it to pull out people, places, organizations, and similar named items from a passage. Requires a provider and the text; language defaults to auto-detection. Read-only analysis with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to extract entities from. |
| `language` | string | no | `"auto-detect"` | Language. Language of the text. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `moderate_text`

**Moderate Text.** Moderate a text for explicit or policy-violating content via Eden AI, routed to a chosen provider, returning an NSFW likelihood plus per-category labels. Use it to screen user-generated or untrusted text before publishing or acting on it. Requires a provider and the text; language defaults to auto-detection. Read-only analysis with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to check. |
| `language` | string | no | `"auto-detect"` | Language. Language of the text. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `spell_check`

**Check Spelling.** Spell- and grammar-check a text via Eden AI, routed to a chosen provider, returning detected errors with their offsets and suggested corrections. Use it to find and propose fixes for spelling/grammar issues in a passage. Requires a provider and the text; language defaults to auto-detection. Read-only analysis with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to check. |
| `language` | string | no | `"auto-detect"` | Language. Language of the text. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `translate_text`

**Translate Text.** Translate a text into a target language via Eden AI, routed to a chosen provider. Use it to convert text between languages; the source language can be set explicitly or left on auto-detection. Requires a provider, the text, and a target language. Read-only transform with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to translate. |
| `source_language` | string | no | `"auto-detect"` | Source Language. Leave on Auto Detection to let the provider work it out. A value the product loads from the provider, such as an id; write the value itself. |
| `target_language` | string | yes |  | Target Language. The language to translate into. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `invoice_parser`

**Parse Invoice.** Parse an uploaded financial document (PDF/image) into structured fields via Eden AI financial parser, routed to a chosen provider. The document type can be fixed to invoice or receipt or left on auto-detection. Use it to extract line items, totals, and metadata from invoices or receipts; takes an actual file upload (not a URL) and optionally a password for protected PDFs. Read-only extraction with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. PDF or image of the invoice or receipt. Files are not supported; an action that needs one fails. |
| `document_type` | string | no | `"invoice"` | Document Type. Auto Detection is read as Invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `language` | string | no | `"auto-detect"` | Language. Language of the document. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `model` | string | no |  | Model. Leave empty to use the provider's default model. |
| `file_password` | string | no |  | PDF Password. Only needed for password-protected PDFs. |
| `convert_to_pdf` | boolean | no | `false` | Convert to PDF. Converts DOC or DOCX files to PDF before reading them. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `receipt_parser`

**Parse Receipt.** Extract structured fields from a document referenced by URL via Eden AI data-extraction (OCR) endpoint, routed to a chosen provider. Use it for general field extraction from receipts and similar documents; unlike the invoice parser this takes a public file URL rather than a file upload. Requires a provider and a valid file URL; optionally a password for protected PDFs. Read-only extraction with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `file_url` | string | yes |  | File URL. Public link to the receipt or document. |
| `file_password` | string | no |  | PDF Password. Only needed for password-protected PDFs. |
| `convert_to_pdf` | boolean | no | `false` | Convert to PDF. Converts DOC or DOCX files to PDF before reading them. |
| `attributes_as_list` | boolean | no | `false` | Attributes as List. Returns each field as a list instead of a list of objects. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `ocr_image`

**Extract Text From Image.** Run OCR on an image or document referenced by URL via Eden AI, routed to a chosen provider, returning the extracted text plus bounding-box coordinates. Use it to pull raw text out of an image or scanned file. Requires a provider and a valid file URL; language defaults to auto-detection. Read-only extraction with no side effect, so it is safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `file_url` | string | yes |  | File URL. Public link to the image or PDF. |
| `language` | string | no | `"auto-detect"` | Language. Language of the document. Leave on Auto Detection if unsure. A value the product loads from the provider, such as an id; write the value itself. |
| `file_password` | string | no |  | PDF Password. Only needed for password-protected PDFs. |
| `attributes_as_list` | boolean | no | `false` | Attributes as List. Returns each field as a list instead of a list of objects. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `image_generation`

**Generate Image.** Generate one or more images from a text prompt via Eden AI, routed to a chosen provider (OpenAI/DALL-E, StabilityAI, Replicate, Amazon, Leonardo, and others) at a selected resolution. Use it for text-to-image creation when you want provider/model choice behind a single call. Requires a provider, prompt, and resolution; image count defaults to 1. Generative and non-deterministic, but stateless — repeating the call creates no extra side effect. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Prompt. Describe the image you want. |
| `resolution` | string | yes | `"1024x1024"` | Resolution. Image size in pixels. Not every model supports every size. A value the product loads from the provider, such as an id; write the value itself. |
| `num_images` | number | no | `1` | Number of Images. From 1 to 10. |
| `model` | string | no |  | Model. Optional. Must be a model from the chosen provider. A value the product loads from the provider, such as an id; write the value itself. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |

### `text_to_speech`

**Generate Audio From Text.** Synthesize spoken audio from text via Eden AI text-to-speech, routed to a chosen provider, with optional language/locale, voice gender, and rate/pitch/volume tuning. Use it to turn text into an audio clip. Requires a provider and the text; language defaults to en-US and voice to female. Generative but stateless — repeating the call creates no extra side effect. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `provider` | string | yes |  | Provider. The AI service that runs this step. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Text. The text to read aloud. |
| `language` | string | no |  | Language. Language and accent of the voice. en-US if left empty. A value the product loads from the provider, such as an id; write the value itself. |
| `option` | string | no |  | Voice Gender. Female if left empty. A value the product loads from the provider, such as an id; write the value itself. |
| `rate` | number | no | `0` | Speaking Rate. |
| `pitch` | number | no | `0` | Voice Pitch. |
| `volume` | number | no | `0` | Audio Volume. |
| `audio_format` | string | no |  | Audio Format. The provider's default if left empty. A value the product loads from the provider, such as an id; write the value itself. |
| `sampling_rate` | number | no | `0` | Sampling Rate. In Hz. 0 uses the provider default. |
| `fallback_providers` | array | no |  | Fallback Providers. Tried in order if the main provider fails. Up to 5. Values the product loads from the provider, such as ids; write an array of them. |
| `show_original_response` | boolean | no | `false` | Include Original Response. Adds the provider's unprocessed response to the output. |
