# FileToPDF

Convert files, HTML, and Markdown to PDF. Office documents (DOCX, XLSX, PPTX), images, web pages, and Markdown become clean PDFs over a simple API.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-filetopdf'
```

Categories: CONTENT_AND_FILES, PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your FileToPDF API key (format `sk_live_...`).
>
> Get one in seconds: open [filetopdf.dev](https://filetopdf.dev) and click **Get a free API key** on the home page for an instant trial key (no account, 10 free conversions), or create one in the [dashboard](https://filetopdf.dev).

## Actions

### `convert_file`

**Convert a File.** Converts an existing document to PDF, choosing the rendering engine from the file extension (Office formats, images, HTML, Markdown, or PDF passthrough). Operates in one of two source modes: upload binary file data, or pass a public http(s) file URL the server downloads (private/internal addresses are rejected). Choose this when the agent already has a source file or its URL, rather than raw HTML/Markdown text. Not idempotent: each call performs a fresh conversion on the FileToPDF service that produces a new file and consumes account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `source` | string | yes | `"file"` | Source. Convert an uploaded file or a public file URL. One of `"file"`, `"url"`. |
| `input` | object | yes |  | File. An object whose fields depend on other inputs; the product shows them. |
| `landscape` | boolean | no |  | Landscape Orientation. |
| `nativePageRanges` | string | no |  | Page Ranges. Limit output to specific pages, e.g. "1-3" or "2,5-7". |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an ISO-standardised archival PDF. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | boolean | no |  | PDF/UA (Accessibility). |
| `password` | string | no |  | Source Document Password. Password to open a protected source document (office files only). |
| `userPassword` | string | no |  | Output Open Password. Encrypt the resulting PDF; this password is required to open it. |
| `ownerPassword` | string | no |  | Output Permissions Password. Restrict editing/printing of the resulting PDF. |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `convert_html`

**Convert HTML.** Renders a raw HTML string (with optional injected CSS) to PDF via Chromium. Choose this when the agent holds HTML markup it generated or assembled in memory, rather than a file or URL. Requires the HTML content as input. Not idempotent: each call performs a fresh remote render on the FileToPDF service that produces a new file and consumes account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `html` | string | yes |  | HTML. The HTML markup to render. |
| `css` | string | no |  | CSS. Optional CSS, injected into the document head. |
| `landscape` | boolean | no |  | Landscape Orientation. |
| `paperWidth` | number | no |  | Paper Width (Inches). Default 8.5 (Letter). A4 is 8.27. |
| `paperHeight` | number | no |  | Paper Height (Inches). Default 11 (Letter). A4 is 11.7. |
| `marginTop` | number | no |  | Margin Top (Inches). |
| `marginBottom` | number | no |  | Margin Bottom (Inches). |
| `marginLeft` | number | no |  | Margin Left (Inches). |
| `marginRight` | number | no |  | Margin Right (Inches). |
| `scale` | number | no |  | Scale. Render scale, e.g. 0.8 to shrink content. Default 1. |
| `printBackground` | boolean | no |  | Print Background Graphics. |
| `preferCssPageSize` | boolean | no |  | Prefer CSS @page Size. |
| `nativePageRanges` | string | no |  | Page Ranges. Limit output to specific pages, e.g. "1-3" or "2,5-7". |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an ISO-standardised archival PDF. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | boolean | no |  | PDF/UA (Accessibility). |
| `userPassword` | string | no |  | Output Open Password. Encrypt the resulting PDF; this password is required to open it. |
| `ownerPassword` | string | no |  | Output Permissions Password. Restrict editing/printing of the resulting PDF. |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `convert_markdown`

**Convert Markdown.** Renders a raw Markdown string to PDF, applying a default stylesheet when no CSS is supplied (custom CSS overrides it). Choose this when the agent holds Markdown text it generated or assembled in memory, rather than a file, URL, or HTML. Requires the Markdown content as input. Not idempotent: each call performs a fresh remote render on the FileToPDF service that produces a new file and consumes account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `markdown` | string | yes |  | Markdown. The Markdown content to render. |
| `css` | string | no |  | CSS. Optional CSS to style the rendered Markdown. Overrides the default stylesheet. |
| `landscape` | boolean | no |  | Landscape Orientation. |
| `paperWidth` | number | no |  | Paper Width (Inches). Default 8.5 (Letter). A4 is 8.27. |
| `paperHeight` | number | no |  | Paper Height (Inches). Default 11 (Letter). A4 is 11.7. |
| `marginTop` | number | no |  | Margin Top (Inches). |
| `marginBottom` | number | no |  | Margin Bottom (Inches). |
| `marginLeft` | number | no |  | Margin Left (Inches). |
| `marginRight` | number | no |  | Margin Right (Inches). |
| `scale` | number | no |  | Scale. Render scale, e.g. 0.8 to shrink content. Default 1. |
| `printBackground` | boolean | no |  | Print Background Graphics. |
| `preferCssPageSize` | boolean | no |  | Prefer CSS @page Size. |
| `nativePageRanges` | string | no |  | Page Ranges. Limit output to specific pages, e.g. "1-3" or "2,5-7". |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an ISO-standardised archival PDF. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | boolean | no |  | PDF/UA (Accessibility). |
| `userPassword` | string | no |  | Output Open Password. Encrypt the resulting PDF; this password is required to open it. |
| `ownerPassword` | string | no |  | Output Permissions Password. Restrict editing/printing of the resulting PDF. |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_account`

**Get Account Status.** Fetches the FileToPDF workspace account status: plan, remaining credits, and subscription status. Use this to check available credits before queuing conversion calls or to report quota. Read-only and free — never consumes credits; idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `workspaceId`: Workspace ID
- `plan`: Plan
- `creditsRemaining`: Credits Remaining (number)
- `subscriptionStatus`: Subscription Status

### `filetopdf_convert_file`

**Convert File to PDF.** Converts an existing file to a PDF file and returns it; the engine is picked from the file extension (Word, Excel, PowerPoint, images, HTML, Markdown, EPUB, Visio, iWork and more, up to 30 MB). Pick it when you have a file or a URL to one; use Convert HTML to PDF or Convert Markdown to PDF for text you hold. Write page ranges as ranges ("1-1", not "1"); a bare page number is ignored. Every call spends one conversion credit (Get Account Status shows what is left), and any option needs the Pro or Scale plan or the free trial. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The file to convert: a URL to it or a file from an earlier step. Its name must end with the real extension (e.g. .docx), which picks the converter. Files are not supported; an action that needs one fails. |
| `landscape` | string | no |  | Landscape Orientation. Rotate the output to landscape. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `nativePageRanges` | string | no |  | Page Ranges. Pages to keep, counted from 1, always written as ranges: "1-1" for page 1 alone, "1-3" for pages 1 to 3. A bare "1" is ignored and every page is kept. Omit for all pages. |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an archival PDF: "PDF/A-1b", "PDF/A-2b" or "PDF/A-3b". Cannot be combined with userPassword or ownerPassword. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | string | no |  | PDF/UA (Accessibility). Apply PDF/UA accessibility post-processing. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `userPassword` | string | no |  | Output Open Password. Encrypt the PDF so this password is needed to open it. Cannot be combined with pdfa. |
| `ownerPassword` | string | no |  | Output Permissions Password. Password that controls printing, copying and editing of the PDF. |
| `password` | string | no |  | Source Document Password. Password that opens a protected source document (Office files only). |
| `additionalOptions` | JSON | no |  | Additional Options. Other FileToPDF conversion parameters as a JSON object of name to value, e.g. {"metadata": {"Title": "Report"}}. Supported here: nativeWatermarkText, quality (1-100), losslessImageCompression, reduceImageResolution, maxImageResolution (DPI), flatten, metadata (Author, Title, Subject, Keywords, Crea… |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `filetopdf_convert_html`

**Convert HTML to PDF.** Renders an HTML string (a full document or a fragment) to a PDF file with headless Chromium and returns the file. Pick it when you hold HTML markup; use Convert Markdown to PDF for Markdown text and Convert File to PDF for an existing file or URL. Every call spends one conversion credit (Get Account Status shows what is left), and any option needs the Pro or Scale plan or the free trial. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `html` | string | yes |  | HTML. The HTML to render. Images, fonts and CSS must load from public URLs. |
| `css` | string | no |  | CSS. CSS injected as a <style> block into the document head. Omit if the HTML carries its own styles. |
| `landscape` | string | no |  | Landscape Orientation. Rotate the output to landscape. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `nativePageRanges` | string | no |  | Page Ranges. Pages to keep, counted from 1, e.g. "1-3" or "1,3,5-7". Omit for all pages. |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an archival PDF: "PDF/A-1b", "PDF/A-2b" or "PDF/A-3b". Cannot be combined with userPassword or ownerPassword. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | string | no |  | PDF/UA (Accessibility). Apply PDF/UA accessibility post-processing. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `userPassword` | string | no |  | Output Open Password. Encrypt the PDF so this password is needed to open it. Cannot be combined with pdfa. |
| `ownerPassword` | string | no |  | Output Permissions Password. Password that controls printing, copying and editing of the PDF. |
| `paperWidth` | number | no |  | Paper Width (Inches). Page width in inches. Defaults to 8.5 (US Letter); A4 is 8.27. |
| `paperHeight` | number | no |  | Paper Height (Inches). Page height in inches. Defaults to 11 (US Letter); A4 is 11.69. |
| `marginTop` | number | no |  | Margin Top (Inches). Defaults to 0.39 (about 1 cm). |
| `marginBottom` | number | no |  | Margin Bottom (Inches). Defaults to 0.39 (about 1 cm). |
| `marginLeft` | number | no |  | Margin Left (Inches). Defaults to 0.39 (about 1 cm). |
| `marginRight` | number | no |  | Margin Right (Inches). Defaults to 0.39 (about 1 cm). |
| `scale` | number | no |  | Scale. Content scale from 0.1 to 2. Defaults to 1; below 1 shrinks the content. |
| `printBackground` | string | no |  | Print Background Graphics. Keep CSS background colors and images. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `preferCssPageSize` | string | no |  | Prefer CSS @page Size. Take the page size from the CSS @page rule instead of paperWidth and paperHeight. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `additionalOptions` | JSON | no |  | Additional Options. Other FileToPDF conversion parameters as a JSON object of name to value, e.g. {"metadata": {"Title": "Report"}}. Supported here: waitDelay ("500ms", max "15s"), waitForSelector, waitForExpression, emulatedMediaType ("print" or "screen"), emulatedMediaFeatures, singlePage, omitBackground, generateDo… |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `filetopdf_convert_markdown`

**Convert Markdown to PDF.** Renders a GitHub Flavored Markdown string to a styled PDF file and returns the file. A clean default stylesheet applies unless you pass CSS, which replaces it. Pick it when you hold Markdown text; use Convert HTML to PDF for HTML and Convert File to PDF for an existing file or URL. Every call spends one conversion credit (Get Account Status shows what is left), and any option needs the Pro or Scale plan or the free trial. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `markdown` | string | yes |  | Markdown. The Markdown to render (GitHub Flavored Markdown). Images must load from public URLs. |
| `css` | string | no |  | CSS. CSS that replaces the default stylesheet. Omit to keep the default styling. |
| `landscape` | string | no |  | Landscape Orientation. Rotate the output to landscape. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `nativePageRanges` | string | no |  | Page Ranges. Pages to keep, counted from 1, e.g. "1-3" or "1,3,5-7". Omit for all pages. |
| `pdfa` | string | no |  | PDF/A Archival Format. Produce an archival PDF: "PDF/A-1b", "PDF/A-2b" or "PDF/A-3b". Cannot be combined with userPassword or ownerPassword. One of `"PDF/A-1b"`, `"PDF/A-2b"`, `"PDF/A-3b"`. |
| `pdfua` | string | no |  | PDF/UA (Accessibility). Apply PDF/UA accessibility post-processing. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `userPassword` | string | no |  | Output Open Password. Encrypt the PDF so this password is needed to open it. Cannot be combined with pdfa. |
| `ownerPassword` | string | no |  | Output Permissions Password. Password that controls printing, copying and editing of the PDF. |
| `paperWidth` | number | no |  | Paper Width (Inches). Page width in inches. Defaults to 8.5 (US Letter); A4 is 8.27. |
| `paperHeight` | number | no |  | Paper Height (Inches). Page height in inches. Defaults to 11 (US Letter); A4 is 11.69. |
| `marginTop` | number | no |  | Margin Top (Inches). Defaults to 0.39 (about 1 cm). |
| `marginBottom` | number | no |  | Margin Bottom (Inches). Defaults to 0.39 (about 1 cm). |
| `marginLeft` | number | no |  | Margin Left (Inches). Defaults to 0.39 (about 1 cm). |
| `marginRight` | number | no |  | Margin Right (Inches). Defaults to 0.39 (about 1 cm). |
| `scale` | number | no |  | Scale. Content scale from 0.1 to 2. Defaults to 1; below 1 shrinks the content. |
| `printBackground` | string | no |  | Print Background Graphics. Keep CSS background colors and images. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `preferCssPageSize` | string | no |  | Prefer CSS @page Size. Take the page size from the CSS @page rule instead of paperWidth and paperHeight. "true" or "false"; omit to use the default (false). One of `"true"`, `"false"`. |
| `additionalOptions` | JSON | no |  | Additional Options. Other FileToPDF conversion parameters as a JSON object of name to value, e.g. {"metadata": {"Title": "Report"}}. Supported here: waitDelay ("500ms", max "15s"), waitForSelector, waitForExpression, emulatedMediaType ("print" or "screen"), emulatedMediaFeatures, singlePage, omitBackground, generateDo… |

Output fields:

- `file`: PDF File (url)
- `filename`: File Name
- `pages`: Page Count (number)
- `fileSize`: File Size (filesize)
- `creditsUsed`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)
