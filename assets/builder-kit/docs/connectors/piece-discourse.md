# Discourse

Modern open source forum software

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-discourse'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect to your Discourse forum with an API key.
>
> 1. In Discourse go to **Admin → Advanced → API Keys** (`https://your-forum.example.com/admin/api/keys`) and click **New API Key**.
> 2. Choose **User Level: All Users** and **Scope: Global** (admin, moderation and webhook triggers need a global key created by an admin). A granular key works only for the endpoints you tick.
> 3. Copy the key, and enter the username the requests should act as (for example `system` or your admin username).

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `api_key` | string | yes |  | API Key. |
| `api_username` | string | yes |  | API Username. Username the API calls act as, for example system. |
| `website_url` | string | yes |  | Website URL. Base URL of your forum, for example https://forum.example.com or https://example.com/forum for a subfolder install. Must use https. |

## Actions

### `create_post`

**Create Post.** Add a reply post to an existing Discourse topic picked from a dropdown of recently active topics. Agents should use Reply to Topic, which takes the topic ID as text. Each call creates a new post, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raw` | string | yes |  | Post Content. Content of the post (Markdown) |
| `topic_id` | string | yes |  | Topic ID. Topic to post in. Lists the most recently active topics. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `topic_url`: Topic URL (url)

### `create_topic`

**Create Topic.** Start a new Discourse topic with a title and body, filed under a category picked from a dropdown. Agents should use Create Topic (AI), which takes the category ID as text and supports an external ID for safe retries. Each call creates a new topic. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Topic Title. Title of the Topic. |
| `raw` | string | yes |  | Topic Content. Content of the topic (Markdown) |
| `category` | string | no |  | Category ID. Category to post in, including subcategories. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `topic_url`: Topic URL (url)
- `already_existed`: Already Existed (boolean)

### `change_user_trust_level`

**Change User Trust Level.** Set a Discourse user to a trust level picked from a dropdown, by numeric user ID. Agents should use Set User Trust Level. Sets an absolute level, so repeating the call leaves the user unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric ID of the user. |
| `new_trust_level` | string | yes |  | New Trust Level. New trust level of the user. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `user_id`: User ID (number)
- `trust_level`: Trust Level (number)
- `username`: Username

### `add_users_to_group`

**Add Users to Group.** Add users by username to a Discourse group picked from a dropdown. Agents should use Add Group Members, which takes the group ID as text. Users who are already members or do not exist are reported as skipped, so retries are safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `group_id` | string | yes |  | Group Id. Group to add the users to. A value the product loads from the provider, such as an id; write the value itself. |
| `users` | array | yes |  | Users. Usernames to add to the group. |

Output fields:

- `group_id`: Group ID (number)
- `success`: Success (boolean)
- `usernames`: Usernames Changed
- `skipped_usernames`: Usernames Skipped
- `emails`: Emails Changed

### `send_private_message`

**Send Private Message.** Start a new private message conversation with one or more Discourse users (by username) and/or groups (by group name), with a title and Markdown body. Use to message members directly instead of posting publicly; to reply inside an existing message use Reply to Topic with its topic ID. Recipients get a notification and possibly an email. Each call starts a new conversation, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Message Title. Title for the PM. |
| `raw` | string | yes |  | Message Content. Content of the message (Markdown) |
| `target_recipients` | array | yes |  | Users. Usernames to send the PM to (one or more) |
| `target_groups` | array | no |  | Groups. Optional group names to also send the PM to. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `topic_url`: Topic URL (url)

### `activate_user`

**Activate User.** Activate a Discourse user account by numeric user ID, as if they had confirmed their email. Needs an admin key and should follow an explicit request. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `add_group_members`

**Add Group Members.** Add users (by username) to a Discourse group by numeric group ID (from List Groups). Needs group owner or admin rights. Users who are already members or do not exist come back in skipped_usernames, so retries are safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `group_id` | string | yes |  | Group ID. Numeric group ID. |
| `usernames` | array | yes |  | Usernames. |

Output fields:

- `group_id`: Group ID (number)
- `success`: Success (boolean)
- `usernames`: Usernames Changed
- `skipped_usernames`: Usernames Skipped
- `emails`: Emails Changed

### `admin_get_user`

**Admin Get User.** Get the admin view of a Discourse user by numeric user ID, including email, approval state, last IP and SSO external ID. Needs an admin key. The output contains personal data, so only use it when the task requires it. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `id`: User ID (number)
- `username`: Username
- `name`: Name
- `title`: Title
- `avatar_url`: Avatar (image)
- `trust_level`: Trust Level (number)
- `admin`: Admin (boolean)
- `moderator`: Moderator (boolean)
- `active`: Active (boolean)
- `staged`: Staged (boolean)
- `suspended_till`: Suspended Until (datetime)
- `silenced_till`: Silenced Until (datetime)
- `created_at`: Created At (datetime)
- `last_seen_at`: Last Seen At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `post_count`: Posts (number)
- `badge_count`: Badges (number)
- `location`: Location
- `website`: Website (url)
- `bio_raw`: Bio
- `email`: Email (email)
- `approved`: Approved (boolean)
- `ip_address`: IP Address
- `external_id`: SSO External ID

### `create_category`

**Create Category.** Create a new Discourse category, optionally as a subcategory of a parent category ID, with hex colors. Needs an admin key. Names must be unique, so a retry after success fails with a "name already taken" error rather than duplicating. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `color` | string | no |  | Color. Hex color without #, for example 0088CC. |
| `text_color` | string | no |  | Text Color. Hex color without #, for example FFFFFF. |
| `parent_category_id` | string | no |  | Parent Category ID. |

Output fields:

- `id`: Category ID (number)
- `name`: Name
- `slug`: Slug
- `url`: Category URL (url)
- `color`: Color
- `text_color`: Text Color
- `description`: Description
- `parent_category_id`: Parent Category ID (number)
- `topic_count`: Topics (number)
- `post_count`: Posts (number)
- `position`: Position (number)
- `read_restricted`: Restricted (boolean)

### `create_group`

**Create Group.** Create a Discourse group with a unique name (letters, numbers, dashes, underscores), optional full name, bio and visibility, and optional initial members. Needs an admin key. A retry after success fails with "name already taken" rather than duplicating. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Unique group name, no spaces. |
| `full_name` | string | no |  | Full Name. |
| `bio_raw` | string | no |  | Bio. |
| `visibility_level` | string | no |  | Visibility. One of `0`, `1`, `2`, `3`, `4`. |
| `usernames` | array | no |  | Initial Members. Optional usernames to add. |

Output fields:

- `id`: Group ID (number)
- `name`: Name
- `full_name`: Full Name
- `display_name`: Display Name
- `user_count`: Members (number)
- `automatic`: Automatic (boolean)
- `visibility_level`: Visibility Level (number)
- `mentionable_level`: Mentionable Level (number)
- `messageable_level`: Messageable Level (number)
- `title`: Title
- `bio_raw`: Bio
- `public_admission`: Anyone Can Join (boolean)
- `allow_membership_requests`: Allows Membership Requests (boolean)

### `create_invite`

**Create Invite.** Create a Discourse invite. With an Email and Skip Email off, Discourse sends a real invitation email to that address, so only do this for people who asked to be invited. Without an email it returns a shareable link usable Max Redemptions times. Can add the invitee to groups and open a topic. Each call creates a new invite. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. Optional. Leave empty for a shareable link. |
| `skip_email` | boolean | no | `false` | Skip Email. On to create the invite without sending an email. |
| `custom_message` | string | no |  | Custom Message. |
| `max_redemptions_allowed` | number | no |  | Max Redemptions. For link invites. Default 1. |
| `group_ids` | array | no |  | Group IDs. Numeric group IDs to add the invitee to. |
| `topic_id` | string | no |  | Topic ID. Optional topic to show after signup. |
| `expires_at` | ISO date-time string | no |  | Expires At. |

Output fields:

- `id`: Invite ID (number)
- `invite_key`: Invite Key
- `link`: Invite Link (url)
- `email`: Email (email)
- `domain`: Allowed Domain
- `emailed`: Email Sent (boolean)
- `max_redemptions_allowed`: Max Redemptions (number)
- `redemption_count`: Redemptions (number)
- `expires_at`: Expires At (datetime)
- `created_at`: Created At (datetime)

### `create_topic_ai`

**Create Topic (AI).** Start a new public Discourse topic with a title and Markdown body, optionally in a category (numeric ID from List Categories) and with tags. Pass an External ID to make retries safe: if a topic with that external ID exists it is returned with already_existed true instead of creating a duplicate. Without it each call creates a new topic. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. |
| `raw` | string | yes |  | Content. First post in Markdown. |
| `category_id` | string | no |  | Category ID. Optional numeric category ID. |
| `tags` | array | no |  | Tags. Optional tag names. Tagging must be enabled on the forum. |
| `external_id` | string | no |  | External ID. Optional unique ID from your system, prevents duplicates. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `topic_url`: Topic URL (url)
- `already_existed`: Already Existed (boolean)

### `create_user`

**Create User.** Create a Discourse user account with name, email, username and an initial password. Needs an admin key. Unless Active is on, Discourse sends an activation email to the address, so only use real addresses the person expects mail at. Usernames and emails are unique, so a retry fails with "already taken" instead of duplicating. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `email` | string | yes |  | Email. |
| `username` | string | yes |  | Username. |
| `password` | string | yes |  | Password. Initial password (Discourse rejects new accounts without one). At least the forum minimum length, usually 10 characters. |
| `active` | boolean | no | `false` | Active. On to activate the account immediately with no activation email. |
| `approved` | boolean | no | `false` | Approved. On to approve the account when the forum requires approval. |

Output fields:

- `success`: Success (boolean)
- `active`: Active (boolean)
- `user_id`: User ID (number)
- `message`: Message

### `deactivate_user`

**Deactivate User.** Deactivate a Discourse user account by numeric user ID so they cannot log in until they re-confirm their email or are activated again. Moderation action: needs an admin key and an explicit request. Reversible with Activate User; safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `delete_post`

**Delete Post.** Delete one Discourse post by numeric post ID. Deleting the first post of a topic deletes the topic. Only call when the user clearly asked to delete. A post that was already soft-deleted is reported with already_deleted true, so retries are safe; an unknown ID fails with a not found error. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. Numeric post ID. |

Output fields:

- `id`: ID (number)
- `deleted`: Deleted (boolean)
- `already_deleted`: Was Already Deleted (boolean)

### `delete_topic`

**Delete Topic.** Delete a Discourse topic and all its posts by numeric topic ID. Staff can still recover it from the forum UI, but it disappears for members immediately. Only call when the user clearly asked to delete. A topic that was already soft-deleted is reported with already_deleted true, so retries are safe; an unknown ID fails with a not found error. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |

Output fields:

- `id`: ID (number)
- `deleted`: Deleted (boolean)
- `already_deleted`: Was Already Deleted (boolean)

### `get_category`

**Get Category.** Get one Discourse category by numeric category ID: name, slug, colors, description, parent and counts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `category_id` | string | yes |  | Category ID. Numeric category ID. |

Output fields:

- `id`: Category ID (number)
- `name`: Name
- `slug`: Slug
- `url`: Category URL (url)
- `color`: Color
- `text_color`: Text Color
- `description`: Description
- `parent_category_id`: Parent Category ID (number)
- `topic_count`: Topics (number)
- `post_count`: Posts (number)
- `position`: Position (number)
- `read_restricted`: Restricted (boolean)

### `get_group`

**Get Group.** Get one Discourse group by its name (not the display name), including its numeric ID, member count and settings. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `group_name` | string | yes |  | Group Name. |

Output fields:

- `id`: Group ID (number)
- `name`: Name
- `full_name`: Full Name
- `display_name`: Display Name
- `user_count`: Members (number)
- `automatic`: Automatic (boolean)
- `visibility_level`: Visibility Level (number)
- `mentionable_level`: Mentionable Level (number)
- `messageable_level`: Messageable Level (number)
- `title`: Title
- `bio_raw`: Bio
- `public_admission`: Anyone Can Join (boolean)
- `allow_membership_requests`: Allows Membership Requests (boolean)

### `get_notifications`

**Get Notifications.** Get the notifications (mentions, replies, likes, messages) of the connection API Username, newest first, with Offset paging. Does not mark them read. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. |

Output fields:

- `items`: Notifications
- `items[].id`: Notification ID (number)
- `items[].notification_type`: Notification Type (number)
- `items[].read`: Read (boolean)
- `items[].high_priority`: High Priority (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].topic_id`: Topic ID (number)
- `items[].post_number`: Post Number (number)
- `items[].slug`: Topic Slug
- `items[].topic_title`: Topic Title
- `items[].display_username`: From Username
- `count`: Items Returned (number)
- `total`: Total Notifications (number)
- `offset`: Offset (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)

### `get_post_replies`

**Get Post Replies.** Get the posts that directly reply to one Discourse post, by numeric post ID. For the whole thread use Get Topic Posts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. Numeric post ID. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID (number)
- `items[].topic_id`: Topic ID (number)
- `items[].post_number`: Post Number (number)
- `items[].username`: Username
- `items[].name`: Author Name
- `items[].user_id`: User ID (number)
- `items[].raw`: Markdown
- `items[].cooked`: HTML (html)
- `items[].topic_slug`: Topic Slug
- `items[].topic_title`: Topic Title
- `items[].url`: Post URL (url)
- `items[].reply_to_post_number`: Reply To Post Number (number)
- `items[].reply_count`: Replies (number)
- `items[].like_count`: Likes (number)
- `items[].version`: Version (number)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].deleted_at`: Deleted At (datetime)
- `count`: Items Returned (number)
- `has_more`: Has More (boolean)

### `get_post`

**Get Post.** Get one Discourse post by numeric post ID (not the post number inside a topic), including its Markdown source and rendered HTML. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. Numeric post ID. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)

### `get_site_info`

**Get Site Info.** Get basic facts about the connected Discourse forum: title, description, logos, locale and whether login is required. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `title`: Title
- `description`: Description
- `logo_url`: Logo (image)
- `mobile_logo_url`: Mobile Logo (image)
- `default_locale`: Default Locale
- `login_required`: Login Required (boolean)
- `locale`: Locale
- `include_in_discourse_discover`: Listed In Discourse Discover (boolean)
- `url`: Forum URL (url)

### `get_topic_by_external_id`

**Get Topic by External ID.** Look up a Discourse topic by the External ID set when it was created (for example by Create Topic (AI)). Fails with a not-found error when no topic has that external ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `external_id` | string | yes |  | External ID. |

Output fields:

- `id`: Topic ID (number)
- `title`: Title
- `slug`: Slug
- `url`: Topic URL (url)
- `category_id`: Category ID (number)
- `tags`: Tags
- `posts_count`: Posts (number)
- `reply_count`: Replies (number)
- `views`: Views (number)
- `like_count`: Likes (number)
- `excerpt`: Excerpt
- `created_at`: Created At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `bumped_at`: Bumped At (datetime)
- `closed`: Closed (boolean)
- `archived`: Archived (boolean)
- `pinned`: Pinned (boolean)
- `visible`: Listed (boolean)
- `archetype`: Archetype
- `last_poster_username`: Last Poster Username
- `created_by_username`: Created By Username
- `participant_count`: Participants (number)
- `first_post_id`: First Post ID (number)
- `first_post_cooked`: First Post HTML (html)
- `external_id`: External ID
- `deleted_at`: Deleted At (datetime)

### `get_topic_posts`

**Get Topic Posts.** Get the posts (replies) of a Discourse topic in reading order, by numeric topic ID, with Offset and Limit (max 100) for paging; next_offset is set when more posts remain. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |
| `offset` | number | no |  | Offset. Number of posts to skip. Default 0. |
| `limit` | number | no |  | Limit. Posts to return, 1 to 100. Default 20. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID (number)
- `items[].topic_id`: Topic ID (number)
- `items[].post_number`: Post Number (number)
- `items[].username`: Username
- `items[].name`: Author Name
- `items[].user_id`: User ID (number)
- `items[].raw`: Markdown
- `items[].cooked`: HTML (html)
- `items[].topic_slug`: Topic Slug
- `items[].topic_title`: Topic Title
- `items[].url`: Post URL (url)
- `items[].reply_to_post_number`: Reply To Post Number (number)
- `items[].reply_count`: Replies (number)
- `items[].like_count`: Likes (number)
- `items[].version`: Version (number)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].deleted_at`: Deleted At (datetime)
- `count`: Items Returned (number)
- `topic_id`: Topic ID (number)
- `total_posts`: Total Posts (number)
- `offset`: Offset (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)

### `get_topic`

**Get Topic.** Get one Discourse topic by numeric topic ID: title, category, tags, status flags, counts and the first post HTML. Use Get Topic Posts for the replies. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |

Output fields:

- `id`: Topic ID (number)
- `title`: Title
- `slug`: Slug
- `url`: Topic URL (url)
- `category_id`: Category ID (number)
- `tags`: Tags
- `posts_count`: Posts (number)
- `reply_count`: Replies (number)
- `views`: Views (number)
- `like_count`: Likes (number)
- `excerpt`: Excerpt
- `created_at`: Created At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `bumped_at`: Bumped At (datetime)
- `closed`: Closed (boolean)
- `archived`: Archived (boolean)
- `pinned`: Pinned (boolean)
- `visible`: Listed (boolean)
- `archetype`: Archetype
- `last_poster_username`: Last Poster Username
- `created_by_username`: Created By Username
- `participant_count`: Participants (number)
- `first_post_id`: First Post ID (number)
- `first_post_cooked`: First Post HTML (html)
- `external_id`: External ID
- `deleted_at`: Deleted At (datetime)

### `get_user_by_external_id`

**Get User by External ID.** Get a Discourse user by the external ID your system sent through DiscourseConnect (SSO). Only works on forums that use DiscourseConnect. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `external_id` | string | yes |  | External ID. |

Output fields:

- `id`: User ID (number)
- `username`: Username
- `name`: Name
- `title`: Title
- `avatar_url`: Avatar (image)
- `trust_level`: Trust Level (number)
- `admin`: Admin (boolean)
- `moderator`: Moderator (boolean)
- `active`: Active (boolean)
- `staged`: Staged (boolean)
- `suspended_till`: Suspended Until (datetime)
- `silenced_till`: Silenced Until (datetime)
- `created_at`: Created At (datetime)
- `last_seen_at`: Last Seen At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `post_count`: Posts (number)
- `badge_count`: Badges (number)
- `location`: Location
- `website`: Website (url)
- `bio_raw`: Bio

### `get_user`

**Get User.** Get a Discourse user public profile by username, including numeric user ID, trust level, staff flags and suspension dates. No email; use Admin Get User for that. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |

Output fields:

- `id`: User ID (number)
- `username`: Username
- `name`: Name
- `title`: Title
- `avatar_url`: Avatar (image)
- `trust_level`: Trust Level (number)
- `admin`: Admin (boolean)
- `moderator`: Moderator (boolean)
- `active`: Active (boolean)
- `staged`: Staged (boolean)
- `suspended_till`: Suspended Until (datetime)
- `silenced_till`: Silenced Until (datetime)
- `created_at`: Created At (datetime)
- `last_seen_at`: Last Seen At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `post_count`: Posts (number)
- `badge_count`: Badges (number)
- `location`: Location
- `website`: Website (url)
- `bio_raw`: Bio

### `grant_badge`

**Grant Badge.** Grant a badge (numeric badge ID from List Badges) to a Discourse user by username, with an optional reason that must be a link to a post or topic on the forum. Needs an admin key; the user is notified. Badges that allow multiple grants are granted again on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |
| `badge_id` | string | yes |  | Badge ID. Numeric badge ID. |
| `reason` | string | no |  | Reason. Optional link to a post or topic on this forum. |

Output fields:

- `id`: User Badge ID (number)
- `badge_id`: Badge ID (number)
- `badge_name`: Badge Name
- `granted_at`: Granted At (datetime)
- `granted_by_id`: Granted By User ID (number)
- `post_id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `username`: Username

### `invite_to_topic`

**Invite to Topic.** Invite an existing Discourse user (by username) or a person (by email) to a topic or private message by numeric topic ID. Many forums only allow invites to private messages; inviting to a regular topic then fails with "You can only invite to personal messages". A username gets a notification and is added to private messages; an email address receives a real invitation email, so only use addresses of people who expect it. Each call can send another notification or email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |
| `user` | string | yes |  | Username or Email. |
| `custom_message` | string | no |  | Custom Message. Used for email invites. |

Output fields:

- `topic_id`: Topic ID (number)
- `success`: Success (boolean)
- `invited`: Invited
- `user_id`: User ID (number)
- `username`: Username

### `like_post`

**Like Post.** Like a Discourse post by numeric post ID, as the connection API Username. The author is notified. Liking a post that is already liked is reported with already_liked true, so retries are safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. Numeric post ID. |

Output fields:

- `post_id`: Post ID (number)
- `liked`: Liked (boolean)
- `already_liked`: Was Already Liked (boolean)
- `like_count`: Likes (number)

### `list_badges`

**List Badges.** List all enabled Discourse badges with numeric IDs, descriptions and grant counts. Use it to find the Badge ID for Grant Badge. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Badges
- `items[].id`: Badge ID (number)
- `items[].name`: Name
- `items[].description`: Description
- `items[].badge_type_id`: Badge Type ID (number)
- `items[].grant_count`: Times Granted (number)
- `items[].enabled`: Enabled (boolean)
- `items[].multiple_grant`: Can Be Granted Multiple Times (boolean)
- `items[].allow_title`: Usable As Title (boolean)
- `items[].icon`: Icon
- `items[].image_url`: Image (image)
- `count`: Items Returned (number)
- `has_more`: Has More (boolean)

### `list_categories`

**List Categories.** List every Discourse category the API user can see, with subcategories flattened (parent_category_id set). Use it to find the numeric Category ID that other actions need. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `include_parent` | boolean | no | `true` | Include Subcategories. On by default. Turn off for top-level categories only. |

Output fields:

- `items`: Categories
- `items[].id`: Category ID (number)
- `items[].name`: Name
- `items[].slug`: Slug
- `items[].url`: Category URL (url)
- `items[].color`: Color
- `items[].text_color`: Text Color
- `items[].description`: Description
- `items[].parent_category_id`: Parent Category ID (number)
- `items[].topic_count`: Topics (number)
- `items[].post_count`: Posts (number)
- `items[].position`: Position (number)
- `items[].read_restricted`: Restricted (boolean)
- `count`: Items Returned (number)
- `has_more`: Has More (boolean)

### `list_category_topics`

**List Category Topics.** List topics in one Discourse category by numeric category ID (from List Categories), latest activity first, 30 per page starting at page 0. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `category_id` | string | yes |  | Category ID. Numeric category ID. |
| `page` | number | no |  | Page. Page number starting at 0. |

Output fields:

- `items`: Topics
- `items[].id`: Topic ID (number)
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: Topic URL (url)
- `items[].category_id`: Category ID (number)
- `items[].tags`: Tags
- `items[].posts_count`: Posts (number)
- `items[].reply_count`: Replies (number)
- `items[].views`: Views (number)
- `items[].like_count`: Likes (number)
- `items[].excerpt`: Excerpt
- `items[].created_at`: Created At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `items[].bumped_at`: Bumped At (datetime)
- `items[].closed`: Closed (boolean)
- `items[].archived`: Archived (boolean)
- `items[].pinned`: Pinned (boolean)
- `items[].visible`: Listed (boolean)
- `items[].archetype`: Archetype
- `items[].last_poster_username`: Last Poster Username
- `count`: Items Returned (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `list_group_members`

**List Group Members.** List members of a Discourse group by group name, with Offset and Limit (max 1000) for paging; owners are marked is_owner. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `group_name` | string | yes |  | Group Name. |
| `offset` | number | no |  | Offset. |
| `limit` | number | no |  | Limit. 1 to 1000. Default 50. |

Output fields:

- `items`: Members
- `items[].id`: User ID (number)
- `items[].username`: Username
- `items[].name`: Name
- `items[].title`: Title
- `items[].avatar_url`: Avatar (image)
- `items[].is_owner`: Is Owner (boolean)
- `items[].added_at`: Added At (datetime)
- `items[].last_seen_at`: Last Seen At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `count`: Items Returned (number)
- `total`: Total Members (number)
- `offset`: Offset (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)

### `list_groups`

**List Groups.** List the Discourse groups the API user can see with their numeric IDs, names and member counts, one page at a time starting at page 0, optionally filtered by name. Use it to find the Group ID or name other group actions need. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Name Filter. |
| `page` | number | no |  | Page. Page number starting at 0. |

Output fields:

- `items`: Groups
- `items[].id`: Group ID (number)
- `items[].name`: Name
- `items[].full_name`: Full Name
- `items[].display_name`: Display Name
- `items[].user_count`: Members (number)
- `items[].automatic`: Automatic (boolean)
- `items[].visibility_level`: Visibility Level (number)
- `items[].mentionable_level`: Mentionable Level (number)
- `items[].messageable_level`: Messageable Level (number)
- `items[].title`: Title
- `items[].bio_raw`: Bio
- `items[].public_admission`: Anyone Can Join (boolean)
- `items[].allow_membership_requests`: Allows Membership Requests (boolean)
- `count`: Items Returned (number)
- `total`: Total Groups (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `list_latest_posts`

**List Latest Posts.** List the newest Discourse posts across all topics the API user can see, newest first. To page back, pass next_before from the previous result as Before Post ID. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `before` | string | no |  | Before Post ID. Only posts with a lower ID than this. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID (number)
- `items[].topic_id`: Topic ID (number)
- `items[].post_number`: Post Number (number)
- `items[].username`: Username
- `items[].name`: Author Name
- `items[].user_id`: User ID (number)
- `items[].raw`: Markdown
- `items[].cooked`: HTML (html)
- `items[].topic_slug`: Topic Slug
- `items[].topic_title`: Topic Title
- `items[].url`: Post URL (url)
- `items[].reply_to_post_number`: Reply To Post Number (number)
- `items[].reply_count`: Replies (number)
- `items[].like_count`: Likes (number)
- `items[].version`: Version (number)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].deleted_at`: Deleted At (datetime)
- `count`: Items Returned (number)
- `next_before`: Next Before Post ID (number)
- `has_more`: Has More (boolean)

### `list_latest_topics`

**List Latest Topics.** List the most recently active public Discourse topics visible to the API user, 30 per page (page starts at 0), optionally ordered by created, activity, views, posts or likes. Use Search for keyword queries and List Category Topics for one category. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order` | string | no |  | Order. One of `"default"`, `"created"`, `"activity"`, `"views"`, `"posts"`, `"likes"`, `"op_likes"`, `"posters"`, `"category"`. |
| `ascending` | boolean | no |  | Ascending. |
| `page` | number | no |  | Page. Page number starting at 0. |

Output fields:

- `items`: Topics
- `items[].id`: Topic ID (number)
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: Topic URL (url)
- `items[].category_id`: Category ID (number)
- `items[].tags`: Tags
- `items[].posts_count`: Posts (number)
- `items[].reply_count`: Replies (number)
- `items[].views`: Views (number)
- `items[].like_count`: Likes (number)
- `items[].excerpt`: Excerpt
- `items[].created_at`: Created At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `items[].bumped_at`: Bumped At (datetime)
- `items[].closed`: Closed (boolean)
- `items[].archived`: Archived (boolean)
- `items[].pinned`: Pinned (boolean)
- `items[].visible`: Listed (boolean)
- `items[].archetype`: Archetype
- `items[].last_poster_username`: Last Poster Username
- `count`: Items Returned (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `list_tags`

**List Tags.** List all Discourse tags the API user can see, with how many topics use each. Fails if tagging is disabled on the forum. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Tags
- `items[].id`: Tag ID
- `items[].name`: Name
- `items[].count`: Topics (number)
- `count`: Items Returned (number)
- `has_more`: Has More (boolean)

### `list_top_topics`

**List Top Topics.** List the most popular Discourse topics for a period (daily, weekly, monthly, quarterly, yearly or all time), 30 per page starting at page 0. Use List Latest Topics for recency. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `period` | string | yes | `"weekly"` | Period. One of `"daily"`, `"weekly"`, `"monthly"`, `"quarterly"`, `"yearly"`, `"all"`. |
| `page` | number | no |  | Page. Page number starting at 0. |

Output fields:

- `items`: Topics
- `items[].id`: Topic ID (number)
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: Topic URL (url)
- `items[].category_id`: Category ID (number)
- `items[].tags`: Tags
- `items[].posts_count`: Posts (number)
- `items[].reply_count`: Replies (number)
- `items[].views`: Views (number)
- `items[].like_count`: Likes (number)
- `items[].excerpt`: Excerpt
- `items[].created_at`: Created At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `items[].bumped_at`: Bumped At (datetime)
- `items[].closed`: Closed (boolean)
- `items[].archived`: Archived (boolean)
- `items[].pinned`: Pinned (boolean)
- `items[].visible`: Listed (boolean)
- `items[].archetype`: Archetype
- `items[].last_poster_username`: Last Poster Username
- `count`: Items Returned (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `list_user_actions`

**List User Activity.** List the activity feed of a Discourse user by username (topics created, replies, likes given or received, mentions), newest first, 30 per call; pass next_offset as Offset for more. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |
| `filter` | array | no |  | Activity Types. Leave empty for all types. One of `"1"`, `"2"`, `"4"`, `"5"`, `"6"`, `"7"`, `"9"`, `"11"`. |
| `offset` | number | no |  | Offset. |

Output fields:

- `items`: Actions
- `items[].action_type`: Action Type (number)
- `items[].created_at`: Created At (datetime)
- `items[].topic_id`: Topic ID (number)
- `items[].post_id`: Post ID (number)
- `items[].post_number`: Post Number (number)
- `items[].title`: Topic Title
- `items[].excerpt`: Excerpt
- `items[].username`: Username
- `items[].acting_username`: Acting Username
- `items[].category_id`: Category ID (number)
- `items[].slug`: Topic Slug
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `next_offset`: Next Offset (number)
- `has_more`: Has More (boolean)

### `list_user_badges`

**List User Badges.** List the badges a Discourse user has been granted, by username, with grant dates. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |

Output fields:

- `items`: Badges
- `items[].id`: User Badge ID (number)
- `items[].badge_id`: Badge ID (number)
- `items[].badge_name`: Badge Name
- `items[].granted_at`: Granted At (datetime)
- `items[].granted_by_id`: Granted By User ID (number)
- `items[].post_id`: Post ID (number)
- `items[].topic_id`: Topic ID (number)
- `count`: Items Returned (number)
- `has_more`: Has More (boolean)

### `list_user_private_messages`

**List User Private Messages.** List the private message conversations of a Discourse user by username, 30 per page starting at 0. Works for the API Username itself, or for any user with an admin key. Each item is a topic; read it with Get Topic Posts and answer with Reply to Topic. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |
| `folder` | string | no | `"all"` | Folder. One of `"all"`, `"sent"`, `"unread"`, `"new"`, `"archive"`. |
| `page` | number | no |  | Page. Page number starting at 0. |

Output fields:

- `items`: Topics
- `items[].id`: Topic ID (number)
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: Topic URL (url)
- `items[].category_id`: Category ID (number)
- `items[].tags`: Tags
- `items[].posts_count`: Posts (number)
- `items[].reply_count`: Replies (number)
- `items[].views`: Views (number)
- `items[].like_count`: Likes (number)
- `items[].excerpt`: Excerpt
- `items[].created_at`: Created At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `items[].bumped_at`: Bumped At (datetime)
- `items[].closed`: Closed (boolean)
- `items[].archived`: Archived (boolean)
- `items[].pinned`: Pinned (boolean)
- `items[].visible`: Listed (boolean)
- `items[].archetype`: Archetype
- `items[].last_poster_username`: Last Poster Username
- `count`: Items Returned (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `list_users`

**List Users.** List Discourse users in one admin list (active, new, staff, suspended, silenced or staged), optionally filtered by username or email text, 100 per page starting at page 1. Needs an admin key. Emails are included only when Show Emails is on. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flag` | string | yes | `"active"` | List. One of `"active"`, `"new"`, `"staff"`, `"suspended"`, `"silenced"`, `"staged"`. |
| `filter` | string | no |  | Filter. Text to match in username or email. |
| `show_emails` | boolean | no | `false` | Show Emails. |
| `page` | number | no |  | Page. Page number starting at 1. |

Output fields:

- `items`: Users
- `items[].id`: User ID (number)
- `items[].username`: Username
- `items[].name`: Name
- `items[].title`: Title
- `items[].avatar_url`: Avatar (image)
- `items[].trust_level`: Trust Level (number)
- `items[].admin`: Admin (boolean)
- `items[].moderator`: Moderator (boolean)
- `items[].active`: Active (boolean)
- `items[].staged`: Staged (boolean)
- `items[].suspended_till`: Suspended Until (datetime)
- `items[].silenced_till`: Silenced Until (datetime)
- `items[].created_at`: Created At (datetime)
- `items[].last_seen_at`: Last Seen At (datetime)
- `items[].last_posted_at`: Last Posted At (datetime)
- `items[].post_count`: Posts (number)
- `items[].badge_count`: Badges (number)
- `items[].location`: Location
- `items[].website`: Website (url)
- `items[].bio_raw`: Bio
- `items[].email`: Email (email)
- `items[].approved`: Approved (boolean)
- `items[].ip_address`: IP Address
- `items[].external_id`: SSO External ID
- `count`: Items Returned (number)
- `page`: Page (number)
- `next_page`: Next Page (number)
- `has_more`: Has More (boolean)

### `log_out_user`

**Log Out User.** Sign a Discourse user out of every browser and device session by numeric user ID, for example after a suspected account compromise. Needs an admin key and an explicit request. They can log in again normally. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `remove_group_members`

**Remove Group Members.** Remove users (by username) from a Discourse group by numeric group ID, which takes away the access the group grants. Needs group owner or admin rights; only call on an explicit request. Users who were not members come back in skipped_usernames, so retries are safe. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `group_id` | string | yes |  | Group ID. Numeric group ID. |
| `usernames` | array | yes |  | Usernames. |

Output fields:

- `group_id`: Group ID (number)
- `success`: Success (boolean)
- `usernames`: Usernames Changed
- `skipped_usernames`: Usernames Skipped
- `emails`: Emails Changed

### `reply_to_topic`

**Reply to Topic.** Post a Markdown reply in an existing Discourse topic or private message conversation by numeric topic ID, optionally as a reply to a specific post number. Use Create Topic (AI) to start a new thread instead. Each call creates a new post, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |
| `raw` | string | yes |  | Content. Reply text in Markdown. |
| `reply_to_post_number` | number | no |  | Reply To Post Number. Optional post number in the topic to reply to (1 = first post). |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `topic_url`: Topic URL (url)

### `search`

**Search.** Full-text search of a Discourse forum. The query supports Discourse search syntax such as @username, #category-slug, tags:name, status:open, in:title, after:2026-01-01 and order:latest. Returns matching topics, post blurbs, users and categories, 50 posts per page starting at page 1. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. |
| `page` | number | no |  | Page. Page number starting at 1. |

Output fields:

- `topics`: Topics
- `topics[].id`: Topic ID (number)
- `topics[].title`: Title
- `topics[].slug`: Slug
- `topics[].url`: Topic URL (url)
- `topics[].category_id`: Category ID (number)
- `topics[].tags`: Tags
- `topics[].posts_count`: Posts (number)
- `topics[].reply_count`: Replies (number)
- `topics[].views`: Views (number)
- `topics[].like_count`: Likes (number)
- `topics[].excerpt`: Excerpt
- `topics[].created_at`: Created At (datetime)
- `topics[].last_posted_at`: Last Posted At (datetime)
- `topics[].bumped_at`: Bumped At (datetime)
- `topics[].closed`: Closed (boolean)
- `topics[].archived`: Archived (boolean)
- `topics[].pinned`: Pinned (boolean)
- `topics[].visible`: Listed (boolean)
- `topics[].archetype`: Archetype
- `topics[].last_poster_username`: Last Poster Username
- `posts`: Posts
- `posts[].id`: Post ID (number)
- `posts[].topic_id`: Topic ID (number)
- `posts[].post_number`: Post Number (number)
- `posts[].username`: Username
- `posts[].blurb`: Blurb
- `posts[].like_count`: Likes (number)
- `posts[].created_at`: Created At (datetime)
- `users`: Users
- `users[].id`: User ID (number)
- `users[].username`: Username
- `users[].name`: Name
- `categories`: Categories
- `categories[].id`: Category ID (number)
- `categories[].name`: Name
- `categories[].slug`: Slug
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `set_topic_status`

**Set Topic Status.** Turn one status flag of a Discourse topic on or off by numeric topic ID: closed (no new replies), archived (read-only), pinned (top of category, optional until date), pinned_globally, or visible (listed). Needs moderator rights. Reversible by calling again with Enabled flipped; safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |
| `status` | string | yes |  | Status. One of `"closed"`, `"archived"`, `"pinned"`, `"pinned_globally"`, `"visible"`. |
| `enabled` | boolean | yes | `true` | Enabled. On to set the status, off to remove it. |
| `until` | ISO date-time string | no |  | Until. Optional end date, used for pins. |

Output fields:

- `topic_id`: Topic ID (number)
- `status`: Status
- `enabled`: Enabled (boolean)
- `until`: Until (datetime)

### `set_user_trust_level`

**Set User Trust Level.** Set a Discourse user trust level (0 new, 1 basic, 2 member, 3 regular, 4 leader) by numeric user ID, which changes what they can do on the forum. Needs an admin key. Fails if the level is locked or the user would lose it by automatic rules. Sets an absolute level, so safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |
| `level` | string | yes |  | Trust Level. One of `0`, `1`, `2`, `3`, `4`. |

Output fields:

- `user_id`: User ID (number)
- `trust_level`: Trust Level (number)
- `username`: Username

### `silence_user`

**Silence User.** Silence a Discourse user by numeric user ID: they can still read and log in but cannot post or message until the date (or indefinitely if empty). Moderation action with real impact on a person: only call on an explicit request from a moderator. Needs an admin or moderator key. Optional Message is emailed to the user. Reversible with Unsilence User. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |
| `silenced_till` | ISO date-time string | no |  | Silence Until. Leave empty for an indefinite silence. |
| `reason` | string | yes |  | Reason. |
| `message` | string | no |  | Message. Optional message emailed to the user. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `suspend_user`

**Suspend User.** Suspend a Discourse user by numeric user ID until a date, which logs them out and blocks login; the reason is shown to them and logged. Moderation action with real impact on a person: only call on an explicit request from a moderator. Needs an admin or moderator key. Optional Message is emailed to the user. Reversible with Unsuspend User; repeating sets the same end date. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |
| `suspend_until` | ISO date-time string | yes |  | Suspend Until. End date of the suspension. |
| `reason` | string | yes |  | Reason. |
| `message` | string | no |  | Message. Optional message emailed to the user. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `unsilence_user`

**Unsilence User.** Remove the silence from a Discourse user by numeric user ID so they can post again. Moderation action: needs an admin or moderator key and should follow an explicit request. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `unsuspend_user`

**Unsuspend User.** Lift the suspension of a Discourse user by numeric user ID so they can log in again. Moderation action: needs an admin or moderator key and should follow an explicit request. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Numeric user ID. |

Output fields:

- `user_id`: User ID (number)
- `action`: Action
- `success`: Success (boolean)
- `until`: Until (datetime)
- `reason`: Reason

### `update_post`

**Update Post.** Replace the full Markdown content of a Discourse post by numeric post ID, with an optional edit reason shown in the revision history. To change a topic title or category use Update Topic. Sets the content to the given text, so retries leave the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. Numeric post ID. |
| `raw` | string | yes |  | New Content. Full new Markdown content. |
| `edit_reason` | string | no |  | Edit Reason. |

Output fields:

- `id`: Post ID (number)
- `topic_id`: Topic ID (number)
- `post_number`: Post Number (number)
- `username`: Username
- `name`: Author Name
- `user_id`: User ID (number)
- `raw`: Markdown
- `cooked`: HTML (html)
- `topic_slug`: Topic Slug
- `topic_title`: Topic Title
- `url`: Post URL (url)
- `reply_to_post_number`: Reply To Post Number (number)
- `reply_count`: Replies (number)
- `like_count`: Likes (number)
- `version`: Version (number)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)

### `update_topic`

**Update Topic.** Rename a Discourse topic and/or move it to another category, by numeric topic ID. Omitted fields stay unchanged; at least one is required. To edit the body text use Update Post on the first post. Sets absolute values, so safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topic_id` | string | yes |  | Topic ID. Numeric topic ID. |
| `title` | string | no |  | New Title. |
| `category_id` | string | no |  | New Category ID. Numeric category ID. |

Output fields:

- `topic_id`: Topic ID (number)
- `title`: Title
- `slug`: Slug
- `category_id`: Category ID (number)
- `url`: Topic URL (url)

### `update_user`

**Update User.** Update profile fields (name, title, bio, location, website) of a Discourse user by username. Omitted fields stay unchanged; tick Clear Fields to blank a field. Needs an admin key or the user own key. Sets absolute values, so safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. |
| `name` | string | no |  | Name. |
| `title` | string | no |  | Title. |
| `bio_raw` | string | no |  | Bio. Markdown. |
| `location` | string | no |  | Location. |
| `website` | string | no |  | Website. |
| `clear_fields` | array | no |  | Clear Fields. Fields to set to empty. One of `"name"`, `"title"`, `"bio_raw"`, `"location"`, `"website"`. |

Output fields:

- `id`: User ID (number)
- `username`: Username
- `name`: Name
- `title`: Title
- `avatar_url`: Avatar (image)
- `trust_level`: Trust Level (number)
- `admin`: Admin (boolean)
- `moderator`: Moderator (boolean)
- `active`: Active (boolean)
- `staged`: Staged (boolean)
- `suspended_till`: Suspended Until (datetime)
- `silenced_till`: Silenced Until (datetime)
- `created_at`: Created At (datetime)
- `last_seen_at`: Last Seen At (datetime)
- `last_posted_at`: Last Posted At (datetime)
- `post_count`: Posts (number)
- `badge_count`: Badges (number)
- `location`: Location
- `website`: Website (url)
- `bio_raw`: Bio
- `success`: Success (boolean)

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
| `followRedirects` | boolean | no | `false` | Follow redirects. Not available for Discourse: redirects are never followed so the API key stays on your forum. |
