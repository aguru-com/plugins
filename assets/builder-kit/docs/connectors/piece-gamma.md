# Gamma

An AI-powered design partner that helps users generate presentations, documents, social media posts, cards, etc., via natural language.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-gamma'
```

Categories: CONTENT_AND_FILES, ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Follow these steps to get your Gamma API Key:
>
> 1.  Log in to your Gamma account. You must have a **Pro or Ultra plan** to access the API.
> 2.  Navigate to **Settings & Members** (click your workspace name in the top-left).
> 3.  Go to the **API Key** tab.
> 4.  Click **Create API key** and give it a name (e.g., "Activepieces").
> 5.  Copy the key (it starts with `sk-gamma-`) and paste it below.
>
> **Direct Link to API Settings:** [**https://gamma.app/settings/api**](https://gamma.app/settings/api)

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API Key. Starts with sk-gamma-. Create one under Settings & Members → API Key. |

## Actions

### `generateGamma`

**Generate Gamma.** Starts an asynchronous Gamma generation job from input text, producing a presentation, document, social post, or webpage (set via the format prop). Use to kick off AI content creation; the job runs in the background, so follow up with "Get Generation" using the returned generation ID to poll for completion and outputs. Requires input text (1-400,000 chars); not idempotent — each call queues a new generation and consumes credits. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | no |  | Folder. A folder in your Gamma workspace. Empty: no folder. A value the product loads from the provider, such as an id; write the value itself. |
| `inputText` | string | yes |  | Text. A prompt, notes or a full outline. Up to 400,000 characters. |
| `textMode` | string | no |  | Text Mode. Generate expands your text, Condense shortens it, Preserve keeps it. One of `"generate"`, `"condense"`, `"preserve"`. |
| `format` | string | no |  | Format. What to create. Empty: presentation. One of `"presentation"`, `"document"`, `"social"`, `"webpage"`. |
| `themeName` | string | no |  | Theme. A theme name from Gamma's theme picker. Empty: workspace default. |
| `numCards` | number | no |  | Number of Cards. How many cards to create. Default 10; your plan sets the maximum. |
| `cardSplit` | string | no |  | Card Split. Auto uses Number of Cards; At --- Lines ignores it. One of `"auto"`, `"inputTextBreaks"`. |
| `additionalInstructions` | string | no |  | Additional Instructions. Extra guidance on content and layout. Up to 5,000 characters. |
| `exportAs` | string | no |  | Export As. Also save it as a file. Get Generation returns the file link. One of `"pdf"`, `"pptx"`, `"png"`. |
| `textOptions` | JSON | no | `{}` | Text Options. Keys: amount, tone, audience, language. E.g. {"amount": "brief"}. |
| `imageOptions` | JSON | no | `{}` | Image Options. Keys: source, model, style. E.g. {"source": "aiGenerated"}. |
| `cardOptions` | JSON | no | `{}` | Card Options. Keys: dimensions, headerFooter. E.g. {"dimensions": "16x9"}. |
| `sharingOptions` | JSON | no | `{}` | Sharing Options. Keys: workspaceAccess, externalAccess, emailOptions. |

### `getGeneration`

**Get Generation.** Fetches the current status, outputs, and metadata of a Gamma generation job by its generation ID (returned from "Generate Gamma"). Use to poll an in-progress generation until it completes and to retrieve the resulting URLs/files. Read-only and idempotent — safe to call repeatedly while waiting for the job to finish. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `generationId` | string | yes |  | Generation ID. The generation ID returned by the Generate Gamma step. |
