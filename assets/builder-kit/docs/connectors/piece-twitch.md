# Twitch

Twitch is the world's leading live streaming platform for gamers and the things we love!

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-twitch'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> To get your credentials, follow these steps:
>
> 1. **Register Your App**
> - Go to [Twitch Developer Console](https://dev.twitch.tv/console)
> - Log in with your Twitch account (or create one if needed)
> - Enable [Two-Factor Authentication](https://www.twitch.tv/settings/security) on your account
> - Navigate to the Applications tab and click "Register Your Application"
> - Set your application name (must be unique)
> - Add an OAuth Redirect URL
> - Select a category for your application
> - Select the Client Type as "Confidential"
> - Click Create
>
> 2. **Get Your Credentials**
> - Go to Applications tab and click "Manage" on your app
> - Copy your **Client ID** (public, can be shared)
> - Click "New Secret" to generate a **Client Secret** (keep this confidential)
>
> For more details, visit the [Twitch Authentication Documentation](https://dev.twitch.tv/docs/authentication/register-app/)

## Actions

### `get_users`

**Get Users.** Look up Twitch user profiles by login name and/or numeric user ID (up to 100 combined). Leave both lists empty to return the profile of the connected account. Use it to turn a username or channel URL into the user ID that other Twitch actions need (broadcaster_id, user_id). Returns users[] with id, login, display_name, type, broadcaster_type, description, profile_image_url, offline_image_url and created_at. Unknown names are silently omitted by Twitch. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `logins` | array | no |  | Usernames or Channel URLs. For example loltyler1 or https://twitch.tv/faker. |
| `ids` | array | no |  | User IDs. Numeric Twitch user IDs. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].login`: Login
- `users[].display_name`: Display Name
- `users[].type`: Type
- `users[].broadcaster_type`: Broadcaster Type
- `users[].description`: Description
- `users[].profile_image_url`: Profile Image URL (image)
- `users[].offline_image_url`: Offline Image URL (image)
- `users[].created_at`: Created At (datetime)

### `get_live_streams`

**Get Live Streams.** List Twitch streams that are currently live, sorted by viewer count. Filter by streamer usernames (up to 100), a category/game ID (from Search Categories) and/or a language code such as en. With no filters it returns the most-watched live streams on Twitch. Offline streamers are simply absent from the result. Returns streams[] (id, user_id, user_login, user_name, game_id, game_name, title, viewer_count, started_at, language, thumbnail_url, tags, is_mature), count, and next_cursor (null when there are no more results). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_logins` | array | no |  | Streamer Usernames or URLs. |
| `game_id` | string | no |  | Category ID. Use Search Categories to find the ID. |
| `language` | string | no |  | Language. Two-letter ISO 639-1 code, for example en. |
| `limit` | number | no | `20` | Limit. Maximum number of streams to return (1-1000). |

Output fields:

- `streams`: Streams
- `streams[].id`: Stream ID
- `streams[].user_id`: Streamer ID
- `streams[].user_login`: Streamer Login
- `streams[].user_name`: Streamer Name
- `streams[].game_id`: Category ID
- `streams[].game_name`: Category Name
- `streams[].type`: Type
- `streams[].title`: Title
- `streams[].viewer_count`: Viewer Count (number)
- `streams[].started_at`: Started At (datetime)
- `streams[].language`: Language
- `streams[].thumbnail_url`: Thumbnail URL Template
- `streams[].tags`: Tags
- `streams[].is_mature`: Is Mature (boolean)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `search_channels`

**Search Channels.** Search Twitch channels whose name or description matches a query. Set live_only to "yes" to return only channels that are live now. Returns channels[] with id (the broadcaster ID), broadcaster_login, display_name, broadcaster_language, game_id, game_name, title, is_live, started_at (empty when offline), tags and thumbnail_url, plus count and next_cursor. Twitch stops paginating search results after a few pages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. |
| `live_only` | string | no | `"no"` | Live Channels Only. One of `"yes"`, `"no"`. |
| `limit` | number | no | `20` | Limit. Maximum number of channels to return (1-1000). |

Output fields:

- `channels`: Channels
- `channels[].id`: Broadcaster ID
- `channels[].broadcaster_login`: Login
- `channels[].display_name`: Display Name
- `channels[].broadcaster_language`: Language
- `channels[].game_id`: Category ID
- `channels[].game_name`: Category Name
- `channels[].title`: Title
- `channels[].is_live`: Is Live (boolean)
- `channels[].started_at`: Started At (empty when offline)
- `channels[].tags`: Tags
- `channels[].thumbnail_url`: Thumbnail URL (image)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `search_categories`

**Search Categories.** Search Twitch categories (games) whose name matches a query. Use it to find the category ID that Get Live Streams, Get Clips and Update Channel Info take as game_id. Returns categories[] with id, name and box_art_url, plus count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. |
| `limit` | number | no | `20` | Limit. Maximum number of categories to return (1-1000). |

Output fields:

- `categories`: Categories
- `categories[].id`: Category ID
- `categories[].name`: Name
- `categories[].box_art_url`: Box Art URL (image)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_channel_info`

**Get Channel Info.** Get channel settings for up to 100 Twitch broadcaster IDs (numeric user IDs from Get Users or Search Channels). Leave the list empty to read the connected account's own channel. Returns channels[] with broadcaster_id, broadcaster_login, broadcaster_name, broadcaster_language, game_id, game_name, title, delay, tags, content_classification_labels and is_branded_content. Works whether or not the channel is live. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_ids` | array | no |  | Broadcaster IDs. Numeric Twitch user IDs. Leave empty for your own channel. |

Output fields:

- `channels`: Channels
- `channels[].broadcaster_id`: Broadcaster ID
- `channels[].broadcaster_login`: Login
- `channels[].broadcaster_name`: Name
- `channels[].broadcaster_language`: Language
- `channels[].game_id`: Category ID
- `channels[].game_name`: Category Name
- `channels[].title`: Title
- `channels[].delay`: Delay (seconds) (number)
- `channels[].tags`: Tags
- `channels[].content_classification_labels`: Content Classification Labels
- `channels[].is_branded_content`: Is Branded Content (boolean)

### `get_videos`

**Get Videos.** List Twitch videos. Give exactly one of: user_id (a broadcaster's numeric ID) or video_ids (up to 100 IDs). type filters by all, archive (past broadcasts), highlight or upload; sort is time, trending or views. Returns videos[] with id, stream_id, user_id, user_login, user_name, title, description, created_at, published_at, url, thumbnail_url, viewable, view_count, language, type, duration (for example 3h8m33s) and muted_segments (offset/duration in seconds, or null); thumbnail_url is a size template with %{width}x%{height} placeholders, plus count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | no |  | User ID. Numeric Twitch user ID. Use Get Users to find it. |
| `video_ids` | array | no |  | Video IDs. |
| `type` | string | no | `"all"` | Type. One of `"all"`, `"archive"`, `"highlight"`, `"upload"`. |
| `sort` | string | no | `"time"` | Sort. One of `"time"`, `"trending"`, `"views"`. |
| `limit` | number | no | `20` | Limit. Maximum number of videos to return (1-1000). Ignored when Video IDs are given. |

Output fields:

- `videos`: Videos
- `videos[].id`: Video ID
- `videos[].stream_id`: Stream ID
- `videos[].user_id`: User ID
- `videos[].user_login`: User Login
- `videos[].user_name`: User Name
- `videos[].title`: Title
- `videos[].description`: Description
- `videos[].created_at`: Created At (datetime)
- `videos[].published_at`: Published At (datetime)
- `videos[].url`: URL (url)
- `videos[].thumbnail_url`: Thumbnail URL Template
- `videos[].viewable`: Viewable
- `videos[].view_count`: View Count (number)
- `videos[].language`: Language
- `videos[].type`: Type
- `videos[].duration`: Duration
- `videos[].muted_segments`: Muted Segments
- `videos[].muted_segments[].offset`: Offset (seconds) (number)
- `videos[].muted_segments[].duration`: Duration (seconds) (number)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_clips`

**Get Clips.** List Twitch clips. Give exactly one of: broadcaster_id (numeric user ID), game_id (category ID) or clip_ids (up to 100). Optionally restrict to clips created between started_at and ended_at (ISO 8601; Twitch defaults the end to one week after the start). Returns clips[] with id, url, embed_url, broadcaster_id, broadcaster_name, creator_id, creator_name, video_id, game_id, language, title, view_count, created_at, thumbnail_url, duration (seconds), vod_offset and is_featured, plus count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID. Use Get Users to find it. |
| `game_id` | string | no |  | Category ID. |
| `clip_ids` | array | no |  | Clip IDs. |
| `started_at` | ISO date-time string | no |  | Created After. |
| `ended_at` | ISO date-time string | no |  | Created Before. |
| `limit` | number | no | `20` | Limit. Maximum number of clips to return (1-1000). Ignored when Clip IDs are given. |

Output fields:

- `clips`: Clips
- `clips[].id`: Clip ID
- `clips[].url`: URL (url)
- `clips[].embed_url`: Embed URL (url)
- `clips[].broadcaster_id`: Broadcaster ID
- `clips[].broadcaster_name`: Broadcaster Name
- `clips[].creator_id`: Creator ID
- `clips[].creator_name`: Creator Name
- `clips[].video_id`: Video ID
- `clips[].game_id`: Category ID
- `clips[].language`: Language
- `clips[].title`: Title
- `clips[].view_count`: View Count (number)
- `clips[].created_at`: Created At (datetime)
- `clips[].thumbnail_url`: Thumbnail URL (image)
- `clips[].duration`: Duration (seconds) (number)
- `clips[].vod_offset`: VOD Offset (seconds) (number)
- `clips[].is_featured`: Is Featured (boolean)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `update_channel_info`

**Update Channel Info.** Update the connected account's own Twitch channel (requires the channel:manage:broadcast scope). Only fields you provide are changed; omitted fields keep their current value. title is the stream title, game_id a category ID from Search Categories (use "0" to clear the category), broadcaster_language an ISO 639-1 code, delay seconds of stream delay (Partners only), tags up to 10 tags of max 25 characters without spaces; set clear_tags to remove all tags. Returns success, broadcaster_id and updated_fields. Repeating the call with the same values leaves the channel unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Title. |
| `game_id` | string | no |  | Category ID. Use Search Categories to find the ID. Use 0 to clear the category. |
| `broadcaster_language` | string | no |  | Language. Two-letter ISO 639-1 code, for example en, or "other". |
| `delay` | number | no |  | Delay (seconds). Stream delay, max 900. Only available to Partners. |
| `tags` | array | no |  | Tags. Up to 10 tags, max 25 characters each, no spaces. Replaces all current tags. |
| `clear_tags` | boolean | no | `false` | Clear Tags. Remove all tags from the channel. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `updated_fields`: Updated Fields

### `send_chat_message`

**Send Chat Message.** Post a chat message (max 500 characters) as the connected Twitch account into a channel's chat. broadcaster_id is the numeric ID of the channel (from Get Users); leave empty to post in your own channel. Optionally reply to a message with reply_parent_message_id. Fails if Twitch drops the message (for example AutoMod, banned or followers-only). Returns message_id and is_sent. Not idempotent: each call posts a new message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric ID of the channel to post in. Leave empty for your own channel. |
| `message` | string | yes |  | Message. Up to 500 characters. |
| `reply_parent_message_id` | string | no |  | Reply To Message ID. |

Output fields:

- `message_id`: Message ID
- `is_sent`: Is Sent (boolean)
- `broadcaster_id`: Broadcaster ID

### `send_announcement`

**Send Announcement.** Post a highlighted announcement (max 500 characters) into a Twitch channel's chat as the connected account, which must be the broadcaster or a moderator of that channel. broadcaster_id is the numeric channel ID (from Get Users); leave empty for your own channel. color is primary (channel accent), blue, green, orange or purple. Returns success, broadcaster_id and moderator_id. Not idempotent: each call posts a new announcement. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric ID of the channel. Leave empty for your own channel. |
| `message` | string | yes |  | Message. Up to 500 characters. |
| `color` | string | no | `"primary"` | Color. One of `"primary"`, `"blue"`, `"green"`, `"orange"`, `"purple"`. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID

### `get_games`

**Get Categories.** Look up Twitch categories (games) by category ID, exact name or IGDB ID (up to 100 values combined). Names must match exactly; use Search Categories for fuzzy matching. Returns games[] with id, name, box_art_url (a {width}x{height} template) and igdb_id. Unknown values are silently omitted. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `ids` | array | no |  | Category IDs. |
| `names` | array | no |  | Exact Names. |
| `igdb_ids` | array | no |  | IGDB IDs. |

Output fields:

- `games`: Categories
- `games[].id`: Category ID
- `games[].name`: Name
- `games[].box_art_url`: Box Art URL Template
- `games[].igdb_id`: IGDB ID

### `get_top_games`

**Get Top Categories.** List Twitch categories (games) ordered by current viewer count, most watched first. Returns games[] with id, name, box_art_url (a {width}x{height} template) and igdb_id, plus count and next_cursor (null when there are no more). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `games`: Categories
- `games[].id`: Category ID
- `games[].name`: Name
- `games[].box_art_url`: Box Art URL Template
- `games[].igdb_id`: IGDB ID
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_channel_schedule`

**Get Channel Schedule.** Get the streaming schedule of a Twitch channel (default: the connected account). Optionally start from start_time (ISO 8601). Returns broadcaster_id, broadcaster_login, broadcaster_name, vacation ({start_time,end_time} or null), segments[] (id, start_time, end_time, title, canceled_until, category {id,name}, is_recurring), count and next_cursor. A channel without a schedule returns an empty segments list instead of an error. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `start_time` | ISO date-time string | no |  | Start From. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-250). |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `broadcaster_login`: Broadcaster Login
- `broadcaster_name`: Broadcaster Name
- `vacation`: Vacation
- `vacation.start_time`: Start Time (datetime)
- `vacation.end_time`: End Time (datetime)
- `segments`: Segments
- `segments[].id`: Segment ID
- `segments[].start_time`: Start Time (datetime)
- `segments[].end_time`: End Time (datetime)
- `segments[].title`: Title
- `segments[].canceled_until`: Canceled Until (datetime)
- `segments[].category`: Category
- `segments[].category.id`: Category ID
- `segments[].category.name`: Category Name
- `segments[].is_recurring`: Is Recurring (boolean)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_channel_emotes`

**Get Channel Emotes.** List the custom emotes (subscriber, follower and Bits tier emotes) of a Twitch channel (default: the connected account). Channels that are not affiliate or partner return an empty list. Returns emotes[] with id, name, images {url_1x,url_2x,url_4x}, tier, emote_type, emote_set_id, format, scale and theme_mode, plus template (the URL template for other sizes/formats). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `emotes`: Emotes
- `emotes[].id`: Emote ID
- `emotes[].name`: Name
- `emotes[].images`: Images
- `emotes[].images.url_1x`: Image 1x (image)
- `emotes[].images.url_2x`: Image 2x (image)
- `emotes[].images.url_4x`: Image 4x (image)
- `emotes[].tier`: Tier
- `emotes[].emote_type`: Emote Type
- `emotes[].emote_set_id`: Emote Set ID
- `emotes[].format`: Formats
- `emotes[].scale`: Scales
- `emotes[].theme_mode`: Theme Modes
- `template`: URL Template

### `get_global_emotes`

**Get Global Emotes.** List Twitch global emotes, which every user can use in any chat. Returns emotes[] with id, name, images {url_1x,url_2x,url_4x}, format, scale and theme_mode, plus template (the URL template for other sizes/formats). Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `emotes`: Emotes
- `emotes[].id`: Emote ID
- `emotes[].name`: Name
- `emotes[].images`: Images
- `emotes[].images.url_1x`: Image 1x (image)
- `emotes[].images.url_2x`: Image 2x (image)
- `emotes[].images.url_4x`: Image 4x (image)
- `emotes[].format`: Formats
- `emotes[].scale`: Scales
- `emotes[].theme_mode`: Theme Modes
- `template`: URL Template

### `get_channel_chat_badges`

**Get Channel Chat Badges.** List the custom chat badges (subscriber and Bits badges) of a Twitch channel (default: the connected account). Returns badges[] where each item is a badge set with set_id and versions[] (id, title, description, image_url_1x/2x/4x, click_action, click_url). Channels without custom badges return an empty list. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `badges`: Badge Sets
- `badges[].set_id`: Set ID
- `badges[].versions`: Versions
- `badges[].versions[].id`: Version ID
- `badges[].versions[].title`: Title
- `badges[].versions[].description`: Description
- `badges[].versions[].image_url_1x`: Image 1x (image)
- `badges[].versions[].image_url_2x`: Image 2x (image)
- `badges[].versions[].image_url_4x`: Image 4x (image)
- `badges[].versions[].click_action`: Click Action
- `badges[].versions[].click_url`: Click URL (url)

### `get_global_chat_badges`

**Get Global Chat Badges.** List Twitch global chat badges (staff, moderator, VIP, prime and so on). Returns badges[] where each item is a badge set with set_id and versions[] (id, title, description, image_url_1x/2x/4x, click_action, click_url). Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `badges`: Badge Sets
- `badges[].set_id`: Set ID
- `badges[].versions`: Versions
- `badges[].versions[].id`: Version ID
- `badges[].versions[].title`: Title
- `badges[].versions[].description`: Description
- `badges[].versions[].image_url_1x`: Image 1x (image)
- `badges[].versions[].image_url_2x`: Image 2x (image)
- `badges[].versions[].image_url_4x`: Image 4x (image)
- `badges[].versions[].click_action`: Click Action
- `badges[].versions[].click_url`: Click URL (url)

### `get_channel_teams`

**Get Channel Teams.** List the Twitch teams a broadcaster is a member of (default: the connected account). Returns teams[] with id, team_name, team_display_name, info (HTML), thumbnail_url, banner, background_image_url, created_at and updated_at, plus broadcaster_id/login/name. A channel in no team returns an empty list. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `teams`: Teams
- `teams[].id`: Team ID
- `teams[].team_name`: Team Name
- `teams[].team_display_name`: Team Display Name
- `teams[].info`: Info (html)
- `teams[].thumbnail_url`: Thumbnail URL (image)
- `teams[].banner`: Banner URL (image)
- `teams[].background_image_url`: Background Image URL (image)
- `teams[].created_at`: Created At (datetime)
- `teams[].updated_at`: Updated At (datetime)
- `teams[].broadcaster_id`: Broadcaster ID
- `teams[].broadcaster_login`: Broadcaster Login
- `teams[].broadcaster_name`: Broadcaster Name

### `get_team`

**Get Team.** Get one Twitch team by its name (the URL slug, for example "staff") or its numeric ID; give exactly one. Returns the team (id, team_name, team_display_name, info, thumbnail_url, banner, background_image_url, created_at, updated_at) and users[] (user_id, user_login, user_name). Fails with Twitch's 404 when the team does not exist. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Team Name. The team slug, for example staff. |
| `id` | string | no |  | Team ID. |

Output fields:

- `id`: Team ID
- `team_name`: Team Name
- `team_display_name`: Team Display Name
- `info`: Info (html)
- `thumbnail_url`: Thumbnail URL (image)
- `banner`: Banner URL (image)
- `background_image_url`: Background Image URL (image)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `users`: Members
- `users[].user_id`: User ID
- `users[].user_login`: User Login
- `users[].user_name`: User Name

### `create_stream_marker`

**Create Stream Marker.** Add a marker (bookmark) at the current point of a live Twitch stream so it can be found later in the VOD. Requires channel:manage:broadcast; the channel (default: the connected account, or one it is editor of) must be live with VODs enabled and not a rerun. description is optional, max 140 characters. Returns id, created_at, description and position_seconds. Not idempotent: each call adds a marker. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | no |  | Channel User ID. Numeric ID of the live channel. Leave empty for your own channel. |
| `description` | string | no |  | Description. Up to 140 characters. |

Output fields:

- `id`: Marker ID
- `created_at`: Created At (datetime)
- `description`: Description
- `position_seconds`: Position (seconds) (number)

### `get_stream_markers`

**Get Stream Markers.** List stream markers. Give exactly one of user_id (a channel the connected account owns or edits; markers of its most recent VOD) or video_id (a VOD ID). Requires channel:manage:broadcast. limit caps the number of markers (1-1000). Returns markers[] with one entry per marker (id, created_at, description, position_seconds, url, video_id, user_id, user_login, user_name), plus count (number of markers returned) and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | no |  | Channel User ID. |
| `video_id` | string | no |  | Video ID. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `markers`: Markers
- `markers[].id`: Marker ID
- `markers[].created_at`: Created At (datetime)
- `markers[].description`: Description
- `markers[].position_seconds`: Position (seconds) (number)
- `markers[].url`: URL (url)
- `markers[].video_id`: Video ID
- `markers[].user_id`: User ID
- `markers[].user_login`: User Login
- `markers[].user_name`: User Name
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `create_clip`

**Create Clip.** Create a clip of the last seconds of a live Twitch stream. Requires clips:edit; the broadcaster (default: the connected account) must be live. Set has_delay to "yes" to add a short delay so the clip matches what viewers saw. Twitch processes the clip asynchronously and responds 202: returns id and edit_url; use Get Clips with the id after about 15 seconds to confirm it exists. Not idempotent: each call creates a clip. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `has_delay` | string | no |  | Add Delay. Add a short delay before capturing, to match what viewers saw. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Clip ID
- `edit_url`: Edit URL (url)

### `get_channel_followers`

**Get Channel Followers.** List followers of a Twitch channel (default: the connected account), newest first. Requires moderator:read:followers; the connected account must be the broadcaster or a moderator of the channel to see the list, otherwise only total is returned. Optionally pass user_id to check whether one user follows. Returns followers[] (user_id, user_login, user_name, followed_at), total (all followers), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `user_id` | string | no |  | User ID. Only return this user, to check whether they follow. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `followers`: Followers
- `followers[].user_id`: User ID
- `followers[].user_login`: User Login
- `followers[].user_name`: User Name
- `followers[].followed_at`: Followed At (datetime)
- `total`: Total Followers (number)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_followed_channels`

**Get Followed Channels.** List the Twitch channels the connected account follows, newest first. Requires user:read:follows. Optionally pass broadcaster_id to check whether the account follows that one channel. Returns channels[] (broadcaster_id, broadcaster_login, broadcaster_name, followed_at), total, count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Only return this channel, to check whether you follow it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `channels`: Channels
- `channels[].broadcaster_id`: Broadcaster ID
- `channels[].broadcaster_login`: Broadcaster Login
- `channels[].broadcaster_name`: Broadcaster Name
- `channels[].followed_at`: Followed At (datetime)
- `total`: Total (number)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_followed_streams`

**Get Followed Live Streams.** List the channels the connected account follows that are live right now, sorted by viewer count. Requires user:read:follows. Returns streams[] (id, user_id, user_login, user_name, game_id, game_name, type, title, viewer_count, started_at, language, thumbnail_url template, tags, is_mature), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `streams`: Streams
- `streams[].id`: Stream ID
- `streams[].user_id`: Streamer ID
- `streams[].user_login`: Streamer Login
- `streams[].user_name`: Streamer Name
- `streams[].game_id`: Category ID
- `streams[].game_name`: Category Name
- `streams[].type`: Type
- `streams[].title`: Title
- `streams[].viewer_count`: Viewer Count (number)
- `streams[].started_at`: Started At (datetime)
- `streams[].language`: Language
- `streams[].thumbnail_url`: Thumbnail URL Template
- `streams[].tags`: Tags
- `streams[].is_mature`: Is Mature (boolean)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_chatters`

**Get Chatters.** List users connected to a Twitch channel's chat (default: the connected account's channel). Requires moderator:read:chatters; the connected account acts as the moderator and must be the broadcaster or a moderator. The list can lag a few minutes. Returns chatters[] (user_id, user_login, user_name), total, count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-5000). |

Output fields:

- `chatters`: Chatters
- `chatters[].user_id`: User ID
- `chatters[].user_login`: User Login
- `chatters[].user_name`: User Name
- `total`: Total (number)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `ban_user`

**Ban User.** Permanently ban a user from a Twitch channel's chat (default channel: the connected account). Requires moderator:manage:banned_users; the connected account acts as the moderator and must have moderator rights. For a temporary ban use Timeout User. Fails with 400 if the user is already banned. Returns broadcaster_id, moderator_id, user_id, created_at and end_time (null for a ban). Undo with Unban User. This takes away the user's access or role; confirm with the user before calling it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the user. Use Get Users to find it. |
| `reason` | string | no |  | Reason. Up to 500 characters. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `end_time`: End Time (datetime)

### `timeout_user`

**Timeout User.** Time out a user in a Twitch channel's chat for duration seconds (1 to 1209600 = 14 days; default channel: the connected account). Requires moderator:manage:banned_users; the connected account acts as the moderator and must have moderator rights. Repeating replaces the current timeout; a permanently banned user cannot be timed out. Returns broadcaster_id, moderator_id, user_id, created_at and end_time. Not idempotent: end_time moves on each call. This takes away the user's access or role; confirm with the user before calling it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the user. Use Get Users to find it. |
| `duration` | number | yes |  | Duration (seconds). 1 to 1209600 (14 days). |
| `reason` | string | no |  | Reason. Up to 500 characters. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID
- `user_id`: User ID
- `created_at`: Created At (datetime)
- `end_time`: End Time (datetime)

### `unban_user`

**Unban User.** Remove a ban or an active timeout from a user in a Twitch channel's chat (default channel: the connected account). Requires moderator:manage:banned_users; the connected account acts as the moderator and must have moderator rights. Twitch answers 400 if the user is not banned, so a repeat call fails. Returns success, broadcaster_id, moderator_id and user_id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the banned user. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID
- `user_id`: User ID

### `get_banned_users`

**Get Banned Users.** List users banned or timed out in the connected account's own Twitch channel (Twitch only allows the broadcaster). Requires moderator:manage:banned_users. Optionally filter by up to 100 user_ids. Returns banned[] (user_id, user_login, user_name, expires_at (empty for permanent bans), created_at, reason, moderator_id, moderator_login, moderator_name), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_ids` | array | no |  | User IDs. Only return these users (up to 100). |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `banned`: Banned Users
- `banned[].user_id`: User ID
- `banned[].user_login`: User Login
- `banned[].user_name`: User Name
- `banned[].expires_at`: Expires At
- `banned[].created_at`: Created At (datetime)
- `banned[].reason`: Reason
- `banned[].moderator_id`: Moderator ID
- `banned[].moderator_login`: Moderator Login
- `banned[].moderator_name`: Moderator Name
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_moderators`

**Get Moderators.** List the moderators of the connected account's own Twitch channel (broadcaster only). Requires channel:manage:moderators. Optionally pass up to 100 user_ids to check whether those users are moderators. Returns moderators[] (user_id, user_login, user_name), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_ids` | array | no |  | User IDs. Only return these users (up to 100), to check their status. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `moderators`: Moderators
- `moderators[].user_id`: User ID
- `moderators[].user_login`: User Login
- `moderators[].user_name`: User Name
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_vips`

**Get VIPs.** List the VIPs of the connected account's own Twitch channel (broadcaster only). Requires channel:read:vips. Optionally pass up to 100 user_ids to check whether those users are VIPs. Returns vips[] (user_id, user_login, user_name), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_ids` | array | no |  | User IDs. Only return these users (up to 100), to check their status. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `vips`: VIPs
- `vips[].user_id`: User ID
- `vips[].user_login`: User Login
- `vips[].user_name`: User Name
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `add_moderator`

**Add Moderator.** Make a user a moderator of the connected account's own Twitch channel. Requires channel:manage:moderators. Twitch rejects users who are VIPs (422; remove the VIP first) and users who are already moderators (400), so a repeat call fails. Rate limit: 10 changes per 10 seconds. Returns success, broadcaster_id and user_id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the user. Use Get Users to find it. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `user_id`: User ID

### `remove_moderator`

**Remove Moderator.** Remove moderator status from a user in the connected account's own Twitch channel. Requires channel:manage:moderators. Twitch answers 400 if the user is not a moderator, so a repeat call fails. Returns success, broadcaster_id and user_id. This takes away the user's access or role; confirm with the user before calling it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the user. Use Get Users to find it. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `user_id`: User ID

### `get_chat_settings`

**Get Chat Settings.** Get the chat settings of a Twitch channel (default: the connected account): emote_mode, follower_mode with follower_mode_duration (minutes), slow_mode with slow_mode_wait_time (seconds), subscriber_mode, unique_chat_mode, and, only when the connected account is a moderator, non_moderator_chat_delay with its duration. Requires moderator:read:chat_settings for the delay fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID
- `emote_mode`: Emote-Only Mode (boolean)
- `follower_mode`: Follower-Only Mode (boolean)
- `follower_mode_duration`: Follower Mode Minimum Follow Time (minutes) (number)
- `slow_mode`: Slow Mode (boolean)
- `slow_mode_wait_time`: Slow Mode Wait (seconds) (number)
- `subscriber_mode`: Subscriber-Only Mode (boolean)
- `unique_chat_mode`: Unique Chat Mode (boolean)
- `non_moderator_chat_delay`: Non-Moderator Chat Delay (boolean)
- `non_moderator_chat_delay_duration`: Non-Moderator Chat Delay (seconds) (number)

### `update_chat_settings`

**Update Chat Settings.** Change chat settings of a Twitch channel (default: the connected account). Requires moderator:manage:chat_settings; the connected account acts as the moderator and must have moderator rights. Each mode is "yes" (on), "no" (off) or left empty (unchanged): emote_mode, follower_mode (+ follower_mode_duration 0-129600 minutes), slow_mode (+ slow_mode_wait_time 3-120 seconds), subscriber_mode, unique_chat_mode, non_moderator_chat_delay (+ duration 2, 4 or 6 seconds). Setting a duration also turns its mode on. Returns the full updated settings. Repeating the same call leaves chat unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `emote_mode` | string | no |  | Emote-Only Mode. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `follower_mode` | string | no |  | Follower-Only Mode. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `follower_mode_duration` | number | no |  | Follower Mode Minimum Follow Time (minutes). 0 to 129600. Turns follower-only mode on. |
| `slow_mode` | string | no |  | Slow Mode. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `slow_mode_wait_time` | number | no |  | Slow Mode Wait (seconds). 3 to 120. Turns slow mode on. |
| `subscriber_mode` | string | no |  | Subscriber-Only Mode. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `unique_chat_mode` | string | no |  | Unique Chat Mode. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `non_moderator_chat_delay` | string | no |  | Non-Moderator Chat Delay. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `non_moderator_chat_delay_duration` | string | no |  | Non-Moderator Chat Delay (seconds). Turns the chat delay on. One of `"2"`, `"4"`, `"6"`. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `moderator_id`: Moderator ID
- `emote_mode`: Emote-Only Mode (boolean)
- `follower_mode`: Follower-Only Mode (boolean)
- `follower_mode_duration`: Follower Mode Minimum Follow Time (minutes) (number)
- `slow_mode`: Slow Mode (boolean)
- `slow_mode_wait_time`: Slow Mode Wait (seconds) (number)
- `subscriber_mode`: Subscriber-Only Mode (boolean)
- `unique_chat_mode`: Unique Chat Mode (boolean)
- `non_moderator_chat_delay`: Non-Moderator Chat Delay (boolean)
- `non_moderator_chat_delay_duration`: Non-Moderator Chat Delay (seconds) (number)

### `get_shield_mode_status`

**Get Shield Mode Status.** Get the Shield Mode status of a Twitch channel (default: the connected account). Requires moderator:manage:shield_mode; the connected account acts as the moderator and must have moderator rights. Returns is_active, the moderator who last changed it (moderator_id, moderator_login, moderator_name) and last_activated_at (an empty string if Shield Mode was never activated; moderator fields are also empty then). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `is_active`: Is Active (boolean)
- `moderator_id`: Last Moderator ID
- `moderator_login`: Last Moderator Login
- `moderator_name`: Last Moderator Name
- `last_activated_at`: Last Activated At (empty if never activated)

### `update_shield_mode`

**Update Shield Mode.** Turn Shield Mode (Twitch's anti-harassment lockdown) on or off in a channel (default: the connected account). Requires moderator:manage:shield_mode; the connected account acts as the moderator and must have moderator rights. active is "yes" (on) or "no" (off). Returns is_active, moderator_id, moderator_login, moderator_name and last_activated_at. Repeating with the same value changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `active` | string | yes |  | Shield Mode. One of `"yes"`, `"no"`. |

Output fields:

- `is_active`: Is Active (boolean)
- `moderator_id`: Last Moderator ID
- `moderator_login`: Last Moderator Login
- `moderator_name`: Last Moderator Name
- `last_activated_at`: Last Activated At (empty if never activated)

### `delete_chat_message`

**Delete Chat Message.** Delete a single chat message by message_id in a Twitch channel (default: the connected account). Requires moderator:manage:chat_messages; the connected account acts as the moderator and must have moderator rights. The message must be under 6 hours old and not from the broadcaster or a moderator. To remove all messages use Clear Chat. Returns success, broadcaster_id and message_id. A repeat call fails with 404 once the message is gone. This action is irreversible: confirm with the user before calling it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `message_id` | string | yes |  | Message ID. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID
- `message_id`: Message ID

### `clear_chat`

**Clear Chat.** Remove every message from a Twitch channel's chat (default: the connected account) for all viewers. Requires moderator:manage:chat_messages; the connected account acts as the moderator and must have moderator rights. To delete one message use Delete Chat Message. Cannot be undone. Returns success and broadcaster_id. This action is irreversible: confirm with the user before calling it. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |

Output fields:

- `success`: Success (boolean)
- `broadcaster_id`: Broadcaster ID

### `warn_user`

**Warn User.** Warn a user in a Twitch channel's chat (default channel: the connected account); they must acknowledge it before they can chat again. Requires moderator:manage:warnings; the connected account acts as the moderator and must have moderator rights. reason is required, max 500 characters. Returns broadcaster_id, user_id, moderator_id and reason. Not idempotent: each call issues a new warning. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `user_id` | string | yes |  | User ID. Numeric Twitch ID of the user to warn. |
| `reason` | string | yes |  | Reason. Up to 500 characters. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `user_id`: User ID
- `moderator_id`: Moderator ID
- `reason`: Reason

### `get_polls`

**Get Polls.** List polls of the connected account's own Twitch channel (most recent first, Twitch keeps 90 days) or get up to 20 by ID. Requires channel:read:polls. Works on any channel; channels that are not Affiliate or Partner simply have no polls. Returns polls[] (id, title, choices[] with id/title/votes/channel_points_votes, channel_points_voting_enabled, channel_points_per_vote, status ACTIVE/COMPLETED/TERMINATED/ARCHIVED/MODERATED/INVALID, duration, started_at, ended_at), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `poll_ids` | array | no |  | Poll IDs. Up to 20 poll IDs. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-100). |

Output fields:

- `polls`: Polls
- `polls[].id`: Poll ID
- `polls[].broadcaster_id`: Broadcaster ID
- `polls[].broadcaster_login`: Broadcaster Login
- `polls[].broadcaster_name`: Broadcaster Name
- `polls[].title`: Title
- `polls[].choices`: Choices
- `polls[].choices[].id`: Choice ID
- `polls[].choices[].title`: Title
- `polls[].choices[].votes`: Votes (number)
- `polls[].choices[].channel_points_votes`: Channel Points Votes (number)
- `polls[].choices[].bits_votes`: Bits Votes (number)
- `polls[].channel_points_voting_enabled`: Channel Points Voting (boolean)
- `polls[].channel_points_per_vote`: Channel Points per Vote (number)
- `polls[].status`: Status
- `polls[].duration`: Duration (seconds) (number)
- `polls[].started_at`: Started At (datetime)
- `polls[].ended_at`: Ended At (datetime)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `get_predictions`

**Get Predictions.** List Channel Points predictions of the connected account's own Twitch channel (most recent first) or get up to 25 by ID. Requires channel:read:predictions. Works on any channel; channels without Channel Points simply have no predictions. Returns predictions[] (id, title, outcomes[] with id/title/users/channel_points/color/top_predictors, winning_outcome_id, prediction_window, status ACTIVE/LOCKED/RESOLVED/CANCELED, created_at, locked_at, ended_at), count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prediction_ids` | array | no |  | Prediction IDs. Up to 25 prediction IDs. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-100). |

Output fields:

- `predictions`: Predictions
- `predictions[].id`: Prediction ID
- `predictions[].broadcaster_id`: Broadcaster ID
- `predictions[].broadcaster_login`: Broadcaster Login
- `predictions[].broadcaster_name`: Broadcaster Name
- `predictions[].title`: Title
- `predictions[].winning_outcome_id`: Winning Outcome ID
- `predictions[].outcomes`: Outcomes
- `predictions[].outcomes[].id`: Outcome ID
- `predictions[].outcomes[].title`: Title
- `predictions[].outcomes[].users`: Users (number)
- `predictions[].outcomes[].channel_points`: Channel Points (number)
- `predictions[].outcomes[].color`: Color
- `predictions[].outcomes[].top_predictors`: Top Predictors
- `predictions[].outcomes[].top_predictors[].user_id`: User ID
- `predictions[].outcomes[].top_predictors[].user_login`: User Login
- `predictions[].outcomes[].top_predictors[].user_name`: User Name
- `predictions[].outcomes[].top_predictors[].channel_points_used`: Points Used (number)
- `predictions[].outcomes[].top_predictors[].channel_points_won`: Points Won (number)
- `predictions[].prediction_window`: Prediction Window (seconds) (number)
- `predictions[].status`: Status
- `predictions[].created_at`: Created At (datetime)
- `predictions[].ended_at`: Ended At (datetime)
- `predictions[].locked_at`: Locked At (datetime)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `create_schedule_segment`

**Create Schedule Segment.** Add a scheduled broadcast to the connected account's own Twitch schedule. Requires channel:manage:schedule. start_time (ISO 8601) and timezone (IANA, for example America/New_York) are required; duration 30 to 1380 minutes (default 240); title max 140 characters; category_id from Search Categories. is_recurring "yes" repeats weekly; non-recurring segments need Affiliate or Partner. Returns the schedule with segments[] containing the new segment id. Not idempotent: each call adds a segment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `start_time` | ISO date-time string | yes |  | Start Time. |
| `timezone` | string | yes |  | Time Zone. IANA time zone, for example America/New_York. |
| `duration` | number | no | `240` | Duration (minutes). 30 to 1380. |
| `is_recurring` | string | yes | `"yes"` | Repeat Weekly. Non-recurring segments require Affiliate or Partner. One of `"yes"`, `"no"`. |
| `title` | string | no |  | Title. Up to 140 characters. |
| `category_id` | string | no |  | Category ID. Use Search Categories to find the ID. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `broadcaster_login`: Broadcaster Login
- `broadcaster_name`: Broadcaster Name
- `segments`: Segments
- `segments[].id`: Segment ID
- `segments[].start_time`: Start Time (datetime)
- `segments[].end_time`: End Time (datetime)
- `segments[].title`: Title
- `segments[].canceled_until`: Canceled Until (datetime)
- `segments[].category`: Category
- `segments[].category.id`: Category ID
- `segments[].category.name`: Category Name
- `segments[].is_recurring`: Is Recurring (boolean)

### `update_schedule_segment`

**Update Schedule Segment.** Update a segment of the connected account's own Twitch schedule by segment_id (from Get Channel Schedule). Requires channel:manage:schedule. Only the fields you provide change: start_time (+ timezone; changing the time needs Affiliate or Partner), duration 30-1380 minutes, title (max 140), category_id, is_canceled "yes"/"no". Editing a recurring segment changes the whole series. Returns the schedule with segments[]. Repeating the same update changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segment_id` | string | yes |  | Segment ID. |
| `start_time` | ISO date-time string | no |  | Start Time. |
| `timezone` | string | no |  | Time Zone. IANA time zone, for example America/New_York. |
| `duration` | number | no |  | Duration (minutes). 30 to 1380. |
| `title` | string | no |  | Title. Up to 140 characters. |
| `category_id` | string | no |  | Category ID. |
| `is_canceled` | string | no |  | Canceled. "yes" cancels this segment, "no" restores it. One of `"yes"`, `"no"`. |

Output fields:

- `broadcaster_id`: Broadcaster ID
- `broadcaster_login`: Broadcaster Login
- `broadcaster_name`: Broadcaster Name
- `segments`: Segments
- `segments[].id`: Segment ID
- `segments[].start_time`: Start Time (datetime)
- `segments[].end_time`: End Time (datetime)
- `segments[].title`: Title
- `segments[].canceled_until`: Canceled Until (datetime)
- `segments[].category`: Category
- `segments[].category.id`: Category ID
- `segments[].category.name`: Category Name
- `segments[].is_recurring`: Is Recurring (boolean)

### `delete_schedule_segment`

**Delete Schedule Segment.** Delete a segment from the connected account's own Twitch schedule by segment_id (from Get Channel Schedule). Requires channel:manage:schedule. Deleting a recurring segment removes the whole weekly series. Cannot be undone. Returns success and segment_id. This action is irreversible: confirm with the user before calling it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segment_id` | string | yes |  | Segment ID. |

Output fields:

- `success`: Success (boolean)
- `segment_id`: Segment ID

### `send_shoutout`

**Send Shoutout.** Send a Twitch shoutout for to_broadcaster_id in a channel's chat (default channel: the connected account). Requires moderator:manage:shoutouts; the connected account acts as the moderator and must have moderator rights. The channel must be live and the target live with viewers. Limits: one shoutout every 2 minutes, and the same target once per 60 minutes (429 otherwise). Returns success, from_broadcaster_id and to_broadcaster_id. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | no |  | Broadcaster ID. Numeric Twitch user ID of the channel. Leave empty for your own channel. |
| `to_broadcaster_id` | string | yes |  | Target Broadcaster ID. Numeric Twitch user ID of the channel to shout out. |

Output fields:

- `success`: Success (boolean)
- `from_broadcaster_id`: From Broadcaster ID
- `to_broadcaster_id`: To Broadcaster ID

### `get_broadcaster_subscriptions`

**Get Broadcaster Subscriptions.** List subscribers of the connected account's own Twitch channel, optionally only up to 100 user_ids (to check whether they subscribe). Requires channel:read:subscriptions. Channels that are not Affiliate or Partner have no subscribers and return an empty list. Returns subscriptions[] (user_id, user_login, user_name, tier 1000/2000/3000, plan_name, is_gift, gifter_id/login/name), total, count and next_cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_ids` | array | no |  | User IDs. Only return these users (up to 100). |
| `limit` | number | no | `20` | Limit. Maximum number of items to return (1-1000). |

Output fields:

- `subscriptions`: Subscriptions
- `subscriptions[].broadcaster_id`: Broadcaster ID
- `subscriptions[].broadcaster_login`: Broadcaster Login
- `subscriptions[].broadcaster_name`: Broadcaster Name
- `subscriptions[].user_id`: User ID
- `subscriptions[].user_login`: User Login
- `subscriptions[].user_name`: User Name
- `subscriptions[].tier`: Tier
- `subscriptions[].plan_name`: Plan Name
- `subscriptions[].is_gift`: Is Gift (boolean)
- `subscriptions[].gifter_id`: Gifter ID
- `subscriptions[].gifter_login`: Gifter Login
- `subscriptions[].gifter_name`: Gifter Name
- `total`: Total Subscribers (number)
- `count`: Count (number)
- `next_cursor`: Next Cursor

### `check_user_subscription`

**Check User Subscription.** Check whether the connected account is subscribed to a Twitch channel (broadcaster_id, numeric). Requires user:read:subscriptions. Returns subscribed (false when not subscribed, instead of an error) plus, when subscribed, tier (1000/2000/3000), is_gift and gifter_id/login/name, and the broadcaster_id/login/name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `broadcaster_id` | string | yes |  | Broadcaster ID. Numeric Twitch user ID of the channel. |

Output fields:

- `subscribed`: Subscribed (boolean)
- `broadcaster_id`: Broadcaster ID
- `broadcaster_login`: Broadcaster Login
- `broadcaster_name`: Broadcaster Name
- `tier`: Tier
- `is_gift`: Is Gift (boolean)
- `gifter_id`: Gifter ID
- `gifter_login`: Gifter Login
- `gifter_name`: Gifter Name

### `start_commercial`

**Start Commercial.** Start a commercial (ad break) on the connected account's own live Twitch channel. Requires channel:edit:commercial; the channel must be live (Twitch returns 400 otherwise). length is 1 to 180 seconds (Twitch may shorten it). Returns length (actual seconds), message and retry_after (seconds until the next commercial is allowed). Not idempotent: each call runs an ad break. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `length` | number | yes | `30` | Length (seconds). 1 to 180. |

Output fields:

- `length`: Length (seconds) (number)
- `message`: Message
- `retry_after`: Retry After (seconds) (number)

### `get_ad_schedule`

**Get Ad Schedule.** Get the ad schedule of the connected account's own Twitch channel. Requires channel:read:ads. Works on any channel, but only Affiliates and Partners have real ad data. Returns next_ad_at, last_ad_at and snooze_refresh_at as ISO 8601 strings, or null when there is none (Twitch sends 0), duration (seconds), preroll_free_time (seconds), snooze_count (snoozes left) and snooze_refresh_at. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `next_ad_at`: Next Ad At (empty if none) (datetime)
- `last_ad_at`: Last Ad At (empty if none) (datetime)
- `duration`: Duration (seconds) (number)
- `preroll_free_time`: Pre-roll Free Time (seconds) (number)
- `snooze_count`: Snoozes Left (number)
- `snooze_refresh_at`: Snooze Refresh At (empty if none) (datetime)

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
