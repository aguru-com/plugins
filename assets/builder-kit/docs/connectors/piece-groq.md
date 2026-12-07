# Groq

Use Groq's fast language models and audio processing capabilities.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-groq'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Open [console.groq.com/keys](https://console.groq.com/keys).
> 2. Click **Create API Key**, name it, and copy it.

## Actions

### `ask-ai`

**Ask AI.** Sends a prompt to a Groq-hosted chat model (Whisper speech models are excluded from the model list) and returns the generated text, with optional sampling controls and a roles array for system instructions. Runs stateless by default, or shares conversation history across runs and flows when a memory key is set. This is the only text-generation action in the piece - pick the sibling Transcribe Audio or Translate Audio actions when the input is a sound file rather than text. Requires a model, a question, and a maximum token count; not idempotent: each call produces a fresh completion and, when a memory key is set, appends to the stored project-scoped history. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"openai/gpt-oss-120b"` | Model. Speech models are left out; use the audio actions for them. A value the product loads from the provider, such as an id; write the value itself. |
| `prompt` | string | yes |  | Question. What you want the model to answer or do. |
| `temperature` | number | no | `0.9` | Temperature. From 0 to 2. Lower is more focused, higher is more varied. |
| `maxTokens` | number | yes | `2048` | Maximum Tokens. Longest reply in tokens, about 4 characters each. |
| `topP` | number | no | `1` | Top P. From 0 to 1. Adjust this or Temperature, not both. |
| `frequencyPenalty` | number | no | `0` | Frequency Penalty. From -2 to 2. Groq models do not support this yet. |
| `presencePenalty` | number | no | `0.6` | Presence Penalty. From -2 to 2. Groq models do not support this yet. |
| `memoryKey` | string | no |  | Conversation Memory ID. Runs that share this ID continue one conversation. Empty: no memory. |
| `roles` | JSON | no | `[{"role":"system","content":"You are a helpful assistant."}]` | Roles. Messages sent before the question, such as a system instruction. |

Output fields:

- `[].Content`: Content

### `transcribe-audio`

**Transcribe Audio.** Runs Groq speech-to-text (Whisper) over an uploaded audio file and returns the spoken content transcribed in its original language; a response-format prop switches between plain text, JSON, and verbose JSON with segment timings. Choose this over the sibling Translate Audio action whenever the transcript must stay in the language that was spoken, since Translate Audio always renders English. Requires an audio file (flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm) and a Whisper model, with an optional ISO-639-1 language hint that improves accuracy; not idempotent: each call re-runs the model and may return slightly different text. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Audio File. flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav or webm. Files are not supported; an action that needs one fails. |
| `model` | string | yes | `"whisper-large-v3"` | Model. whisper-large-v3 is the most accurate; turbo is faster. A value the product loads from the provider, such as an id; write the value itself. |
| `language` | string | no |  | Language. ISO-639-1 code of the spoken language, for better accuracy. |
| `prompt` | string | no |  | Prompt. Spellings or text that came just before, in the audio's language. |
| `temperature` | number | no | `0` | Temperature. From 0 to 1. Groq recommends 0. |
| `responseFormat` | string | no | `"json"` | Response Format. Text returns the words alone; Verbose JSON adds segment timings. One of `"json"`, `"text"`, `"verbose_json"`. |

Output fields:

- `text`: Transcribed Text
- `x_groq.id`: Request ID

### `translate-audio`

**Translate Audio.** Runs Groq speech-to-text (Whisper) over an uploaded audio file and returns the spoken content as English text, translating from whatever language was spoken; a response-format prop switches between plain text, JSON, and verbose JSON with segment timings. Pick this only when English output is wanted - the target language cannot be changed, and the sibling Transcribe Audio action keeps the transcript in the original spoken language. Requires an audio file (flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm) and a Whisper model; not idempotent: each call re-runs the model and may return slightly different text. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Audio File. flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav or webm. Files are not supported; an action that needs one fails. |
| `model` | string | yes | `"whisper-large-v3"` | Model. Use whisper-large-v3; the turbo model cannot translate. A value the product loads from the provider, such as an id; write the value itself. |
| `prompt` | string | no |  | Prompt. Spellings or earlier text in English to guide the translation. |
| `temperature` | number | no | `0` | Temperature. From 0 to 1. Groq recommends 0. |
| `responseFormat` | string | no | `"json"` | Response Format. Text returns the words alone; Verbose JSON adds segment timings. One of `"json"`, `"text"`, `"verbose_json"`. |

Output fields:

- `text`: Translated Text

### `groq_create_chat_completion`

**Create Chat Completion.** Sends a list of chat messages to a Groq-hosted model and returns the completion, including tool calls when tools are given and structured JSON when a JSON schema is set. Stateless: pass the whole conversation each time. Use Create Response for the Responses API, and Create Transcription for audio input; model IDs come from List Models. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model. Groq model ID, e.g. "openai/gpt-oss-20b". Use List Models to find the IDs on this account. |
| `messages` | JSON | yes |  | Messages. The conversation as a JSON array of messages, oldest first, e.g. [{"role": "system", "content": "Be brief."}, {"role": "user", "content": "Hello"}]. Roles: system, user, assistant, tool. |
| `maxCompletionTokens` | number | no |  | Max Completion Tokens. Upper limit on generated tokens, reasoning included. Defaults to the model maximum. |
| `temperature` | number | no |  | Temperature. Sampling temperature from 0 to 2. Lower is more focused. Defaults to 1. |
| `topP` | number | no |  | Top P. Nucleus sampling from 0 to 1. Set this or Temperature, not both. Defaults to 1. |
| `stop` | array | no |  | Stop Sequences. Up to 4 strings that end generation. The reply does not include them. |
| `seed` | number | no |  | Seed. Best-effort deterministic sampling: repeat calls with the same seed and inputs tend to match. |
| `jsonSchema` | JSON | no |  | JSON Schema. Forces a JSON reply matching this schema (Structured Outputs), as {"name": "...", "schema": {...}, "strict": true}. Only some models support it. Leave empty for plain text. |
| `tools` | JSON | no |  | Tools. Functions the model may call, as a JSON array in the OpenAI format: [{"type": "function", "function": {"name": "...", "description": "...", "parameters": {...}}}]. |
| `toolChoice` | string | no |  | Tool Choice. "auto" lets the model decide, "required" forces a tool call, "none" forbids one. Defaults to "auto" when tools are given. One of `"auto"`, `"required"`, `"none"`. |
| `reasoningEffort` | string | no |  | Reasoning Effort. For reasoning models only: none, default, low, medium or high. Supported values differ per model. One of `"none"`, `"default"`, `"low"`, `"medium"`, `"high"`. |
| `reasoningFormat` | string | no |  | Reasoning Format. For reasoning models only: "parsed" returns reasoning in its own field, "raw" keeps it in the content, "hidden" drops it. One of `"parsed"`, `"raw"`, `"hidden"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Any other request body fields from the Groq API reference, as a JSON object. The dedicated inputs above override keys set here. |

Output fields:

- `id`: Completion ID
- `model`: Model
- `created`: Created (Unix Seconds) (number)
- `choices`: Choices
- `choices[].index`: Index (number)
- `choices[].finish_reason`: Finish Reason
- `choices[].message`: Message
- `choices[].message.role`: Role
- `choices[].message.content`: Content
- `choices[].message.reasoning`: Reasoning
- `usage`: Usage
- `usage.prompt_tokens`: Prompt Tokens (number)
- `usage.completion_tokens`: Completion Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.completion_tokens_details`: Completion Token Details
- `usage.completion_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.queue_time`: Queue Time (Seconds) (number)
- `usage.prompt_time`: Prompt Time (Seconds) (number)
- `usage.completion_time`: Completion Time (Seconds) (number)
- `usage.total_time`: Total Time (Seconds) (number)
- `service_tier`: Service Tier
- `system_fingerprint`: System Fingerprint
- `x_groq`: Groq Metadata
- `x_groq.id`: Request ID

### `groq_create_response`

**Create Response.** Generates a reply from a Groq model through the OpenAI-compatible Responses API (beta), from text input plus optional instructions, tools and a JSON schema for structured output. Responses are not stored, so there is no follow-up by ID: pass the context again each call. Prefer Create Chat Completion for message-list conversations; model IDs come from List Models. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model. Groq model ID, e.g. "openai/gpt-oss-20b". Use List Models to find the IDs on this account. |
| `input` | string | no |  | Input. The text the model responds to. For a list of input items, leave this empty and set "input" in Additional Fields. |
| `instructions` | string | no |  | Instructions. A system message placed first in the model context. |
| `maxOutputTokens` | number | no |  | Max Output Tokens. Upper limit on generated tokens, reasoning included. |
| `temperature` | number | no |  | Temperature. Sampling temperature from 0 to 2. Lower is more focused. Defaults to 1. |
| `topP` | number | no |  | Top P. Nucleus sampling from 0 to 1. Set this or Temperature, not both. |
| `reasoningEffort` | string | no |  | Reasoning Effort. For reasoning models only: low, medium or high. One of `"low"`, `"medium"`, `"high"`. |
| `jsonSchema` | JSON | no |  | JSON Schema. Forces a JSON reply matching this schema, as {"name": "...", "schema": {...}, "strict": true}. Leave empty for plain text. |
| `tools` | JSON | no |  | Tools. Functions the model may call, as a JSON array: [{"type": "function", "name": "...", "description": "...", "parameters": {...}}]. Up to 128. |
| `additionalFields` | JSON | no |  | Additional Fields. Any other request body fields from the Groq API reference, as a JSON object. The dedicated inputs above override keys set here. |

Output fields:

- `id`: Response ID
- `status`: Status
- `model`: Model
- `created_at`: Created (Unix Seconds) (number)
- `output`: Output Items
- `output[].id`: Item ID
- `output[].type`: Type
- `output[].status`: Status
- `output[].role`: Role
- `output[].content`: Content
- `output[].content[].type`: Type
- `output[].content[].text`: Text
- `output[].summary`: Summary
- `instructions`: Instructions
- `reasoning`: Reasoning
- `reasoning.effort`: Effort
- `max_output_tokens`: Max Output Tokens (number)
- `temperature`: Temperature (number)
- `top_p`: Top P (number)
- `tools`: Tools
- `tool_choice`: Tool Choice
- `text`: Text Format
- `text.format`: Format
- `text.format.type`: Type
- `error`: Error
- `incomplete_details`: Incomplete Details
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `service_tier`: Service Tier

### `groq_create_speech`

**Create Speech.** Generates spoken audio from text with a Groq text-to-speech model and returns it as a file. English uses "canopylabs/orpheus-v1-english" (voices such as troy, austin, hannah; bracketed directions like [cheerful] change the delivery); Arabic uses "canopylabs/orpheus-arabic-saudi". The model terms must be accepted once in the Groq console. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model. Text-to-speech model ID: "canopylabs/orpheus-v1-english" or "canopylabs/orpheus-arabic-saudi". |
| `input` | string | yes |  | Text. The text to speak. |
| `voice` | string | yes |  | Voice. Voice name for the model, e.g. "troy", "austin" or "hannah" for English. |
| `responseFormat` | string | no |  | Audio Format. flac, mp3, mulaw, ogg or wav. Defaults to wav. One of `"wav"`, `"mp3"`, `"flac"`, `"ogg"`, `"mulaw"`. |
| `sampleRate` | number | no |  | Sample Rate. Sample rate in Hz: 8000, 16000, 22050, 24000, 32000, 44100 or 48000. |
| `speed` | number | no |  | Speed. Playback speed of the generated audio. 1 is normal. |

Output fields:

- `file`: Audio File (url)
- `fileName`: File Name
- `format`: Audio Format
- `size`: Size (filesize)

### `groq_create_transcription`

**Create Transcription.** Transcribes an audio file or URL into text in the language spoken, with Whisper. Use Create Translation instead when the text must be English. Give exactly one of Audio File and Audio URL; verbose_json adds language, duration and segment timings, and word timestamps when asked. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audioFile` | file | no |  | Audio File. The audio file: flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav or webm, up to 25 MB. Give either this or Audio URL, not both. Files are not supported; an action that needs one fails. |
| `audioUrl` | string | no |  | Audio URL. Public URL of the audio file, for files over 25 MB. Give either this or Audio File, not both. |
| `modelId` | string | yes |  | Model. Whisper model ID: "whisper-large-v3" or the faster "whisper-large-v3-turbo". |
| `language` | string | no |  | Language. ISO-639-1 code of the spoken language, e.g. "en". Improves accuracy and speed. Detected when empty. |
| `prompt` | string | no |  | Prompt. Text that guides spelling and style, in the language of the audio. |
| `temperature` | number | no |  | Temperature. Sampling temperature from 0 to 1. Groq recommends 0, the default. |
| `responseFormat` | string | no |  | Response Format. "json" returns the text; "verbose_json" adds language, duration and timed segments. Defaults to "json". One of `"json"`, `"verbose_json"`. |
| `timestampGranularities` | array | no |  | Timestamp Granularities. Add "word" and/or "segment" timestamps. Needs Response Format "verbose_json". One of `"word"`, `"segment"`. |

Output fields:

- `text`: Transcript
- `language`: Language
- `duration`: Duration (Seconds) (number)
- `words`: Words
- `words[].word`: Word
- `words[].start`: Start (Seconds) (number)
- `words[].end`: End (Seconds) (number)
- `segments`: Segments
- `segments[].id`: Segment ID (number)
- `segments[].start`: Start (Seconds) (number)
- `segments[].end`: End (Seconds) (number)
- `segments[].text`: Text
- `segments[].avg_logprob`: Average Log Probability (number)
- `segments[].compression_ratio`: Compression Ratio (number)
- `segments[].no_speech_prob`: No Speech Probability (number)
- `task`: Task
- `x_groq`: Groq Metadata
- `x_groq.id`: Request ID

### `groq_create_translation`

**Create Translation.** Translates the speech in an audio file or URL into English text, with Whisper (whisper-large-v3; the turbo model cannot translate). Use Create Transcription to keep the spoken language. Give exactly one of Audio File and Audio URL; verbose_json adds language, duration and segment timings. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audioFile` | file | no |  | Audio File. The audio file: flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav or webm, up to 25 MB. Give either this or Audio URL, not both. Files are not supported; an action that needs one fails. |
| `audioUrl` | string | no |  | Audio URL. Public URL of the audio file, for files over 25 MB. Give either this or Audio File, not both. |
| `modelId` | string | yes |  | Model. Whisper model ID: "whisper-large-v3". |
| `prompt` | string | no |  | Prompt. English text that guides spelling and style. |
| `temperature` | number | no |  | Temperature. Sampling temperature from 0 to 1. Groq recommends 0, the default. |
| `responseFormat` | string | no |  | Response Format. "json" returns the text; "verbose_json" adds language, duration and timed segments. Defaults to "json". One of `"json"`, `"verbose_json"`. |

Output fields:

- `text`: English Text
- `language`: Language
- `duration`: Duration (Seconds) (number)
- `segments`: Segments
- `segments[].id`: Segment ID (number)
- `segments[].start`: Start (Seconds) (number)
- `segments[].end`: End (Seconds) (number)
- `segments[].text`: Text
- `segments[].avg_logprob`: Average Log Probability (number)
- `segments[].compression_ratio`: Compression Ratio (number)
- `segments[].no_speech_prob`: No Speech Probability (number)
- `task`: Task
- `x_groq`: Groq Metadata
- `x_groq.id`: Request ID

### `groq_list_models`

**List Models.** Lists every model the account can call, with its ID, owner, context window and active flag. Call it first to get the model IDs every other Groq action takes; use Get Model for one model. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `data`: Models
- `data[].id`: Model ID
- `data[].name`: Name
- `data[].owned_by`: Owner
- `data[].active`: Active (boolean)
- `data[].created`: Created (Unix Seconds) (number)
- `data[].context_window`: Context Window (Tokens) (number)
- `data[].max_completion_tokens`: Max Completion Tokens (number)
- `data[].input_modalities`: Input Modalities
- `data[].output_modalities`: Output Modalities
- `data[].hugging_face_id`: Hugging Face ID
- `data[].model_card`: Model Card (url)
- `data[].pricing`: Pricing
- `data[].pricing.prompt`: Prompt Price
- `data[].pricing.completion`: Completion Price
- `data[].pricing.input_cache_read`: Cached Input Price
- `data[].supported_features`: Supported Features
- `data[].supported_sampling_parameters`: Supported Sampling Parameters

### `groq_get_model`

**Get Model.** Returns one model by ID: owner, context window, creation time and whether it is active. Model IDs come from List Models. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelId` | string | yes |  | Model. Groq model ID, e.g. "openai/gpt-oss-20b". Use List Models to find the IDs on this account. |

Output fields:

- `id`: Model ID
- `name`: Name
- `owned_by`: Owner
- `active`: Active (boolean)
- `created`: Created (Unix Seconds) (number)
- `context_window`: Context Window (Tokens) (number)
- `max_completion_tokens`: Max Completion Tokens (number)
- `input_modalities`: Input Modalities
- `output_modalities`: Output Modalities
- `hugging_face_id`: Hugging Face ID
- `model_card`: Model Card (url)
- `pricing`: Pricing
- `pricing.prompt`: Prompt Price
- `pricing.completion`: Completion Price
- `pricing.input_cache_read`: Cached Input Price
- `supported_features`: Supported Features
- `supported_sampling_parameters`: Supported Sampling Parameters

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
