# Rendex

Render HTML, a URL or Markdown to an image or PDF, extract page content, create render links and branded documents, and watch web pages for changes.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-rendex'
```

Categories: CONTENT_AND_FILES, DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Rendex API key (it starts with rdx_). Sign in at rendex.dev, open the dashboard and copy a key under API Keys. The free plan includes 100 renders per month.

## Actions

### `render_to_image`

**Render to Image.** Human flow-builder version of Render Screenshot: renders HTML, a URL or Markdown chosen with a Source switch into a PNG, JPEG, WebP or PDF file. Agents should use Render Screenshot, which takes URL, HTML or Markdown directly and exposes viewport, element, wait and extraction options. Each call spends one Rendex credit and creates a new file, so retries render again. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `source_type` | string | yes | `"html"` | Source. Render from raw HTML, a live URL, or Markdown. One of `"html"`, `"url"`, `"markdown"`. |
| `content` | object | yes |  | Content. The content to render, based on the Source you selected. An object whose fields depend on other inputs; the product shows them. |
| `format` | string | no | `"png"` | Format. One of `"png"`, `"jpeg"`, `"webp"`, `"pdf"`. |
| `full_page` | boolean | no | `false` | Full Page. Capture the full scrollable page instead of just the viewport. |

Output fields:

- `file`: File
- `contentType`: Content Type
- `url`: Source
- `httpStatus`: Page HTTP Status (number)
- `width`: Width (number)
- `height`: Height (number)
- `format`: Format
- `bytesSize`: Size (filesize)
- `capturedAt`: Captured At (datetime)
- `quality`: Capture Quality
- `waitStrategy`: Wait Strategy
- `loadTimeMs`: Load Time (ms) (number)
- `truncated`: Truncated (boolean)
- `autoScrolled`: Auto Scrolled (boolean)
- `watermarked`: Watermarked (boolean)
- `renderingEngine`: Rendering Engine
- `usage`: Usage
- `usage.credits`: Credits Used (number)
- `usage.remaining`: Credits Remaining (number)

### `render_screenshot`

**Render Screenshot.** Renders exactly one source (URL, HTML or Markdown) to a PNG, JPEG, WebP or PDF file and returns the stored file plus capture metadata; optionally also returns the page text (Extract Text). Fill exactly one of URL, HTML or Markdown, otherwise the call is refused. Template Data fills {{placeholders}} and only works with HTML or Markdown. Use Create Render Link for a shareable image URL instead of a file, and Extract Page Content when only the text is needed. Each call spends one Rendex credit and creates a new file, so retries render again. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | URL. A public web page to capture, like https://example.com. Give exactly one of URL, HTML or Markdown. |
| `html` | string | no |  | HTML. HTML markup to render (up to 5 MB). Give exactly one of URL, HTML or Markdown. |
| `markdown` | string | no |  | Markdown. Markdown to render (up to 5 MB). Give exactly one of URL, HTML or Markdown. |
| `template_data` | JSON | no |  | Template Data. Values for Rendex {{placeholders}} in the HTML or Markdown, like {"name": "Ada"} (up to 256 KB). Not allowed with URL. Activepieces replaces {{...}} that you type in a field with its own data before Rendex sees it, so placeholders typed here never reach Rendex. Template Data only works when the HTM… |
| `format` | string | no |  | Format. Output format. Default PNG. One of `"png"`, `"jpeg"`, `"webp"`, `"pdf"`. |
| `width` | number | no |  | Width. Viewport width in pixels, 320 to 3840. Default 1280. |
| `height` | number | no |  | Height. Viewport height in pixels, 240 to 2160. Default 800. |
| `full_page` | string | no |  | Full Page. Yes captures the whole scrollable page (cut at 16,384 px) instead of the viewport. Default no. One of `"yes"`, `"no"`. |
| `selector` | string | no |  | Element Selector. CSS selector of one element to capture instead of the page, like #pricing. |
| `device` | string | no |  | Device. Device preset (viewport, scale and user agent). Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. Default Load event for HTML and Markdown (network idle times out on inline content) and Network idle (2 connections) for a URL. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `timeout_seconds` | number | no |  | Timeout (seconds). How long Rendex waits for the page to load, 5 to 60. Default 30. |
| `block_cookie_banners` | string | no |  | Hide Cookie Banners. Yes hides common cookie and consent banners. Default no. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors of elements to hide first, like .chat-widget (up to 50). |
| `wait_for_selector` | string | no |  | Wait For Element. CSS selector to wait for before capturing, like #chart. |
| `delay_ms` | number | no |  | Delay (ms). Extra wait after load, 0 to 10000 ms. Default 0. |
| `dark_mode` | string | no |  | Dark Mode. Yes renders with prefers-color-scheme: dark. Default no. One of `"yes"`, `"no"`. |
| `block_ads` | string | no |  | Block Ads. Block ads and trackers. Default yes. One of `"yes"`, `"no"`. |
| `quality` | number | no |  | Quality. JPEG or WebP quality, 1 to 100. Default 80. |
| `pdf_format` | string | no |  | PDF Paper Size. Paper size when Format is PDF. Default A4. One of `"A4"`, `"Letter"`, `"Legal"`, `"Tabloid"`, `"A3"`. |
| `pdf_landscape` | string | no |  | PDF Landscape. Yes prints the PDF in landscape. Default no. One of `"yes"`, `"no"`. |
| `extract_text` | string | no |  | Extract Text. Yes also returns the page content as text. Default no. One of `"yes"`, `"no"`. |
| `extract_format` | string | no |  | Extract Format. Format of the extracted content when Extract Text is yes. Default Markdown. One of `"markdown"`, `"json"`, `"html"`. |

Output fields:

- `file`: File
- `contentType`: Content Type
- `url`: Source
- `httpStatus`: Page HTTP Status (number)
- `width`: Width (number)
- `height`: Height (number)
- `format`: Format
- `bytesSize`: Size (filesize)
- `capturedAt`: Captured At (datetime)
- `quality`: Capture Quality
- `waitStrategy`: Wait Strategy
- `loadTimeMs`: Load Time (ms) (number)
- `truncated`: Truncated (boolean)
- `autoScrolled`: Auto Scrolled (boolean)
- `watermarked`: Watermarked (boolean)
- `renderingEngine`: Rendering Engine
- `usage`: Usage
- `usage.credits`: Credits Used (number)
- `usage.remaining`: Credits Remaining (number)
- `extracted`: Extracted Content
- `extracted.format`: Format
- `extracted.content`: Content
- `extracted.excerpt`: Excerpt
- `extracted.length`: Length (characters) (number)

### `create_render_link`

**Create Render Link.** Creates a signed link that renders exactly one source (URL, HTML or Markdown) when opened and serves it from cache afterwards; use it to embed an image in an email, web page or og:image tag. Fill exactly one of URL, HTML or Markdown. Use Render Screenshot when you need the file itself. One credit is charged when the link renders (cache misses only), not when it is created. Each call signs a new link, so retries create another link. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | URL. A public web page to capture, like https://example.com. Give exactly one of URL, HTML or Markdown. |
| `html` | string | no |  | HTML. HTML markup to render (up to 5 MB). Give exactly one of URL, HTML or Markdown. |
| `markdown` | string | no |  | Markdown. Markdown to render (up to 5 MB). Give exactly one of URL, HTML or Markdown. |
| `template_data` | JSON | no |  | Template Data. Values for Rendex {{placeholders}} in the HTML or Markdown, like {"name": "Ada"} (up to 256 KB). Not allowed with URL. Activepieces replaces {{...}} that you type in a field with its own data before Rendex sees it, so placeholders typed here never reach Rendex. Template Data only works when the HTM… |
| `format` | string | no |  | Format. Output format. Default PNG. One of `"png"`, `"jpeg"`, `"webp"`, `"pdf"`. |
| `width` | number | no |  | Width. Viewport width in pixels, 320 to 3840. Default 1280. |
| `height` | number | no |  | Height. Viewport height in pixels, 240 to 2160. Default 800. |
| `full_page` | string | no |  | Full Page. Yes captures the whole scrollable page (cut at 16,384 px) instead of the viewport. Default no. One of `"yes"`, `"no"`. |
| `selector` | string | no |  | Element Selector. CSS selector of one element to capture instead of the page, like #pricing. |
| `device` | string | no |  | Device. Device preset (viewport, scale and user agent). Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. Default Load event for HTML and Markdown (network idle times out on inline content) and Network idle (2 connections) for a URL. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `timeout_seconds` | number | no |  | Timeout (seconds). How long Rendex waits for the page to load, 5 to 60. Default 30. |
| `block_cookie_banners` | string | no |  | Hide Cookie Banners. Yes hides common cookie and consent banners. Default no. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors of elements to hide first, like .chat-widget (up to 50). |
| `expires_in_seconds` | number | no |  | Expires In (seconds). How long the link stays valid, 3600 (1 hour) to 2592000 (30 days). Default 30 days. |

Output fields:

- `url`: Render Link (url)
- `expiresAt`: Expires At (datetime)
- `format`: Format
- `cacheTtl`: Cache Lifetime (seconds) (number)

### `extract_content`

**Extract Page Content.** Loads a public web page in a browser (JavaScript runs) and returns its main readable content as Markdown, JSON or HTML plus title, byline and excerpt; use it to read or summarise a page. Use Render Screenshot when you need an image of the page. Fails with EXTRACTION_FAILED when the page has no readable article content. Changes nothing, but each call spends one Rendex credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The public web page to read, like https://example.com/blog/post. |
| `extract_format` | string | no |  | Format. Format of the returned content. Default Markdown. One of `"markdown"`, `"json"`, `"html"`. |
| `device` | string | no |  | Device. Device preset (viewport, scale and user agent). Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. Default Load event for HTML and Markdown (network idle times out on inline content) and Network idle (2 connections) for a URL. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `timeout_seconds` | number | no |  | Timeout (seconds). How long Rendex waits for the page to load, 5 to 60. Default 30. |
| `block_cookie_banners` | string | no |  | Hide Cookie Banners. Yes hides common cookie and consent banners. Default no. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors of elements to hide first, like .chat-widget (up to 50). |

Output fields:

- `url`: Page URL (url)
- `format`: Format
- `content`: Content
- `title`: Title
- `byline`: Byline
- `excerpt`: Excerpt
- `siteName`: Site Name
- `length`: Length (characters) (number)
- `loadTimeMs`: Load Time (ms) (number)
- `usage`: Usage
- `usage.credits`: Credits Used (number)
- `usage.remaining`: Credits Remaining (number)

### `create_artifact`

**Create Branded Document.** Turns Markdown or HTML (a report, invoice or summary) into a branded PDF and/or PNG with optional logo, accent colour, font, header and footer, and returns hosted download links plus a share link that expire. Use Render Screenshot for a plain capture of a URL or HTML without branding. Known vendor limitation: Rendex has no wait option for this endpoint and it can fail with 408 TIMEOUT; then fall back to Render Screenshot with Format pdf and Wait Until load. Costs one Rendex credit per requested format (refunded on failure); each call creates new documents, so retries create more. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. The Markdown or HTML to turn into a document (up to 4 MB). |
| `input_format` | string | no |  | Content Format. Whether Content is Markdown or HTML. Default Markdown. One of `"markdown"`, `"html"`. |
| `formats` | array | no |  | Output Formats. Which files to create. Default both PDF and PNG; each format costs one credit. One of `"pdf"`, `"png"`. |
| `logo_url` | string | no |  | Logo URL. Public URL of a logo image to place on the document. |
| `accent_color` | string | no |  | Accent Colour. Brand colour as a hex code, like #4f46e5. |
| `font` | string | no |  | Font. Font family name, like Inter. |
| `header` | string | no |  | Header. Text shown at the top of the document. |
| `footer` | string | no |  | Footer. Text shown at the bottom of the document. |
| `page_size` | string | no |  | Page Size. Paper size of the PDF. Default A4. One of `"A4"`, `"Letter"`, `"Legal"`, `"Tabloid"`, `"A3"`. |
| `orientation` | string | no |  | Orientation. Page orientation. Default portrait. One of `"portrait"`, `"landscape"`. |
| `template_data` | JSON | no |  | Template Data. Values for Rendex {{placeholders}} in Content, like {"customer": "Ada"} (up to 256 KB). Activepieces replaces {{...}} that you type in a field with its own data before Rendex sees it, so placeholders typed here never reach Rendex. Template Data only works when the HTML or Markdown with {{placeholde… |
| `expires_in_seconds` | number | no |  | Expires In (seconds). How long the links stay valid, 3600 (1 hour) to 2592000 (30 days). Default 1 day. |

Output fields:

- `pdfUrl`: PDF URL (url)
- `pngUrl`: PNG URL (url)
- `shareUrl`: Share URL (url)
- `expiresAt`: Expires At (datetime)

### `get_account`

**Get Account Usage.** Returns the Rendex plan, credits used, remaining and the monthly reset date, plus the per-minute rate limit and an upgrade link when relevant. Use it before a batch of renders to check the remaining credits. Free (spends no credit), read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `plan`: Plan
- `usage`: Usage
- `usage.used`: Credits Used (number)
- `usage.limit`: Monthly Limit (number)
- `usage.remaining`: Credits Remaining (number)
- `usage.unlimited`: Unlimited (boolean)
- `usage.resetsAt`: Resets At (datetime)
- `usage.topupCredits`: Top-up Credits (number)
- `usage.totalRemaining`: Total Remaining (number)
- `rateLimitPerMinute`: Requests per Minute (number)
- `upgrade`: Upgrade
- `upgrade.recommendedPlan`: Recommended Plan
- `upgrade.recommendedPlanCredits`: Recommended Plan Credits (number)
- `upgrade.upgradeUrl`: Upgrade URL (url)
- `upgrade.manageBillingUrl`: Manage Billing URL (url)

### `list_watches`

**List Watches.** Lists your Rendex watches (monitored pages) with their id, URL, name, status and schedule, one page at a time; filter by active or paused. Returns nextCursor and hasMore: pass nextCursor back as Cursor to read the next page. Use it to find the Watch ID for Get Watch, Update Watch, Run Watch Check Now, List Watch Runs or Delete Watch. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. Only watches in this state. Default all. One of `"all"`, `"active"`, `"paused"`. |
| `limit` | number | no |  | Limit. Watches per page, 1 to 100. Default 20. |
| `cursor` | string | no |  | Cursor. The Next Cursor from a previous List Watches run, to get the next page. |

Output fields:

- `items`: Watches
- `items[].id`: Watch ID
- `items[].url`: Page URL (url)
- `items[].name`: Name
- `items[].status`: Status
- `items[].intervalMinutes`: Check Interval (minutes) (number)
- `items[].diffMode`: Change Detection
- `items[].threshold`: Threshold (number)
- `items[].renderParams`: Render Settings
- `items[].renderParams.format`: Format
- `items[].renderParams.width`: Width (number)
- `items[].renderParams.height`: Height (number)
- `items[].renderParams.deviceScaleFactor`: Device Scale Factor (number)
- `items[].renderParams.timeout`: Timeout (seconds) (number)
- `items[].renderParams.blockAds`: Block Ads (boolean)
- `items[].renderParams.blockCookieBanners`: Hide Cookie Banners (boolean)
- `items[].renderParams.fullPage`: Full Page (boolean)
- `items[].renderParams.selector`: Element Selector
- `items[].renderParams.device`: Device
- `items[].renderParams.darkMode`: Dark Mode (boolean)
- `items[].renderParams.waitUntil`: Wait Until
- `items[].renderParams.delay`: Delay (ms) (number)
- `items[].aiSummary`: AI Summary (boolean)
- `items[].webhookUrl`: Webhook URL (url)
- `items[].notifyEmail`: Alert Email (email)
- `items[].baselineImageUrl`: Baseline Image (url)
- `items[].baselineCapturedAt`: Baseline Captured At (datetime)
- `items[].lastRunAt`: Last Check At (datetime)
- `items[].nextRunAt`: Next Check At (datetime)
- `items[].lastChangedAt`: Last Changed At (datetime)
- `items[].lastStatus`: Last Check Status
- `items[].consecutiveFailures`: Consecutive Failures (number)
- `items[].uaBlockedAt`: Bot Blocked At (datetime)
- `items[].createdAt`: Created At (datetime)
- `items[].updatedAt`: Updated At (datetime)
- `items[].lastChange`: Last Change
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `get_watch`

**Get Watch.** Returns one Rendex watch by its Watch ID: URL, name, status (active or paused), schedule, change-detection settings, baseline image and the time and result of the last and next check. Use List Watch Runs for the check history. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `watch_id` | string | yes |  | Watch. The watch to use. You can also map a Watch ID from List Watches or Create Watch. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Watch ID
- `url`: Page URL (url)
- `name`: Name
- `status`: Status
- `intervalMinutes`: Check Interval (minutes) (number)
- `diffMode`: Change Detection
- `threshold`: Threshold (number)
- `renderParams`: Render Settings
- `renderParams.format`: Format
- `renderParams.width`: Width (number)
- `renderParams.height`: Height (number)
- `renderParams.deviceScaleFactor`: Device Scale Factor (number)
- `renderParams.timeout`: Timeout (seconds) (number)
- `renderParams.blockAds`: Block Ads (boolean)
- `renderParams.blockCookieBanners`: Hide Cookie Banners (boolean)
- `renderParams.fullPage`: Full Page (boolean)
- `renderParams.selector`: Element Selector
- `renderParams.device`: Device
- `renderParams.darkMode`: Dark Mode (boolean)
- `renderParams.waitUntil`: Wait Until
- `renderParams.delay`: Delay (ms) (number)
- `aiSummary`: AI Summary (boolean)
- `webhookUrl`: Webhook URL (url)
- `notifyEmail`: Alert Email (email)
- `baselineImageUrl`: Baseline Image (url)
- `baselineCapturedAt`: Baseline Captured At (datetime)
- `lastRunAt`: Last Check At (datetime)
- `nextRunAt`: Next Check At (datetime)
- `lastChangedAt`: Last Changed At (datetime)
- `lastStatus`: Last Check Status
- `consecutiveFailures`: Consecutive Failures (number)
- `uaBlockedAt`: Bot Blocked At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `lastChange`: Last Change

### `create_watch`

**Create Watch.** Creates a Rendex watch that checks a public page on a schedule and records a run whenever it changes visually or in text; returns the watch with its Watch ID. Use Test Watch Settings first to check the page can be captured, and the Watch Detected a Change trigger or List Watch Runs to read results. Plans cap the number of watches (Free: 1, daily checks, email alerts only). Costs one credit for the baseline capture (none when created paused); each call creates another watch. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | Page URL. The public page to monitor, like https://example.com/pricing. |
| `name` | string | no |  | Name. A label for the watch (up to 120 characters). |
| `interval_minutes` | number | no |  | Check Interval (minutes). How often to check, 5 to 43200 minutes. Default 1440 (daily). Your plan sets the minimum: Free 1440, Basic 180, Starter 60, Pro 30. |
| `notify_email` | string | no |  | Alert Email. Where change alerts go. Must be your Rendex account email. Leave empty for no email alerts (the watch is created with no alert email; check results with List Watch Runs or the Watch Detected a Change trigger). |
| `webhook_url` | string | no |  | Webhook URL. HTTPS URL that receives a signed request on each change (Starter plan and up). |
| `paused` | string | no |  | Create Paused. Yes creates the watch paused: no baseline capture and no credit until you resume it. Default no. One of `"yes"`, `"no"`. |
| `ai_summary` | string | no |  | AI Summary. Yes adds a one-sentence summary of what changed to each run (Pro plan and up). Default no. One of `"yes"`, `"no"`. |
| `diff_mode` | string | no |  | Change Detection. What counts as a change. Default Visual and text. One of `"both"`, `"visual"`, `"text"`. |
| `threshold` | number | no |  | Threshold. Visual sensitivity, 0 to 1. Default 0.01 alerts on any visual change; 0.06 or more alerts only on major changes. |
| `full_page` | string | no |  | Full Page. Yes watches the whole scrollable page, no only the viewport. Default yes for watches. One of `"yes"`, `"no"`. |
| `selector` | string | no |  | Element Selector. CSS selector of one element to watch instead of the whole page, like #price. |
| `device` | string | no |  | Device. Device preset for each check. Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `dark_mode` | string | no |  | Dark Mode. Yes renders with prefers-color-scheme: dark. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors to hide before each check, like .ad-slot (up to 50). |
| `ignore_text` | array | no |  | Ignore Text. Text or /regex/ removed before the text comparison, like timestamps or counters (up to 50). |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `delay_ms` | number | no |  | Delay (ms). Extra wait after load, 0 to 10000 ms. |

Output fields:

- `id`: Watch ID
- `url`: Page URL (url)
- `name`: Name
- `status`: Status
- `intervalMinutes`: Check Interval (minutes) (number)
- `diffMode`: Change Detection
- `threshold`: Threshold (number)
- `renderParams`: Render Settings
- `renderParams.format`: Format
- `renderParams.width`: Width (number)
- `renderParams.height`: Height (number)
- `renderParams.deviceScaleFactor`: Device Scale Factor (number)
- `renderParams.timeout`: Timeout (seconds) (number)
- `renderParams.blockAds`: Block Ads (boolean)
- `renderParams.blockCookieBanners`: Hide Cookie Banners (boolean)
- `renderParams.fullPage`: Full Page (boolean)
- `renderParams.selector`: Element Selector
- `renderParams.device`: Device
- `renderParams.darkMode`: Dark Mode (boolean)
- `renderParams.waitUntil`: Wait Until
- `renderParams.delay`: Delay (ms) (number)
- `aiSummary`: AI Summary (boolean)
- `webhookUrl`: Webhook URL (url)
- `notifyEmail`: Alert Email (email)
- `baselineImageUrl`: Baseline Image (url)
- `baselineCapturedAt`: Baseline Captured At (datetime)
- `lastRunAt`: Last Check At (datetime)
- `nextRunAt`: Next Check At (datetime)
- `lastChangedAt`: Last Changed At (datetime)
- `lastStatus`: Last Check Status
- `consecutiveFailures`: Consecutive Failures (number)
- `uaBlockedAt`: Bot Blocked At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `lastChange`: Last Change

### `test_watch`

**Test Watch Settings.** Dry-runs watch settings against a page without creating anything: reports whether the page is reachable and readable, with a screenshot link and the extracted text, or the reason it cannot be monitored. Use it before Create Watch. Costs one Rendex credit, refunded when the page is unreadable; changes nothing, so retries only spend credits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | Page URL. The public page to test, like https://example.com/pricing. |
| `diff_mode` | string | no |  | Change Detection. What counts as a change. Default Visual and text. One of `"both"`, `"visual"`, `"text"`. |
| `threshold` | number | no |  | Threshold. Visual sensitivity, 0 to 1. Default 0.01 alerts on any visual change; 0.06 or more alerts only on major changes. |
| `full_page` | string | no |  | Full Page. Yes watches the whole scrollable page, no only the viewport. Default yes for watches. One of `"yes"`, `"no"`. |
| `selector` | string | no |  | Element Selector. CSS selector of one element to watch instead of the whole page, like #price. |
| `device` | string | no |  | Device. Device preset for each check. Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `dark_mode` | string | no |  | Dark Mode. Yes renders with prefers-color-scheme: dark. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors to hide before each check, like .ad-slot (up to 50). |
| `ignore_text` | array | no |  | Ignore Text. Text or /regex/ removed before the text comparison, like timestamps or counters (up to 50). |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `delay_ms` | number | no |  | Delay (ms). Extra wait after load, 0 to 10000 ms. |

Output fields:

- `ok`: OK (boolean)
- `reachable`: Reachable (boolean)
- `format`: Format
- `httpStatus`: HTTP Status (number)
- `usedGeo`: Used Geo (boolean)
- `screenshotUrl`: Screenshot (url)
- `extractedText`: Extracted Text
- `capturedAt`: Captured At (datetime)
- `reason`: Reason

### `update_watch`

**Update Watch.** Changes only the fields you fill on one Rendex watch; empty fields stay unchanged. Pause or Resume it with Paused, and remove the name, alert email, webhook, element selector, hidden elements or ignored text with the matching Clear option set to yes. A new Page URL resets the baseline. Render settings are merged into the existing ones. At least one change is required. Applying the same change again leaves the watch the same. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `watch_id` | string | yes |  | Watch. The watch to use. You can also map a Watch ID from List Watches or Create Watch. A value the product loads from the provider, such as an id; write the value itself. |
| `paused` | string | no |  | Paused. Pause or resume the watch. Default keep as is. One of `"keep"`, `"pause"`, `"resume"`. |
| `url` | string | no |  | Page URL. A new page to monitor. Changing it resets the baseline. |
| `name` | string | no |  | Name. A new label (up to 120 characters). |
| `clear_name` | string | no |  | Clear Name. Yes removes the name. One of `"yes"`, `"no"`. |
| `interval_minutes` | number | no |  | Check Interval (minutes). New check frequency, 5 to 43200 minutes (your plan sets the minimum). |
| `notify_email` | string | no |  | Alert Email. New alert email. Must be your Rendex account email. |
| `clear_notify_email` | string | no |  | Clear Alert Email. Yes turns email alerts off. One of `"yes"`, `"no"`. |
| `webhook_url` | string | no |  | Webhook URL. New HTTPS webhook target (Starter plan and up). |
| `clear_webhook_url` | string | no |  | Clear Webhook URL. Yes turns webhook alerts off. One of `"yes"`, `"no"`. |
| `ai_summary` | string | no |  | AI Summary. Turn the one-sentence change summary on or off (Pro plan and up). One of `"yes"`, `"no"`. |
| `diff_mode` | string | no |  | Change Detection. What counts as a change. Default Visual and text. One of `"both"`, `"visual"`, `"text"`. |
| `threshold` | number | no |  | Threshold. Visual sensitivity, 0 to 1. Default 0.01 alerts on any visual change; 0.06 or more alerts only on major changes. |
| `full_page` | string | no |  | Full Page. Yes watches the whole scrollable page, no only the viewport. Default yes for watches. One of `"yes"`, `"no"`. |
| `selector` | string | no |  | Element Selector. CSS selector of one element to watch instead of the whole page, like #price. |
| `device` | string | no |  | Device. Device preset for each check. Default desktop. One of `"desktop"`, `"iphone_15"`, `"iphone_se"`, `"pixel_8"`, `"ipad"`, `"ipad_pro"`. |
| `dark_mode` | string | no |  | Dark Mode. Yes renders with prefers-color-scheme: dark. One of `"yes"`, `"no"`. |
| `hide_selectors` | array | no |  | Hide Elements. CSS selectors to hide before each check, like .ad-slot (up to 50). |
| `ignore_text` | array | no |  | Ignore Text. Text or /regex/ removed before the text comparison, like timestamps or counters (up to 50). |
| `wait_until` | string | no |  | Wait Until. When the page counts as loaded. One of `"load"`, `"domcontentloaded"`, `"networkidle0"`, `"networkidle2"`. |
| `delay_ms` | number | no |  | Delay (ms). Extra wait after load, 0 to 10000 ms. |
| `clear_selector` | string | no |  | Clear Element Selector. Yes watches the whole page again instead of one element. One of `"yes"`, `"no"`. |
| `clear_hide_selectors` | string | no |  | Clear Hide Elements. Yes stops hiding elements before each check. One of `"yes"`, `"no"`. |
| `clear_ignore_text` | string | no |  | Clear Ignore Text. Yes stops removing text before the text comparison. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Watch ID
- `url`: Page URL (url)
- `name`: Name
- `status`: Status
- `intervalMinutes`: Check Interval (minutes) (number)
- `diffMode`: Change Detection
- `threshold`: Threshold (number)
- `renderParams`: Render Settings
- `renderParams.format`: Format
- `renderParams.width`: Width (number)
- `renderParams.height`: Height (number)
- `renderParams.deviceScaleFactor`: Device Scale Factor (number)
- `renderParams.timeout`: Timeout (seconds) (number)
- `renderParams.blockAds`: Block Ads (boolean)
- `renderParams.blockCookieBanners`: Hide Cookie Banners (boolean)
- `renderParams.fullPage`: Full Page (boolean)
- `renderParams.selector`: Element Selector
- `renderParams.device`: Device
- `renderParams.darkMode`: Dark Mode (boolean)
- `renderParams.waitUntil`: Wait Until
- `renderParams.delay`: Delay (ms) (number)
- `aiSummary`: AI Summary (boolean)
- `webhookUrl`: Webhook URL (url)
- `notifyEmail`: Alert Email (email)
- `baselineImageUrl`: Baseline Image (url)
- `baselineCapturedAt`: Baseline Captured At (datetime)
- `lastRunAt`: Last Check At (datetime)
- `nextRunAt`: Next Check At (datetime)
- `lastChangedAt`: Last Changed At (datetime)
- `lastStatus`: Last Check Status
- `consecutiveFailures`: Consecutive Failures (number)
- `uaBlockedAt`: Bot Blocked At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `lastChange`: Last Change

### `delete_watch`

**Delete Watch.** Permanently deletes a Rendex watch and all of its check history; it cannot be undone. To stop checks but keep the history, use Update Watch with Paused set to pause instead. A second call for the same watch fails with WATCH_NOT_FOUND. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `watch_id` | string | yes |  | Watch. The watch to use. You can also map a Watch ID from List Watches or Create Watch. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Watch ID

### `run_watch_now`

**Run Watch Check Now.** Queues an immediate check of one Rendex watch outside its schedule and returns the queued run id; the check finishes in the background, so read its result later with List Watch Runs. Fails with WATCH_PAUSED when the watch is paused (resume it with Update Watch). Each call spends one Rendex credit and queues another check. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `watch_id` | string | yes |  | Watch. The watch to use. You can also map a Watch ID from List Watches or Create Watch. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `runId`: Run ID
- `watchId`: Watch ID
- `status`: Status

### `list_watch_runs`

**List Watch Runs.** Lists the checks of one Rendex watch, newest first: status, whether the page changed, diff score, before/after/overlay image links, text changes and errors. Returns nextCursor and hasMore: pass nextCursor back as Cursor for older runs. Use it after Run Watch Check Now to read the result. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `watch_id` | string | yes |  | Watch. The watch to use. You can also map a Watch ID from List Watches or Create Watch. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no |  | Limit. Runs per page, 1 to 100. Default 20. |
| `cursor` | string | no |  | Cursor. The Next Cursor from a previous List Watch Runs run, to get older runs. |

Output fields:

- `items`: Runs
- `items[].id`: Run ID
- `items[].watchId`: Watch ID
- `items[].status`: Status
- `items[].changed`: Changed (boolean)
- `items[].diffScore`: Diff Score (number)
- `items[].diffPixels`: Changed Pixels (number)
- `items[].beforeUrl`: Before Image (url)
- `items[].afterUrl`: After Image (url)
- `items[].diffOverlayUrl`: Diff Overlay Image (url)
- `items[].cropUrl`: Changed Region Image (url)
- `items[].changedRegion`: Changed Region
- `items[].changedRegion.x`: X (number)
- `items[].changedRegion.y`: Y (number)
- `items[].changedRegion.width`: Width (number)
- `items[].changedRegion.height`: Height (number)
- `items[].aiSummary`: AI Summary
- `items[].textDiff`: Text Changes
- `items[].textDiff.summary`: Summary
- `items[].textDiff.added`: Added Lines
- `items[].textDiff.removed`: Removed Lines
- `items[].creditsCharged`: Credits Charged (number)
- `items[].error`: Error
- `items[].errorCode`: Error Code
- `items[].createdAt`: Created At (datetime)
- `items[].completedAt`: Completed At (datetime)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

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
