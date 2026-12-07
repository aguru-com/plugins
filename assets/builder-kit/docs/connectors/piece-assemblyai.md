# AssemblyAI

Transcribe and extract data from audio using AssemblyAI's Speech AI.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-assemblyai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> You can retrieve your AssemblyAI API key within your AssemblyAI [Account Settings](https://www.assemblyai.com/app/account?utm_source=activepieces).

## Actions

### `uploadFile`

**Upload File.** Uploads a local audio or video file to AssemblyAI and returns an upload URL that can be passed to the Transcribe action. Use this when the media is a file (not already a publicly reachable URL) that AssemblyAI must access. Each call uploads a new copy, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Audio File. Audio or video file to upload, then pass its URL to Transcribe. Files are not supported; an action that needs one fails. |

### `transcribe`

**Transcribe.** Submits an audio or video file (by URL or prior upload) to AssemblyAI for speech-to-text transcription, optionally with extra speech models like speaker diarization, PII redaction, and sentiment. Can either wait synchronously until the transcript is ready or return immediately and continue via webhook (the wait-until-ready and webhook-URL modes are mutually exclusive). Use this to start a new transcription job; each call creates a new transcript, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audio_url` | string | yes |  | Audio URL. Public link to the audio or video file. |
| `language_code` | string | no |  | Language. Spoken language. Empty: US English, unless detection is on. One of `"en"`, `"en_au"`, `"en_uk"`, `"en_us"`, `"es"`, `"fr"`, `"de"`, `"it"`, `"pt"`, `"nl"`, `"af"`, `"sq"`, `"am"`, `"ar"`, `"hy"`, `"as"`, `"az"`, `"ba"`, `"eu"`, `"be"`, `"bn"`, `"bs"`, `"br"`, `"bg"`, `"my"` and 77 more. |
| `language_detection` | boolean | no | `false` | Detect Language. Let AssemblyAI work out the spoken language. |
| `language_confidence_threshold` | number | no |  | Minimum Confidence. With Detect Language on, fail below this confidence, from 0 to 1. |
| `speech_model` | string | no |  | Speech Model. Empty uses Best. Nano is faster and cheaper. One of `"best"`, `"nano"`. |
| `punctuate` | boolean | no | `true` | Punctuate. Add punctuation to the text. |
| `format_text` | boolean | no | `true` | Format Text. Format numbers, dates and casing. |
| `disfluencies` | boolean | no | `false` | Keep Filler Words. Keep words like "umm" and "uh" in the text. |
| `dual_channel` | boolean | no | `false` | Dual Channel. Transcribe each audio channel separately. |
| `webhook_url` | string | no |  | Webhook URL. AssemblyAI calls this URL when the transcript is done. |
| `webhook_auth_header_name` | string | no |  | Webhook Header Name. Header sent with each webhook call. |
| `webhook_auth_header_value` | string | no |  | Webhook Header Value. Value of the webhook header. |
| `auto_highlights` | boolean | no | `false` | Key Phrases. Pick out the most important words and phrases. |
| `audio_start_from` | number | no |  | Start At. Milliseconds into the file to start transcribing. |
| `audio_end_at` | number | no |  | End At. Milliseconds into the file to stop transcribing. |
| `word_boost` | array | no |  | Words to Boost. Uncommon words or names to recognize more often. |
| `boost_param` | string | no |  | Boost Level. How strongly to favor the words to boost. One of `"low"`, `"default"`, `"high"`. |
| `filter_profanity` | boolean | no | `false` | Filter Profanity. Replace swear words with asterisks. |
| `redact_pii` | boolean | no | `false` | Redact Personal Data. Remove personal data from the transcript text. |
| `redact_pii_audio` | boolean | no | `false` | Redact Audio Too. With Redact Personal Data on, also bleep it in a copy of the audio. |
| `redact_pii_audio_quality` | string | no |  | Redacted Audio Format. File format of the bleeped audio. One of `"mp3"`, `"wav"`. |
| `redact_pii_policies` | array | no |  | Data to Redact. Kinds of personal data to remove. One of `"account_number"`, `"banking_information"`, `"blood_type"`, `"credit_card_cvv"`, `"credit_card_expiration"`, `"credit_card_number"`, `"date"`, `"date_interval"`, `"date_of_birth"`, `"drivers_license"`, `"drug"`, `"duration"`, `"email_address"`, `"event"`, `"filename"`, `"gender_sexuality"`, `"healthcare_number"`, `"injury"`, `"ip_address"`, `"language"`, `"location"`, `"marital_status"`, `"medical_condition"`, `"medical_process"`, `"money_amount"` and 19 more. |
| `redact_pii_sub` | string | no |  | Replace With. Show removed data as its type, such as [PERSON_NAME], or as ####. One of `"entity_name"`, `"hash"`. |
| `speaker_labels` | boolean | no | `false` | Identify Speakers. Label who is speaking in each part of the text. |
| `speakers_expected` | number | no |  | Number of Speakers. With Identify Speakers on, how many to expect, up to 10. |
| `content_safety` | boolean | no | `false` | Content Moderation. Flag sensitive content such as violence or hate speech. |
| `content_safety_confidence` | number | no |  | Minimum Confidence. With Content Moderation on, minimum confidence, 25 to 100. |
| `iab_categories` | boolean | no | `false` | Topic Detection. Tag the transcript with standard topic categories. |
| `custom_spelling` | JSON | no |  | Custom Spellings. Rules to change spellings, as a JSON list of from and to pairs. |
| `sentiment_analysis` | boolean | no | `false` | Sentiment Analysis. Rate each sentence as positive, neutral or negative. |
| `auto_chapters` | boolean | no | `false` | Auto Chapters. Split the transcript into chapters with summaries. |
| `entity_detection` | boolean | no | `false` | Entity Detection. Find names, places, companies and other entities. |
| `speech_threshold` | number | no |  | Minimum Speech. Reject files with less speech than this share, from 0 to 1. |
| `summarization` | boolean | no | `false` | Summarize. Add a summary of the transcript. |
| `summary_model` | string | no |  | Summary Style. Empty uses Informative. One of `"informative"`, `"conversational"`, `"catchy"`. |
| `summary_type` | string | no |  | Summary Format. Empty uses Bullets. One of `"bullets"`, `"bullets_verbose"`, `"gist"`, `"headline"`, `"paragraph"`. |
| `custom_topics` | boolean | no | `false` | Custom Topics. Tag the transcript with your own topics. |
| `topics` | array | no |  | Topics. Topics to look for when Custom Topics is on. |
| `wait_until_ready` | boolean | yes | `true` | Wait for Transcript. Pause the flow until the transcript is ready. |
| `throw_on_error` | boolean | yes | `true` | Fail on Error. Fail the step if transcription fails. |

### `getTranscript`

**Get Transcript.** Fetches a single existing transcript by its ID, including its status and transcribed text. Use this to poll or read back a transcript created by the Transcribe action. Requires a valid transcript ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |

### `getTranscriptSentences`

**Get Transcript Sentences.** Returns the sentence-level segmentation of an existing transcript, identified by its ID, with per-sentence text and timestamps. Use this when you need the transcript broken into sentences rather than the raw text. Requires a valid transcript ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |

### `getTranscriptParagraphs`

**Get Transcript Paragraphs.** Returns the paragraph-level segmentation of an existing transcript, identified by its ID, with per-paragraph text and timestamps. Use this when you need the transcript grouped into paragraphs rather than the raw text or individual sentences. Requires a valid transcript ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |

### `getSubtitles`

**Get Transcript Subtitles.** Exports an existing transcript, identified by its ID, as a subtitle file in either SRT or VTT format (selectable). Use this to produce captions from a completed transcript, optionally capping characters per caption. Requires a valid transcript ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |
| `format` | string | yes | `"srt"` | Format. One of `"srt"`, `"vtt"`. |
| `chars_per_caption` | number | no |  | Max Characters per Caption. Longest caption line in characters. |

### `getRedactedAudio`

**Get Transcript Redacted Audio.** Retrieves the PII-redacted audio result for an existing transcript by its ID; if redaction is ready it returns the redacted audio URL and can optionally download the file into Activepieces storage. Use this only for transcripts created with PII audio redaction enabled. Requires a valid transcript ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |
| `download_file` | boolean | yes | `false` | Save Audio File. Save a copy of the bleeped audio to the flow. |
| `download_file_name` | string | no | `"redacted-audio.mp3"` | File Name. Used when Save Audio File is on. Include the file extension. |

### `wordSearch`

**Search Words in Transcript.** Searches an existing transcript, identified by its ID, for one or more keywords and returns where each match occurs (individual words, numbers, or short phrases of up to five tokens). Use this to locate specific terms within a completed transcript. Requires a valid transcript ID and a list of search terms; read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |
| `words` | array | yes |  | Words. Words or phrases of up to five words to look for. |

### `listTranscripts`

**List Transcripts.** Lists transcripts you have created, newest first, with paging support. Use this to discover transcript IDs or browse past transcription jobs when you do not already have a specific ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `10` | Limit. Most transcripts to return, up to 200. |
| `status` | string | no |  | Status. Only transcripts with this status. One of `"queued"`, `"processing"`, `"completed"`, `"error"`. |
| `created_on` | ISO date-time string | no |  | Created On. Only transcripts created on this date. |
| `before_id` | string | no |  | Created Before. Only transcripts created before this transcript ID. |
| `after_id` | string | no |  | Created After. Only transcripts created after this transcript ID. |
| `throttled_only` | boolean | no | `false` | Throttled Only. Only throttled transcripts. Ignores the status filter. |

### `deleteTranscript`

**Delete Transcript.** Permanently removes the data of an existing transcript, identified by its ID, and marks it deleted. Use this to purge a transcript's contents; this is a destructive mutation. Requires a valid transcript ID. Repeating the call after deletion does not restore data, but it changes server state on the first successful call, so it is not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Transcript ID. Found in the output of the Transcribe step. |

### `lemurTask`

**Run a Task Using LeMUR.** Runs a custom LLM prompt over one or more existing transcripts using AssemblyAI LeMUR, returning the model-generated response. Use this to summarize, answer questions about, or otherwise reason over transcript content with your own prompt. Requires transcript IDs and a prompt; each call invokes the LLM and produces a new request, so it is not idempotent. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prompt` | string | yes |  | Prompt. What you want the model to do with the transcripts. |
| `transcript_ids` | array | no |  | Transcript IDs. Completed transcripts to use, up to 100 files or 100 hours. |
| `input_text` | string | no |  | Input Text. Your own text to use instead of transcripts. |
| `context` | string | no |  | Context. Background the model should know, as text or JSON. |
| `final_model` | string | no |  | Model. Empty uses the default model. One of `"anthropic/claude-3-5-sonnet"`, `"anthropic/claude-3-opus"`, `"anthropic/claude-3-haiku"`, `"anthropic/claude-3-sonnet"`, `"anthropic/claude-2-1"`, `"anthropic/claude-2"`, `"default"`, `"anthropic/claude-instant-1-2"`, `"basic"`, `"assemblyai/mistral-7b"`. |
| `max_output_size` | number | no |  | Max Output Size. Longest answer in tokens, up to 4000. |
| `temperature` | number | no |  | Temperature. From 0 to 1. Higher gives more creative answers. |

### `getLemurResponse`

**Get LeMUR Response.** Fetches a previously generated LeMUR response by its request ID. Use this to read back the result of an earlier LeMUR task without re-running the LLM. Requires a valid LeMUR request ID; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `request_id` | string | yes |  | LeMUR Request ID. Found in the response of Run a Task Using LeMUR. |

### `purgeLemurRequestData`

**Purge LeMUR Request Data.** Permanently deletes the data of a previously submitted LeMUR request, identified by its request ID, including the LLM response and any context from the original request. Use this to purge LeMUR data for privacy or compliance; this is a destructive mutation. Requires a valid LeMUR request ID and is not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `request_id` | string | yes |  | LeMUR Request ID. Found in the response of Run a Task Using LeMUR. |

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
