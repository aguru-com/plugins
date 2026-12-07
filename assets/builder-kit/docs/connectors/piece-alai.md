# Alai

AI-powered presentation generation API. Create, export, and manage professional presentations from text.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-alai'
```

Categories: CONTENT_AND_FILES, ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To get your Alai API key:
>
> 1. Sign in at [app.getalai.com](https://app.getalai.com).
> 2. Open the account menu and choose **API**.
> 3. Click **Add new API key**, name it (for example "Activepieces") and copy the key.
> 4. Paste it below.
>
> API calls use the same AI credits as the Alai app.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API Key. Your Alai API key. |

## Actions

### `generatePresentation`

**Generate Presentation.** Starts a new Alai presentation generated from input text. Uses Alai AI credits (more slides cost more); Alai allows 5 generations at once per user. By default returns at once with generation_id and status "pending"; set waitForCompletion to wait (max 480 s) and get presentation_id and link/pdf/ppt URLs. Theme, vibe and image IDs come from List Themes, List Vibes and Upload Images. Tone, content mode and text density are added to the instructions sent to Alai. Not idempotent: each call creates another presentation. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inputText` | string | yes |  | Input Text. The content to turn into slides: plain text, markdown or notes. |
| `additionalInstructions` | string | no |  | Additional Instructions. Extra guidance on style or focus for Alai. |
| `title` | string | no |  | Title. Presentation title. If empty, Alai uses its default title. |
| `slideRange` | string | no |  | Slide Range. Target number of slides. "auto" decides from the input length. One of `"auto"`, `"1"`, `"2-5"`, `"6-10"`, `"11-15"`, `"16-20"`, `"21-25"`, `"26-50"`. |
| `tone` | string | no |  | Tone. Tone of voice. Sent to Alai as part of the instructions. One of `"DEFAULT"`, `"PROFESSIONAL"`, `"CASUAL"`, `"TECHNICAL"`, `"EDUCATIONAL"`, `"INSPIRATIONAL"`, `"NARRATIVE"`, `"PERSUASIVE"`, `"AUTHORITATIVE"`, `"EMPATHETIC"`. |
| `contentMode` | string | no |  | Content Mode. Keep, shorten or expand your text. Sent as part of the instructions. One of `"PRESERVE"`, `"CONDENSE"`, `"ENHANCE"`, `"CUSTOM"`. |
| `amountMode` | string | no |  | Text Density. How much text per slide. Sent as part of the instructions. One of `"MINIMAL"`, `"ESSENTIAL"`, `"BALANCED"`, `"DETAILED"`. |
| `themeId` | string | no |  | Theme ID. Theme ID from "List Themes". If empty, Alai uses its default theme. |
| `vibeId` | string | no |  | Vibe ID. Vibe ID from "List Vibes". |
| `language` | string | no |  | Language. Output language. If empty, Alai matches the input language. One of `"English (US)"`, `"English (UK)"`, `"Spanish (Latin America)"`, `"Spanish (Mexico)"`, `"Spanish (Spain)"`, `"French"`, `"German"`, `"Italian"`, `"Portuguese (Brazil)"`, `"Portuguese (Portugal)"`, `"Dutch"`, `"Polish"`, `"Russian"`, `"Japanese"`, `"Korean"`, `"Chinese (Simplified)"`, `"Hindi"`, `"Swedish"`, `"Norwegian"`, `"Danish"`, `"Finnish"`, `"Greek"`, `"Turkish"`, `"Czech"`, `"Hungarian"` and 14 more. |
| `variantsPerSlide` | number | no |  | Variants per Slide. Design options per slide (1-4). More use more credits. |
| `imageIds` | array | no |  | Image IDs. IDs from "Upload Images" to use in the slides. |
| `includeAiImages` | boolean | no | `true` | Include AI Images. Let Alai generate images for the slides. |
| `includeWebImages` | boolean | no | `true` | Include Web Images. Let Alai search the web for images. |
| `imageStyle` | string | no |  | Image Style. Style of AI images. "custom" needs Image Style Instructions. One of `"auto"`, `"realistic"`, `"artistic"`, `"cartoon"`, `"three_d"`, `"custom"`. |
| `imageStyleInstructions` | string | no |  | Image Style Instructions. Describe the image look. Required when Image Style is "custom". |
| `exportFormats` | array | no |  | Export Formats. Formats to produce when the deck is ready. Default: link. One of `"link"`, `"pdf"`, `"ppt"`. |
| `waitForCompletion` | boolean | no | `false` | Wait for Completion. Wait until Alai finishes. If off, use "Get Generation" with the returned ID later. |
| `maxWaitTime` | number | no | `300` | Max Wait Time (seconds). How long to wait when waiting is on. Default 300, capped at 480. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `generate_presentation_ai`

**Generate Presentation (Agent).** Starts generating a new Alai presentation from inputText and creates it with a shareable link. Returns generation_id right away; call Get Generation with it about every 5 seconds until status is "completed" or "failed". The finished job has presentation_id and link_url. Uses Alai AI credits (more slides cost more); max 5 generations at once per user. themeId comes from List Themes, vibeId from List Vibes. Not idempotent: each call creates another presentation, so do not retry a call that returned a generation_id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inputText` | string | yes |  | Input Text. The content to turn into slides (plain text or markdown). |
| `title` | string | no |  | Title. Presentation title. |
| `additionalInstructions` | string | no |  | Additional Instructions. Extra guidance on style or focus. |
| `slideRange` | string | no |  | Slide Range. Target slide count. "auto" decides from the input. One of `"auto"`, `"1"`, `"2-5"`, `"6-10"`, `"11-15"`, `"16-20"`, `"21-25"`, `"26-50"`. |
| `tone` | string | no |  | Tone. Tone of voice. One of `"DEFAULT"`, `"PROFESSIONAL"`, `"CASUAL"`, `"TECHNICAL"`, `"EDUCATIONAL"`, `"INSPIRATIONAL"`, `"NARRATIVE"`, `"PERSUASIVE"`, `"AUTHORITATIVE"`, `"EMPATHETIC"`. |
| `contentMode` | string | no |  | Content Mode. Keep, condense or enhance the input text. One of `"PRESERVE"`, `"CONDENSE"`, `"ENHANCE"`, `"CUSTOM"`. |
| `amountMode` | string | no |  | Text Density. How much text per slide. One of `"MINIMAL"`, `"ESSENTIAL"`, `"BALANCED"`, `"DETAILED"`. |
| `themeId` | string | no |  | Theme ID. Theme ID from List Themes. |
| `vibeId` | string | no |  | Vibe ID. Vibe ID from List Vibes. |
| `language` | string | no |  | Language. Output language; empty matches the input. One of `"English (US)"`, `"English (UK)"`, `"Spanish (Latin America)"`, `"Spanish (Mexico)"`, `"Spanish (Spain)"`, `"French"`, `"German"`, `"Italian"`, `"Portuguese (Brazil)"`, `"Portuguese (Portugal)"`, `"Dutch"`, `"Polish"`, `"Russian"`, `"Japanese"`, `"Korean"`, `"Chinese (Simplified)"`, `"Hindi"`, `"Swedish"`, `"Norwegian"`, `"Danish"`, `"Finnish"`, `"Greek"`, `"Turkish"`, `"Czech"`, `"Hungarian"` and 14 more. |
| `imageIds` | array | no |  | Image IDs. Image IDs uploaded to Alai earlier. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `add_slide_ai`

**Add Slide (Agent).** Starts generating one AI slide from slideContext and inserts it into an existing Alai presentation. slideOrder is a 0-based position; omit it to append. Returns generation_id right away; call Get Generation with it about every 5 seconds until status is "completed" or "failed". The job's slide_id is the new slide (use it with Delete Slide). Uses AI credits. Not idempotent: each call adds another slide. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation ID, e.g. from List Presentations or the presentation_id of Get Generation. |
| `slideContext` | string | yes |  | Slide Content. What the slide should contain. |
| `slideOrder` | number | no |  | Slide Position. 0-based position; omit to append at the end. |
| `slideType` | string | no |  | Slide Type. classic (editable text) or creative (image-led). One of `"classic"`, `"creative"`. |
| `includeAiImages` | boolean | no | `true` | Include Images. false asks Alai for a slide without images. |
| `additionalInstructions` | string | no |  | Additional Instructions. Extra guidance for this slide. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `export_presentation_ai`

**Export Presentation (Agent).** Starts an export of an Alai presentation to the given formats: link, pdf, ppt. Returns generation_id right away; call Get Generation with it about every 5 seconds until status is "completed" or "failed". The finished job has link_url, pdf_url and ppt_url (signed, valid about 24 hours); a format with formats.<name>.status "failed" did not export. Not idempotent: each call starts a new export job (repeating it is harmless but wasteful). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation ID, e.g. from List Presentations or the presentation_id of Get Generation. |
| `formats` | array | yes |  | Formats. One or more of link, pdf, ppt. One of `"link"`, `"pdf"`, `"ppt"`. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `generate_speaker_notes_ai`

**Generate Speaker Notes (Agent).** Starts AI speaker-notes generation for an Alai presentation, for all slides or only slideIds. Returns generation_id right away; call Get Generation with it about every 5 seconds until status is "completed" or "failed". The finished job has transcripts (slide_id, slide_order, title, content), which also give you slide IDs. Uses AI credits per slide. Not idempotent: each call uses credits again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation ID, e.g. from List Presentations or the presentation_id of Get Generation. |
| `slideIds` | array | no |  | Slide IDs. Only these slides; omit for all slides. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `getGeneration`

**Get Generation.** Reads the status of an Alai job by generation_id (from Generate Presentation, Add Slide, Export Presentation or Generate Speaker Notes). Returns status (pending, in_progress, completed, failed), presentation_id, slide_id, link/pdf/ppt URLs (signed, valid about 24 h) and speaker notes when ready. Poll it about every 5 seconds until status is completed or failed. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `generationId` | string | yes |  | Generation ID. The generation_id returned by another Alai action. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `exportPresentation`

**Export Presentation.** Starts an export of an existing Alai presentation to link, pdf and/or ppt by presentation ID. By default returns at once with generation_id; set waitForCompletion to wait (max 480 s) and get link_url, pdf_url and ppt_url (signed, valid about 24 h). Fails if a requested format failed. Not idempotent: each call starts a new export job. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation to export. Use "List Presentations" or the presentation_id from "Generate Presentation". |
| `exportFormats` | array | yes |  | Export Formats. Formats to produce. One of `"link"`, `"pdf"`, `"ppt"`. |
| `waitForCompletion` | boolean | no | `false` | Wait for Completion. Wait until Alai finishes. If off, use "Get Generation" with the returned ID later. |
| `maxWaitTime` | number | no | `300` | Max Wait Time (seconds). How long to wait when waiting is on. Default 300, capped at 480. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `addSlide`

**Add Slide.** Generates one new AI slide from slideContext and inserts it into an existing Alai presentation. slide_order is a 0-based position; leave it empty or "end" to append. includeAiImages=false and imageStyle are passed as instructions. Uses AI credits. By default returns at once with generation_id; set waitForCompletion to wait (max 480 s) and get the new slide_id. Not idempotent: each call adds another slide. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation to add the slide to. Use "List Presentations" or the presentation_id from "Generate Presentation". |
| `slide_context` | string | yes |  | Slide Content. What the slide should contain. |
| `additionalInstructions` | string | no |  | Additional Instructions. Guidance on the style or focus of this slide. |
| `slide_order` | string | no |  | Slide Position. 0-based position for the slide. Empty or "end" adds it last. |
| `slideType` | string | no |  | Slide Type. Classic (editable text) or creative (image-led). Default: classic. One of `"classic"`, `"creative"`. |
| `includeAiImages` | boolean | no | `true` | Include Images. Turn off to ask Alai for a slide without images. |
| `imageStyle` | string | no |  | Image Style. Optional image style, e.g. realistic or cartoon. |
| `variantsPerSlide` | number | no |  | Variants. How many design options to generate for this slide (1-4). |
| `waitForCompletion` | boolean | no | `false` | Wait for Completion. Wait until Alai finishes. If off, use "Get Generation" with the returned ID later. |
| `maxWaitTime` | number | no | `300` | Max Wait Time (seconds). How long to wait when waiting is on. Default 300, capped at 480. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `deletePresentation`

**Delete Presentation.** Permanently deletes an Alai presentation by its ID; this cannot be undone. Fails with a not-found error if the ID does not exist or was already deleted, so a repeated call errors. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation to delete. Use "List Presentations" or the presentation_id from "Generate Presentation". |

Output fields:

- `success`: Success (boolean)
- `presentation_id`: Presentation ID

### `listPresentations`

**List Presentations.** Lists the Alai presentations of the connected user, newest first, as id and title. Optional titleContains filters case-insensitively; limit caps the result (default 100) and total/truncated say how many matched. Use it to find a presentation ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `titleContains` | string | no |  | Title Contains. Only titles containing this text (not case-sensitive). |
| `limit` | number | no | `100` | Limit. Maximum number of presentations to return (default 100). |

Output fields:

- `presentations`: Presentations
- `presentations[].id`: Presentation ID
- `presentations[].title`: Title
- `count`: Returned (number)
- `total`: Total Matching (number)
- `truncated`: Truncated (boolean)

### `listThemes`

**List Themes.** Lists the Alai themes available to the connected user (id and name). Pass a theme id as themeId to Generate Presentation. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `themes`: Themes
- `themes[].id`: Theme ID
- `themes[].name`: Name
- `count`: Count (number)

### `listVibes`

**List Vibes.** Lists the Alai vibes (visual style presets) available to the connected user (id, name, source). Pass a vibe id as vibeId to Generate Presentation. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `vibes`: Vibes
- `vibes[].id`: Vibe ID
- `vibes[].name`: Name
- `vibes[].source`: Source
- `count`: Count (number)

### `deleteSlide`

**Delete Slide.** Permanently deletes one slide from an Alai presentation by presentation ID and slide ID (slide_id from Add Slide or from speaker-notes transcripts); this cannot be undone. Fails with a not-found error if the slide does not exist, so a repeated call errors. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation that contains the slide. Use "List Presentations" or the presentation_id from "Generate Presentation". |
| `slideId` | string | yes |  | Slide ID. The slide_id from "Add Slide" or from "Generate Speaker Notes". |

Output fields:

- `success`: Success (boolean)
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID

### `generateSpeakerNotes`

**Generate Speaker Notes.** Starts AI speaker-notes generation for an Alai presentation, for all slides or only the given slide IDs. Uses AI credits per slide. By default returns at once with generation_id; set waitForCompletion to wait (max 480 s) and get transcripts (slide_id, slide_order, title, content). Not idempotent: each call starts a new job and uses credits again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `presentationId` | string | yes |  | Presentation ID. The presentation to write speaker notes for. Use "List Presentations" or the presentation_id from "Generate Presentation". |
| `slideIds` | array | no |  | Slide IDs. Only these slides. Leave empty for all slides. |
| `waitForCompletion` | boolean | no | `false` | Wait for Completion. Wait until Alai finishes. If off, use "Get Generation" with the returned ID later. |
| `maxWaitTime` | number | no | `300` | Max Wait Time (seconds). How long to wait when waiting is on. Default 300, capped at 480. |

Output fields:

- `generation_id`: Generation ID
- `status`: Status
- `completed`: Completed (boolean)
- `error`: Error
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `generation_type`: Generation Type
- `presentation_id`: Presentation ID
- `slide_id`: Slide ID
- `link_url`: Presentation Link (url)
- `pdf_url`: PDF URL (url)
- `ppt_url`: PowerPoint URL (url)
- `formats`: Formats
- `formats.link`: Link
- `formats.link.status`: Link Status
- `formats.link.url`: Link URL (url)
- `formats.link.error`: Link Error
- `formats.pdf`: PDF
- `formats.pdf.status`: PDF Status
- `formats.pdf.url`: PDF URL (url)
- `formats.pdf.error`: PDF Error
- `formats.ppt`: PowerPoint
- `formats.ppt.status`: PowerPoint Status
- `formats.ppt.url`: PowerPoint URL (url)
- `formats.ppt.error`: PowerPoint Error
- `transcripts`: Speaker Notes
- `transcripts[].slide_id`: Slide ID
- `transcripts[].slide_order`: Slide Order (number)
- `transcripts[].title`: Slide Title
- `transcripts[].content`: Speaker Notes
- `transcripts[].layout`: Layout

### `uploadImages`

**Upload Images.** Uploads 1-10 image files (png, jpeg, webp, gif, avif, svg; 10 MB each) to Alai and returns image_ids to pass to Generate Presentation. Not idempotent: each call stores new copies. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `images` | array | yes |  | Images. Up to 10 image files. Each item: { `file` }. |

Output fields:

- `image_ids`: Image IDs
- `count`: Count (number)
- `response`: Raw Response

### `custom_api_call`

**Custom API Call.** Sends any request to the Alai API under https://slides-api.getalai.com/api (Classic /v1 and Modern /modern/v1) with the connection API key, for endpoints the other actions do not cover. Returns status, headers and body. Can change data or use credits depending on the endpoint. Needs authentication.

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body
