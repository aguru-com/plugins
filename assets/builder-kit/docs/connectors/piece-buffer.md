# Buffer

Schedule, publish and analyze social media posts across multiple channels with Buffer.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-buffer'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> **How to get your Buffer API key:**
>
> 1. Sign in to Buffer and open **Settings → API** (https://publish.buffer.com/settings/api).
> 2. Click **Create key**, give it a name, and copy the key. Buffer shows it only once.
> 3. Paste it below.
>
> The key acts as you: it reaches every organization and channel on your Buffer account. All your keys and MCP connections share one request limit (Free plan: 150 requests per 15 minutes and 600 per day).

## Actions

### `create_post`

**Create Post.** Creates one Buffer post per selected channel, with a share mode that controls timing. Each call creates new posts. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization. The Buffer organization that owns your channels. A value the product loads from the provider, such as an id; write the value itself. |
| `channelIds` | array | yes |  | Channels. One post is created for each channel you pick. Values the product loads from the provider, such as ids; write an array of them. |
| `text` | string | yes |  | Text. Posted as written to every channel you picked. |
| `mode` | string | yes | `"addToQueue"` | When to Publish. One of `"addToQueue"`, `"shareNext"`, `"shareNow"`, `"customScheduled"`. |
| `dueAt` | ISO date-time string | no |  | Scheduled Time. Used only with Schedule; times without an offset are read as UTC. |
| `schedulingType` | string | yes | `"automatic"` | How to Publish. Pick Notification for channels Buffer cannot post to directly. One of `"automatic"`, `"notification"`. |
| `saveToDraft` | boolean | no | `false` | Save as Draft. Keep the post as a draft in Buffer instead of publishing it. |
| `imageUrls` | array | no |  | Image URLs. Public links to images to attach to the post. |
| `linkUrl` | string | no |  | Link URL. A link to share. On Facebook, LinkedIn, Threads, Bluesky and Substack it becomes a link preview card when no images are attached; otherwise it is added to the end of the text. |
| `youtubeTitle` | string | no |  | YouTube Title. The video title. Required when a YouTube channel is selected; ignored for other channels. |
| `youtubeCategoryId` | string | no |  | YouTube Category. The video category. Required when a YouTube channel is selected; ignored for other channels. One of `"1"`, `"2"`, `"10"`, `"15"`, `"17"`, `"19"`, `"20"`, `"22"`, `"23"`, `"24"`, `"25"`, `"26"`, `"27"`, `"28"`, `"29"`. |

Output fields:

- `posts`: Posts
- `posts[].__typename`: Result Type
- `posts[].post`: Post
- `posts[].post.id`: Post ID
- `posts[].post.text`: Text
- `posts[].post.status`: Status
- `posts[].post.dueAt`: Scheduled For (datetime)
- `posts[].post.sentAt`: Sent At (datetime)
- `posts[].post.channelId`: Channel ID

### `create_idea`

**Create Idea.** Saves a new idea (title, text and/or image URLs) to a Buffer organization's Ideas board for later; it does not schedule or publish anything (use Create a Post for that). Organization ID comes from List Organizations; Idea Group is an optional board column ID from List Idea Groups. At least a title, text or one image is required. Ideas cannot be edited or deleted through the API, and each call creates a new idea. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization. The Buffer organization that owns your channels. A value the product loads from the provider, such as an id; write the value itself. |
| `groupId` | string | no |  | Idea Group. The column on the Ideas board to add the idea to. Leave empty to keep it out of any column. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. A short headline for the idea. |
| `text` | string | no |  | Text. The idea itself, as much or as little as you need. |
| `imageUrls` | array | no |  | Image URLs. Public links to images to attach to the idea. |
| `aiAssisted` | boolean | no | `false` | AI Assisted. Marks the idea in Buffer as written with AI. |

Output fields:

- `createIdea`: Result
- `createIdea.__typename`: Result Type
- `createIdea.idea`: Idea
- `createIdea.idea.id`: Idea ID
- `createIdea.idea.organizationId`: Organization ID
- `createIdea.idea.groupId`: Group ID
- `createIdea.idea.createdAt`: Created At (Unix seconds) (number)
- `createIdea.idea.updatedAt`: Updated At (Unix seconds) (number)
- `createIdea.idea.content`: Content
- `createIdea.idea.content.title`: Title
- `createIdea.idea.content.text`: Text
- `createIdea.idea.content.media`: Media
- `createIdea.idea.content.media[].url`: URL (url)
- `createIdea.idea.content.media[].type`: Type
- `createIdea.idea.content.media[].alt`: Alt Text
- `createIdea.idea.content.tags`: Tags
- `createIdea.idea.content.tags[].id`: Tag ID
- `createIdea.idea.content.tags[].name`: Name
- `createIdea.idea.content.tags[].color`: Color
- `createIdea.refreshIdeas`: Refresh Ideas (boolean)

### `list_organizations`

**List Organizations.** Returns the connected Buffer account (name, email, timezone) and every organization it belongs to, with each organization ID, channel count, member count and plan limits. Call it first: every other Buffer tool needs an Organization ID from here, and the timezone helps turn "tomorrow at 9am" into an ISO 8601 time with an offset. If there are several organizations, ask which one is meant. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: Account ID
- `email`: Email (email)
- `name`: Name
- `timezone`: Timezone
- `organizations`: Organizations
- `organizations[].id`: Organization ID
- `organizations[].name`: Name
- `organizations[].channelCount`: Channels (number)
- `organizations[].ownerEmail`: Owner Email (email)
- `organizations[].members`: Members
- `organizations[].members.totalCount`: Member Count (number)
- `organizations[].limits`: Plan Limits
- `organizations[].limits.channels`: Channels (number)
- `organizations[].limits.scheduledPosts`: Scheduled Posts (number)
- `organizations[].limits.ideas`: Ideas (number)
- `organizations[].limits.ideaGroups`: Idea Groups (number)
- `organizations[].limits.tags`: Tags (number)
- `organizations[].limits.members`: Members (number)

### `list_channels`

**List Channels.** Lists every social channel (Facebook page, LinkedIn profile, Bluesky account, …) connected to one Buffer organization, with its Channel ID, service, type and whether it is disconnected, locked or has a paused queue. Use it to find the Channel ID for Create a Post, List Posts or Get a Channel; use Get a Channel for the posting schedule or Pinterest boards. Returns all channels in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].name`: Name
- `channels[].displayName`: Display Name
- `channels[].service`: Service
- `channels[].type`: Channel Type
- `channels[].avatar`: Avatar (image)
- `channels[].descriptor`: Descriptor
- `channels[].externalLink`: Profile Link (url)
- `channels[].isDisconnected`: Disconnected (boolean)
- `channels[].isLocked`: Locked (boolean)
- `channels[].isQueuePaused`: Queue Paused (boolean)
- `channels[].timezone`: Timezone
- `channels[].organizationId`: Organization ID
- `channels[].createdAt`: Connected At (datetime)
- `channels[].updatedAt`: Updated At (datetime)

### `get_channel`

**Get a Channel.** Reads one Buffer channel by Channel ID, adding what List Channels leaves out: the weekly posting schedule (queue slot times), posting goal, link shortening, allowed actions and service settings such as Pinterest boards (needed as metadata.pinterest.boardServiceId when pinning) or the Mastodon server. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. The channel ID from List Channels. |

Output fields:

- `id`: Channel ID
- `name`: Name
- `displayName`: Display Name
- `service`: Service
- `type`: Channel Type
- `avatar`: Avatar (image)
- `descriptor`: Descriptor
- `externalLink`: Profile Link (url)
- `isDisconnected`: Disconnected (boolean)
- `isLocked`: Locked (boolean)
- `isQueuePaused`: Queue Paused (boolean)
- `timezone`: Timezone
- `organizationId`: Organization ID
- `createdAt`: Connected At (datetime)
- `updatedAt`: Updated At (datetime)
- `serviceId`: Service Account ID
- `allowedActions`: Allowed Actions
- `postingSchedule`: Posting Schedule
- `postingSchedule[].day`: Day
- `postingSchedule[].times`: Times
- `postingSchedule[].paused`: Paused (boolean)
- `postingGoal`: Posting Goal
- `postingGoal.goal`: Goal (number)
- `postingGoal.sentCount`: Sent (number)
- `postingGoal.scheduledCount`: Scheduled (number)
- `postingGoal.periodStart`: Period Start (datetime)
- `postingGoal.periodEnd`: Period End (datetime)
- `postingGoal.status`: Status
- `linkShortening`: Link Shortening
- `linkShortening.isEnabled`: Enabled (boolean)
- `metadata`: Service Settings
- `metadata.__typename`: Settings Type
- `metadata.boards`: Pinterest Boards
- `metadata.boards[].serviceId`: Board Service ID
- `metadata.boards[].name`: Name
- `metadata.boards[].url`: URL (url)
- `metadata.boards[].description`: Description
- `metadata.serverUrl`: Server URL (url)
- `metadata.maxCharacters`: Max Characters (number)
- `metadata.defaultToReminders`: Defaults to Reminders (boolean)

### `list_posts`

**List Posts.** Searches posts in one Buffer organization, filtered by status (draft, needs_approval, scheduled, sending, sent, error), channels, tags and scheduled/created time windows, sorted by createdAt or dueAt. Each post includes its Post ID and allowedActions (check for updatePost or deletePost before Edit a Post or Delete a Post). Returns one page; when hasNextPage is true, call again with nextCursor and the same filters. Set Include Metrics to yes only when analytics are needed, since it makes the response much larger. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |
| `status` | array | no |  | Status. Only posts with any of these statuses. Leave empty for all. One of `"draft"`, `"needs_approval"`, `"scheduled"`, `"sending"`, `"sent"`, `"error"`. |
| `channelIds` | array | no |  | Channel IDs. Only posts on these channels (IDs from List Channels). Leave empty for all channels. |
| `tagIds` | array | no |  | Tag IDs. Only posts carrying any of these tags (IDs from List Tags). |
| `dueAfter` | string | no |  | Scheduled After. Only posts scheduled at or after this time, ISO 8601 with a timezone, e.g. 2026-12-01T00:00:00Z. |
| `dueBefore` | string | no |  | Scheduled Before. Only posts scheduled at or before this time, ISO 8601 with a timezone. |
| `createdAfter` | string | no |  | Created After. Only posts created at or after this time, ISO 8601 with a timezone. |
| `createdBefore` | string | no |  | Created Before. Only posts created at or before this time, ISO 8601 with a timezone. |
| `sortBy` | string | no | `"createdAt"` | Sort By. createdAt (default) or dueAt (the scheduled time). One of `"createdAt"`, `"dueAt"`. |
| `sortDirection` | string | no | `"desc"` | Sort Direction. desc (newest first, default) or asc. One of `"desc"`, `"asc"`. |
| `includeMetrics` | string | no | `"no"` | Include Metrics. yes to add per-post analytics (reach, likes, …). Default no. One of `"no"`, `"yes"`. |
| `limit` | number | no | `20` | Limit. How many items to return in this page, 1 to 100. Default 20. |
| `cursor` | string | no |  | Cursor. Leave empty for the first page. To get the next page, pass nextCursor from the previous call with the same filters. |

Output fields:

- `posts`: Posts
- `posts[].id`: Post ID
- `posts[].text`: Text
- `posts[].status`: Status
- `posts[].dueAt`: Scheduled For (datetime)
- `posts[].sentAt`: Sent At (datetime)
- `posts[].createdAt`: Created At (datetime)
- `posts[].updatedAt`: Updated At (datetime)
- `posts[].channelId`: Channel ID
- `posts[].channelService`: Service
- `posts[].isCustomScheduled`: Custom Scheduled (boolean)
- `posts[].shareMode`: Share Mode
- `posts[].schedulingType`: Scheduling Type
- `posts[].sharedNow`: Shared Now (boolean)
- `posts[].via`: Created Via
- `posts[].externalLink`: Published Link (url)
- `posts[].ideaId`: Idea ID
- `posts[].allowedActions`: Allowed Actions
- `posts[].channel`: Channel
- `posts[].channel.id`: Channel ID
- `posts[].channel.name`: Name
- `posts[].channel.displayName`: Display Name
- `posts[].channel.service`: Service
- `posts[].tags`: Tags
- `posts[].tags[].id`: Tag ID
- `posts[].tags[].name`: Name
- `posts[].tags[].color`: Color
- `posts[].error`: Publishing Error
- `posts[].error.message`: Message
- `posts[].error.rawError`: Raw Error
- `posts[].error.supportUrl`: Support URL (url)
- `posts[].assets`: Media
- `posts[].assets[].id`: Asset ID
- `posts[].assets[].type`: Type
- `posts[].assets[].mimeType`: MIME Type
- `posts[].assets[].source`: Source URL (url)
- `posts[].assets[].thumbnail`: Thumbnail (image)
- `posts[].author`: Author
- `posts[].author.id`: Author ID
- `posts[].author.name`: Name
- `posts[].metadata`: Service Settings
- `posts[].metadata.__typename`: Settings Type
- `posts[].metadata.linkAttachment`: Link Preview Card
- `posts[].metadata.linkAttachment.url`: Link URL (url)
- `posts[].metadata.linkAttachment.title`: Card Title
- `posts[].metadata.linkAttachment.text`: Card Text
- `posts[].metadata.linkAttachment.thumbnail`: Card Image (image)
- `posts[].metadata.title`: YouTube Title
- `posts[].metadata.privacy`: YouTube Privacy
- `posts[].metadata.category`: YouTube Category
- `posts[].metadata.category.categoryId`: Category ID
- `posts[].metadata.category.title`: Category Name
- `posts[].metrics`: Metrics
- `posts[].metrics[].type`: Metric Type
- `posts[].metrics[].name`: Name
- `posts[].metrics[].description`: Description
- `posts[].metrics[].unit`: Unit
- `posts[].metrics[].value`: Value (number)
- `posts[].metricsUpdatedAt`: Metrics Updated At (datetime)
- `nextCursor`: Next Cursor
- `hasNextPage`: Has Next Page (boolean)

### `get_post`

**Get a Post.** Reads one Buffer post by Post ID: text, status, scheduled and sent times, channel, tags, media, service settings in metadata (the link preview card on Facebook, LinkedIn, Threads, Bluesky and Substack; the YouTube title, privacy and category), the publishing error when status is error, the published link and allowedActions. Use it to check why a post failed or whether it may be edited or deleted. Create a Post, Edit a Post and List Posts already return the same post shape, so skip this call when that data is fresh. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The post ID from List Posts or Create a Post. |
| `includeMetrics` | string | no | `"no"` | Include Metrics. yes to add this post's analytics and when they were last refreshed. Default no. One of `"no"`, `"yes"`. |

Output fields:

- `id`: Post ID
- `text`: Text
- `status`: Status
- `dueAt`: Scheduled For (datetime)
- `sentAt`: Sent At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `channelId`: Channel ID
- `channelService`: Service
- `isCustomScheduled`: Custom Scheduled (boolean)
- `shareMode`: Share Mode
- `schedulingType`: Scheduling Type
- `sharedNow`: Shared Now (boolean)
- `via`: Created Via
- `externalLink`: Published Link (url)
- `ideaId`: Idea ID
- `allowedActions`: Allowed Actions
- `channel`: Channel
- `channel.id`: Channel ID
- `channel.name`: Name
- `channel.displayName`: Display Name
- `channel.service`: Service
- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `tags[].color`: Color
- `error`: Publishing Error
- `error.message`: Message
- `error.rawError`: Raw Error
- `error.supportUrl`: Support URL (url)
- `assets`: Media
- `assets[].id`: Asset ID
- `assets[].type`: Type
- `assets[].mimeType`: MIME Type
- `assets[].source`: Source URL (url)
- `assets[].thumbnail`: Thumbnail (image)
- `author`: Author
- `author.id`: Author ID
- `author.name`: Name
- `metadata`: Service Settings
- `metadata.__typename`: Settings Type
- `metadata.linkAttachment`: Link Preview Card
- `metadata.linkAttachment.url`: Link URL (url)
- `metadata.linkAttachment.title`: Card Title
- `metadata.linkAttachment.text`: Card Text
- `metadata.linkAttachment.thumbnail`: Card Image (image)
- `metadata.title`: YouTube Title
- `metadata.privacy`: YouTube Privacy
- `metadata.category`: YouTube Category
- `metadata.category.categoryId`: Category ID
- `metadata.category.title`: Category Name
- `metrics`: Metrics
- `metrics[].type`: Metric Type
- `metrics[].name`: Name
- `metrics[].description`: Description
- `metrics[].unit`: Unit
- `metrics[].value`: Value (number)
- `metricsUpdatedAt`: Metrics Updated At (datetime)

### `create_post_ai`

**Create a Post.** Creates one post on one Buffer channel (Channel ID from List Channels). Share Mode: addToQueue (default, next free queue slot), shareNext, customScheduled (needs Scheduled For, a future ISO 8601 time with a timezone such as 2026-12-01T09:00:00Z; giving Scheduled For alone implies customScheduled), or shareNow, which publishes publicly at once, so use it only when the user clearly asked. Save as Draft = yes keeps it unpublished. Some services need Service Metadata: Facebook {"facebook":{"type":"post"}}, Instagram {"instagram":{"type":"post","shouldShareToFeed":true}} plus an image, Pinterest a board from Get a Channel, YouTube {"youtube":{"title":"...","categoryId":"22"}} (categoryId is a YouTube category ID such as 22 People & Blogs, 27 Education or 28 Science & Technology) and a video to publish. To post on several channels call it once per channel. Each call creates a new post, so do not retry after a success; on a timeout check List Posts first. Returns the saved post with its Post ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. The channel to post to, from List Channels. |
| `text` | string | no |  | Text. The body of the post. Optional only when an image is attached. |
| `mode` | string | no |  | Share Mode. addToQueue (default), shareNext, customScheduled or shareNow (publishes immediately). One of `"addToQueue"`, `"shareNext"`, `"customScheduled"`, `"shareNow"`. |
| `dueAt` | string | no |  | Scheduled For. Future publishing time in ISO 8601 with a timezone, e.g. 2026-12-01T09:00:00Z or 2026-12-01T11:00:00+02:00. Only with customScheduled. Any other format fails without creating a post. |
| `schedulingType` | string | no | `"automatic"` | Scheduling Type. automatic (default): Buffer publishes. notification: Buffer sends a reminder to publish manually from the mobile app (needed for Facebook groups and Instagram personal profiles). One of `"automatic"`, `"notification"`. |
| `saveToDraft` | string | no | `"no"` | Save as Draft. yes to save the post as a draft that is not published. Default no. One of `"no"`, `"yes"`. |
| `imageUrls` | array | no |  | Image URLs. Public http(s) URLs of images to attach. |
| `linkUrl` | string | no |  | Link URL. A link to share. On Facebook, LinkedIn, Threads, Bluesky and Substack it becomes a link preview card when no images are attached; otherwise it is added to the end of the text. |
| `tagIds` | array | no |  | Tag IDs. Tags to file the post under, from List Tags. |
| `metadata` | JSON | no |  | Service Metadata. Service-specific settings keyed by service, as in the Buffer API, e.g. {"facebook":{"type":"post"}}, {"linkedin":{"firstComment":"..."}} or {"youtube":{"title":"...","categoryId":"22"}}. |
| `ideaId` | string | no |  | Idea ID. The idea this post comes from, from List Ideas. |

Output fields:

- `id`: Post ID
- `text`: Text
- `status`: Status
- `dueAt`: Scheduled For (datetime)
- `sentAt`: Sent At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `channelId`: Channel ID
- `channelService`: Service
- `isCustomScheduled`: Custom Scheduled (boolean)
- `shareMode`: Share Mode
- `schedulingType`: Scheduling Type
- `sharedNow`: Shared Now (boolean)
- `via`: Created Via
- `externalLink`: Published Link (url)
- `ideaId`: Idea ID
- `allowedActions`: Allowed Actions
- `channel`: Channel
- `channel.id`: Channel ID
- `channel.name`: Name
- `channel.displayName`: Display Name
- `channel.service`: Service
- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `tags[].color`: Color
- `error`: Publishing Error
- `error.message`: Message
- `error.rawError`: Raw Error
- `error.supportUrl`: Support URL (url)
- `assets`: Media
- `assets[].id`: Asset ID
- `assets[].type`: Type
- `assets[].mimeType`: MIME Type
- `assets[].source`: Source URL (url)
- `assets[].thumbnail`: Thumbnail (image)
- `author`: Author
- `author.id`: Author ID
- `author.name`: Name
- `metadata`: Service Settings
- `metadata.__typename`: Settings Type
- `metadata.linkAttachment`: Link Preview Card
- `metadata.linkAttachment.url`: Link URL (url)
- `metadata.linkAttachment.title`: Card Title
- `metadata.linkAttachment.text`: Card Text
- `metadata.linkAttachment.thumbnail`: Card Image (image)
- `metadata.title`: YouTube Title
- `metadata.privacy`: YouTube Privacy
- `metadata.category`: YouTube Category
- `metadata.category.categoryId`: Category ID
- `metadata.category.title`: Category Name

### `edit_post`

**Edit a Post.** Changes an existing Buffer post (Post ID from List Posts; check its allowedActions has updatePost). Give only what should change; empty fields keep their current value. Buffer checks the edited post as a whole, so this action first reads the post and resends its current text (and its media when it has no text) and, on YouTube, its stored title, category and other YouTube settings, which lets a time-only or text-only edit pass. Fields you give win. Scheduled For (future ISO 8601 with a timezone) moves the post to that time. Share Mode reschedules the post even when unchanged, so give it only to move the post; shareNow publishes immediately. Image URLs replace all media; Clear Media = yes removes it. Service Metadata: a youtube object is merged over the stored YouTube settings; any other service object replaces the stored one, so include its required members (facebook type, instagram type and shouldShareToFeed). Link cards and other settings you leave out are kept. Save as Draft = yes moves the post back to drafts. Returns the saved post. Repeating an edit with a Share Mode moves the post again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The post to change, from List Posts or Create a Post. |
| `text` | string | no |  | Text. New body text. Leave empty to keep the current text. |
| `dueAt` | string | no |  | Scheduled For. New future publishing time, ISO 8601 with a timezone, e.g. 2026-12-01T09:00:00Z. Implies Share Mode customScheduled. |
| `mode` | string | no |  | Share Mode. Leave empty to keep the post where it is. addToQueue, shareNext, customScheduled (needs Scheduled For) or shareNow (publishes immediately). One of `"addToQueue"`, `"shareNext"`, `"customScheduled"`, `"shareNow"`. |
| `schedulingType` | string | no |  | Scheduling Type. Leave empty to keep it. automatic or notification. One of `"automatic"`, `"notification"`. |
| `imageUrls` | array | no |  | Image URLs. Replaces all media on the post with these images. Leave empty to keep the current media. |
| `clearMedia` | string | no | `"no"` | Clear Media. yes to remove all media from the post. Default no. One of `"no"`, `"yes"`. |
| `tagIds` | array | no |  | Tag IDs. Replaces the post tags with these (IDs from List Tags). Leave empty to keep the tags. |
| `metadata` | JSON | no |  | Service Metadata. Service-specific settings keyed by service, e.g. {"linkedin":{"firstComment":"..."}} or {"youtube":{"title":"..."}}. A youtube object is merged over the stored YouTube settings; any other service object replaces the stored one. |
| `saveToDraft` | string | no | `"no"` | Save as Draft. yes to move the post back to drafts. Default no (keep its status). One of `"no"`, `"yes"`. |

Output fields:

- `id`: Post ID
- `text`: Text
- `status`: Status
- `dueAt`: Scheduled For (datetime)
- `sentAt`: Sent At (datetime)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `channelId`: Channel ID
- `channelService`: Service
- `isCustomScheduled`: Custom Scheduled (boolean)
- `shareMode`: Share Mode
- `schedulingType`: Scheduling Type
- `sharedNow`: Shared Now (boolean)
- `via`: Created Via
- `externalLink`: Published Link (url)
- `ideaId`: Idea ID
- `allowedActions`: Allowed Actions
- `channel`: Channel
- `channel.id`: Channel ID
- `channel.name`: Name
- `channel.displayName`: Display Name
- `channel.service`: Service
- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `tags[].color`: Color
- `error`: Publishing Error
- `error.message`: Message
- `error.rawError`: Raw Error
- `error.supportUrl`: Support URL (url)
- `assets`: Media
- `assets[].id`: Asset ID
- `assets[].type`: Type
- `assets[].mimeType`: MIME Type
- `assets[].source`: Source URL (url)
- `assets[].thumbnail`: Thumbnail (image)
- `author`: Author
- `author.id`: Author ID
- `author.name`: Name
- `metadata`: Service Settings
- `metadata.__typename`: Settings Type
- `metadata.linkAttachment`: Link Preview Card
- `metadata.linkAttachment.url`: Link URL (url)
- `metadata.linkAttachment.title`: Card Title
- `metadata.linkAttachment.text`: Card Text
- `metadata.linkAttachment.thumbnail`: Card Image (image)
- `metadata.title`: YouTube Title
- `metadata.privacy`: YouTube Privacy
- `metadata.category`: YouTube Category
- `metadata.category.categoryId`: Category ID
- `metadata.category.title`: Category Name

### `delete_post`

**Delete a Post.** Deletes one Buffer post for good (Post ID from List Posts); it cannot be undone. Check first that the post's allowedActions includes deletePost. A second call for the same ID fails with Document not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. The post to delete, from List Posts. |

Output fields:

- `id`: Deleted Post ID
- `deleted`: Deleted (boolean)

### `list_ideas`

**List Ideas.** Lists saved ideas (content concepts not yet tied to a channel) in one Buffer organization, with title, text, media, tags, target services, target date and board column. Filter by Group IDs from List Idea Groups, by grouped/ungrouped, or by Tag IDs. Returns one page; when hasNextPage is true, call again with nextCursor and the same filters. createdAt and updatedAt are Unix seconds. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |
| `groupIds` | array | no |  | Group IDs. Only ideas in these board columns (IDs from List Idea Groups). Do not combine with Board Column. |
| `membership` | string | no |  | Board Column. grouped: only ideas in a column. ungrouped: only ideas outside every column. Leave empty for all. Do not combine with Group IDs. One of `"grouped"`, `"ungrouped"`. |
| `tagIds` | array | no |  | Tag IDs. Only ideas carrying any of these tags (IDs from List Tags). |
| `includeUntagged` | string | no | `"no"` | Include Untagged. With Tag IDs: yes to also return ideas that have no tags. Default no. One of `"no"`, `"yes"`. |
| `limit` | number | no | `20` | Limit. How many items to return in this page, 1 to 100. Default 20. |
| `cursor` | string | no |  | Cursor. Leave empty for the first page. To get the next page, pass nextCursor from the previous call with the same filters. |

Output fields:

- `ideas`: Ideas
- `ideas[].id`: Idea ID
- `ideas[].organizationId`: Organization ID
- `ideas[].groupId`: Group ID
- `ideas[].position`: Position (number)
- `ideas[].createdAt`: Created At (Unix seconds) (number)
- `ideas[].updatedAt`: Updated At (Unix seconds) (number)
- `ideas[].content`: Content
- `ideas[].content.title`: Title
- `ideas[].content.text`: Text
- `ideas[].content.aiAssisted`: AI Assisted (boolean)
- `ideas[].content.date`: Target Date (datetime)
- `ideas[].content.services`: Target Services
- `ideas[].content.media`: Media
- `ideas[].content.media[].id`: Media ID
- `ideas[].content.media[].url`: URL (url)
- `ideas[].content.media[].type`: Type
- `ideas[].content.media[].alt`: Alt Text
- `ideas[].content.media[].thumbnailUrl`: Thumbnail (image)
- `ideas[].content.tags`: Tags
- `ideas[].content.tags[].id`: Tag ID
- `ideas[].content.tags[].name`: Name
- `ideas[].content.tags[].color`: Color
- `nextCursor`: Next Cursor
- `hasNextPage`: Has Next Page (boolean)

### `list_idea_groups`

**List Idea Groups.** Lists the columns (groups) of an organization's Ideas board, such as To Do, In Progress and Done, with their Group IDs. Use a Group ID to filter List Ideas or to place a new idea with Create Idea. Returns all groups in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |

Output fields:

- `groups`: Idea Groups
- `groups[].id`: Group ID
- `groups[].name`: Name
- `groups[].isLocked`: Locked (boolean)

### `get_post_metrics`

**Get Post Metrics.** Adds up analytics across the posts of one Buffer organization published in a date range (at most 365 days; on the Free plan the start must be within the last 31 days), optionally limited to channels or tags. Always returns postCount, reactions and comments; reach, impressions, engagement rate and others appear only when every included channel supports them. Metrics refresh about once a day; metricsUpdatedAt is empty when no post matched. For one post's numbers use Get a Post with Include Metrics. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |
| `startDateTime` | string | yes |  | From. Start of the window, inclusive, ISO 8601 with a timezone, e.g. 2026-10-01T00:00:00Z. |
| `endDateTime` | string | yes |  | To. End of the window, inclusive, ISO 8601 with a timezone. |
| `channelIds` | array | no |  | Channel IDs. Only these channels (IDs from List Channels). Leave empty for every channel with insights. |
| `tagIds` | array | no |  | Tag IDs. Only posts carrying any of these tags (IDs from List Tags). |

Output fields:

- `metrics`: Metrics
- `metrics[].type`: Metric Type
- `metrics[].name`: Name
- `metrics[].description`: Description
- `metrics[].unit`: Unit
- `metrics[].value`: Value (number)
- `metricsUpdatedAt`: Metrics Updated At (datetime)

### `list_tags`

**List Tags.** Lists the tags of one Buffer organization, sorted by name, with their Tag IDs. Use the IDs to file posts with Create a Post or Edit a Post, or to filter List Posts, List Ideas and Get Post Metrics. Returns one page; when hasNextPage is true, call again with nextCursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. The organization ID from List Organizations. |
| `limit` | number | no | `20` | Limit. How many items to return in this page, 1 to 100. Default 20. |
| `cursor` | string | no |  | Cursor. Leave empty for the first page. To get the next page, pass nextCursor from the previous call with the same filters. |

Output fields:

- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `tags[].color`: Color
- `tags[].colorName`: Color Name
- `tags[].isLocked`: Locked (boolean)
- `totalCount`: Total Tags (number)
- `nextCursor`: Next Cursor
- `hasNextPage`: Has Next Page (boolean)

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body
- `response.status`: Error Status Code (number)
- `response.body`: Error Response Body
- `request.body`: Request Body
