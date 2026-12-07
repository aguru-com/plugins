# Letmepost

Publish and schedule posts to Bluesky, X, LinkedIn, Instagram, Threads, Facebook, Pinterest, and TikTok through one API

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-letmepost'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: letmepost Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes | `"https://api.letmepost.dev"` | Base URL. The API base URL. Use `https://api.letmepost.dev` for the hosted service, or your own origin when self-hosting. |
| `api_key` | string | yes |  | API Key. Your letmepost API key (`lmp_live_…` or `lmp_test_…`). Create one in the dashboard under API keys. |

## Actions

### `publish_post`

**Publish a Post.** Sends one body of text and optional media to one or more connected accounts in a single call, either immediately (Publish now on) or at the Schedule at time (Publish now off); setting both is an error. Fails when every target fails; on a partial failure it returns per-target results, and results[].postId (or postIds) identifies each per-account post. Not idempotent unless an Idempotency Key is supplied, in which case replays within 24 hours return the original result. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accounts` | array | yes |  | Accounts. The connected accounts to publish to. Values the product loads from the provider, such as ids; write an array of them. |
| `text` | string | no |  | Text. The post body. Optional when the post is media-only on platforms that allow it. |
| `media` | array | no |  | Media. Media attachments. Give each item a public URL or an existing letmepost media ID, not both. Each item: { `kind`, `url`?, `mediaId`?, `altText`? }. |
| `firstComment` | string | no |  | First comment. Posted as the first comment under the published post, where the platform supports it. Not allowed on scheduled posts. |
| `publishNow` | boolean | no | `true` | Publish now. Publish immediately. Turn off to schedule for a future time with Schedule at. |
| `scheduledAt` | ISO date-time string | no |  | Schedule at. When to publish the post (ISO 8601). Used only when Publish now is off; the step fails if both are set. |
| `profileId` | string | no |  | Profile ID. Optional profile to attribute this post to. |
| `idempotencyKey` | string | no |  | Idempotency key. Reusing the same key never publishes twice, which makes retries safe (up to 128 characters, remembered for 24 hours). |
| `pinterestBoardId` | string | no |  | Pinterest board ID. Board to pin to on Pinterest accounts. Leave empty to use the account default board. Find ids with List Pinterest Boards. |
| `pinterestTitle` | string | no |  | Pinterest pin title. Title of the pin. Applied to Pinterest accounts only. |
| `pinterestDestinationUrl` | string | no |  | Pinterest destination URL. Outbound link attached to the pin. Applied to Pinterest accounts only. |
| `pinterestCoverImageUrl` | string | no |  | Pinterest cover image URL. Cover image for video pins. Applied to Pinterest accounts only. |

Output fields:

- `id`: Batch ID
- `status`: Batch Status
- `createdAt`: Created At (datetime)
- `scheduledAt`: Scheduled At (datetime)
- `postIds`: Post IDs
- `results`: Per-Target Results
- `results[].postId`: Post ID
- `results[].accountId`: Account ID
- `results[].platform`: Platform
- `results[].status`: Status
- `results[].uri`: Platform URI
- `results[].cid`: Platform CID
- `results[].firstCommentUri`: First Comment URI
- `results[].firstCommentCid`: First Comment CID
- `results[].warnings`: Warnings
- `results[].warnings[].code`: Code
- `results[].warnings[].message`: Message
- `results[].error`: Error
- `results[].error.code`: Error Code
- `results[].error.message`: Error Message
- `results[].error.rule`: Rule
- `results[].error.remediation`: Remediation

### `publish_post_ai`

**Publish or Schedule a Post.** Publishes one text with optional media to one or more connected accounts. Leave Schedule at empty to publish now; to schedule, set it to a future ISO 8601 time with a timezone, e.g. 2026-11-07T09:00:00Z (other formats fail without publishing). Get account IDs from List Accounts (filter by platform if needed). Fails when every account fails; a partial failure returns per-account results. Use results[].postId or postIds with Get a Post, Reschedule a Post or Cancel a Scheduled Post; the top-level id is a batch id that Get a Post cannot fetch. For replies use Reply to a Post. Each call publishes again unless you pass the same Idempotency key, which makes a retry within 24 hours return the original result. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountIds` | array | yes |  | Account IDs. letmepost account ids (UUIDs) from List Accounts, one per account to publish to. At most 25. |
| `text` | string | no |  | Text. The post body. Optional only for media-only posts on platforms that allow them. |
| `media` | array | no |  | Media. Media attachments. Give each item a public URL or an existing letmepost media ID, not both. Each item: { `kind`, `url`?, `mediaId`?, `altText`? }. |
| `scheduledAt` | string | no |  | Schedule at. Future time to publish at, in ISO 8601 with a timezone, e.g. 2026-11-07T09:00:00Z or 2026-11-07T11:00:00+02:00. Leave empty to publish now. Any other format fails without publishing. |
| `firstComment` | string | no |  | First comment. Posted as the first comment under the published post where the platform supports it. Not allowed on scheduled posts. |
| `profileId` | string | no |  | Profile ID. Optional profile (UUID) to attribute this post to. |
| `pinterestBoardId` | string | no |  | Pinterest board ID. Pinterest accounts only: board to pin to, from List Pinterest Boards. Empty uses the account default board. |
| `pinterestTitle` | string | no |  | Pinterest pin title. Pinterest accounts only: title of the pin. |
| `pinterestDestinationUrl` | string | no |  | Pinterest destination URL. Pinterest accounts only: outbound link attached to the pin. |
| `pinterestCoverImageUrl` | string | no |  | Pinterest cover image URL. Pinterest accounts only: cover image for video pins. |
| `idempotencyKey` | string | no |  | Idempotency key. Any unique string up to 128 characters. Reusing it within 24 hours returns the first result instead of publishing again. |

Output fields:

- `id`: Batch ID
- `status`: Batch Status
- `createdAt`: Created At (datetime)
- `scheduledAt`: Scheduled At (datetime)
- `postIds`: Post IDs
- `results`: Per-Target Results
- `results[].postId`: Post ID
- `results[].accountId`: Account ID
- `results[].platform`: Platform
- `results[].status`: Status
- `results[].uri`: Platform URI
- `results[].cid`: Platform CID
- `results[].firstCommentUri`: First Comment URI
- `results[].firstCommentCid`: First Comment CID
- `results[].warnings`: Warnings
- `results[].warnings[].code`: Code
- `results[].warnings[].message`: Message
- `results[].error`: Error
- `results[].error.code`: Error Code
- `results[].error.message`: Error Message
- `results[].error.rule`: Rule
- `results[].error.remediation`: Remediation

### `reply_to_post`

**Reply to a Post.** Publishes a reply right away from one connected X, Threads or Bluesky account under an existing post. X needs the tweet id; Threads needs the post id; Bluesky needs the parent uri and cid (from Publish or Schedule a Post results), plus the thread root uri and cid when replying deeper in a thread. For a new top-level post use Publish or Schedule a Post. Fails when the reply is rejected. Not idempotent unless an Idempotency Key is supplied. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account` | string | yes |  | Account. The X, Threads or Bluesky account that replies. You can also map an account id from List Accounts. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | no |  | Text. The reply text. |
| `media` | array | no |  | Media. Media attachments. Give each item a public URL or an existing letmepost media ID, not both. Each item: { `kind`, `url`?, `mediaId`?, `altText`? }. |
| `replyToTweetId` | string | no |  | X tweet ID. X accounts: id of the tweet to reply to. |
| `replyToThreadsId` | string | no |  | Threads post ID. Threads accounts: id of the Threads post to reply to. |
| `replyToUri` | string | no |  | Bluesky parent URI. Bluesky accounts: at:// URI of the post to reply to (results uri of a publish). |
| `replyToCid` | string | no |  | Bluesky parent CID. Bluesky accounts: CID of the post to reply to (results cid of a publish). |
| `replyRootUri` | string | no |  | Bluesky root URI. Bluesky accounts, optional: at:// URI of the first post of the thread, when replying to a reply. |
| `replyRootCid` | string | no |  | Bluesky root CID. Bluesky accounts, optional: CID of the first post of the thread. Give it together with the root URI. |
| `idempotencyKey` | string | no |  | Idempotency key. Reusing the same key never publishes twice, which makes retries safe (up to 128 characters, remembered for 24 hours). |

Output fields:

- `id`: Batch ID
- `status`: Batch Status
- `createdAt`: Created At (datetime)
- `scheduledAt`: Scheduled At (datetime)
- `postIds`: Post IDs
- `results`: Per-Target Results
- `results[].postId`: Post ID
- `results[].accountId`: Account ID
- `results[].platform`: Platform
- `results[].status`: Status
- `results[].uri`: Platform URI
- `results[].cid`: Platform CID
- `results[].firstCommentUri`: First Comment URI
- `results[].firstCommentCid`: First Comment CID
- `results[].warnings`: Warnings
- `results[].warnings[].code`: Code
- `results[].warnings[].message`: Message
- `results[].error`: Error
- `results[].error.code`: Error Code
- `results[].error.message`: Error Message
- `results[].error.rule`: Rule
- `results[].error.remediation`: Remediation

### `get_post`

**Get a Post.** Fetches one per-account post by its letmepost post id, including status, scheduled and published times, the account it went to, the platform URI and every publish attempt. Use results[].postId (or postIds) from Publish or Schedule a Post or an id from List Posts; the batch id returned at the top level of a publish is not fetchable and returns 404. Idempotent, a read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The letmepost post id: a Post IDs entry from Publish a Post (or Publish or Schedule a Post), or an id from List Posts. The batch id of a publish does not work here. |

Output fields:

- `id`: Post ID
- `status`: Status
- `platform`: Platform
- `accountId`: Account ID
- `profileId`: Profile ID
- `account`: Account
- `account.id`: Account ID
- `account.platform`: Platform
- `account.platformAccountId`: Platform Account ID
- `account.displayName`: Display Name
- `text`: Text
- `mediaRefs`: Media
- `mediaRefs[].kind`: Kind
- `mediaRefs[].url`: URL (url)
- `scheduledAt`: Scheduled At (datetime)
- `publishedAt`: Published At (datetime)
- `platformUri`: Platform URI
- `platformCid`: Platform CID
- `error`: Error
- `error.code`: Error Code
- `error.message`: Error Message
- `error.rule`: Rule
- `error.remediation`: Remediation
- `sandbox`: Sandbox (boolean)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `attempts`: Publish Attempts
- `attempts[].id`: Attempt ID
- `attempts[].attemptNumber`: Attempt Number (number)
- `attempts[].startedAt`: Started At (datetime)
- `attempts[].finishedAt`: Finished At (datetime)
- `attempts[].succeeded`: Succeeded (boolean)
- `attempts[].errorCode`: Error Code
- `attempts[].errorMessage`: Error Message

### `list_posts`

**List Posts.** Lists per-account posts newest first (by creation time), filtered by status, platform, text, creation date range, profile or error code. Returns one page plus nextCursor; pass nextCursor back as Cursor with the same filters to get the next page. Use to find post ids for Get a Post, Reschedule a Post or Cancel a Scheduled Post. Idempotent, a read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | array | no |  | Status. Only posts in these states. Leave empty for all. One of `"queued"`, `"validated"`, `"publishing"`, `"published"`, `"failed"`, `"rejected"`, `"canceled"`. |
| `platform` | array | no |  | Platform. Only posts on these platforms. Leave empty for all. One of `"bluesky"`, `"facebook"`, `"instagram"`, `"linkedin"`, `"pinterest"`, `"threads"`, `"tiktok"`, `"twitter"`. |
| `q` | string | no |  | Text contains. Case-insensitive text to find in the post body (up to 200 characters). |
| `after` | ISO date-time string | no |  | Created after. Only posts created after this time. |
| `before` | ISO date-time string | no |  | Created before. Only posts created before this time. |
| `profileId` | string | no |  | Profile ID. Only posts in this profile. |
| `errorCode` | string | no |  | Error code. Only failed posts with this error code, for example platform_rejected. Separate several codes with commas. |
| `limit` | number | no | `50` | Limit. Posts per page, 1 to 200. Default 50. |
| `cursor` | string | no |  | Cursor. The Next Cursor value from a previous List Posts run, to get the next page. Keep the other filters the same. |

Output fields:

- `data`: Posts
- `data[].id`: Post ID
- `data[].status`: Status
- `data[].platform`: Platform
- `data[].accountId`: Account ID
- `data[].profileId`: Profile ID
- `data[].account`: Account
- `data[].account.id`: Account ID
- `data[].account.platform`: Platform
- `data[].account.platformAccountId`: Platform Account ID
- `data[].account.displayName`: Display Name
- `data[].text`: Text
- `data[].mediaRefs`: Media
- `data[].mediaRefs[].kind`: Kind
- `data[].mediaRefs[].url`: URL (url)
- `data[].scheduledAt`: Scheduled At (datetime)
- `data[].publishedAt`: Published At (datetime)
- `data[].platformUri`: Platform URI
- `data[].platformCid`: Platform CID
- `data[].error`: Error
- `data[].error.code`: Error Code
- `data[].error.message`: Error Message
- `data[].error.rule`: Rule
- `data[].error.remediation`: Remediation
- `data[].sandbox`: Sandbox (boolean)
- `data[].createdAt`: Created At (datetime)
- `data[].updatedAt`: Updated At (datetime)
- `nextCursor`: Next Cursor

### `reschedule_post`

**Reschedule a Post.** Changes the publish time of one queued scheduled post, by its letmepost post id, and returns the updated post. The new time must be in the future, and the post must still be queued; otherwise letmepost answers 409. To stop a post from publishing use Cancel a Scheduled Post. Setting the same time again leaves the post unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The letmepost post id of the queued post (from the Post IDs of a publish, or List Posts). |
| `scheduledAt` | ISO date-time string | yes |  | New time. When the post should publish instead (must be in the future). |

Output fields:

- `id`: Post ID
- `status`: Status
- `platform`: Platform
- `accountId`: Account ID
- `profileId`: Profile ID
- `account`: Account
- `account.id`: Account ID
- `account.platform`: Platform
- `account.platformAccountId`: Platform Account ID
- `account.displayName`: Display Name
- `text`: Text
- `mediaRefs`: Media
- `mediaRefs[].kind`: Kind
- `mediaRefs[].url`: URL (url)
- `scheduledAt`: Scheduled At (datetime)
- `publishedAt`: Published At (datetime)
- `platformUri`: Platform URI
- `platformCid`: Platform CID
- `error`: Error
- `error.code`: Error Code
- `error.message`: Error Message
- `error.rule`: Rule
- `error.remediation`: Remediation
- `sandbox`: Sandbox (boolean)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `cancel_post`

**Cancel a Scheduled Post.** Cancels one queued scheduled post by its letmepost post id so it never publishes; the post moves to status canceled. Only works while the post is still queued and its time has not passed; otherwise letmepost answers 409 with rule post.status or post.scheduledAt.window. To move a post to another time use Reschedule a Post instead. Cannot be undone, and a second call on the same post fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The letmepost post id of the queued post (from the Post IDs of a publish, or List Posts). |

Output fields:

- `id`: Post ID
- `status`: Status

### `list_accounts`

**List Accounts.** Lists every connected account, returning each id, platform, display name and profile, optionally only for some platforms (bluesky, twitter for X, linkedin, instagram, facebook, threads, pinterest, tiktok). Use to discover which accounts are available and to resolve the account id required by Publish or Schedule a Post, Reply to a Post or Get an Account. Optionally narrow to one profile. Idempotent, a read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `platform` | array | no |  | Platform. Only list accounts on these platforms. Leave empty for all platforms. One of `"bluesky"`, `"facebook"`, `"instagram"`, `"linkedin"`, `"pinterest"`, `"threads"`, `"tiktok"`, `"twitter"`. |
| `profileId` | string | no |  | Profile ID. Only list accounts in this profile. Leave empty for all accounts. |

Output fields:

- `[].id`: Account ID
- `[].platform`: Platform
- `[].displayName`: Display Name
- `[].profileId`: Profile ID
- `[].platformAccountId`: Platform Account ID
- `[].tokenExpiresAt`: Token Expires At (datetime)
- `[].createdAt`: Created At (datetime)
- `[].updatedAt`: Updated At (datetime)
- `[].pinterest`: Pinterest
- `[].pinterest.defaultBoardId`: Default Board ID
- `[].pinterest.defaultBoardName`: Default Board Name
- `[].instagram`: Instagram
- `[].instagram.kind`: Kind
- `[].instagram.accountType`: Account Type

### `get_account`

**Get an Account.** Fetches one connected account by its letmepost account id, including platform, display name, profile, token expiry and the Pinterest default board when present. Use List Accounts to find account ids. Idempotent, a read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account. The connected account. You can also map an account id from List Accounts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Account ID
- `platform`: Platform
- `displayName`: Display Name
- `profileId`: Profile ID
- `platformAccountId`: Platform Account ID
- `tokenExpiresAt`: Token Expires At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `pinterest`: Pinterest
- `pinterest.defaultBoardId`: Default Board ID
- `pinterest.defaultBoardName`: Default Board Name
- `instagram`: Instagram
- `instagram.kind`: Kind
- `instagram.accountType`: Account Type

### `list_media`

**List Media.** Lists uploaded media assets, returning each id, URL, content type, size and checksum, following pages until Limit items (at most 500) are collected. Use to find an existing media id to reuse in Publish or Schedule a Post instead of uploading again with Upload Media. Idempotent, a read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Maximum number of media assets to return (1 to 500). Larger values return 500. |
| `profileId` | string | no |  | Profile ID. Only list media in this profile. Leave empty for all media. |

Output fields:

- `[].id`: Media ID
- `[].url`: URL (url)
- `[].contentType`: Content Type
- `[].sizeBytes`: Size (filesize)
- `[].sha256`: SHA-256
- `[].createdAt`: Created At (datetime)
- `[].profileId`: Profile ID

### `upload_media`

**Upload Media.** Uploads one image or video file (up to 200 MB) to letmepost and returns its media id (med_…) and CDN URL. Use the id as Media ID in Publish or Schedule a Post or Reply to a Post; to reuse an earlier upload, find it with List Media instead. Each call stores a new media asset. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The image or video to upload. The type is detected from the file contents. Files are not supported; an action that needs one fails. |
| `profileId` | string | no |  | Profile ID. Place the upload under this profile. Leave empty with a profile-scoped API key. |

Output fields:

- `id`: Media ID
- `url`: URL (url)
- `contentType`: Content Type
- `sizeBytes`: Size (filesize)
- `sha256`: SHA-256
- `createdAt`: Created At (datetime)

### `list_pinterest_boards`

**List Pinterest Boards.** Lists the boards of one connected Pinterest account, with each board id, name and privacy, plus the account default board id. Use to pick the Pinterest board id for Publish or Schedule a Post. Only works on Pinterest accounts. Idempotent, a read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Pinterest account. The connected Pinterest account. You can also map an account id from List Accounts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `data`: Boards
- `data[].id`: Board ID
- `data[].name`: Name
- `data[].privacy`: Privacy
- `defaultBoardId`: Default Board ID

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
