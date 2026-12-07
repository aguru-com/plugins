# SendIt

Multi-platform social media publishing. Schedule and publish content to LinkedIn, Instagram, Threads, TikTok, X, and 30+ more platforms.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-send-it'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your SendIt API key:
> 1. Log in to your [SendIt dashboard](https://sendit.infiniteappsai.com/dashboard)
> 2. Go to **Settings > API Keys**
> 3. Click **Create API Key** — the key is only shown once, so copy it immediately
> 4. Paste the key below (it starts with `sk_live_`)

## Actions

### `publish_post`

**Publish Post.** Immediately publishes a post (text plus optional image/video URL or a multi-image carousel) to one or more connected social platforms (X, LinkedIn, Instagram, Threads, Bluesky, TikTok and others). Use Schedule Post to publish later. Each selected platform must be connected in SendIt (check with List Connected Accounts); Instagram, Pinterest, TikTok and YouTube require a public https media URL. Each publish counts against the SendIt plan post quota (Free: 30 per month). Returns per-platform results with post IDs and URLs. Not idempotent: every call publishes a new post. An Idempotency-Key header is sent, but SendIt was not seen to deduplicate on it, so do not retry blindly after a timeout; check the account first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platforms` | array | yes |  | Platforms. Select one or more social media platforms to publish to. Make sure your accounts are connected in the SendIt dashboard under **Settings > Connected Accounts**. One of `"x"`, `"linkedin"`, `"linkedin-page"`, `"facebook"`, `"instagram"`, `"instagram-standalone"`, `"threads"`, `"bluesky"`, `"mastodon"`, `"warpcast"`, `"nostr"`, `"vk"`, `"youtube"`, `"tiktok"`, `"reddit"`, `"lemmy"`, `"discord"`, `"slack"`, `"telegram"`, `"pinterest"`, `"dribbble"`, `"medium"`, `"devto"`, `"hashnode"`, `"wordpress"` and 7 more. |
| `text` | string | yes |  | Post Text. The text content of your post. Character limits vary by platform (e.g. X: 280, or more with X Premium; LinkedIn: 3000; Instagram: 2200). |
| `mediaUrl` | string | no |  | Media URL. A public https:// URL to an image (JPG, PNG, GIF, WebP) or video (MP4, MOV). **Required for Instagram, Pinterest, TikTok and YouTube.** Images must be under 10 MB and videos under 100 MB. |
| `mediaUrls` | array | no |  | Media URLs (Carousel). Add multiple public https:// image URLs to create a carousel post. Supported on Instagram and Threads. Add one URL per item. |
| `mediaType` | string | no | `"auto"` | Media Type. Leave as **Auto-detect** unless SendIt misidentifies your media. Choose **Image** or **Video** to force a specific type. Only sent when media is attached. One of `"auto"`, `"image"`, `"video"`. |
| `title` | string | no |  | Title. Optional title, used by platforms that support one (e.g. YouTube, Pinterest, Reddit-style communities). |
| `firstComment` | string | no |  | First Comment. Optional comment SendIt posts right after the post on platforms that support it (e.g. Instagram, LinkedIn). |
| `platformSettings` | JSON | no |  | Platform Settings. Optional advanced settings keyed by platform, e.g. `{"pinterest": {"boardId": "123"}}`. Leave empty for defaults. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional value for the Idempotency-Key header. Leave empty to use one generated from this flow run and step. Note: in testing SendIt did not reject repeated schedule requests with the same key. |

Output fields:

- `success`: Success (boolean)
- `results`: Per-Platform Results
- `results[].platform`: Platform
- `results[].platformPostId`: Platform Post ID
- `results[].postUrl`: Post URL (url)
- `results[].postType`: Post Type
- `errors`: Errors
- `errorDetails`: Error Details
- `idempotencyKey`: Idempotency Key

### `schedule_post`

**Schedule Post.** Queues a post (text plus optional media URL or carousel) to be published at a future ISO-8601 time (UTC) on one or more connected social platforms. Use Publish Post to send immediately. Rejects past times and missing media for Instagram, Pinterest, TikTok and YouTube before calling SendIt. Returns the scheduleId to pass to the cancel or publish-now actions. Each scheduled post counts against the plan post quota once published. Not idempotent: every call creates a new schedule, even with the same Idempotency-Key (verified live), so check List Scheduled Posts before retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platforms` | array | yes |  | Platforms. Select one or more social media platforms to publish to. Make sure your accounts are connected in the SendIt dashboard under **Settings > Connected Accounts**. One of `"x"`, `"linkedin"`, `"linkedin-page"`, `"facebook"`, `"instagram"`, `"instagram-standalone"`, `"threads"`, `"bluesky"`, `"mastodon"`, `"warpcast"`, `"nostr"`, `"vk"`, `"youtube"`, `"tiktok"`, `"reddit"`, `"lemmy"`, `"discord"`, `"slack"`, `"telegram"`, `"pinterest"`, `"dribbble"`, `"medium"`, `"devto"`, `"hashnode"`, `"wordpress"` and 7 more. |
| `text` | string | yes |  | Post Text. The text content of your post. Character limits vary by platform (e.g. X: 280, or more with X Premium; LinkedIn: 3000; Instagram: 2200). |
| `mediaUrl` | string | no |  | Media URL. A public https:// URL to an image (JPG, PNG, GIF, WebP) or video (MP4, MOV). **Required for Instagram, Pinterest, TikTok and YouTube.** Images must be under 10 MB and videos under 100 MB. |
| `mediaUrls` | array | no |  | Media URLs (Carousel). Add multiple public https:// image URLs to create a carousel post. Supported on Instagram and Threads. Add one URL per item. |
| `mediaType` | string | no | `"auto"` | Media Type. Leave as **Auto-detect** unless SendIt misidentifies your media. Choose **Image** or **Video** to force a specific type. Only sent when media is attached. One of `"auto"`, `"image"`, `"video"`. |
| `title` | string | no |  | Title. Optional title, used by platforms that support one (e.g. YouTube, Pinterest, Reddit-style communities). |
| `firstComment` | string | no |  | First Comment. Optional comment SendIt posts right after the post on platforms that support it (e.g. Instagram, LinkedIn). |
| `platformSettings` | JSON | no |  | Platform Settings. Optional advanced settings keyed by platform, e.g. `{"pinterest": {"boardId": "123"}}`. Leave empty for defaults. |
| `scheduledTime` | ISO date-time string | yes |  | Scheduled Time. When to publish the post. Must be in the future. Times are interpreted in UTC — convert your local time if needed. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional value for the Idempotency-Key header. Leave empty to use one generated from this flow run and step. Note: in testing SendIt did not reject repeated schedule requests with the same key. |

Output fields:

- `success`: Success (boolean)
- `scheduleId`: Schedule ID
- `platforms`: Platforms
- `scheduledTime`: Scheduled Time (datetime)
- `status`: Status
- `idempotencyKey`: Idempotency Key

### `cancel_scheduled_post`

**Cancel Scheduled Post.** Cancels a pending scheduled post chosen from a dropdown so it will not be published. Not idempotent: SendIt returns 404 "Scheduled post not found" for an ID that is already cancelled, published or unknown. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scheduleId` | string | yes |  | Scheduled Post. Select the scheduled post you want to act on. Only posts with a **Pending** status are listed. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `scheduleId`: Schedule ID
- `cancelled`: Cancelled (boolean)
- `success`: Success (boolean)
- `message`: Message

### `trigger_scheduled_post`

**Trigger Scheduled Post Now.** Publishes a pending scheduled post chosen from a dropdown right away instead of waiting for its scheduled time. Not idempotent: it performs a real publish. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scheduleId` | string | yes |  | Scheduled Post. Select the scheduled post you want to act on. Only posts with a **Pending** status are listed. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `scheduleId`: Schedule ID
- `success`: Success (boolean)
- `results`: Per-Platform Results
- `results[].platform`: Platform
- `results[].platformPostId`: Platform Post ID
- `results[].postUrl`: Post URL (url)
- `results[].postType`: Post Type
- `errors`: Errors
- `errorDetails`: Error Details

### `validate_content`

**Validate Content.** Checks a post (text plus optional media) against the selected platforms without publishing anything. Returns valid (boolean), errors and warnings per platform (e.g. "Instagram requires media"), and platformLimits per platform (text limit, media required, max images). Use before Publish Post or Schedule Post. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platforms` | array | yes |  | Platforms. Select one or more social media platforms to publish to. Make sure your accounts are connected in the SendIt dashboard under **Settings > Connected Accounts**. One of `"x"`, `"linkedin"`, `"linkedin-page"`, `"facebook"`, `"instagram"`, `"instagram-standalone"`, `"threads"`, `"bluesky"`, `"mastodon"`, `"warpcast"`, `"nostr"`, `"vk"`, `"youtube"`, `"tiktok"`, `"reddit"`, `"lemmy"`, `"discord"`, `"slack"`, `"telegram"`, `"pinterest"`, `"dribbble"`, `"medium"`, `"devto"`, `"hashnode"`, `"wordpress"` and 7 more. |
| `text` | string | yes |  | Post Text. The text content of your post. Character limits vary by platform (e.g. X: 280, or more with X Premium; LinkedIn: 3000; Instagram: 2200). |
| `mediaUrl` | string | no |  | Media URL. A public https:// URL to an image (JPG, PNG, GIF, WebP) or video (MP4, MOV). **Required for Instagram, Pinterest, TikTok and YouTube.** Images must be under 10 MB and videos under 100 MB. |
| `mediaUrls` | array | no |  | Media URLs (Carousel). Add multiple public https:// image URLs to create a carousel post. Supported on Instagram and Threads. Add one URL per item. |
| `mediaType` | string | no | `"auto"` | Media Type. Leave as **Auto-detect** unless SendIt misidentifies your media. Choose **Image** or **Video** to force a specific type. Only sent when media is attached. One of `"auto"`, `"image"`, `"video"`. |

Output fields:

- `valid`: Valid (boolean)
- `errors`: Errors
- `errors[].platform`: Platform
- `errors[].field`: Field
- `errors[].message`: Message
- `warnings`: Warnings
- `platformLimits`: Platform Limits

### `list_accounts`

**List Connected Accounts.** Lists the social media accounts connected to SendIt (id, platform, username, connectedAt). Use it to see which platform values can be published to before Publish Post or Schedule Post. count is the number returned in this response. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum accounts to return (1-100). Empty uses the SendIt default. |

Output fields:

- `success`: Success (boolean)
- `accounts`: Accounts
- `accounts[].id`: Account ID
- `accounts[].platform`: Platform
- `accounts[].username`: Username
- `accounts[].platformUserId`: Platform User ID
- `accounts[].connectedAt`: Connected At (datetime)
- `count`: Count (this response) (number)

### `list_scheduled_posts`

**List Scheduled Posts.** Lists pending scheduled posts, optionally filtered to one platform; leave the filter empty for all platforms. Each post has its schedule id, platforms, content and scheduledTime. Use it to find the schedule ID to cancel or publish early. count is the number returned in this response. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platformFilter` | string | no |  | Platform Filter. Only return scheduled posts for a specific platform. Leave empty to see all platforms. One of `"x"`, `"linkedin"`, `"linkedin-page"`, `"facebook"`, `"instagram"`, `"instagram-standalone"`, `"threads"`, `"bluesky"`, `"mastodon"`, `"warpcast"`, `"nostr"`, `"vk"`, `"youtube"`, `"tiktok"`, `"reddit"`, `"lemmy"`, `"discord"`, `"slack"`, `"telegram"`, `"pinterest"`, `"dribbble"`, `"medium"`, `"devto"`, `"hashnode"`, `"wordpress"` and 7 more. |

Output fields:

- `success`: Success (boolean)
- `posts`: Scheduled Posts
- `posts[].id`: Schedule ID
- `posts[].platforms`: Platforms
- `posts[].content`: Content
- `posts[].content.text`: Text
- `posts[].content.mediaUrl`: Media URL (url)
- `posts[].content.mediaUrls`: Media URLs
- `posts[].scheduledTime`: Scheduled Time (datetime)
- `posts[].status`: Status
- `posts[].createdAt`: Created At (datetime)
- `count`: Count (this response) (number)

### `get_post_analytics`

**Get Post Analytics.** Gets per-post engagement metrics SendIt collected for one platform (lowercase platform value such as instagram, linkedin, bluesky), optionally between startDate and endDate (ISO-8601). X analytics are disabled by SendIt (pay-per-use read charges) and return an error. posts is empty when nothing was published in the range. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platform` | string | yes |  | Platform. Platform to get analytics for. SendIt disables analytics for X. One of `"x"`, `"linkedin"`, `"linkedin-page"`, `"facebook"`, `"instagram"`, `"instagram-standalone"`, `"threads"`, `"bluesky"`, `"mastodon"`, `"warpcast"`, `"nostr"`, `"vk"`, `"youtube"`, `"tiktok"`, `"reddit"`, `"lemmy"`, `"discord"`, `"slack"`, `"telegram"`, `"pinterest"`, `"dribbble"`, `"medium"`, `"devto"`, `"hashnode"`, `"wordpress"` and 7 more. |
| `startDate` | ISO date-time string | no |  | Start Date. Only posts published on or after this date. |
| `endDate` | ISO date-time string | no |  | End Date. Only posts published on or before this date. |
| `limit` | number | no |  | Limit. Maximum number of posts (1-100). |

Output fields:

- `platform`: Platform
- `posts`: Posts
- `count`: Count (this response) (number)

### `list_failed_posts`

**List Failed Posts.** Lists posts SendIt gave up on after retries (the dead letter queue), each with the error and retry count. Use it to find why scheduled posts did not go out. count is the number returned in this response. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. Optional status filter as SendIt reports it (e.g. pending). |
| `limit` | number | no |  | Limit. Maximum number of posts (1-100). |

Output fields:

- `success`: Success (boolean)
- `posts`: Failed Posts
- `posts[].id`: ID
- `posts[].scheduleId`: Schedule ID
- `posts[].platforms`: Platforms
- `posts[].content`: Content
- `posts[].content.text`: Text
- `posts[].content.mediaUrl`: Media URL (url)
- `posts[].content.mediaUrls`: Media URLs
- `posts[].error`: Error
- `posts[].retryCount`: Retry Count (number)
- `posts[].status`: Status
- `count`: Count (this response) (number)

### `cancel_scheduled_post_by_id`

**Cancel Scheduled Post by ID.** Cancels one pending scheduled post by its schedule ID (from Schedule Post or List Scheduled Posts) so it will not be published. Not idempotent: an ID that is already cancelled, published or unknown fails with SendIt 404 "Scheduled post not found". Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scheduleId` | string | yes |  | Schedule ID. The schedule ID returned by Schedule Post or listed by List Scheduled Posts (field id). |

Output fields:

- `scheduleId`: Schedule ID
- `cancelled`: Cancelled (boolean)
- `success`: Success (boolean)
- `message`: Message

### `publish_scheduled_post_now`

**Publish Scheduled Post Now.** Publishes one pending scheduled post right now instead of at its scheduled time, by schedule ID (from Schedule Post or List Scheduled Posts). Returns per-platform results with post IDs and URLs. Not idempotent: it performs a real publish that counts against the plan post quota; an unknown or already-published ID fails with SendIt 404. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scheduleId` | string | yes |  | Schedule ID. The schedule ID returned by Schedule Post or listed by List Scheduled Posts (field id). |

Output fields:

- `scheduleId`: Schedule ID
- `success`: Success (boolean)
- `results`: Per-Platform Results
- `results[].platform`: Platform
- `results[].platformPostId`: Platform Post ID
- `results[].postUrl`: Post URL (url)
- `results[].postType`: Post Type
- `errors`: Errors
- `errorDetails`: Error Details

### `get_scheduled_post`

**Get Scheduled Post.** Gets one pending scheduled post (platforms, content, scheduledTime) by schedule ID. Fails with a clear message when the ID is not pending (already published, cancelled or unknown). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scheduleId` | string | yes |  | Schedule ID. The schedule ID returned by Schedule Post or listed by List Scheduled Posts (field id). |

Output fields:

- `id`: Schedule ID
- `platforms`: Platforms
- `content`: Content
- `content.text`: Text
- `content.mediaUrl`: Media URL (url)
- `content.mediaUrls`: Media URLs
- `scheduledTime`: Scheduled Time (datetime)
- `status`: Status
- `createdAt`: Created At (datetime)

### `get_platform_requirements`

**Get Platform Requirements.** Gets the posting rules for one platform before writing a post: textLimit, image formats and max size, max images, video formats, max duration and size, rate limit and notes. Unknown platforms fail with SendIt's list of valid values. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platform` | string | yes |  | Platform. Lowercase SendIt platform value, e.g. x, linkedin, instagram, threads, bluesky, tiktok, youtube, telegram, discord. |

Output fields:

- `platform`: Platform
- `name`: Platform Name
- `textLimit`: Text Limit (number)
- `hashtagLimit`: Hashtag Limit (number)
- `accountTypes`: Supported Account Types
- `imageFormats`: Image Formats
- `imageSize`: Max Image Size
- `maxImages`: Max Images (number)
- `videoFormats`: Video Formats
- `videoDuration`: Max Video Duration
- `videoSize`: Max Video Size
- `rateLimit`: Rate Limit
- `tokenExpiry`: Token Expiry
- `notes`: Notes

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
