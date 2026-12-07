# Hume AI

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-hume-ai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Copy your API key from [Settings → API Keys](https://platform.hume.ai/settings/keys) in the Hume portal.

## Actions

### `generate_text_to_speech`

**Generate Text to Speech.** Synthesize expressive speech audio from text via Hume AI and return it as an audio file (mp3/wav/pcm). Optionally steer the voice with a natural-language description (omit to generate a dynamic voice) and request multiple generations in one call. Use to produce spoken audio from a text string. Each call generates fresh audio, so it is not idempotent. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The words to speak. |
| `voiceDescription` | string | no |  | Voice Description. How the voice should sound. Empty: Hume creates a voice for the text. |
| `format` | string | yes | `"mp3"` | Audio Format. File type of the generated audio. One of `"mp3"`, `"wav"`, `"pcm"`. |
| `speed` | number | no | `1` | Speed. 1 is normal pace; 0.75 to 1.5 sounds most natural. |
| `numGenerations` | number | no | `1` | Number of Versions. How many versions to make (1 to 5). Over 1 also returns their IDs. |
| `contextText` | string | no |  | Context Text. Speech that comes just before, so style and pace carry over. |
| `contextDescription` | string | no |  | Context Voice Description. How the context text sounds. Used only with Context Text. |
| `trailingSilence` | number | no |  | Trailing Silence. Seconds of silence to add at the end. |
| `splitUtterances` | boolean | no | `true` | Split Into Phrases. Break the text into natural-sounding phrases before speaking. |

### `generate_speech_from_file`

**Generate Speech File.** Synthesize expressive speech from text via Hume AI and return a single downloadable audio file (mp3/wav/pcm). Like Generate Text to Speech but returns the raw audio file directly rather than JSON metadata; choose this when you just need the audio file output. Optionally steer the voice with a natural-language description. Each call generates fresh audio, so it is not idempotent. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The words to speak. |
| `voiceDescription` | string | no |  | Voice Description. How the voice should sound. Empty: Hume creates a voice for the text. |
| `format` | string | yes | `"mp3"` | Audio Format. File type of the generated audio. One of `"mp3"`, `"wav"`, `"pcm"`. |
| `speed` | number | no | `1` | Speed. 1 is normal pace; 0.75 to 1.5 sounds most natural. |
| `contextText` | string | no |  | Context Text. Speech that comes just before, so style and pace carry over. |
| `contextDescription` | string | no |  | Context Voice Description. How the context text sounds. Used only with Context Text. |
| `trailingSilence` | number | no |  | Trailing Silence. Seconds of silence to add at the end. |
| `splitUtterances` | boolean | no | `true` | Split Into Phrases. Break the text into natural-sounding phrases before speaking. |

### `create_voice`

**Create Voice.** Save a reusable custom voice in your Hume AI account from a prior TTS generation ID, under a chosen name. Use after generating speech you want to persist and reuse in later synthesis calls. Requires a valid generation ID from an earlier Generate Text to Speech result; creates a new voice resource on each call (not idempotent). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `generationId` | string | yes |  | Generation ID. Shown by Generate Text to Speech when it makes 2 or more versions. |
| `voiceName` | string | yes |  | Voice Name. Name to save the voice under. |

### `delete_voice`

**Delete Voice.** Permanently remove a saved custom voice from your Hume AI account, identified by its voice name. Use to clean up voices that are no longer needed. Deletion is keyed on the name and converges to the same end state, so re-running with the same name is idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `voiceName` | string | yes |  | Voice Name. Exact name of the custom voice to delete. |

### `analyze_emotions_from_url`

**Analyze Emotions from URL.** Start an asynchronous Hume AI Expression Measurement batch job over media (image, video, audio) referenced by URL, returning a job ID; results are fetched later with Get Emotion Results. Use to measure emotional expression in hosted media. Accepts up to 100 URLs or archives, with optional model selection, transcription, callback URL, and email notification. Each call queues a new job, so it is not idempotent. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `urls` | array | yes |  | Media URLs. Public links to images, audio, video or .zip archives, up to 100. |
| `models` | object | no |  | Models. Keys: face, prosody, language, burst, ner, facemesh. Empty: all. |
| `transcription` | boolean | no | `false` | Include Transcription. Transcribe speech in the media as part of the analysis. |
| `callbackUrl` | string | no |  | Callback URL. Hume sends the results here when the job finishes. |
| `notify` | boolean | no | `true` | Email Notification. Hume emails you when the job finishes or fails. |

### `get_emotion_results`

**Get Emotion Results.** Fetch the predictions and current state of a Hume AI Expression Measurement batch job by its job ID. Use after starting a job with Analyze Emotions from URL to poll for and collect results; the job may still be processing if not yet complete. This is a read-only lookup and is idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobId` | string | yes |  | Job ID. The Job ID returned by Analyze Emotions from URL. |
