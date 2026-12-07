# Mattermost

Open-source, self-hosted Slack alternative

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-mattermost'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> **Workspace URL**: The url of mattermost instance (e.g `https://activepieces.mattermost.com`)
>
> **Bot Token**: Obtain it from settings > integrations > bot accounts > add bot account

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspace_url` | string | yes |  | Workspace URL. The workspace URL of the Mattermost instance (e.g https://activepieces.mattermost.com) |
| `token` | string | yes |  | Bot Token. The bot token to use to authenticate. |

## Actions

### `send_message`

**Send Message.** Send a message to a Mattermost channel. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channel_id` | string | yes |  | Channel ID. The channel to send the message to, get that ID by clicking on info near start call butto. |
| `text` | string | yes |  | Message Text. The text of the message to send. |

Output fields:

- `status`: HTTP Status (number)
- `body`: Post
- `body.id`: Post ID
- `body.create_at`: Created At (datetime)
- `body.update_at`: Updated At (datetime)
- `body.edit_at`: Edited At (datetime)
- `body.delete_at`: Deleted At (datetime)
- `body.is_pinned`: Pinned (boolean)
- `body.user_id`: User ID
- `body.channel_id`: Channel ID
- `body.root_id`: Root Post ID
- `body.original_id`: Original Post ID
- `body.message`: Message
- `body.type`: Type
- `body.hashtags`: Hashtags
- `body.file_ids`: File IDs
- `body.pending_post_id`: Pending Post ID
- `body.reply_count`: Reply Count (number)
- `body.last_reply_at`: Last Reply At (datetime)
- `body.participants`: Participants
- `body.props`: Props
- `body.metadata`: Metadata
- `body.remote_id`: Remote ID

### `mattermost_assign_bot`

**Assign Bot Owner.** Transfers ownership of a bot to a user; pass "me" for the connected account. Takes the bot's user ID from Create Bot or List Bots. Needs the manage_bots permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |
| `userId` | string | yes |  | New Owner User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_convert_bot_to_user`

**Convert Bot to User.** Turns a bot into a regular user account that signs in with the given email and password; the bot record is removed. Takes the bot's user ID from Create Bot or List Bots. Needs a system admin connection. Not idempotent: once converted the bot no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |
| `email` | string | yes |  | Email. Email address for the new user account. |
| `password` | string | yes |  | Password. Password for the new user account; must meet the server's password rules. |
| `username` | string | no |  | Username. New username. Defaults to the bot's username. |
| `firstName` | string | no |  | First Name. First name of the user. |
| `lastName` | string | no |  | Last Name. Last name of the user. |
| `setSystemAdmin` | string | no |  | Make System Admin. "true" to give the new user the system admin role. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `last_password_update`: Password Last Updated (datetime)
- `is_bot`: Is Bot (boolean)
- `bot_description`: Bot Description

### `mattermost_convert_user_to_bot`

**Convert User To Bot.** Converts a regular user into a bot account: the user can no longer log in with a password. Needs a system admin connection. Undo with Convert Bot To User. The new bot owns itself; give it another owner with Assign Bot before Disable Bot, which otherwise never returns. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. ID of the user to convert (26 characters). Use Get User By Username to find it. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_create_bot`

**Create Bot.** Creates a new bot account owned by the connected user. Needs bot account creation enabled on the server and a connection that is not itself a bot. Not idempotent: a taken username fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. Unique bot username: lowercase letters, numbers, ".", "-" and "_". |
| `displayName` | string | no |  | Display Name. Name shown for the bot. |
| `description` | string | no |  | Description. What the bot is for. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_disable_bot`

**Disable Bot.** Disables a bot account so it can no longer post or authenticate; Enable Bot reverses it. Takes the bot's user ID from Create Bot or List Bots. Needs the manage_bots permission. A bot that owns itself (made by Convert User To Bot) must first get another owner with Assign Bot, or this call never returns. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_enable_bot`

**Enable Bot.** Re-enables a disabled bot account; the reverse of Disable Bot. Takes the bot's user ID from Create Bot or List Bots. Needs the manage_bots permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_get_bot`

**Get Bot.** Returns one bot account (username, display name, description, owner). Takes the bot's user ID from Create Bot or List Bots. A disabled bot is only found with Include Disabled set to "true". Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |
| `includeDeleted` | string | no |  | Include Disabled. "true" to also find the bot if it is disabled. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_list_bots`

**List Bots.** Returns a page of bot accounts with their user IDs, usernames and owners. Bots managed by other users need the read_others_bots permission. A bot's user_id is the Bot User ID the other bot actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `includeDeleted` | string | no |  | Include Disabled. "true" to include disabled bots. Defaults to "false". One of `"true"`, `"false"`. |
| `onlyOrphaned` | string | no |  | Only Orphaned. "true" to return only bots whose owner has been deactivated. Defaults to "false". One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `bots`: Bots
- `bots[].user_id`: Bot User ID
- `bots[].username`: Username
- `bots[].display_name`: Display Name
- `bots[].description`: Description
- `bots[].owner_id`: Owner ID
- `bots[].system_owned`: System Owned (boolean)
- `bots[].create_at`: Created At (datetime)
- `bots[].update_at`: Updated At (datetime)
- `bots[].delete_at`: Deleted At (datetime)
- `count`: Count (number)

### `mattermost_update_bot`

**Update Bot.** Changes a bot's username, display name or description; only the fields given are changed. Takes the bot's user ID from Create Bot or List Bots. Needs the manage_bots permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `botUserId` | string | yes |  | Bot User ID. The bot's user ID (26 characters). Use Create Bot or List Bots to find it. |
| `username` | string | no |  | Username. New unique username: lowercase letters, numbers, ".", "-" and "_". |
| `displayName` | string | no |  | Display Name. New name shown for the bot. |
| `description` | string | no |  | Description. New description of what the bot is for. |

Output fields:

- `user_id`: Bot User ID
- `username`: Username
- `display_name`: Display Name
- `description`: Description
- `owner_id`: Owner ID
- `system_owned`: System Owned (boolean)
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)

### `mattermost_add_channel_member`

**Add Channel Member.** Adds one user to a public or private channel; pass "me" to join a public channel as the connected user. The user must already be on the channel's team. Adding an existing member keeps the membership as it is. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `channel_id`: Channel ID
- `user_id`: User ID
- `roles`: Roles
- `msg_count`: Message Count (number)
- `mention_count`: Mention Count (number)
- `mention_count_root`: Root Mention Count (number)
- `urgent_mention_count`: Urgent Mention Count (number)
- `msg_count_root`: Root Message Count (number)
- `notify_props`: Notification Settings
- `notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `notify_props.desktop`: Desktop Notifications
- `notify_props.email`: Email Notifications
- `notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `notify_props.mark_unread`: Mark Unread
- `notify_props.push`: Push Notifications
- `scheme_guest`: Guest (boolean)
- `scheme_user`: Regular User (boolean)
- `scheme_admin`: Admin (boolean)
- `explicit_roles`: Explicit Roles
- `autotranslation_disabled`: Autotranslation Disabled (boolean)

### `mattermost_archive_channel`

**Archive Channel.** Archives (soft-deletes) a public or private channel: it becomes read-only and hidden, and its messages are kept. Restore Channel reverses it; nothing is permanently deleted. Direct and group messages cannot be archived. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `status`: Status

### `mattermost_convert_group_message_to_channel`

**Convert Group Message To Channel.** Turns a group message (type "G") into a private channel in a team, keeping its members and history. It cannot be converted back. The team must be one all members share, from List Group Message Common Teams. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Group Message Channel ID. ID of a group message channel (type "G"). Use Search Group Messages or List User Channels to find it. |
| `teamId` | string | yes |  | Team ID. ID of the team for the new private channel. Use List Group Message Common Teams to find one. |
| `name` | string | yes |  | Name. Unique handle for the new channel's URL: lowercase letters, numbers, "-" and "_", e.g. "launch-crew". |
| `displayName` | string | yes |  | Display Name. Channel name shown to users. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_create_channel_category`

**Create Sidebar Category.** Creates a custom category in a user's channel sidebar for one team, optionally moving channels into it from their current categories; pass "me" for the connected account. Only that user sees it. Not idempotent: each call adds a new category. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `displayName` | string | yes |  | Display Name. Category name shown in the sidebar. |
| `channelIds` | array | no |  | Channel IDs. IDs of channels the user belongs to, to move into this category. Use List User Team Channels to find them. |

Output fields:

- `id`: Category ID
- `user_id`: User ID
- `team_id`: Team ID
- `sort_order`: Sort Order (number)
- `sorting`: Sorting
- `type`: Type
- `display_name`: Display Name
- `muted`: Muted (boolean)
- `collapsed`: Collapsed (boolean)
- `channel_ids`: Channel IDs

### `mattermost_create_channel`

**Create Channel.** Creates a public ("O") or private ("P") channel in a team; the connected user becomes its first member. For direct or group messages use Create Direct Channel or Create Group Message. Not idempotent: a taken name in the team fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `name` | string | yes |  | Name. Unique handle used in the channel URL: lowercase letters, numbers, "-" and "_", e.g. "release-notes". |
| `displayName` | string | yes |  | Display Name. Channel name shown to users. |
| `type` | string | yes |  | Type. "O" for a public channel, "P" for a private channel. One of `"O"`, `"P"`. |
| `purpose` | string | no |  | Purpose. Short description of what the channel is for. |
| `header` | string | no |  | Header. Markdown text shown in the channel header. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_create_direct_channel`

**Create Direct Channel.** Opens the one-to-one direct message channel (type "D") between the connected user and another user, or returns it if it already exists; post into it with Create Post. For 3 to 8 people use Create Group Message. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. ID (26 characters) of the other user. Use Get User By Username or Search Users to find it. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_create_group_message`

**Create Group Message.** Opens a group message channel (type "G"), a direct conversation of 3 to 8 people including the connected user, or returns the existing one for the same people; post into it with Create Post. This is not a user group. For one other person use Create Direct Channel. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userIds` | array | yes |  | User IDs. IDs of the 2 to 7 other users. The connected user is added automatically. Use Get User By Username or Search Users to find them. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_delete_channel_category`

**Delete Sidebar Category.** Deletes a custom sidebar category of a user in a team; its channels move back to the default Channels category and no channel is affected. Only custom categories can be deleted; pass "me" for the connected account. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `categoryId` | string | yes |  | Category ID. ID of a custom sidebar category. Use List Sidebar Categories to find it. |

Output fields:

- `status`: Status

### `mattermost_get_channel_by_name`

**Get Channel By Name.** Returns one channel by its unique handle (the name in its URL, e.g. "town-square") within a team; the usual way to turn a channel name into its ID. For a partial match use Search Channels. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `channelName` | string | yes |  | Channel Name. The channel's handle from its URL, e.g. "town-square", not its display name. |
| `includeDeleted` | string | no |  | Include Archived. "true" to also find an archived channel. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_get_channel_category_order`

**Get Sidebar Category Order.** Returns the IDs of a user's sidebar categories in one team, top to bottom; pass "me" for the connected account. Change it with Update Sidebar Category Order. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `order`: Category Order
- `count`: Count (number)

### `mattermost_get_channel_category`

**Get Sidebar Category.** Returns one sidebar category of a user in a team, with its name, type, sorting and ordered channel IDs; pass "me" for the connected account. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `categoryId` | string | yes |  | Category ID. Sidebar category ID. Use List Sidebar Categories to find it. |

Output fields:

- `id`: Category ID
- `user_id`: User ID
- `team_id`: Team ID
- `sort_order`: Sort Order (number)
- `sorting`: Sorting
- `type`: Type
- `display_name`: Display Name
- `muted`: Muted (boolean)
- `collapsed`: Collapsed (boolean)
- `channel_ids`: Channel IDs

### `mattermost_get_channel_member_counts`

**Get Channel Member Counts.** Returns the member count of each given channel, keyed by channel ID. For one channel's pinned post and file counts too use Get Channel Stats. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelIds` | array | yes |  | Channel IDs. IDs of the channels to count. Use List User Channels or Search Channels to find them. |

### `mattermost_get_channel_member`

**Get Channel Member.** Returns a user's membership in a channel: channel roles, notification settings, and message counts; pass "me" for the connected account. Fails if the user is not a member. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `channel_id`: Channel ID
- `user_id`: User ID
- `roles`: Roles
- `msg_count`: Message Count (number)
- `mention_count`: Mention Count (number)
- `mention_count_root`: Root Mention Count (number)
- `urgent_mention_count`: Urgent Mention Count (number)
- `msg_count_root`: Root Message Count (number)
- `notify_props`: Notification Settings
- `notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `notify_props.desktop`: Desktop Notifications
- `notify_props.email`: Email Notifications
- `notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `notify_props.mark_unread`: Mark Unread
- `notify_props.push`: Push Notifications
- `scheme_guest`: Guest (boolean)
- `scheme_user`: Regular User (boolean)
- `scheme_admin`: Admin (boolean)
- `explicit_roles`: Explicit Roles
- `autotranslation_disabled`: Autotranslation Disabled (boolean)

### `mattermost_get_channel_members_by_ids`

**Get Channel Members By IDs.** Returns the memberships in one channel of the given users; users not in the channel are left out, so it doubles as a membership check. For one user use Get Channel Member. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userIds` | array | yes |  | User IDs. User IDs (26 characters) to look up. Use Get User By Username or Search Users to find them. |

Output fields:

- `members`: Members
- `members[].channel_id`: Channel ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].msg_count`: Message Count (number)
- `members[].mention_count`: Mention Count (number)
- `members[].mention_count_root`: Root Mention Count (number)
- `members[].urgent_mention_count`: Urgent Mention Count (number)
- `members[].msg_count_root`: Root Message Count (number)
- `members[].notify_props`: Notification Settings
- `members[].notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `members[].notify_props.desktop`: Desktop Notifications
- `members[].notify_props.email`: Email Notifications
- `members[].notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `members[].notify_props.mark_unread`: Mark Unread
- `members[].notify_props.push`: Push Notifications
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `members[].autotranslation_disabled`: Autotranslation Disabled (boolean)
- `count`: Count (number)

### `mattermost_get_channel_stats`

**Get Channel Stats.** Returns counts for one channel: members, pinned posts and files. For member counts of several channels at once use Get Channel Member Counts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `channel_id`: Channel ID
- `member_count`: Member Count (number)
- `guest_count`: Guest Count (number)
- `pinnedpost_count`: Pinned Post Count (number)
- `files_count`: File Count (number)

### `mattermost_get_channel_unread`

**Get Channel Unread.** Returns how many unread messages and mentions a user has in one channel; pass "me" for the connected account. Clear them with Mark Channels Read. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `team_id`: Team ID
- `channel_id`: Channel ID
- `msg_count`: Message Count (number)
- `mention_count`: Mention Count (number)
- `mention_count_root`: Root Mention Count (number)
- `urgent_mention_count`: Urgent Mention Count (number)
- `msg_count_root`: Root Message Count (number)

### `mattermost_get_channel`

**Get Channel.** Returns one channel by ID: type ("O" public, "P" private, "D" direct, "G" group message), names, header, purpose and team. To look up by name use Get Channel By Name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_get_channels_by_ids`

**Get Channels By IDs.** Returns the public channels of one team matching a list of channel IDs. For a single channel of any type use Get Channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `channelIds` | array | yes |  | Channel IDs. IDs of public channels in the team. Use Search Channels or List Public Channels to find them. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_list_all_channels`

**List All Channels.** Returns a page of public and private channels across every team. Needs the manage_system permission; to list one team's channels use List Public Channels, or Search All Channels to filter by text. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `excludeDefaultChannels` | string | no |  | Exclude Default Channels. "true" to leave out default channels such as Town Square and Off-Topic. Defaults to "false". One of `"true"`, `"false"`. |
| `includeDeleted` | string | no |  | Include Archived. "true" to include archived channels. Defaults to "false". One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `channels[].team_display_name`: Team Display Name
- `channels[].team_name`: Team Name
- `channels[].team_update_at`: Team Updated At (datetime)
- `count`: Count (number)

### `mattermost_list_archived_channels`

**List Archived Channels.** Returns a page of a team's archived channels, the ones Archive Channel hid. Pass a channel's ID to Restore Channel to bring it back. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_list_channel_categories`

**List Sidebar Categories.** Returns a user's sidebar categories in one team (Favorites, Channels, Direct Messages and custom ones), each with its channel IDs in display order, plus the category order; pass "me" for the connected account. These are personal sidebar groupings, not team settings. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `categories`: Categories
- `categories[].id`: Category ID
- `categories[].user_id`: User ID
- `categories[].team_id`: Team ID
- `categories[].sort_order`: Sort Order (number)
- `categories[].sorting`: Sorting
- `categories[].type`: Type
- `categories[].display_name`: Display Name
- `categories[].muted`: Muted (boolean)
- `categories[].collapsed`: Collapsed (boolean)
- `categories[].channel_ids`: Channel IDs
- `order`: Category Order

### `mattermost_list_channel_members`

**List Channel Members.** Returns a page of a channel's memberships: user ID, channel roles, and notification settings. Use Get User for each member's profile; for specific users use Get Channel Members By IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `members`: Members
- `members[].channel_id`: Channel ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].msg_count`: Message Count (number)
- `members[].mention_count`: Mention Count (number)
- `members[].mention_count_root`: Root Mention Count (number)
- `members[].urgent_mention_count`: Urgent Mention Count (number)
- `members[].msg_count_root`: Root Message Count (number)
- `members[].notify_props`: Notification Settings
- `members[].notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `members[].notify_props.desktop`: Desktop Notifications
- `members[].notify_props.email`: Email Notifications
- `members[].notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `members[].notify_props.mark_unread`: Mark Unread
- `members[].notify_props.push`: Push Notifications
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `members[].autotranslation_disabled`: Autotranslation Disabled (boolean)
- `members[].last_viewed_at`: Last Viewed At (datetime)
- `members[].last_update_at`: Last Updated At (datetime)
- `count`: Count (number)

### `mattermost_list_channel_timezones`

**List Channel Timezones.** Returns the distinct timezone names (e.g. "Europe/Berlin") used by the members of a channel, useful for picking a meeting or reminder time. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `timezones`: Timezones
- `count`: Count (number)

### `mattermost_list_group_channel_common_teams`

**List Group Message Common Teams.** Returns the teams that all active members of a group message share; empty when there are none. Use it to pick the team for Convert Group Message To Channel. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Group Message Channel ID. ID of a group message channel (type "G"). Use Search Group Messages or List User Channels to find it. |

Output fields:

- `teams`: Teams
- `teams[].id`: Team ID
- `teams[].create_at`: Created At (datetime)
- `teams[].update_at`: Updated At (datetime)
- `teams[].delete_at`: Deleted At (datetime)
- `teams[].display_name`: Display Name
- `teams[].name`: Name
- `teams[].description`: Description
- `teams[].email`: Email (email)
- `teams[].type`: Type
- `teams[].company_name`: Company Name
- `teams[].allowed_domains`: Allowed Domains
- `teams[].invite_id`: Invite ID
- `teams[].allow_open_invite`: Open Invite Allowed (boolean)
- `teams[].scheme_id`: Scheme ID
- `teams[].group_constrained`: Group Constrained (boolean)
- `teams[].policy_id`: Policy ID
- `teams[].cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `teams[].policy_enforced`: Policy Enforced (boolean)
- `teams[].policy_auto_add`: Policy Auto Add (boolean)
- `teams[].policy_is_active`: Policy Is Active (boolean)
- `count`: Count (number)

### `mattermost_list_pinned_posts`

**List Pinned Posts.** Returns every pinned post in a channel. Pin or unpin a post with Pin Post or Unpin Post. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.metadata`: Metadata

### `mattermost_list_private_channels`

**List Private Channels.** Returns a page of every private channel in a team, including ones the connected user is not in. Needs the manage_system permission; regular users can see their own private channels with List User Team Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_list_public_channels`

**List Public Channels.** Returns a page of a team's active public channels, whether or not the connected user is a member. For the channels a user belongs to use List User Team Channels; to filter by text use Search Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_list_user_channels`

**List User Channels.** Returns every channel a user is a member of across all teams, including private channels and direct and group messages; pass "me" for the connected account. For one team use List User Team Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `includeDeleted` | string | no |  | Include Archived. "true" to include archived channels. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_list_user_team_channel_memberships`

**List User Channel Memberships.** Returns every channel membership of a user in one team, with channel roles, unread counts and notification settings; pass "me" for the connected account. For the channels themselves use List User Team Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `members`: Members
- `members[].channel_id`: Channel ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].msg_count`: Message Count (number)
- `members[].mention_count`: Mention Count (number)
- `members[].mention_count_root`: Root Mention Count (number)
- `members[].urgent_mention_count`: Urgent Mention Count (number)
- `members[].msg_count_root`: Root Message Count (number)
- `members[].notify_props`: Notification Settings
- `members[].notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `members[].notify_props.desktop`: Desktop Notifications
- `members[].notify_props.email`: Email Notifications
- `members[].notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `members[].notify_props.mark_unread`: Mark Unread
- `members[].notify_props.push`: Push Notifications
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `members[].autotranslation_disabled`: Autotranslation Disabled (boolean)
- `members[].last_viewed_at`: Last Viewed At (datetime)
- `members[].last_update_at`: Last Updated At (datetime)
- `count`: Count (number)

### `mattermost_list_user_team_channels`

**List User Team Channels.** Returns every channel a user is a member of in one team, including private channels and direct and group messages; pass "me" for the connected account. Across all teams use List User Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `includeDeleted` | string | no |  | Include Archived. "true" to include archived channels. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_mark_channels_read`

**Mark Channels Read.** Marks one or more channels as read up to now for a user, clearing their unread and mention counts; pass "me" for the connected account. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `channelIds` | array | yes |  | Channel IDs. IDs of the channels to mark read. Use List User Channels to find them. |

Output fields:

- `status`: Status
- `last_viewed_at_times`: Last Viewed At By Channel (datetime) (an object whose keys vary)

### `mattermost_move_channel`

**Move Channel.** Moves a public or private channel, with its messages, to another team. Fails if some members are not in the target team unless Force is "true", which removes them from the channel. Needs the manage_system permission. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `teamId` | string | yes |  | Target Team ID. ID (26 characters) of the team to move the channel to. Use List Teams or Get Team By Name to find it. |
| `force` | string | no |  | Force. "true" to remove channel members who are not in the target team and move anyway. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_patch_channel`

**Update Channel.** Changes a channel's name, display name, purpose or header; fields left empty stay as they are, and Clear Fields empties purpose or header. Direct and group messages only accept a header. Set at least one field. To switch public/private use Update Channel Privacy. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `name` | string | no |  | Name. New unique handle used in the channel URL: lowercase letters, numbers, "-" and "_". The default channel cannot be renamed. |
| `displayName` | string | no |  | Display Name. New channel name shown to users. |
| `purpose` | string | no |  | Purpose. New short description of what the channel is for. |
| `header` | string | no |  | Header. New Markdown text shown in the channel header. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty: "purpose" and/or "header". Do not also set a value for a cleared field. One of `"purpose"`, `"header"`. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_remove_channel_member`

**Remove Channel Member.** Removes one user from a public or private channel; pass "me" to leave it as the connected user. Add Channel Member reverses it. Members cannot be removed from direct or group messages or the default channel. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `status`: Status

### `mattermost_restore_channel`

**Restore Channel.** Unarchives a channel archived by Archive Channel, making it active again. Find archived channels with List Archived Channels. Fails if the channel is not archived. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. ID (26 characters) of the archived channel. Use List Archived Channels to find it. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_search_all_channels`

**Search All Channels.** Searches public and private channels across all teams by name, display name or purpose. An admin-level search; to search one team's channels as a regular member use Search Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. Text to match against the channel name, display name and purpose. |
| `teamIds` | array | no |  | Team IDs. Only channels in these teams. Use List Teams to find them. |
| `publicOnly` | string | no |  | Public. "true" to return public channels. Combine with Private to get both; leave both empty for both. One of `"true"`, `"false"`. |
| `privateOnly` | string | no |  | Private. "true" to return private channels. Combine with Public to get both; leave both empty for both. One of `"true"`, `"false"`. |
| `deleted` | string | no |  | Archived Only. "true" to return only archived channels. One of `"true"`, `"false"`. |
| `excludeDefaultChannels` | string | no |  | Exclude Default Channels. "true" to leave out default channels such as Town Square and Off-Topic. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `channels[].team_display_name`: Team Display Name
- `channels[].team_name`: Team Name
- `channels[].team_update_at`: Team Updated At (datetime)
- `total_count`: Total Count (number)

### `mattermost_search_channels`

**Search Channels.** Finds a team's public channels whose name or display name matches the term; users without permission to list the team's channels only get channels they belong to. Across all teams use Search All Channels; for an exact handle use Get Channel By Name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `term` | string | yes |  | Term. Text to match against the channel name and display name. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_search_group_channels`

**Search Group Messages.** Finds the connected user's group message channels (type "G", 3 to 8 people) whose members' usernames match the term. For channels by name use Search Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. Text to match against the usernames of the group message members. |

Output fields:

- `channels`: Channels
- `channels[].id`: Channel ID
- `channels[].create_at`: Created At (datetime)
- `channels[].update_at`: Updated At (datetime)
- `channels[].delete_at`: Deleted At (datetime)
- `channels[].team_id`: Team ID
- `channels[].type`: Type
- `channels[].display_name`: Display Name
- `channels[].name`: Name
- `channels[].header`: Header
- `channels[].purpose`: Purpose
- `channels[].last_post_at`: Last Post At (datetime)
- `channels[].total_msg_count`: Total Message Count (number)
- `channels[].extra_update_at`: Extra Updated At (datetime)
- `channels[].creator_id`: Creator ID
- `channels[].scheme_id`: Scheme ID
- `channels[].props`: Props
- `channels[].group_constrained`: Group Constrained (boolean)
- `channels[].autotranslation`: Autotranslation (boolean)
- `channels[].shared`: Shared (boolean)
- `channels[].total_msg_count_root`: Total Root Message Count (number)
- `channels[].policy_id`: Policy ID
- `channels[].last_root_post_at`: Last Root Post At (datetime)
- `channels[].banner_info`: Banner Info
- `channels[].policy_enforced`: Policy Enforced (boolean)
- `channels[].policy_auto_add`: Policy Auto Add (boolean)
- `channels[].policy_is_active`: Policy Is Active (boolean)
- `channels[].default_category_name`: Default Category Name
- `channels[].managed_category_name`: Managed Category Name
- `channels[].discoverable`: Discoverable (boolean)
- `channels[].disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)
- `count`: Count (number)

### `mattermost_set_channel_members`

**Set Channel Members.** Replaces the full member list of a public or private channel: listed users are added and EVERYONE NOT LISTED IS REMOVED. To add or remove one person use Add Channel Member or Remove Channel Member instead. Channel Admins, when given, become the only channel admins. Needs the manage_system permission and server 11.7+; direct and group messages are rejected. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `members` | array | yes |  | Members. User IDs that should be in the channel afterwards. Every current member not listed here (or in Channel Admins) is removed. |
| `channelAdmins` | array | no |  | Channel Admins. User IDs that should be channel admins afterwards; they are also kept as members and every other member is demoted. Leave empty to keep existing admin roles. |

Output fields:

- `batches`: Batches
- `batches[].added`: Added
- `batches[].removed`: Removed
- `count`: Count (number)

### `mattermost_update_channel_categories`

**Update Sidebar Categories.** Updates several sidebar categories of a user in one team in a single call, e.g. moving a channel from one category to another by giving both new channel lists; pass "me" for the connected account. Keys left out of a category stay as they are. Category IDs come from List Sidebar Categories. For one category use Update Sidebar Category. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `categories` | array | yes |  | Categories. Category changes, each an object with "id" plus any of "display_name", "channel_ids" (the full ordered list for that category), "sorting" ("alpha", "recent" or "manual"), "muted" and "collapsed" (true/false). Example: [{"id": "abc", "channel_ids": ["c1", "c2"]}]. |

Output fields:

- `categories`: Categories
- `categories[].id`: Category ID
- `categories[].user_id`: User ID
- `categories[].team_id`: Team ID
- `categories[].sort_order`: Sort Order (number)
- `categories[].sorting`: Sorting
- `categories[].type`: Type
- `categories[].display_name`: Display Name
- `categories[].muted`: Muted (boolean)
- `categories[].collapsed`: Collapsed (boolean)
- `categories[].channel_ids`: Channel IDs
- `count`: Count (number)

### `mattermost_update_channel_category_order`

**Update Sidebar Category Order.** Sets the top-to-bottom order of a user's sidebar categories in one team; pass "me" for the connected account. The list must contain every category ID from Get Sidebar Category Order, rearranged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `order` | array | yes |  | Category IDs In Order. All of the user's category IDs for this team, top to bottom. |

Output fields:

- `order`: Category Order
- `count`: Count (number)

### `mattermost_update_channel_category`

**Update Sidebar Category.** Changes one sidebar category of a user in a team: name, channel list and order, sorting, muted or collapsed; pass "me" for the connected account. Fields left empty stay as they are. Channel IDs replaces the category's whole channel list. Set at least one field; to change several categories at once use Update Sidebar Categories. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `categoryId` | string | yes |  | Category ID. Sidebar category ID. Use List Sidebar Categories to find it. |
| `displayName` | string | no |  | Display Name. New category name. Only custom categories can be renamed. |
| `channelIds` | array | no |  | Channel IDs. The full ordered list of channel IDs for this category; channels added here leave their old category. |
| `sorting` | string | no |  | Sorting. "alpha" for alphabetical, "recent" for most recent activity, "manual" for the Channel IDs order. One of `"alpha"`, `"recent"`, `"manual"`. |
| `muted` | string | no |  | Muted. "true" to mute every channel in the category, "false" to unmute. One of `"true"`, `"false"`. |
| `collapsed` | string | no |  | Collapsed. "true" to collapse the category in the sidebar, "false" to expand it. One of `"true"`, `"false"`. |

Output fields:

- `id`: Category ID
- `user_id`: User ID
- `team_id`: Team ID
- `sort_order`: Sort Order (number)
- `sorting`: Sorting
- `type`: Type
- `display_name`: Display Name
- `muted`: Muted (boolean)
- `collapsed`: Collapsed (boolean)
- `channel_ids`: Channel IDs

### `mattermost_update_channel_member_roles`

**Update Channel Member Role.** Promotes a channel member to channel admin or demotes them to a regular member. The user must already be in the channel (Add Channel Member). Needs the manage_channel_roles permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `role` | string | yes |  | Role. "admin" for channel admin, "member" for a regular channel member. One of `"admin"`, `"member"`. |

Output fields:

- `status`: Status

### `mattermost_update_channel_notify_props`

**Update Channel Notifications.** Changes a user's email, push and desktop notification levels and unread marking for one channel; pass "me" for the connected account. Fields left empty stay as they are; "default" falls back to the user's global setting. Set at least one field. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `desktop` | string | no |  | Desktop. One of "all", "mention", "none", "default". One of `"all"`, `"mention"`, `"none"`, `"default"`. |
| `push` | string | no |  | Push. One of "all", "mention", "none", "default". One of `"all"`, `"mention"`, `"none"`, `"default"`. |
| `email` | string | no |  | Email. One of "true", "false", "default". One of `"true"`, `"false"`, `"default"`. |
| `markUnread` | string | no |  | Mark Unread. One of "all", "mention". One of `"all"`, `"mention"`. |

Output fields:

- `status`: Status

### `mattermost_update_channel_privacy`

**Update Channel Privacy.** Makes a channel public ("O") or private ("P"). Converting to private hides it from non-members; converting back makes its history visible to the whole team. Direct and group messages cannot be converted. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `privacy` | string | yes |  | Privacy. "O" for a public channel, "P" for a private channel. One of `"O"`, `"P"`. |

Output fields:

- `id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `team_id`: Team ID
- `type`: Type
- `display_name`: Display Name
- `name`: Name
- `header`: Header
- `purpose`: Purpose
- `last_post_at`: Last Post At (datetime)
- `total_msg_count`: Total Message Count (number)
- `extra_update_at`: Extra Updated At (datetime)
- `creator_id`: Creator ID
- `scheme_id`: Scheme ID
- `props`: Props
- `group_constrained`: Group Constrained (boolean)
- `autotranslation`: Autotranslation (boolean)
- `shared`: Shared (boolean)
- `total_msg_count_root`: Total Root Message Count (number)
- `policy_id`: Policy ID
- `last_root_post_at`: Last Root Post At (datetime)
- `banner_info`: Banner Info
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `default_category_name`: Default Category Name
- `managed_category_name`: Managed Category Name
- `discoverable`: Discoverable (boolean)
- `disable_join_leave_messages`: Join And Leave Messages Disabled (boolean)

### `mattermost_create_command`

**Create Slash Command.** Creates a custom slash command in a team that calls the given URL when a user types "/<trigger>". Needs custom slash commands enabled on the server. Not idempotent: a trigger word already used in the team fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `trigger` | string | yes |  | Trigger Word. Word that runs the command, without the leading "/", e.g. "deploy". |
| `url` | string | yes |  | Request URL. URL Mattermost calls when the command runs. |
| `method` | string | yes |  | Request Method. "P" for POST, "G" for GET. One of `"P"`, `"G"`. |
| `displayName` | string | no |  | Title. Command title shown in the integrations list. |
| `description` | string | no |  | Description. What the command does. |
| `username` | string | no |  | Response Username. Username the command's responses are posted as. |
| `autoComplete` | string | no |  | Autocomplete. "true" to list the command in the slash-command autocomplete. Defaults to "false". One of `"true"`, `"false"`. |
| `autoCompleteDesc` | string | no |  | Autocomplete Description. Description shown in autocomplete. |
| `autoCompleteHint` | string | no |  | Autocomplete Hint. Argument hint shown in autocomplete, e.g. "[environment]". |

Output fields:

- `id`: Command ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `team_id`: Team ID
- `trigger`: Trigger Word
- `method`: HTTP Method
- `username`: Username
- `icon_url`: Icon URL (image)
- `auto_complete`: Autocomplete (boolean)
- `auto_complete_desc`: Autocomplete Description
- `auto_complete_hint`: Autocomplete Hint
- `display_name`: Display Name
- `description`: Description
- `url`: Request URL (url)
- `plugin_id`: Plugin ID

### `mattermost_delete_command`

**Delete Slash Command.** Permanently deletes a custom slash command. Takes the ID from List Slash Commands or Create Slash Command. Needs the manage_slash_commands permission in the command's team. Not idempotent: a second call fails because the command is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commandId` | string | yes |  | Command ID. Custom slash command ID (26 characters). Use List Slash Commands or Create Slash Command to find it. |

Output fields:

- `status`: Status

### `mattermost_execute_command`

**Execute Slash Command.** Runs a built-in or custom slash command in a channel as the connected user, exactly as if typed there, and returns the command's response. Use List Slash Commands to see which triggers exist in the team. Not idempotent: the command's effect happens again on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `command` | string | yes |  | Command. Full command with its leading "/" and arguments, e.g. "/echo hello". |

Output fields:

- `response_type`: Response Type
- `text`: Text
- `username`: Username
- `channel_id`: Channel ID
- `icon_url`: Icon URL (image)
- `type`: Type
- `props`: Props
- `goto_location`: Go To Location
- `trigger_id`: Trigger ID
- `skip_slack_parsing`: Skip Slack Parsing (boolean)
- `attachments`: Attachments
- `extra_responses`: Extra Responses

### `mattermost_get_command`

**Get Slash Command.** Returns one custom slash command with its trigger, request URL, method and token. Takes the ID from List Slash Commands or Create Slash Command. Needs the manage_slash_commands permission in the command's team. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commandId` | string | yes |  | Command ID. Custom slash command ID (26 characters). Use List Slash Commands or Create Slash Command to find it. |

Output fields:

- `id`: Command ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `team_id`: Team ID
- `trigger`: Trigger Word
- `method`: HTTP Method
- `username`: Username
- `icon_url`: Icon URL (image)
- `auto_complete`: Autocomplete (boolean)
- `auto_complete_desc`: Autocomplete Description
- `auto_complete_hint`: Autocomplete Hint
- `display_name`: Display Name
- `description`: Description
- `url`: Request URL (url)
- `plugin_id`: Plugin ID

### `mattermost_list_commands`

**List Slash Commands.** Returns the slash commands available in a team: the built-in system commands plus the custom ones the connection may manage, or only the custom ones with Custom Only set to "true". Listing custom commands needs the manage_slash_commands permission. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `customOnly` | string | no |  | Custom Only. "true" to return only custom slash commands. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `commands`: Commands
- `commands[].id`: Command ID
- `commands[].create_at`: Created At (datetime)
- `commands[].update_at`: Updated At (datetime)
- `commands[].delete_at`: Deleted At (datetime)
- `commands[].creator_id`: Creator ID
- `commands[].team_id`: Team ID
- `commands[].trigger`: Trigger Word
- `commands[].method`: HTTP Method
- `commands[].username`: Username
- `commands[].icon_url`: Icon URL (image)
- `commands[].auto_complete`: Autocomplete (boolean)
- `commands[].auto_complete_desc`: Autocomplete Description
- `commands[].auto_complete_hint`: Autocomplete Hint
- `commands[].display_name`: Display Name
- `commands[].description`: Description
- `commands[].url`: Request URL (url)
- `commands[].plugin_id`: Plugin ID
- `count`: Count (number)

### `mattermost_move_command`

**Move Slash Command.** Moves a custom slash command to another team. Takes the ID from List Slash Commands or Create Slash Command. Needs the manage_slash_commands permission in both teams; fails if the trigger word is already used in the destination team. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commandId` | string | yes |  | Command ID. Custom slash command ID (26 characters). Use List Slash Commands or Create Slash Command to find it. |
| `teamId` | string | yes |  | Destination Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `status`: Status

### `mattermost_regenerate_command_token`

**Regenerate Slash Command Token.** Issues a new verification token for a custom slash command; the old token stops working, so the receiving service must be updated. Takes the ID from List Slash Commands or Create Slash Command. Not idempotent: each call issues a different token. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commandId` | string | yes |  | Command ID. Custom slash command ID (26 characters). Use List Slash Commands or Create Slash Command to find it. |

### `mattermost_update_command`

**Update Slash Command.** Changes a custom slash command's trigger, URL, method, title, description, response username or autocomplete settings; fields not given keep their value. Takes the ID from List Slash Commands or Create Slash Command. Use Move Slash Command to change its team. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commandId` | string | yes |  | Command ID. Custom slash command ID (26 characters). Use List Slash Commands or Create Slash Command to find it. |
| `trigger` | string | no |  | Trigger Word. Word that runs the command, without the leading "/", e.g. "deploy". |
| `url` | string | no |  | Request URL. URL Mattermost calls when the command runs. |
| `method` | string | no |  | Request Method. "P" for POST, "G" for GET. One of `"P"`, `"G"`. |
| `displayName` | string | no |  | Title. Command title shown in the integrations list. |
| `description` | string | no |  | Description. What the command does. |
| `username` | string | no |  | Response Username. Username the command's responses are posted as. |
| `autoComplete` | string | no |  | Autocomplete. "true" to list the command in the slash-command autocomplete, "false" to hide it. One of `"true"`, `"false"`. |
| `autoCompleteDesc` | string | no |  | Autocomplete Description. Description shown in autocomplete. |
| `autoCompleteHint` | string | no |  | Autocomplete Hint. Argument hint shown in autocomplete, e.g. "[environment]". |

Output fields:

- `id`: Command ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `team_id`: Team ID
- `trigger`: Trigger Word
- `method`: HTTP Method
- `username`: Username
- `icon_url`: Icon URL (image)
- `auto_complete`: Autocomplete (boolean)
- `auto_complete_desc`: Autocomplete Description
- `auto_complete_hint`: Autocomplete Hint
- `display_name`: Display Name
- `description`: Description
- `url`: Request URL (url)
- `plugin_id`: Plugin ID

### `mattermost_create_emoji`

**Create Custom Emoji.** Uploads an image (GIF, PNG or JPEG, up to 512 KB) as a custom emoji with the given name. Needs custom emoji enabled on the server. Not idempotent: a taken name fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Emoji name without colons: lowercase letters, numbers, "-", "+" and "_", e.g. "party_parrot". |
| `image` | file | yes |  | Image. GIF, PNG or JPEG image, up to 512 KB. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: Emoji ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `name`: Name

### `mattermost_delete_emoji`

**Delete Custom Emoji.** Permanently deletes a custom emoji; existing reactions with it stop rendering. Needs to be the emoji's creator or have manage_team / manage_system permission. Not idempotent: a second call fails because the emoji is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emojiId` | string | yes |  | Emoji ID. Custom emoji ID (26 characters). Use List Custom Emojis, Search Custom Emojis or Get Custom Emoji By Name to find it. |

Output fields:

- `status`: Status

### `mattermost_get_emoji_by_name`

**Get Custom Emoji By Name.** Returns one custom emoji (ID, name, creator) by its exact name. Built-in emoji like "thumbsup" are not found. Use Get Custom Emojis By Names for several at once. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emojiName` | string | yes |  | Emoji Name. Exact custom emoji name without colons, e.g. "party_parrot". |

Output fields:

- `id`: Emoji ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `name`: Name

### `mattermost_get_emoji_image`

**Get Custom Emoji Image.** Downloads a custom emoji's image (GIF, PNG or JPEG) and returns it as a file. Takes the emoji ID from List Custom Emojis, Search Custom Emojis or Get Custom Emoji By Name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emojiId` | string | yes |  | Emoji ID. Custom emoji ID (26 characters). Use List Custom Emojis, Search Custom Emojis or Get Custom Emoji By Name to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_emoji`

**Get Custom Emoji.** Returns one custom emoji (ID, name, creator) by its ID. Use Get Custom Emoji By Name when only the name is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emojiId` | string | yes |  | Emoji ID. Custom emoji ID (26 characters). Use List Custom Emojis, Search Custom Emojis or Get Custom Emoji By Name to find it. |

Output fields:

- `id`: Emoji ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `creator_id`: Creator ID
- `name`: Name

### `mattermost_get_emojis_by_names`

**Get Custom Emojis By Names.** Returns the custom emoji matching the given exact names (up to 200); names that match no custom emoji are left out. Needs server 9.2 or later. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `names` | array | yes |  | Emoji Names. Exact custom emoji names without colons, e.g. ["party_parrot"]. |

Output fields:

- `emojis`: Emojis
- `emojis[].id`: Emoji ID
- `emojis[].create_at`: Created At (datetime)
- `emojis[].update_at`: Updated At (datetime)
- `emojis[].delete_at`: Deleted At (datetime)
- `emojis[].creator_id`: Creator ID
- `emojis[].name`: Name
- `count`: Count (number)

### `mattermost_list_emojis`

**List Custom Emojis.** Returns a page of the server's custom emoji (ID, name, creator); built-in emoji are not included. Use Search Custom Emojis to find one by name fragment. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sort` | string | no |  | Sort. "name" to sort by emoji name. Defaults to no sorting. One of `"name"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `emojis`: Emojis
- `emojis[].id`: Emoji ID
- `emojis[].create_at`: Created At (datetime)
- `emojis[].update_at`: Updated At (datetime)
- `emojis[].delete_at`: Deleted At (datetime)
- `emojis[].creator_id`: Creator ID
- `emojis[].name`: Name
- `count`: Count (number)

### `mattermost_search_emojis`

**Search Custom Emojis.** Finds custom emoji whose name contains the term (or starts with it, with Prefix Only set to "true"); returns at most 200. Built-in emoji are not included. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. Text to match against emoji names. |
| `prefixOnly` | string | no |  | Prefix Only. "true" to match only names starting with the term. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `emojis`: Emojis
- `emojis[].id`: Emoji ID
- `emojis[].create_at`: Created At (datetime)
- `emojis[].update_at`: Updated At (datetime)
- `emojis[].delete_at`: Deleted At (datetime)
- `emojis[].creator_id`: Creator ID
- `emojis[].name`: Name
- `count`: Count (number)

### `mattermost_download_file`

**Download File.** Downloads a file uploaded to Mattermost and returns it as a file. Needs read access to the file's channel. Use Get File Info for the name, size and type without downloading. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File ID (26 characters). Use Upload File, Search Files or List Post Files to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_file_info`

**Get File Info.** Returns a file's stored metadata (name, extension, size, MIME type, uploader, post and channel) without downloading it. Use Download File for the contents. Needs read access to the file's channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File ID (26 characters). Use Upload File, Search Files or List Post Files to find it. |

Output fields:

- `id`: File ID
- `user_id`: User ID
- `channel_id`: Channel ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `name`: File Name
- `extension`: Extension
- `size`: Size (filesize)
- `mime_type`: MIME Type
- `width`: Width (number)
- `height`: Height (number)
- `has_preview_image`: Has Preview Image (boolean)
- `mini_preview`: Mini Preview
- `remote_id`: Remote ID
- `archived`: Archived (boolean)

### `mattermost_get_file_preview`

**Get File Preview.** Downloads the larger JPEG preview Mattermost made for an image file. Only image files have one; others fail. Needs read access to the file's channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File ID (26 characters). Use Upload File, Search Files or List Post Files to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_file_public_link`

**Get File Public Link.** Returns a public link anyone can open without a Mattermost account. Needs public file links enabled on the server, and the file must already be attached to a post. Needs read access to the file's channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File ID (26 characters). Use Upload File, Search Files or List Post Files to find it. |

Output fields:

- `link`: Public Link (url)

### `mattermost_get_file_thumbnail`

**Get File Thumbnail.** Downloads the small JPEG thumbnail Mattermost made for an image file. Only image files have one; others fail. Needs read access to the file's channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File ID (26 characters). Use Upload File, Search Files or List Post Files to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_search_files`

**Search Files.** Searches files posted in one team, or in all of the connected user's teams when Team ID is empty, by name, extension and (when content extraction is on) content. Terms accept "from:username", "in:channel-name" and "ext:pdf". Returns file IDs for Download File and Get File Info. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | no |  | Team ID. Team ID (26 characters) to search in. Leave empty to search all of the connected user's teams. Use List Teams or Get Team By Name to find it. |
| `terms` | string | yes |  | Terms. Search terms, e.g. "report ext:pdf from:alice in:town-square". |
| `isOrSearch` | string | no |  | Match Any Term. "true" to match files with any of the terms instead of all of them. Defaults to "false". One of `"true"`, `"false"`. |
| `includeDeletedChannels` | string | no |  | Include Archived Channels. "true" to also search files in archived channels. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `order`: File Order
- `file_infos`: Files (an object whose keys vary)
- `file_infos.id`: File ID
- `file_infos.user_id`: User ID
- `file_infos.channel_id`: Channel ID
- `file_infos.create_at`: Created At (datetime)
- `file_infos.update_at`: Updated At (datetime)
- `file_infos.delete_at`: Deleted At (datetime)
- `file_infos.name`: File Name
- `file_infos.extension`: Extension
- `file_infos.size`: Size (filesize)
- `file_infos.mime_type`: MIME Type
- `file_infos.width`: Width (number)
- `file_infos.height`: Height (number)
- `file_infos.has_preview_image`: Has Preview Image (boolean)
- `file_infos.mini_preview`: Mini Preview
- `file_infos.remote_id`: Remote ID
- `file_infos.archived`: Archived (boolean)
- `file_infos.post_id`: Post ID
- `next_file_info_id`: Next File ID
- `prev_file_info_id`: Previous File ID
- `first_inaccessible_file_time`: First Inaccessible File Time (datetime)

### `mattermost_upload_file`

**Upload File.** Uploads a file into a channel and returns its file ID; the file stays hidden until a post attaches it, so pass the ID to Create Post (File IDs) or Create Bookmark. Not idempotent: each call stores a new file. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `file` | file | yes |  | File. File to upload. Files are not supported; an action that needs one fails. |
| `fileName` | string | no |  | File Name. Name to store the file under, with extension. Defaults to the file's own name. |

Output fields:

- `file_infos`: Files
- `file_infos[].id`: File ID
- `file_infos[].user_id`: User ID
- `file_infos[].channel_id`: Channel ID
- `file_infos[].create_at`: Created At (datetime)
- `file_infos[].update_at`: Updated At (datetime)
- `file_infos[].delete_at`: Deleted At (datetime)
- `file_infos[].name`: File Name
- `file_infos[].extension`: Extension
- `file_infos[].size`: Size (filesize)
- `file_infos[].mime_type`: MIME Type
- `file_infos[].width`: Width (number)
- `file_infos[].height`: Height (number)
- `file_infos[].has_preview_image`: Has Preview Image (boolean)
- `file_infos[].mini_preview`: Mini Preview
- `file_infos[].remote_id`: Remote ID
- `file_infos[].archived`: Archived (boolean)
- `client_ids`: Client IDs

### `mattermost_create_post`

**Create Post.** Posts a message to a channel, or replies in a thread when Root ID is set. Attach files by passing File IDs from Upload File. Not idempotent: each call creates a separate post. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `message` | string | yes |  | Message. Message text; Markdown is supported. |
| `rootId` | string | no |  | Root ID. ID of the thread root post to reply to. Leave empty to start a new post. |
| `fileIds` | array | no |  | File IDs. Up to 10 file IDs from Upload File, uploaded to the same channel. |

Output fields:

- `id`: Post ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `edit_at`: Edited At (datetime)
- `delete_at`: Deleted At (datetime)
- `is_pinned`: Pinned (boolean)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `original_id`: Original Post ID
- `message`: Message
- `type`: Type
- `hashtags`: Hashtags
- `file_ids`: File IDs
- `pending_post_id`: Pending Post ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `participants`: Participants
- `props`: Props
- `metadata`: Metadata
- `remote_id`: Remote ID

### `mattermost_delete_post`

**Delete Post.** Deletes a post; deleting a thread root also deletes its replies. Users can no longer see or restore it. Only the author or a user with permission to delete others' posts can do this. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `status`: Status

### `mattermost_get_post_edit_history`

**Get Post Edit History.** Returns the past versions of a post the connected user wrote, each with its own ID to pass to Restore Post Version. Only the author can read it. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `versions`: Versions
- `versions[].id`: Post ID
- `versions[].create_at`: Created At (datetime)
- `versions[].update_at`: Updated At (datetime)
- `versions[].edit_at`: Edited At (datetime)
- `versions[].delete_at`: Deleted At (datetime)
- `versions[].is_pinned`: Pinned (boolean)
- `versions[].user_id`: User ID
- `versions[].channel_id`: Channel ID
- `versions[].root_id`: Root Post ID
- `versions[].original_id`: Original Post ID
- `versions[].message`: Message
- `versions[].type`: Type
- `versions[].hashtags`: Hashtags
- `versions[].file_ids`: File IDs
- `versions[].pending_post_id`: Pending Post ID
- `versions[].reply_count`: Reply Count (number)
- `versions[].last_reply_at`: Last Reply At (datetime)
- `versions[].participants`: Participants
- `versions[].props`: Props
- `versions[].metadata`: Metadata
- `versions[].remote_id`: Remote ID
- `count`: Count (number)

### `mattermost_get_post_info`

**Get Post Info.** Returns the channel and team a post belongs to (IDs, types, display names) and whether the connected user has joined them, without returning the post itself. Use Get Post for the message. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `channel_id`: Channel ID
- `channel_type`: Channel Type
- `channel_display_name`: Channel Display Name
- `has_joined_channel`: Has Joined Channel (boolean)
- `team_id`: Team ID
- `team_type`: Team Type
- `team_display_name`: Team Display Name
- `has_joined_team`: Has Joined Team (boolean)

### `mattermost_get_post_thread`

**Get Post Thread.** Returns the root post and all replies of the thread that contains the given post (root or any reply). Use Get Post for a single post. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.metadata`: Metadata
- `has_next`: Has Next (boolean)

### `mattermost_get_post`

**Get Post.** Returns one post with its message, author, channel, thread root and metadata. Use Get Post Thread for the whole conversation around it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `includeDeleted` | string | no |  | Include Deleted. "true" to return the post even if it was deleted; needs system admin permission. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `id`: Post ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `edit_at`: Edited At (datetime)
- `delete_at`: Deleted At (datetime)
- `is_pinned`: Pinned (boolean)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `original_id`: Original Post ID
- `message`: Message
- `type`: Type
- `hashtags`: Hashtags
- `file_ids`: File IDs
- `pending_post_id`: Pending Post ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `participants`: Participants
- `props`: Props
- `metadata`: Metadata
- `remote_id`: Remote ID

### `mattermost_get_posts_by_ids`

**Get Posts By IDs.** Returns the posts with the given IDs in one call; IDs the connected user cannot read are left out. Use Get Post for a single post. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postIds` | array | yes |  | Post IDs. Post IDs (26 characters each). Use List Channel Posts or Search Posts to find them. |

Output fields:

- `posts`: Posts
- `posts[].id`: Post ID
- `posts[].create_at`: Created At (datetime)
- `posts[].update_at`: Updated At (datetime)
- `posts[].edit_at`: Edited At (datetime)
- `posts[].delete_at`: Deleted At (datetime)
- `posts[].is_pinned`: Pinned (boolean)
- `posts[].user_id`: User ID
- `posts[].channel_id`: Channel ID
- `posts[].root_id`: Root Post ID
- `posts[].original_id`: Original Post ID
- `posts[].message`: Message
- `posts[].type`: Type
- `posts[].hashtags`: Hashtags
- `posts[].file_ids`: File IDs
- `posts[].pending_post_id`: Pending Post ID
- `posts[].reply_count`: Reply Count (number)
- `posts[].last_reply_at`: Last Reply At (datetime)
- `posts[].participants`: Participants
- `posts[].props`: Props
- `posts[].metadata`: Metadata
- `count`: Count (number)

### `mattermost_list_channel_posts`

**List Channel Posts.** Returns a page of posts in a channel, newest first, or with Since every post changed after that time (up to 1000). Since cannot be combined with Before, After, Page or Per Page. Use Search Posts to find posts by text. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `since` | number | no |  | Since. Only posts created or changed after this time, in milliseconds since epoch. |
| `before` | string | no |  | Before Post ID. Only posts that came before this post ID. |
| `after` | string | no |  | After Post ID. Only posts that came after this post ID. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.props.username`: Username
- `posts.props.addedUserId`: Added User ID
- `posts.props.addedUsername`: Added Username
- `posts.props.userId`: User ID
- `posts.props.new_purpose`: New Purpose
- `posts.props.old_purpose`: Old Purpose
- `posts.props.new_header`: New Header
- `posts.props.old_header`: Old Header
- `posts.remote_id`: Remote ID
- `posts.metadata`: Metadata
- `posts.metadata.files`: Files
- `posts.metadata.files[].id`: File ID
- `posts.metadata.files[].user_id`: User ID
- `posts.metadata.files[].channel_id`: Channel ID
- `posts.metadata.files[].create_at`: Created At (datetime)
- `posts.metadata.files[].update_at`: Updated At (datetime)
- `posts.metadata.files[].delete_at`: Deleted At (datetime)
- `posts.metadata.files[].name`: File Name
- `posts.metadata.files[].extension`: Extension
- `posts.metadata.files[].size`: Size (filesize)
- `posts.metadata.files[].mime_type`: MIME Type
- `posts.metadata.files[].width`: Width (number)
- `posts.metadata.files[].height`: Height (number)
- `posts.metadata.files[].has_preview_image`: Has Preview Image (boolean)
- `posts.metadata.files[].mini_preview`: Mini Preview
- `posts.metadata.files[].remote_id`: Remote ID
- `posts.metadata.files[].archived`: Archived (boolean)
- `posts.metadata.files[].post_id`: Post ID

### `mattermost_list_flagged_posts`

**List Saved Posts.** Returns the posts a user has saved (flagged), optionally limited to one team or channel; pass "me" for the connected account. Only posts in channels the user belongs to are returned. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | no |  | Team ID. Only saved posts in this team (26 characters). Use List Teams or Get Team By Name to find it. |
| `channelId` | string | no |  | Channel ID. Only saved posts in this channel (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.metadata`: Metadata

### `mattermost_list_post_files`

**List Post Files.** Returns the info (ID, name, extension, size, MIME type) of every file attached to a post. Pass a file ID to the file actions to download or link it. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `includeDeleted` | string | no |  | Include Deleted. "true" to include files of a deleted post; needs system admin permission. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `files[].id`: File ID
- `files[].user_id`: User ID
- `files[].channel_id`: Channel ID
- `files[].create_at`: Created At (datetime)
- `files[].update_at`: Updated At (datetime)
- `files[].delete_at`: Deleted At (datetime)
- `files[].name`: File Name
- `files[].extension`: Extension
- `files[].size`: Size (filesize)
- `files[].mime_type`: MIME Type
- `files[].width`: Width (number)
- `files[].height`: Height (number)
- `files[].has_preview_image`: Has Preview Image (boolean)
- `files[].mini_preview`: Mini Preview
- `files[].remote_id`: Remote ID
- `files[].archived`: Archived (boolean)
- `files[].post_id`: Post ID
- `count`: Count (number)

### `mattermost_list_unread_posts`

**List Unread Posts.** Returns the oldest unread post of a user in a channel plus the posts around it, newest first; pass "me" for the connected account. Use List Channel Posts for the latest posts regardless of read state. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `limitBefore` | number | no |  | Limit Before. Number of read posts before the oldest unread post, up to 200. Defaults to 60. |
| `limitAfter` | number | no |  | Limit After. Number of posts from the oldest unread post onward, up to 200. Defaults to 60. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.props.username`: Username
- `posts.props.addedUserId`: Added User ID
- `posts.props.addedUsername`: Added Username
- `posts.props.userId`: User ID
- `posts.props.new_purpose`: New Purpose
- `posts.props.old_purpose`: Old Purpose
- `posts.props.new_header`: New Header
- `posts.props.old_header`: Old Header
- `posts.remote_id`: Remote ID
- `posts.metadata`: Metadata
- `posts.metadata.files`: Files
- `posts.metadata.files[].id`: File ID
- `posts.metadata.files[].user_id`: User ID
- `posts.metadata.files[].channel_id`: Channel ID
- `posts.metadata.files[].create_at`: Created At (datetime)
- `posts.metadata.files[].update_at`: Updated At (datetime)
- `posts.metadata.files[].delete_at`: Deleted At (datetime)
- `posts.metadata.files[].name`: File Name
- `posts.metadata.files[].extension`: Extension
- `posts.metadata.files[].size`: Size (filesize)
- `posts.metadata.files[].mime_type`: MIME Type
- `posts.metadata.files[].width`: Width (number)
- `posts.metadata.files[].height`: Height (number)
- `posts.metadata.files[].has_preview_image`: Has Preview Image (boolean)
- `posts.metadata.files[].mini_preview`: Mini Preview
- `posts.metadata.files[].remote_id`: Remote ID
- `posts.metadata.files[].archived`: Archived (boolean)
- `posts.metadata.files[].post_id`: Post ID

### `mattermost_mark_post_unread`

**Mark Post Unread.** Marks the post's channel as unread for a user starting at that post; pass "me" for the connected account. To mark a reply unread in a followed thread use Mark Thread Unread. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `team_id`: Team ID
- `channel_id`: Channel ID
- `msg_count`: Message Count (number)
- `mention_count`: Mention Count (number)
- `mention_count_root`: Root Mention Count (number)
- `urgent_mention_count`: Urgent Mention Count (number)
- `msg_count_root`: Root Message Count (number)
- `user_id`: User ID
- `last_viewed_at`: Last Viewed At (datetime)

### `mattermost_patch_post`

**Update Post.** Edits a post's message, pinned state or attached files; fields left empty stay as they are. File IDs replace the attachment list. Set at least one field. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `message` | string | no |  | Message. New message text; Markdown is supported. |
| `isPinned` | string | no |  | Is Pinned. "true" to pin the post to its channel, "false" to unpin it. One of `"true"`, `"false"`. |
| `fileIds` | array | no |  | File IDs. Replaces the attached files with these file IDs from Upload File. |

Output fields:

- `id`: Post ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `edit_at`: Edited At (datetime)
- `delete_at`: Deleted At (datetime)
- `is_pinned`: Pinned (boolean)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `original_id`: Original Post ID
- `message`: Message
- `type`: Type
- `hashtags`: Hashtags
- `file_ids`: File IDs
- `pending_post_id`: Pending Post ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `participants`: Participants
- `props`: Props
- `metadata`: Metadata

### `mattermost_pin_post`

**Pin Post.** Pins a post to its channel so it shows in the channel's pinned list. Pinning an already pinned post keeps it pinned. Undo with Unpin Post. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `status`: Status

### `mattermost_restore_post_version`

**Restore Post Version.** Restores a post the connected user wrote to an earlier version from Get Post Edit History; the current text becomes a new history entry. Only the author can do this. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `versionId` | string | yes |  | Version ID. ID (26 characters) of the past version to restore. Use Get Post Edit History to find it. |

Output fields:

- `id`: Post ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `edit_at`: Edited At (datetime)
- `delete_at`: Deleted At (datetime)
- `is_pinned`: Pinned (boolean)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `original_id`: Original Post ID
- `message`: Message
- `type`: Type
- `hashtags`: Hashtags
- `file_ids`: File IDs
- `pending_post_id`: Pending Post ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `participants`: Participants
- `props`: Props
- `metadata`: Metadata

### `mattermost_search_posts`

**Search Posts.** Searches the posts the connected user can see, in one team when Team ID is set, otherwise across all teams. Terms support Mattermost search modifiers such as from:username, in:channel-name, before:/after:/on: YYYY-MM-DD and "exact phrase". Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `terms` | string | yes |  | Terms. Search text. Add from:username for a user's posts or in:channel-name (the channel name, not its display name) for one channel. |
| `teamId` | string | no |  | Team ID. Team ID (26 characters) to search in. Leave empty to search all teams. Use List Teams or Get Team By Name to find it. |
| `isOrSearch` | string | no |  | Match Any Term. "true" to match posts with any of the terms instead of all of them. Defaults to "false". One of `"true"`, `"false"`. |
| `includeDeletedChannels` | string | no |  | Include Archived Channels. "true" to also search archived channels. Defaults to "false". One of `"true"`, `"false"`. |
| `timeZoneOffset` | number | no |  | Time Zone Offset. Offset from UTC in seconds, used for date modifiers such as on:. Defaults to 0. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `order`: Post Order
- `next_post_id`: Next Post ID
- `prev_post_id`: Previous Post ID
- `first_inaccessible_post_time`: First Inaccessible Post Time (datetime)
- `posts`: Posts (an object whose keys vary)
- `posts.id`: Post ID
- `posts.create_at`: Created At (datetime)
- `posts.update_at`: Updated At (datetime)
- `posts.edit_at`: Edited At (datetime)
- `posts.delete_at`: Deleted At (datetime)
- `posts.is_pinned`: Pinned (boolean)
- `posts.user_id`: User ID
- `posts.channel_id`: Channel ID
- `posts.root_id`: Root Post ID
- `posts.original_id`: Original Post ID
- `posts.message`: Message
- `posts.type`: Type
- `posts.hashtags`: Hashtags
- `posts.file_ids`: File IDs
- `posts.pending_post_id`: Pending Post ID
- `posts.reply_count`: Reply Count (number)
- `posts.last_reply_at`: Last Reply At (datetime)
- `posts.participants`: Participants
- `posts.props`: Props
- `posts.metadata`: Metadata
- `posts.remote_id`: Remote ID
- `matches`: Matches

### `mattermost_send_ephemeral_post`

**Send Ephemeral Post.** Shows a temporary message in a channel that only the target user sees; it is not stored and disappears on reload. Use Create Post for a normal message. Needs system admin permission. Not idempotent: each call shows another message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | Target User ID. ID (26 characters) of the user who will see the message. Use Get User By Username or Search Users to find it. |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `message` | string | yes |  | Message. Message text; Markdown is supported. |

Output fields:

- `id`: Post ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `edit_at`: Edited At (datetime)
- `delete_at`: Deleted At (datetime)
- `is_pinned`: Pinned (boolean)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `original_id`: Original Post ID
- `message`: Message
- `type`: Type
- `hashtags`: Hashtags
- `file_ids`: File IDs
- `pending_post_id`: Pending Post ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `participants`: Participants
- `props`: Props
- `metadata`: Metadata

### `mattermost_set_post_reminder`

**Set Post Reminder.** Schedules a reminder about a post; at Target Time the system bot messages the user about it. Pass "me" for the connected account. Setting it again for the same post replaces the earlier time. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `targetTime` | number | yes |  | Target Time. When to send the reminder, in seconds since epoch (not milliseconds). |

Output fields:

- `status`: Status

### `mattermost_unpin_post`

**Unpin Post.** Removes a post from its channel's pinned list; the post itself stays. Unpinning a post that is not pinned changes nothing. Undo with Pin Post. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `status`: Status

### `mattermost_delete_preferences`

**Delete Preferences.** Deletes the listed preferences (matched by user_id, category and name) of a user, so they fall back to their defaults. Another user needs permission to edit other users. The entries to delete come from List Preferences. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `preferences` | JSON | yes |  | Preferences. JSON array of up to 100 preferences to delete, each {"user_id", "category", "name", "value"} as returned by List Preferences. user_id is the 26-character ID of the same user (not "me"). |

Output fields:

- `status`: Status

### `mattermost_get_preference`

**Get Preference.** Returns one saved preference of a user by category and name; pass "me" for the connected account. Fails when it was never set. Categories and names come from List Preferences. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `category` | string | yes |  | Category. Preference category, e.g. "display_settings". |
| `name` | string | yes |  | Name. Preference name within the category, e.g. "use_military_time". |

Output fields:

- `user_id`: User ID
- `category`: Category
- `name`: Name
- `value`: Value

### `mattermost_list_preferences_by_category`

**List Preferences By Category.** Returns a user's saved preferences in one category, e.g. "display_settings"; pass "me" for the connected account. Category names come from List Preferences; for one preference use Get Preference. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `category` | string | yes |  | Category. Preference category, e.g. "display_settings", "notifications" or "favorite_channel". |

Output fields:

- `preferences`: Preferences
- `preferences[].user_id`: User ID
- `preferences[].category`: Category
- `preferences[].name`: Name
- `preferences[].value`: Value
- `count`: Count (number)

### `mattermost_list_preferences`

**List Preferences.** Returns every saved preference (category, name, value) of a user; pass "me" for the connected account. To read one category use List Preferences By Category. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `preferences`: Preferences
- `preferences[].user_id`: User ID
- `preferences[].category`: Category
- `preferences[].name`: Name
- `preferences[].value`: Value
- `count`: Count (number)

### `mattermost_save_preferences`

**Save Preferences.** Creates or overwrites up to 100 preferences (user_id, category, name, value) of a user; preferences not listed are left alone. Another user needs permission to edit other users. Existing categories and names come from List Preferences. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `preferences` | JSON | yes |  | Preferences. JSON array of 1 to 100 preferences, each {"user_id", "category", "name", "value"}. user_id is the 26-character ID of the same user (not "me"), e.g. [{"user_id": "...", "category": "display_settings", "name": "use_military_time", "value": "true"}]. |

Output fields:

- `status`: Status

### `mattermost_add_reaction`

**Add Reaction.** Adds an emoji reaction to a post as the connected user. Repeating the same emoji on the same post keeps a single reaction. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `emojiName` | string | yes |  | Emoji Name. Emoji name without colons, e.g. "thumbsup" or a custom emoji name. |

Output fields:

- `user_id`: User ID
- `post_id`: Post ID
- `emoji_name`: Emoji Name
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `remote_id`: Remote ID
- `channel_id`: Channel ID

### `mattermost_list_reactions`

**List Reactions.** Returns every emoji reaction on a post, one entry per user and emoji, with who reacted and when. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |

Output fields:

- `reactions`: Reactions
- `reactions[].user_id`: User ID
- `reactions[].post_id`: Post ID
- `reactions[].emoji_name`: Emoji Name
- `reactions[].create_at`: Created At (datetime)
- `reactions[].update_at`: Updated At (datetime)
- `reactions[].delete_at`: Deleted At (datetime)
- `reactions[].remote_id`: Remote ID
- `reactions[].channel_id`: Channel ID
- `count`: Count (number)

### `mattermost_remove_reaction`

**Remove Reaction.** Removes one emoji reaction a user left on a post; pass "me" for the connected account. Removing someone else's reaction needs admin permission. Undo with Add Reaction. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `postId` | string | yes |  | Post ID. Post ID (26 characters). Use List Channel Posts, Search Posts or Create Post to find it. |
| `emojiName` | string | yes |  | Emoji Name. Emoji name without colons, e.g. "thumbsup". Use List Reactions to see the reactions on a post. |

Output fields:

- `status`: Status

### `mattermost_count_user_reports`

**Count User Reports.** Returns how many users match the same filters as List User Reports, for sizing a report before paging through it. Needs permission to read users in the System Console. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchTerm` | string | no |  | Search Term. Filters users by username, name or email. |
| `teamFilter` | string | no |  | Team ID. Only users in this team. |

Output fields:

- `count`: Count (number)

### `mattermost_list_user_reports`

**List User Reports.** Returns a sorted page of users with their activity stats (last login, last post, post counts) for admin reporting. Needs permission to read users in the System Console. To page, pass the last row's sort-column value and ID as From Column Value and From ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sortColumn` | string | no |  | Sort Column. Column to sort by. Defaults to "Username". One of `"Username"`, `"Email"`, `"CreateAt"`, `"DisplayName"`, `"LastLoginAt"`, `"LastStatusAt"`, `"LastPostDate"`, `"DaysActive"`, `"TotalPosts"`. |
| `sortDirection` | string | no |  | Sort Direction. "asc" or "desc". Defaults to "asc". One of `"asc"`, `"desc"`. |
| `pageSize` | number | no |  | Page Size. Users per page, 1 to 100. Defaults to 50. |
| `fromColumnValue` | string | no |  | From Column Value. Sort-column value of the last user on the previous page, to get the next page. |
| `fromId` | string | no |  | From ID. ID of the last user on the previous page, to get the next page. |
| `searchTerm` | string | no |  | Search Term. Filters users by username, name or email. |
| `teamFilter` | string | no |  | Team ID. Only users in this team. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].create_at`: Created At (datetime)
- `users[].update_at`: Updated At (datetime)
- `users[].delete_at`: Deleted At (datetime)
- `users[].username`: Username
- `users[].auth_service`: Auth Service
- `users[].email`: Email (email)
- `users[].nickname`: Nickname
- `users[].first_name`: First Name
- `users[].last_name`: Last Name
- `users[].position`: Position
- `users[].roles`: Roles
- `users[].notify_props`: Notification Settings
- `users[].notify_props.channel`: Channel Mentions
- `users[].notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `users[].notify_props.comments`: Comment Notifications
- `users[].notify_props.desktop`: Desktop Notifications
- `users[].notify_props.desktop_sound`: Desktop Sound
- `users[].notify_props.desktop_threads`: Desktop Thread Notifications
- `users[].notify_props.email`: Email Notifications
- `users[].notify_props.email_threads`: Email Thread Notifications
- `users[].notify_props.first_name`: Notify On First Name
- `users[].notify_props.mention_keys`: Mention Keys
- `users[].notify_props.push`: Push Notifications
- `users[].notify_props.push_status`: Push Status
- `users[].notify_props.push_threads`: Push Thread Notifications
- `users[].locale`: Locale
- `users[].timezone`: Timezone
- `users[].timezone.automaticTimezone`: Automatic Timezone
- `users[].timezone.manualTimezone`: Manual Timezone
- `users[].timezone.useAutomaticTimezone`: Use Automatic Timezone
- `users[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `users[].remote_id`: Remote ID
- `users[].last_picture_update`: Picture Last Updated (datetime)
- `users[].last_login`: Last Login (datetime)
- `users[].last_status_at`: Last Status At (datetime)
- `users[].days_active`: Days Active (number)
- `users[].channel_count`: Channel Count (number)
- `users[].teams`: Teams
- `count`: Count (number)

### `mattermost_get_role_by_name`

**Get Role By Name.** Returns one role with its permissions by its name, e.g. "system_user", "team_admin" or "channel_user". Use Get Roles By Names for several at once. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roleName` | string | yes |  | Role Name. Role name, e.g. "system_user", "team_admin" or "channel_user". |

Output fields:

- `id`: Role ID
- `name`: Name
- `display_name`: Display Name
- `description`: Description
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `permissions`: Permissions
- `scheme_managed`: Scheme Managed (boolean)
- `built_in`: Built In (boolean)
- `scheme_id`: Scheme ID

### `mattermost_get_role`

**Get Role.** Returns one role with its permissions by role ID. Use Get Role By Name when only the name (e.g. "system_user") is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roleId` | string | yes |  | Role ID. Role ID (26 characters). Use List Roles or Get Role By Name to find it. |

Output fields:

- `id`: Role ID
- `name`: Name
- `display_name`: Display Name
- `description`: Description
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `permissions`: Permissions
- `scheme_managed`: Scheme Managed (boolean)
- `built_in`: Built In (boolean)
- `scheme_id`: Scheme ID

### `mattermost_get_roles_by_names`

**Get Roles By Names.** Returns the roles matching the given names with their permissions; names that match no role are left out. Use List Roles to see every role. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roleNames` | array | yes |  | Role Names. Role names, e.g. ["system_user", "team_admin"]. |

Output fields:

- `roles`: Roles
- `roles[].id`: Role ID
- `roles[].name`: Name
- `roles[].display_name`: Display Name
- `roles[].description`: Description
- `roles[].create_at`: Created At (datetime)
- `roles[].update_at`: Updated At (datetime)
- `roles[].delete_at`: Deleted At (datetime)
- `roles[].permissions`: Permissions
- `roles[].scheme_managed`: Scheme Managed (boolean)
- `roles[].built_in`: Built In (boolean)
- `roles[].scheme_id`: Scheme ID
- `count`: Count (number)

### `mattermost_list_roles`

**List Roles.** Returns every role on the server (system, team and channel roles) with its permissions. Needs a system admin connection. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `roles`: Roles
- `roles[].id`: Role ID
- `roles[].name`: Name
- `roles[].display_name`: Display Name
- `roles[].description`: Description
- `roles[].create_at`: Created At (datetime)
- `roles[].update_at`: Updated At (datetime)
- `roles[].delete_at`: Deleted At (datetime)
- `roles[].permissions`: Permissions
- `roles[].scheme_managed`: Scheme Managed (boolean)
- `roles[].built_in`: Built In (boolean)
- `roles[].scheme_id`: Scheme ID
- `count`: Count (number)

### `mattermost_patch_role`

**Update Role Permissions.** Replaces a role's whole permission list with the one given, so read it first with Get Role or Get Role By Name and send the full list. Without an Enterprise license the server only lets a few permissions be added or removed (such as bot, slash command, webhook and channel mention permissions) and rejects the rest. Needs a system admin connection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roleId` | string | yes |  | Role ID. Role ID (26 characters). Use List Roles or Get Role By Name to find it. |
| `permissions` | array | yes |  | Permissions. Full list of permission names the role should grant, e.g. ["create_post", "manage_slash_commands"]. Permissions left out are removed. |

Output fields:

- `id`: Role ID
- `name`: Name
- `display_name`: Display Name
- `description`: Description
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `permissions`: Permissions
- `scheme_managed`: Scheme Managed (boolean)
- `built_in`: Built In (boolean)
- `scheme_id`: Scheme ID

### `mattermost_clear_custom_status`

**Clear Custom Status.** Removes the connected user's current custom status; it stays in their recent custom statuses. Only works for the connected account. To set one use Set Custom Status. Needs authentication.

Kind: write, safe to repeat.

No inputs.

Output fields:

- `status`: Status

### `mattermost_get_user_status`

**Get User Status.** Returns a user's presence (online, away, dnd or offline) and when it last changed; pass "me" for the connected account. For several users at once use Get User Statuses. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `user_id`: User ID
- `status`: Status
- `manual`: Set Manually (boolean)
- `last_activity_at`: Last Activity At (datetime)
- `dnd_end_time`: Do Not Disturb Ends At (number)

### `mattermost_get_user_statuses`

**Get User Statuses.** Returns the presence (online, away, dnd or offline) of several users in one call. For one user use Get User Status. User IDs come from List Users, Search Users or Get User By Username. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userIds` | array | yes |  | User IDs. User IDs (26 characters each). |

Output fields:

- `statuses`: Statuses
- `statuses[].user_id`: User ID
- `statuses[].status`: Status
- `statuses[].manual`: Set Manually (boolean)
- `statuses[].last_activity_at`: Last Activity At (datetime)
- `statuses[].dnd_end_time`: Do Not Disturb Ends At (number)
- `count`: Count (number)

### `mattermost_remove_recent_custom_status`

**Remove Recent Custom Status.** Removes one entry from the connected user's recent custom statuses list. All four fields must match the entry exactly; the list is the "recentCustomStatuses" JSON in props from Get User with "me". Only works for the connected account. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emoji` | string | yes |  | Emoji. The entry's emoji, e.g. "calendar". |
| `text` | string | yes |  | Text. The entry's text. |
| `duration` | string | yes |  | Duration. The entry's duration, e.g. "one_hour" or "date_and_time". |
| `expiresAt` | string | yes |  | Expires At. The entry's expires_at, exactly as stored (ISO 8601). |

Output fields:

- `status`: Status

### `mattermost_set_custom_status`

**Set Custom Status.** Sets the connected user's custom status (emoji and text, e.g. "In a meeting") and how long it lasts; it also joins their recent custom statuses. Only works for the connected account. Duration "date_and_time" needs Expires At. To remove it use Clear Custom Status. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emoji` | string | yes |  | Emoji. Emoji name without colons, e.g. "calendar". |
| `text` | string | yes |  | Text. Status text, up to 100 characters. |
| `duration` | string | no |  | Duration. How long it lasts: "thirty_minutes", "one_hour", "four_hours", "today", "this_week" or "date_and_time". Leave empty to keep it until cleared. One of `"thirty_minutes"`, `"one_hour"`, `"four_hours"`, `"today"`, `"this_week"`, `"date_and_time"`. |
| `expiresAt` | string | no |  | Expires At. ISO 8601 date-time when the status ends, e.g. "2026-11-03T17:00:00Z". Needed for duration "date_and_time". |

Output fields:

- `status`: Status

### `mattermost_update_user_status`

**Update User Status.** Manually sets a user's presence to online, away, offline or dnd (do not disturb); it stays until set to online again, which returns it to automatic. DND End Time only goes with dnd. Another user needs permission to edit other users. For a custom status message use Set Custom Status. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `status` | string | yes |  | Status. "online", "away", "offline" or "dnd" (do not disturb). One of `"online"`, `"away"`, `"offline"`, `"dnd"`. |
| `dndEndTime` | number | no |  | DND End Time. Unix time in seconds when do not disturb ends. Only with status "dnd"; leave empty for no end. |

Output fields:

- `user_id`: User ID
- `status`: Status
- `manual`: Set Manually (boolean)
- `last_activity_at`: Last Activity At (datetime)
- `dnd_end_time`: Do Not Disturb Ends At (number)

### `mattermost_add_team_member`

**Add Team Member.** Adds one user to a team, or joins an open team as the connected user. Adding someone who is already a member keeps the existing membership. For several users at once use Add Team Members. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters); "me" is not accepted here. Use Get User By Username or Search Users to find it. |

Output fields:

- `team_id`: Team ID
- `user_id`: User ID
- `roles`: Roles
- `delete_at`: Deleted At (datetime)
- `scheme_guest`: Guest (boolean)
- `scheme_user`: Regular User (boolean)
- `scheme_admin`: Admin (boolean)
- `explicit_roles`: Explicit Roles

### `mattermost_add_team_members`

**Add Team Members.** Adds a list of users to a team in one call and stops at the first user that cannot be added. Needs the add_user_to_team permission. For one user use Add Team Member. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userIds` | array | yes |  | User IDs. User IDs (26 characters each) to add. Use Get User By Username or Search Users to find them. |

Output fields:

- `members`: Members
- `members[].team_id`: Team ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].delete_at`: Deleted At (datetime)
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `count`: Count (number)

### `mattermost_archive_team`

**Archive Team.** Archives a team: it is soft deleted and hidden from users, but its data is kept and Restore Team brings it back. Never deletes permanently. Needs the manage_team permission. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `status`: Status

### `mattermost_check_team_exists`

**Check Team Exists.** Tells whether a team with this handle exists, e.g. before Create Team. Use Get Team By Name to read the team itself. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamName` | string | yes |  | Team Name. Team handle from the team URL, e.g. "engineering". Not the display name. |

Output fields:

- `exists`: Exists (boolean)

### `mattermost_create_team`

**Create Team.** Creates a team; the connected user becomes its admin. Type "O" lets anyone on the server join, "I" is invite-only. Not idempotent: a taken name fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Unique handle used in the team URL: lowercase letters, numbers and "-", e.g. "engineering". |
| `displayName` | string | yes |  | Display Name. Team name shown to users. |
| `type` | string | yes |  | Type. "O" for open, "I" for invite only. One of `"O"`, `"I"`. |
| `description` | string | no |  | Description. What the team is for. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)

### `mattermost_get_team_by_name`

**Get Team By Name.** Returns the team whose handle (the name in its URL, e.g. "engineering") matches exactly; use it to turn a handle into a team ID. For partial matches use Search Teams. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamName` | string | yes |  | Team Name. Team handle from the team URL, e.g. "engineering". Not the display name. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)

### `mattermost_get_team_icon`

**Get Team Icon.** Downloads the team's icon and returns it as a file. Fails if the team has no custom icon; set one with Set Team Icon. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_team_invite_info`

**Get Team Invite Info.** Returns the ID, handle, display name and description of the team an invite ID belongs to, e.g. before Join Team By Invite. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inviteId` | string | yes |  | Invite ID. Team invite ID, from an invite link or the "invite_id" field of Get Team. |

Output fields:

- `id`: Team ID
- `name`: Name
- `display_name`: Display Name
- `description`: Description

### `mattermost_get_team_member`

**Get Team Member.** Returns a user's membership in a team (roles, admin flag); pass "me" for the connected account. Fails if the user was never a member; a removed member is still returned, with delete_at set to the removal time. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `team_id`: Team ID
- `user_id`: User ID
- `roles`: Roles
- `delete_at`: Deleted At (datetime)
- `scheme_guest`: Guest (boolean)
- `scheme_user`: Regular User (boolean)
- `scheme_admin`: Admin (boolean)
- `explicit_roles`: Explicit Roles

### `mattermost_get_team_members_by_ids`

**Get Team Members By IDs.** Returns the memberships in one team for the given user IDs; users who are not members are left out. For a single user use Get Team Member. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userIds` | array | yes |  | User IDs. User IDs (26 characters each). Use Get User By Username or Search Users to find them. |

Output fields:

- `members`: Members
- `members[].team_id`: Team ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].delete_at`: Deleted At (datetime)
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `count`: Count (number)

### `mattermost_get_team_stats`

**Get Team Stats.** Returns how many members a team has. To list them use List Team Members. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `team_id`: Team ID
- `total_member_count`: Total Member Count (number)
- `active_member_count`: Active Member Count (number)

### `mattermost_get_team_unread`

**Get Team Unread.** Returns the unread message and mention counts of a user in one team; pass "me" for the connected account. For all teams at once use List Team Unreads. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `team_id`: Team ID
- `msg_count`: Message Count (number)
- `mention_count`: Mention Count (number)
- `mention_count_root`: Root Mention Count (number)
- `msg_count_root`: Root Message Count (number)
- `thread_count`: Thread Count (number)
- `thread_mention_count`: Thread Mention Count (number)
- `thread_urgent_mention_count`: Thread Urgent Mention Count (number)

### `mattermost_get_team`

**Get Team.** Returns one team by ID, including its type and invite ID. If you only have the team handle, use Get Team By Name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `last_team_icon_update`: Icon Last Updated (datetime)

### `mattermost_invalidate_email_invites`

**Invalidate Email Invites.** Invalidates every email invitation not yet accepted, across all teams on the server; the links in those emails stop working and cannot be revived. Needs a system admin connection. Needs authentication.

Kind: destructive, not safe to repeat.

No inputs.

Output fields:

- `status`: Status

### `mattermost_invite_users_by_email`

**Invite Users By Email.** Sends a team invitation email to each address. Only works when the server has email invitations enabled and SMTP configured; the server allows about 20 invitation emails per hour. Needs the invite_user and add_user_to_team permissions. Not idempotent: each call sends new emails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `emails` | array | yes |  | Emails. Email addresses to invite. |

Output fields:

- `status`: Status

### `mattermost_join_team_by_invite`

**Join Team By Invite.** Adds the connected user to a team using exactly one of: a team invite ID (from Get Team or Regenerate Team Invite ID) or the token from an email invitation link. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inviteId` | string | no |  | Invite ID. Team invite ID, the "invite_id" field of Get Team. Set this or Token, not both. |
| `token` | string | no |  | Token. Token from an email invitation link. Set this or Invite ID, not both. |

Output fields:

- `team_id`: Team ID
- `user_id`: User ID
- `roles`: Roles
- `delete_at`: Deleted At (datetime)
- `scheme_guest`: Guest (boolean)
- `scheme_user`: Regular User (boolean)
- `scheme_admin`: Admin (boolean)
- `explicit_roles`: Explicit Roles

### `mattermost_list_team_members`

**List Team Members.** Returns one page of team memberships (user ID, roles, admin flag). For specific users use Get Team Member or Get Team Members By IDs; for the member count use Get Team Stats. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `sort` | string | no |  | Sort. "Username" to sort by username. Leave empty to sort by user ID. One of `"Username"`. |
| `excludeDeletedUsers` | string | no |  | Exclude Deleted Users. "true" to leave out deactivated users. Defaults to "false". One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `members`: Members
- `members[].team_id`: Team ID
- `members[].user_id`: User ID
- `members[].roles`: Roles
- `members[].delete_at`: Deleted At (datetime)
- `members[].scheme_guest`: Guest (boolean)
- `members[].scheme_user`: Regular User (boolean)
- `members[].scheme_admin`: Admin (boolean)
- `members[].explicit_roles`: Explicit Roles
- `count`: Count (number)

### `mattermost_list_team_unreads`

**List Team Unreads.** Returns unread message and mention counts per team for every team the user is on; pass "me" for the connected account. For one team use Get Team Unread. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `excludeTeamId` | string | no |  | Exclude Team ID. Team ID (26 characters) to leave out of the results. Use List User Teams to find it. |
| `includeCollapsedThreads` | string | no |  | Include Collapsed Threads. "true" to count unread replies in collapsed threads too. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `unreads`: Unreads
- `unreads[].team_id`: Team ID
- `unreads[].msg_count`: Message Count (number)
- `unreads[].mention_count`: Mention Count (number)
- `unreads[].mention_count_root`: Root Mention Count (number)
- `unreads[].msg_count_root`: Root Message Count (number)
- `unreads[].thread_count`: Thread Count (number)
- `unreads[].thread_mention_count`: Thread Mention Count (number)
- `unreads[].thread_urgent_mention_count`: Thread Urgent Mention Count (number)
- `count`: Count (number)

### `mattermost_list_teams`

**List Teams.** Returns one page of teams. Regular users only see open teams; a system admin connection sees all of them. To find teams by name use Search Teams, for the teams a user belongs to use List User Teams. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `teams`: Teams
- `teams[].id`: Team ID
- `teams[].create_at`: Created At (datetime)
- `teams[].update_at`: Updated At (datetime)
- `teams[].delete_at`: Deleted At (datetime)
- `teams[].display_name`: Display Name
- `teams[].name`: Name
- `teams[].description`: Description
- `teams[].email`: Email (email)
- `teams[].type`: Type
- `teams[].company_name`: Company Name
- `teams[].allowed_domains`: Allowed Domains
- `teams[].invite_id`: Invite ID
- `teams[].allow_open_invite`: Open Invite Allowed (boolean)
- `teams[].scheme_id`: Scheme ID
- `teams[].group_constrained`: Group Constrained (boolean)
- `teams[].policy_id`: Policy ID
- `teams[].cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `teams[].policy_enforced`: Policy Enforced (boolean)
- `teams[].policy_auto_add`: Policy Auto Add (boolean)
- `teams[].policy_is_active`: Policy Is Active (boolean)
- `count`: Count (number)

### `mattermost_list_user_team_memberships`

**List User Team Memberships.** Returns the user's team memberships (team ID, roles, admin flag) across all their teams; pass "me" for the connected account. For the teams themselves use List User Teams. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `memberships`: Team Memberships
- `memberships[].team_id`: Team ID
- `memberships[].user_id`: User ID
- `memberships[].roles`: Roles
- `memberships[].delete_at`: Deleted At (datetime)
- `memberships[].scheme_guest`: Guest (boolean)
- `memberships[].scheme_user`: Regular User (boolean)
- `memberships[].scheme_admin`: Admin (boolean)
- `memberships[].explicit_roles`: Explicit Roles
- `count`: Count (number)

### `mattermost_list_user_teams`

**List User Teams.** Returns every team the user is a member of; pass "me" for the connected account. Another user's teams need a system admin connection. For the user's roles in each team use List User Team Memberships. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `teams`: Teams
- `teams[].id`: Team ID
- `teams[].create_at`: Created At (datetime)
- `teams[].update_at`: Updated At (datetime)
- `teams[].delete_at`: Deleted At (datetime)
- `teams[].display_name`: Display Name
- `teams[].name`: Name
- `teams[].description`: Description
- `teams[].email`: Email (email)
- `teams[].type`: Type
- `teams[].company_name`: Company Name
- `teams[].allowed_domains`: Allowed Domains
- `teams[].invite_id`: Invite ID
- `teams[].allow_open_invite`: Open Invite Allowed (boolean)
- `teams[].scheme_id`: Scheme ID
- `teams[].group_constrained`: Group Constrained (boolean)
- `teams[].policy_id`: Policy ID
- `teams[].cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `teams[].policy_enforced`: Policy Enforced (boolean)
- `teams[].policy_auto_add`: Policy Auto Add (boolean)
- `teams[].policy_is_active`: Policy Is Active (boolean)
- `count`: Count (number)

### `mattermost_patch_team`

**Update Team.** Changes only the team fields you set and leaves the rest as they are. To switch between open and invite-only use Update Team Privacy; to rotate the invite link use Regenerate Team Invite ID. Needs the manage_team permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `displayName` | string | no |  | Display Name. New team name shown to users. |
| `description` | string | no |  | Description. New team description. |
| `companyName` | string | no |  | Company Name. New company name. |
| `allowOpenInvite` | string | no |  | Allow Open Invite. "true" lets any user on the server join the team without an invite. One of `"true"`, `"false"`. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)

### `mattermost_regenerate_team_invite_id`

**Regenerate Team Invite ID.** Issues a new invite ID for the team and returns the team with it; every earlier invite link stops working. Needs the manage_team permission. Not idempotent: each call issues a different ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)

### `mattermost_remove_team_icon`

**Remove Team Icon.** Deletes the team's custom icon so the default initials show again; the image is not kept. Needs the manage_team permission. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `status`: Status

### `mattermost_remove_team_member`

**Remove Team Member.** Removes a user from a team and its channels; pass "me" to leave the team as the connected user. Add Team Member adds them back. Removing someone else needs the remove_user_from_team permission. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `status`: Status

### `mattermost_restore_team`

**Restore Team.** Brings back a team archived with Archive Team, with its channels and members. Needs the manage_team permission. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)

### `mattermost_search_teams`

**Search Teams.** Finds teams whose handle or display name matches the term, one page at a time, with the total match count. Regular users only find open teams; a system admin connection finds all of them. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. Text to match against team handles and display names. |
| `allowOpenInvite` | string | no |  | Allow Open Invite. "true" for only teams anyone can join, "false" for only teams that need an invite. Leave empty for both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `teams`: Teams
- `teams[].id`: Team ID
- `teams[].create_at`: Created At (datetime)
- `teams[].update_at`: Updated At (datetime)
- `teams[].delete_at`: Deleted At (datetime)
- `teams[].display_name`: Display Name
- `teams[].name`: Name
- `teams[].description`: Description
- `teams[].email`: Email (email)
- `teams[].type`: Type
- `teams[].company_name`: Company Name
- `teams[].allowed_domains`: Allowed Domains
- `teams[].invite_id`: Invite ID
- `teams[].allow_open_invite`: Open Invite Allowed (boolean)
- `teams[].scheme_id`: Scheme ID
- `teams[].group_constrained`: Group Constrained (boolean)
- `teams[].policy_id`: Policy ID
- `teams[].cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `teams[].policy_enforced`: Policy Enforced (boolean)
- `teams[].policy_auto_add`: Policy Auto Add (boolean)
- `teams[].policy_is_active`: Policy Is Active (boolean)
- `total_count`: Total Count (number)

### `mattermost_set_team_icon`

**Set Team Icon.** Replaces the team's icon with the uploaded image. Needs the manage_team permission. Remove Team Icon restores the default. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `image` | file | yes |  | Image. Image file for the icon. Files are not supported; an action that needs one fails. |

Output fields:

- `status`: Status

### `mattermost_update_team_member_roles`

**Update Team Member Roles.** Sets whether a team member is a team admin and whether they are a regular team user; pass "me" for the connected account. Usually Team Admin "true" plus Team User "true" for an admin, Team Admin "false" plus Team User "true" for a regular member. Needs the manage_team_roles permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `schemeAdmin` | string | yes |  | Team Admin. "true" to make the member a team admin, "false" to remove admin rights. One of `"true"`, `"false"`. |
| `schemeUser` | string | yes |  | Team User. "true" for a regular team member. Keep "true" unless the member is a guest. One of `"true"`, `"false"`. |

Output fields:

- `status`: Status

### `mattermost_update_team_privacy`

**Update Team Privacy.** Sets a team to "O" (open: anyone on the server can join) or "I" (invite only). Needs the manage_team permission. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `privacy` | string | yes |  | Privacy. "O" for open, "I" for invite only. One of `"O"`, `"I"`. |

Output fields:

- `id`: Team ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `display_name`: Display Name
- `name`: Name
- `description`: Description
- `email`: Email (email)
- `type`: Type
- `company_name`: Company Name
- `allowed_domains`: Allowed Domains
- `invite_id`: Invite ID
- `allow_open_invite`: Open Invite Allowed (boolean)
- `scheme_id`: Scheme ID
- `group_constrained`: Group Constrained (boolean)
- `policy_id`: Policy ID
- `cloud_limits_archived`: Archived By Cloud Limits (boolean)
- `policy_enforced`: Policy Enforced (boolean)
- `policy_auto_add`: Policy Auto Add (boolean)
- `policy_is_active`: Policy Is Active (boolean)
- `last_team_icon_update`: Icon Last Updated (datetime)

### `mattermost_follow_thread`

**Follow Thread.** Makes a user follow a thread so its replies show in their threads list and notify them; pass "me" for the connected account. Following an already followed thread changes nothing. Undo with Unfollow Thread. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `threadId` | string | yes |  | Thread ID. ID (26 characters) of the thread's root post. Use List Followed Threads or Get Post Thread to find it. |

Output fields:

- `status`: Status

### `mattermost_get_thread`

**Get Followed Thread.** Returns one followed thread with its reply count, participants, last reply time and unread counts for the user; pass "me" for the connected account. Use Get Post Thread for the posts themselves. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `threadId` | string | yes |  | Thread ID. ID (26 characters) of the thread's root post. Use List Followed Threads or Get Post Thread to find it. |

Output fields:

- `id`: Thread ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `last_viewed_at`: Last Viewed At (datetime)
- `participants`: Participants
- `participants[].id`: User ID
- `participants[].delete_at`: Deleted At (datetime)
- `participants[].username`: Username
- `participants[].auth_data`: Auth Data
- `participants[].auth_service`: Auth Service
- `participants[].email`: Email (email)
- `participants[].nickname`: Nickname
- `participants[].first_name`: First Name
- `participants[].last_name`: Last Name
- `participants[].position`: Position
- `participants[].roles`: Roles
- `participants[].locale`: Locale
- `participants[].timezone`: Timezone
- `participants[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `unread_replies`: Unread Replies (number)
- `unread_mentions`: Unread Mentions (number)
- `is_urgent`: Urgent (boolean)
- `delete_at`: Deleted At (datetime)
- `post`: Root Post
- `post.id`: Post ID
- `post.create_at`: Created At (datetime)
- `post.update_at`: Updated At (datetime)
- `post.edit_at`: Edited At (datetime)
- `post.delete_at`: Deleted At (datetime)
- `post.is_pinned`: Pinned (boolean)
- `post.user_id`: User ID
- `post.channel_id`: Channel ID
- `post.root_id`: Root Post ID
- `post.original_id`: Original Post ID
- `post.message`: Message
- `post.type`: Type
- `post.hashtags`: Hashtags
- `post.file_ids`: File IDs
- `post.pending_post_id`: Pending Post ID
- `post.reply_count`: Reply Count (number)
- `post.last_reply_at`: Last Reply At (datetime)
- `post.participants`: Participants
- `post.props`: Props
- `post.has_reactions`: Has Reactions (boolean)

### `mattermost_list_threads`

**List Followed Threads.** Returns the threads a user follows in a team, newest activity first, with reply counts and unread state; pass "me" for the connected account. Needs collapsed reply threads enabled on the server. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `since` | number | no |  | Since. Only threads with activity after this time, in milliseconds since epoch. |
| `includeDeleted` | string | no |  | Include Deleted. "true" to include threads whose root post was deleted. Defaults to "false". One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `total`: Total (number)
- `total_unread_threads`: Total Unread Threads (number)
- `total_unread_mentions`: Total Unread Mentions (number)
- `total_unread_urgent_mentions`: Total Unread Urgent Mentions (number)
- `threads`: Threads
- `threads[].id`: Thread ID
- `threads[].reply_count`: Reply Count (number)
- `threads[].last_reply_at`: Last Reply At (datetime)
- `threads[].last_viewed_at`: Last Viewed At (datetime)
- `threads[].participants`: Participants
- `threads[].participants[].id`: User ID
- `threads[].participants[].delete_at`: Deleted At (datetime)
- `threads[].participants[].username`: Username
- `threads[].participants[].auth_data`: Auth Data
- `threads[].participants[].auth_service`: Auth Service
- `threads[].participants[].email`: Email (email)
- `threads[].participants[].nickname`: Nickname
- `threads[].participants[].first_name`: First Name
- `threads[].participants[].last_name`: Last Name
- `threads[].participants[].position`: Position
- `threads[].participants[].roles`: Roles
- `threads[].participants[].locale`: Locale
- `threads[].participants[].timezone`: Timezone
- `threads[].participants[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `threads[].unread_replies`: Unread Replies (number)
- `threads[].unread_mentions`: Unread Mentions (number)
- `threads[].is_urgent`: Urgent (boolean)
- `threads[].delete_at`: Deleted At (datetime)
- `threads[].post`: Root Post
- `threads[].post.id`: Post ID
- `threads[].post.create_at`: Created At (datetime)
- `threads[].post.update_at`: Updated At (datetime)
- `threads[].post.edit_at`: Edited At (datetime)
- `threads[].post.delete_at`: Deleted At (datetime)
- `threads[].post.is_pinned`: Pinned (boolean)
- `threads[].post.user_id`: User ID
- `threads[].post.channel_id`: Channel ID
- `threads[].post.root_id`: Root Post ID
- `threads[].post.original_id`: Original Post ID
- `threads[].post.message`: Message
- `threads[].post.type`: Type
- `threads[].post.hashtags`: Hashtags
- `threads[].post.file_ids`: File IDs
- `threads[].post.pending_post_id`: Pending Post ID
- `threads[].post.reply_count`: Reply Count (number)
- `threads[].post.last_reply_at`: Last Reply At (datetime)
- `threads[].post.participants`: Participants
- `threads[].post.props`: Props
- `threads[].post.has_reactions`: Has Reactions (boolean)
- `threads[].post.remote_id`: Remote ID

### `mattermost_mark_all_threads_read`

**Mark All Threads Read.** Marks every thread a user follows in a team as read; pass "me" for the connected account. Use Mark Thread Read for a single thread. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `status`: Status

### `mattermost_mark_thread_read`

**Mark Thread Read.** Sets the last-read time of a thread a user follows, so replies after Timestamp count as unread; pass "me" for the connected account and the current time to mark it fully read. Use Mark Thread Unread to mark from a specific reply. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `threadId` | string | yes |  | Thread ID. ID (26 characters) of the thread's root post. Use List Followed Threads or Get Post Thread to find it. |
| `timestamp` | number | yes |  | Timestamp. Read up to this time, in milliseconds since epoch. |

Output fields:

- `id`: Thread ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `last_viewed_at`: Last Viewed At (datetime)
- `participants`: Participants
- `participants[].id`: User ID
- `participants[].delete_at`: Deleted At (datetime)
- `participants[].username`: Username
- `participants[].auth_data`: Auth Data
- `participants[].auth_service`: Auth Service
- `participants[].email`: Email (email)
- `participants[].nickname`: Nickname
- `participants[].first_name`: First Name
- `participants[].last_name`: Last Name
- `participants[].position`: Position
- `participants[].roles`: Roles
- `participants[].locale`: Locale
- `participants[].timezone`: Timezone
- `participants[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `unread_replies`: Unread Replies (number)
- `unread_mentions`: Unread Mentions (number)
- `is_urgent`: Urgent (boolean)
- `delete_at`: Deleted At (datetime)
- `post`: Root Post
- `post.id`: Post ID
- `post.create_at`: Created At (datetime)
- `post.update_at`: Updated At (datetime)
- `post.edit_at`: Edited At (datetime)
- `post.delete_at`: Deleted At (datetime)
- `post.is_pinned`: Pinned (boolean)
- `post.user_id`: User ID
- `post.channel_id`: Channel ID
- `post.root_id`: Root Post ID
- `post.original_id`: Original Post ID
- `post.message`: Message
- `post.type`: Type
- `post.hashtags`: Hashtags
- `post.file_ids`: File IDs
- `post.pending_post_id`: Pending Post ID
- `post.reply_count`: Reply Count (number)
- `post.last_reply_at`: Last Reply At (datetime)
- `post.participants`: Participants
- `post.props`: Props

### `mattermost_mark_thread_unread`

**Mark Thread Unread.** Marks a thread a user follows as unread starting at one of its posts; pass "me" for the connected account. Post ID must belong to the thread (Get Post Thread lists them). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `threadId` | string | yes |  | Thread ID. ID (26 characters) of the thread's root post. Use List Followed Threads or Get Post Thread to find it. |
| `postId` | string | yes |  | Post ID. ID (26 characters) of the post in the thread to mark unread from. Use Get Post Thread to find it. |

Output fields:

- `id`: Thread ID
- `reply_count`: Reply Count (number)
- `last_reply_at`: Last Reply At (datetime)
- `last_viewed_at`: Last Viewed At (datetime)
- `participants`: Participants
- `participants[].id`: User ID
- `participants[].delete_at`: Deleted At (datetime)
- `participants[].username`: Username
- `participants[].auth_data`: Auth Data
- `participants[].auth_service`: Auth Service
- `participants[].email`: Email (email)
- `participants[].nickname`: Nickname
- `participants[].first_name`: First Name
- `participants[].last_name`: Last Name
- `participants[].position`: Position
- `participants[].roles`: Roles
- `participants[].locale`: Locale
- `participants[].timezone`: Timezone
- `participants[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `unread_replies`: Unread Replies (number)
- `unread_mentions`: Unread Mentions (number)
- `is_urgent`: Urgent (boolean)
- `delete_at`: Deleted At (datetime)
- `post`: Root Post
- `post.id`: Post ID
- `post.create_at`: Created At (datetime)
- `post.update_at`: Updated At (datetime)
- `post.edit_at`: Edited At (datetime)
- `post.delete_at`: Deleted At (datetime)
- `post.is_pinned`: Pinned (boolean)
- `post.user_id`: User ID
- `post.channel_id`: Channel ID
- `post.root_id`: Root Post ID
- `post.original_id`: Original Post ID
- `post.message`: Message
- `post.type`: Type
- `post.hashtags`: Hashtags
- `post.file_ids`: File IDs
- `post.pending_post_id`: Pending Post ID
- `post.reply_count`: Reply Count (number)
- `post.last_reply_at`: Last Reply At (datetime)
- `post.participants`: Participants
- `post.props`: Props

### `mattermost_unfollow_thread`

**Unfollow Thread.** Makes a user stop following a thread so its replies no longer notify them; pass "me" for the connected account. Unfollowing a thread that is not followed changes nothing. Undo with Follow Thread. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |
| `threadId` | string | yes |  | Thread ID. ID (26 characters) of the thread's root post. Use List Followed Threads or Get Post Thread to find it. |

Output fields:

- `status`: Status

### `mattermost_create_user`

**Create User.** Creates a real user account that signs in with email and password. Needs a connection allowed to create users (open sign-up or a system admin). Not idempotent: a taken email or username fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Email address of the new user; must not be in use. |
| `username` | string | yes |  | Username. Unique username: lowercase letters, numbers, ".", "-" and "_", starting with a letter. |
| `password` | string | yes |  | Password. Password for email sign-in; must meet the server's password rules. |
| `firstName` | string | no |  | First Name. First name of the user. |
| `lastName` | string | no |  | Last Name. Last name of the user. |
| `nickname` | string | no |  | Nickname. Nickname shown next to the username. |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `remote_id`: Remote ID
- `last_password_update`: Password Last Updated (datetime)

### `mattermost_delete_draft`

**Delete Draft.** Deletes a user's unsent channel draft for good; pass "me" for the connected account. For a draft reply in a thread use Delete Thread Draft. Needs synced drafts enabled on the server. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |

Output fields:

- `status`: Status

### `mattermost_delete_thread_draft`

**Delete Thread Draft.** Deletes a user's unsent draft reply in one thread for good; pass "me" for the connected account. Thread ID is the root_id of the draft from List Drafts. For a channel draft use Delete Draft. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `threadId` | string | yes |  | Thread ID. ID of the thread root post (26 characters), the draft's root_id from List Drafts. |

Output fields:

- `status`: Status

### `mattermost_get_filtered_user_stats`

**Get Filtered User Count.** Returns how many users match the filters: in a team or channel, with given roles, optionally counting bots and deactivated users. Needs a system admin connection. Team Roles needs In Team; Channel Roles needs In Channel. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inTeam` | string | no |  | In Team. Only count users in this team (team ID from List Teams or Get Team By Name). |
| `inChannel` | string | no |  | In Channel. Only count users in this channel (channel ID from Get Channel By Name or Search Channels). |
| `includeDeleted` | string | no |  | Include Deactivated. True to also count deactivated users. One of `"true"`, `"false"`. |
| `includeBots` | string | no |  | Include Bots. True to also count bot accounts. One of `"true"`, `"false"`. |
| `roles` | string | no |  | System Roles. Comma-separated system roles; counts users with any of them, e.g. "system_admin,system_user". |
| `teamRoles` | string | no |  | Team Roles. Comma-separated team roles, e.g. "team_admin". Needs In Team. |
| `channelRoles` | string | no |  | Channel Roles. Comma-separated channel roles, e.g. "channel_admin". Needs In Channel. |

Output fields:

- `total_users_count`: Total Users (number)

### `mattermost_get_server_limits`

**Get Server Limits.** Returns the server's registered and active user counts and the user limits that apply to it. Needs a system admin connection. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `maxUsersLimit`: Max Users Limit (number)
- `maxUsersHardLimit`: Max Users Hard Limit (number)
- `activeUserCount`: Active User Count (number)
- `singleChannelGuestCount`: Single Channel Guest Count (number)
- `singleChannelGuestLimit`: Single Channel Guest Limit (number)
- `postHistoryLimit`: Post History Limit (number)
- `lastAccessiblePostTime`: Last Accessible Post Time (datetime)

### `mattermost_get_user_by_email`

**Get User By Email.** Returns one user's profile, including the user ID other actions take, from their exact email address. Fails when the server hides emails from the connected user; Search Users matches part of an email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Exact email address of the user. |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `remote_id`: Remote ID

### `mattermost_get_user_by_username`

**Get User By Username.** Returns one user's profile, including the user ID other actions take, from their exact username (without "@"). To match part of a name use Search Users. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Username. Exact username without "@", e.g. "john.smith". |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `remote_id`: Remote ID

### `mattermost_get_user_default_image`

**Get User Default Image.** Downloads the generated default profile picture (initials) of a user and returns it as a file, even if they uploaded their own. For the current picture use Get User Image. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_user_image`

**Get User Image.** Downloads a user's current profile picture (the generated default if none was uploaded) and returns it as a file. For the generated default only use Get User Default Image. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `contentType`: Content Type
- `size`: Size (filesize)

### `mattermost_get_user_stats`

**Get User Count.** Returns the total number of users on the server. To count only users in a team or channel or with given roles, or to choose whether bots and deactivated users count, use Get Filtered User Count. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `total_users_count`: Total Users (number)

### `mattermost_get_user`

**Get User.** Returns one user's profile by ID; pass "me" for the connected account. To look up by username or email use Get User By Username or Get User By Email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `remote_id`: Remote ID
- `last_picture_update`: Picture Last Updated (datetime)

### `mattermost_get_users_by_ids`

**Get Users By IDs.** Returns the profiles of several users in one call from their IDs; unknown IDs are left out. For one user use Get User, for usernames use Get Users By Usernames. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userIds` | array | yes |  | User IDs. User IDs (26 characters each), e.g. from List Users, Search Users or List Known Users. |
| `since` | number | no |  | Modified Since. Only return users changed after this Unix time in milliseconds. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].create_at`: Created At (datetime)
- `users[].update_at`: Updated At (datetime)
- `users[].delete_at`: Deleted At (datetime)
- `users[].username`: Username
- `users[].auth_service`: Auth Service
- `users[].email`: Email (email)
- `users[].nickname`: Nickname
- `users[].first_name`: First Name
- `users[].last_name`: Last Name
- `users[].position`: Position
- `users[].roles`: Roles
- `users[].notify_props`: Notification Settings
- `users[].notify_props.channel`: Channel Mentions
- `users[].notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `users[].notify_props.comments`: Comment Notifications
- `users[].notify_props.desktop`: Desktop Notifications
- `users[].notify_props.desktop_sound`: Desktop Sound
- `users[].notify_props.desktop_threads`: Desktop Thread Notifications
- `users[].notify_props.email`: Email Notifications
- `users[].notify_props.email_threads`: Email Thread Notifications
- `users[].notify_props.first_name`: Notify On First Name
- `users[].notify_props.mention_keys`: Mention Keys
- `users[].notify_props.push`: Push Notifications
- `users[].notify_props.push_status`: Push Status
- `users[].notify_props.push_threads`: Push Thread Notifications
- `users[].locale`: Locale
- `users[].timezone`: Timezone
- `users[].timezone.automaticTimezone`: Automatic Timezone
- `users[].timezone.manualTimezone`: Manual Timezone
- `users[].timezone.useAutomaticTimezone`: Use Automatic Timezone
- `users[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `users[].remote_id`: Remote ID
- `count`: Count (number)

### `mattermost_get_users_by_usernames`

**Get Users By Usernames.** Returns the profiles of several users in one call from their usernames (without "@"); unknown usernames are left out. For one user use Get User By Username. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `usernames` | array | yes |  | Usernames. Usernames without "@", e.g. "john.smith". |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].create_at`: Created At (datetime)
- `users[].update_at`: Updated At (datetime)
- `users[].delete_at`: Deleted At (datetime)
- `users[].username`: Username
- `users[].auth_service`: Auth Service
- `users[].email`: Email (email)
- `users[].nickname`: Nickname
- `users[].first_name`: First Name
- `users[].last_name`: Last Name
- `users[].position`: Position
- `users[].roles`: Roles
- `users[].notify_props`: Notification Settings
- `users[].notify_props.channel`: Channel Mentions
- `users[].notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `users[].notify_props.comments`: Comment Notifications
- `users[].notify_props.desktop`: Desktop Notifications
- `users[].notify_props.desktop_sound`: Desktop Sound
- `users[].notify_props.desktop_threads`: Desktop Thread Notifications
- `users[].notify_props.email`: Email Notifications
- `users[].notify_props.email_threads`: Email Thread Notifications
- `users[].notify_props.first_name`: Notify On First Name
- `users[].notify_props.mention_keys`: Mention Keys
- `users[].notify_props.push`: Push Notifications
- `users[].notify_props.push_status`: Push Status
- `users[].notify_props.push_threads`: Push Thread Notifications
- `users[].locale`: Locale
- `users[].timezone`: Timezone
- `users[].timezone.automaticTimezone`: Automatic Timezone
- `users[].timezone.manualTimezone`: Manual Timezone
- `users[].timezone.useAutomaticTimezone`: Use Automatic Timezone
- `users[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `users[].remote_id`: Remote ID
- `count`: Count (number)

### `mattermost_list_drafts`

**List Drafts.** Returns every unsent message draft a user has saved in a team's channels and threads; pass "me" for the connected account. Needs synced drafts enabled on the server. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `teamId` | string | yes |  | Team ID. Team ID (26 characters). Use List Teams or Get Team By Name to find it. |

Output fields:

- `drafts`: Drafts
- `drafts[].create_at`: Created At (datetime)
- `drafts[].update_at`: Updated At (datetime)
- `drafts[].delete_at`: Deleted At (datetime)
- `drafts[].user_id`: User ID
- `drafts[].channel_id`: Channel ID
- `drafts[].root_id`: Root Post ID
- `drafts[].message`: Message
- `drafts[].type`: Type
- `drafts[].props`: Props
- `drafts[].metadata`: Metadata
- `count`: Count (number)

### `mattermost_list_group_channel_users`

**List Group Message Members.** Returns the members of each given group message channel, keyed by channel ID. Channels the connected user is not a member of are left out. Group message channel IDs come from List User Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelIds` | array | yes |  | Group Channel IDs. IDs (26 characters each) of group message channels (type "G"). |

### `mattermost_list_known_users`

**List Known Users.** Returns the IDs of every user who shares any channel (including direct and group messages) with the connected account. Pass them to Get Users By IDs for profiles. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `userIds`: User IDs
- `count`: Count (number)

### `mattermost_list_user_channel_memberships`

**List User Channel Memberships.** Returns one page of a user's channel memberships across every team, with their channel roles, unread and mention counts and notification settings; pass "me" for the connected account. Another user needs permission to edit other users. For the channels themselves use List User Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `channelMembers`: Channel Memberships
- `channelMembers[].channel_id`: Channel ID
- `channelMembers[].user_id`: User ID
- `channelMembers[].roles`: Roles
- `channelMembers[].msg_count`: Message Count (number)
- `channelMembers[].mention_count`: Mention Count (number)
- `channelMembers[].mention_count_root`: Root Mention Count (number)
- `channelMembers[].urgent_mention_count`: Urgent Mention Count (number)
- `channelMembers[].msg_count_root`: Root Message Count (number)
- `channelMembers[].notify_props`: Notification Settings
- `channelMembers[].notify_props.channel_auto_follow_threads`: Auto Follow Threads
- `channelMembers[].notify_props.desktop`: Desktop Notifications
- `channelMembers[].notify_props.email`: Email Notifications
- `channelMembers[].notify_props.ignore_channel_mentions`: Ignore Channel Mentions
- `channelMembers[].notify_props.mark_unread`: Mark Unread
- `channelMembers[].notify_props.push`: Push Notifications
- `channelMembers[].scheme_guest`: Guest (boolean)
- `channelMembers[].scheme_user`: Regular User (boolean)
- `channelMembers[].scheme_admin`: Admin (boolean)
- `channelMembers[].explicit_roles`: Explicit Roles
- `channelMembers[].autotranslation_disabled`: Autotranslation Disabled (boolean)
- `channelMembers[].last_viewed_at`: Last Viewed At (datetime)
- `channelMembers[].last_update_at`: Last Updated At (datetime)
- `channelMembers[].team_display_name`: Team Display Name
- `channelMembers[].team_name`: Team Name
- `channelMembers[].team_update_at`: Team Updated At (datetime)
- `count`: Count (number)

### `mattermost_list_users`

**List Users.** Returns one page of users, optionally only those in or not in a team or channel, without a team, active or deactivated, or with given roles. To match a name or email use Search Users. Not In Team cannot be combined with In Team; Channel Roles and sort "status" need In Channel; Team Roles and sorts "last_activity_at" / "create_at" need In Team. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inTeam` | string | no |  | In Team. Only users in this team (team ID from List Teams or Get Team By Name). |
| `notInTeam` | string | no |  | Not In Team. Only users not in this team (team ID). Cannot be used with In Team. |
| `inChannel` | string | no |  | In Channel. Only users in this channel (channel ID from Get Channel By Name or Search Channels). |
| `notInChannel` | string | no |  | Not In Channel. Only users not in this channel (channel ID). Pass the channel's team as In Team. |
| `withoutTeam` | string | no |  | Without Team. True for only users that are on no team; overrides the team and channel filters. One of `"true"`, `"false"`. |
| `active` | string | no |  | Active Only. True for only active users. Cannot be true together with Deactivated Only. One of `"true"`, `"false"`. |
| `inactive` | string | no |  | Deactivated Only. True for only deactivated users. Cannot be true together with Active Only. One of `"true"`, `"false"`. |
| `roles` | string | no |  | System Roles. Comma-separated system roles; matches users with any of them, e.g. "system_admin,system_user". |
| `teamRoles` | string | no |  | Team Roles. Comma-separated team roles, e.g. "team_admin" or "team_user". Needs In Team. |
| `channelRoles` | string | no |  | Channel Roles. Comma-separated channel roles, e.g. "channel_admin" or "channel_user". Needs In Channel. |
| `sort` | string | no |  | Sort. Defaults to username. "last_activity_at" or "create_at" need In Team; "status" needs In Channel. One of `"last_activity_at"`, `"create_at"`, `"status"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perPage` | number | no |  | Per Page. Items per page, 1 to 200. Defaults to 60. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].create_at`: Created At (datetime)
- `users[].update_at`: Updated At (datetime)
- `users[].delete_at`: Deleted At (datetime)
- `users[].username`: Username
- `users[].auth_service`: Auth Service
- `users[].email`: Email (email)
- `users[].nickname`: Nickname
- `users[].first_name`: First Name
- `users[].last_name`: Last Name
- `users[].position`: Position
- `users[].roles`: Roles
- `users[].notify_props`: Notification Settings
- `users[].notify_props.channel`: Channel Mentions
- `users[].notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `users[].notify_props.comments`: Comment Notifications
- `users[].notify_props.desktop`: Desktop Notifications
- `users[].notify_props.desktop_sound`: Desktop Sound
- `users[].notify_props.desktop_threads`: Desktop Thread Notifications
- `users[].notify_props.email`: Email Notifications
- `users[].notify_props.email_threads`: Email Thread Notifications
- `users[].notify_props.first_name`: Notify On First Name
- `users[].notify_props.mention_keys`: Mention Keys
- `users[].notify_props.push`: Push Notifications
- `users[].notify_props.push_status`: Push Status
- `users[].notify_props.push_threads`: Push Thread Notifications
- `users[].locale`: Locale
- `users[].timezone`: Timezone
- `users[].timezone.automaticTimezone`: Automatic Timezone
- `users[].timezone.manualTimezone`: Manual Timezone
- `users[].timezone.useAutomaticTimezone`: Use Automatic Timezone
- `users[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `users[].remote_id`: Remote ID
- `count`: Count (number)

### `mattermost_patch_user`

**Update User.** Changes only the profile fields given (email, username, names, nickname, position, locale) and leaves the rest. Updating another user needs permission to edit other users. For roles use Update User Roles, for the picture Set User Image. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `email` | string | no |  | Email. New email address. |
| `username` | string | no |  | Username. New unique username: lowercase letters, numbers, ".", "-" and "_". |
| `firstName` | string | no |  | First Name. New first name. |
| `lastName` | string | no |  | Last Name. New last name. |
| `nickname` | string | no |  | Nickname. New nickname. |
| `position` | string | no |  | Position. New job title or position. |
| `locale` | string | no |  | Locale. New interface language code, e.g. "en" or "de". |

Output fields:

- `id`: User ID
- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `username`: Username
- `auth_service`: Auth Service
- `email`: Email (email)
- `nickname`: Nickname
- `first_name`: First Name
- `last_name`: Last Name
- `position`: Position
- `roles`: Roles
- `notify_props`: Notification Settings
- `notify_props.channel`: Channel Mentions
- `notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `notify_props.comments`: Comment Notifications
- `notify_props.desktop`: Desktop Notifications
- `notify_props.desktop_sound`: Desktop Sound
- `notify_props.desktop_threads`: Desktop Thread Notifications
- `notify_props.email`: Email Notifications
- `notify_props.email_threads`: Email Thread Notifications
- `notify_props.first_name`: Notify On First Name
- `notify_props.mention_keys`: Mention Keys
- `notify_props.push`: Push Notifications
- `notify_props.push_status`: Push Status
- `notify_props.push_threads`: Push Thread Notifications
- `locale`: Locale
- `timezone`: Timezone
- `timezone.automaticTimezone`: Automatic Timezone
- `timezone.manualTimezone`: Manual Timezone
- `timezone.useAutomaticTimezone`: Use Automatic Timezone
- `disable_welcome_email`: Welcome Email Disabled (boolean)
- `remote_id`: Remote ID
- `last_password_update`: Password Last Updated (datetime)

### `mattermost_reset_user_image`

**Reset User Image.** Deletes a user's uploaded profile picture so the generated default shows again; the uploaded image cannot be recovered. Resetting another user needs permission to edit other users. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |

Output fields:

- `status`: Status

### `mattermost_search_users`

**Search Users.** Finds users whose username, full name, nickname or email match a term, optionally only in or not in a team or channel. Use it to find a user ID for other actions. Not In Channel needs Team ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `term` | string | yes |  | Term. Text to match against username, full name, nickname and email. |
| `teamId` | string | no |  | Team ID. Only users on this team (team ID from List Teams or Get Team By Name). |
| `notInTeamId` | string | no |  | Not In Team. Only users not on this team (team ID). |
| `inChannelId` | string | no |  | In Channel. Only users in this channel (channel ID from Get Channel By Name or Search Channels). |
| `notInChannelId` | string | no |  | Not In Channel. Only users not in this channel (channel ID). Needs Team ID. |
| `withoutTeam` | string | no |  | Without Team. True for only users on no team; overrides the team and channel filters. One of `"true"`, `"false"`. |
| `allowInactive` | string | no |  | Include Deactivated. True to also return deactivated users. One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum users to return, 1 to 1000. Defaults to 100. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].create_at`: Created At (datetime)
- `users[].update_at`: Updated At (datetime)
- `users[].delete_at`: Deleted At (datetime)
- `users[].username`: Username
- `users[].auth_service`: Auth Service
- `users[].email`: Email (email)
- `users[].nickname`: Nickname
- `users[].first_name`: First Name
- `users[].last_name`: Last Name
- `users[].position`: Position
- `users[].roles`: Roles
- `users[].notify_props`: Notification Settings
- `users[].notify_props.channel`: Channel Mentions
- `users[].notify_props.channel_mention_auto_follow_threads`: Auto Follow Threads On Channel Mention
- `users[].notify_props.comments`: Comment Notifications
- `users[].notify_props.desktop`: Desktop Notifications
- `users[].notify_props.desktop_sound`: Desktop Sound
- `users[].notify_props.desktop_threads`: Desktop Thread Notifications
- `users[].notify_props.email`: Email Notifications
- `users[].notify_props.email_threads`: Email Thread Notifications
- `users[].notify_props.first_name`: Notify On First Name
- `users[].notify_props.mention_keys`: Mention Keys
- `users[].notify_props.push`: Push Notifications
- `users[].notify_props.push_status`: Push Status
- `users[].notify_props.push_threads`: Push Thread Notifications
- `users[].locale`: Locale
- `users[].timezone`: Timezone
- `users[].timezone.automaticTimezone`: Automatic Timezone
- `users[].timezone.manualTimezone`: Manual Timezone
- `users[].timezone.useAutomaticTimezone`: Use Automatic Timezone
- `users[].disable_welcome_email`: Welcome Email Disabled (boolean)
- `users[].remote_id`: Remote ID
- `count`: Count (number)

### `mattermost_set_user_active`

**Activate or Deactivate User.** Deactivates a user (Active false: they are signed out and cannot sign in) or reactivates them (Active true); the account and its content are kept. Users can deactivate themselves; anything else needs a system admin connection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `active` | string | yes |  | Active. True to reactivate the user, false to deactivate them. One of `"true"`, `"false"`. |

Output fields:

- `status`: Status

### `mattermost_set_user_image`

**Set User Image.** Replaces a user's profile picture with the given image (PNG, JPEG, GIF or BMP). Setting another user's picture needs permission to edit other users. To go back to the generated default use Reset User Image. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `image` | file | yes |  | Image. Image file (PNG, JPEG, GIF or BMP) to use as the profile picture. Files are not supported; an action that needs one fails. |

Output fields:

- `status`: Status

### `mattermost_update_user_roles`

**Update User Roles.** Replaces a user's system roles: "system_user" for a regular member or "system_user system_admin" to make them a system admin. Needs a connection allowed to manage roles. Team and channel roles are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. User ID (26 characters), or "me" for the connected account. Use Get User By Username or Search Users to find it. |
| `roles` | string | yes |  | Roles. "system_user" for a regular member, "system_user system_admin" for a system admin. One of `"system_user"`, `"system_user system_admin"`. |

Output fields:

- `status`: Status

### `mattermost_upsert_draft`

**Save Draft.** Saves an unsent message draft for the connected user in a channel, or in a thread when Root ID is set, replacing the draft already there. Needs synced drafts enabled on the server. To post the message use Create Post. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channelId` | string | yes |  | Channel ID. Channel ID (26 characters). Use Get Channel By Name, Search Channels or List User Channels to find it. |
| `message` | string | yes |  | Message. Draft text, in Markdown. |
| `rootId` | string | no |  | Root ID. ID of the thread root post, for a draft reply. Leave empty for a channel draft. |
| `fileIds` | array | no |  | File IDs. Up to 10 file IDs from Upload File, uploaded to the same channel. |

Output fields:

- `create_at`: Created At (datetime)
- `update_at`: Updated At (datetime)
- `delete_at`: Deleted At (datetime)
- `user_id`: User ID
- `channel_id`: Channel ID
- `root_id`: Root Post ID
- `message`: Message
- `type`: Type
- `props`: Props
- `metadata`: Metadata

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
