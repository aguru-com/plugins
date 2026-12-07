# Microsoft Teams

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-teams'
```

Categories: BUSINESS_INTELLIGENCE, COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> When you connect, Activepieces shows a **permissions** selector. Tick only the
> scopes for the actions you plan to use — narrower connections request less
> access. **Keep `openid`, `email`, `profile`, `offline_access` and `User.Read`
> selected**: the connection needs them to sign in, refresh its token, and be
> validated. The scopes group roughly as:
> - **Channel read** — `Channel.ReadBasic.All`, `Team.ReadBasic.All`, `ChannelMessage.Read.All`
> - **Channel management** — adds `Channel.Create`, `ChannelMessage.Send`
> - **Chat (read & manage)** — `Chat.ReadWrite`
> - **Members & presence** — `TeamMember.Read.All`, `User.ReadBasic.All`, `Presence.Read.All`
> - **Meetings** — `OnlineMeetingTranscript.Read.All`, `OnlineMeetingRecording.Read.All`
>
> If you'd like to use your own custom Azure app instead of the default app, follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application),
> set the **Redirect URI** to {{redirectUrl}} and expose the full set of **Microsoft Graph (Delegated) permissions** above under **API permissions** (the connector must be able to request any scope the user selects).
>
> Leave **Tenant ID** as `common` for the default multi-tenant flow, or set it to your Directory (tenant) ID (a GUID) / `<name>.onmicrosoft.com` domain if your app registration is single-tenant.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |
| `tenantId` | string | yes | `"common"` | Tenant ID. Use "common" for the default multi-tenant flow, or your Directory (tenant) ID (a GUID) / "<name>.onmicrosoft.com" domain for a single-tenant app registration. |

## Actions

### `microsoft_teams_create_channel`

**Create Channel.** Creates a new standard channel inside a Microsoft Teams team, identified by team ID, with a display name and optional description. Use to provision a shared channel; for a members-restricted channel use Create Private Channel instead. Not idempotent — each call adds another channel even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelDisplayName` | string | yes |  | Channel Name. |
| `channelDescription` | string | no |  | Description. Shown under the channel name in Teams. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Channel ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `isFavoriteByDefault`: Favorite by Default (boolean)
- `email`: Channel Email (email)
- `webUrl`: Web URL (url)
- `membershipType`: Membership Type
- `layoutType`: Layout Type
- `isArchived`: Archived (boolean)

### `microsoft_teams_send_channel_message`

**Send Channel Message.** Posts a new top-level message to a Microsoft Teams channel, identified by team ID and channel ID. Use to broadcast to a channel rather than a private chat; to answer an existing thread use Reply to Channel Message instead. Supports @username mentions, which are resolved to team members before posting. Not idempotent — each call posts another message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelId` | string | yes |  | Channel. A value the product loads from the provider, such as an id; write the value itself. |
| `contentType` | string | yes | `"text"` | Format. One of `"text"`, `"html"`. |
| `content` | string | yes |  | Message. Use @username to mention team members in the message. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_send_chat_message`

**Send Chat Message.** Sends a message into an existing one-on-one or group chat in Microsoft Teams, identified by chat ID, as plain text or HTML. Use when the target chat already exists; to start a fresh chat use Create Chat & Send Message instead. Not idempotent — each call posts another message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat. A value the product loads from the provider, such as an id; write the value itself. |
| `contentType` | string | yes | `"text"` | Format. One of `"text"`, `"html"`. |
| `content` | string | yes |  | Message. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_reply_to_channel_message`

**Reply to Channel Message.** Posts a reply under an existing channel message thread in Microsoft Teams, identified by team ID, channel ID, and the parent message ID. Use to respond within a thread rather than start a new top-level message. Not idempotent — each call adds another reply. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelId` | string | yes |  | Channel. A value the product loads from the provider, such as an id; write the value itself. |
| `messageId` | string | yes |  | Message ID. The ID of the message to reply to. |
| `contentType` | string | yes | `"text"` | Format. One of `"text"`, `"html"`. |
| `content` | string | yes |  | Message. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_create_chat_and_send_message`

**Create Chat & Send Message.** Creates a new Microsoft Teams chat with one or more other members (one-on-one when a single member is given, otherwise a group chat) and posts an initial message into it; the current user is automatically added. Use to open a brand-new conversation; to message an existing chat use Send Chat Message instead. Not idempotent — each call may create another chat and posts another message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. Only used to list the members you can add. A value the product loads from the provider, such as an id; write the value itself. |
| `members` | array | yes |  | Members. Values the product loads from the provider, such as ids; write an array of them. |
| `contentType` | string | yes | `"text"` | Format. One of `"text"`, `"html"`. |
| `content` | string | yes |  | First Message. |

Output fields:

- `chat`: Chat
- `chat.['@odata.context']`: OData Context (url)
- `chat.id`: Chat ID
- `chat.topic`: Topic
- `chat.createdDateTime`: Created At (datetime)
- `chat.lastUpdatedDateTime`: Last Updated At (datetime)
- `chat.chatType`: Chat Type
- `chat.webUrl`: Web URL (url)
- `chat.tenantId`: Tenant ID
- `chat.isHiddenForAllMembers`: Hidden for All Members (boolean)
- `chat.viewpoint`: Viewpoint
- `chat.onlineMeetingInfo`: Online Meeting Info
- `message`: Message
- `message.['@odata.context']`: OData Context (url)
- `message.id`: Message ID
- `message.replyToId`: Reply To ID
- `message.etag`: Etag
- `message.messageType`: Message Type
- `message.createdDateTime`: Created At (datetime)
- `message.lastModifiedDateTime`: Last Modified At (datetime)
- `message.lastEditedDateTime`: Last Edited At (datetime)
- `message.deletedDateTime`: Deleted At (datetime)
- `message.subject`: Subject
- `message.summary`: Summary
- `message.chatId`: Chat ID
- `message.importance`: Importance
- `message.locale`: Locale
- `message.webUrl`: Web URL (url)
- `message.policyViolation`: Policy Violation
- `message.from`: From
- `message.from.application`: Application
- `message.from.device`: Device
- `message.from.user`: User
- `message.from.user.['@odata.type']`: OData Type
- `message.from.user.id`: User ID
- `message.from.user.displayName`: Display Name
- `message.from.user.userIdentityType`: User Identity Type
- `message.from.user.tenantId`: Tenant ID
- `message.body`: Body
- `message.body.contentType`: Content Type
- `message.body.content`: Content
- `message.reactions`: Reactions
- `message.eventDetail`: Event Detail
- `message.channelIdentity`: Channel Identity
- `message.attachments`: Attachments
- `message.mentions`: Mentions

### `microsoft_teams_create_private_channel`

**Create Private Channel.** Creates a new private (membership-restricted) channel inside a Microsoft Teams team, identified by team ID, with a display name and optional description. Use when access should be limited to specific members; for a standard open channel use Create Channel instead. Not idempotent — each call adds another channel. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelDisplayName` | string | yes |  | Channel Name. |
| `channelDescription` | string | no |  | Description. Shown under the channel name in Teams. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Channel ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `isFavoriteByDefault`: Favorite by Default (boolean)
- `email`: Channel Email (email)
- `webUrl`: Web URL (url)
- `membershipType`: Membership Type
- `layoutType`: Layout Type
- `isArchived`: Archived (boolean)

### `microsoft_teams_get_chat_message`

**Get Chat Message.** Retrieves a single message from a Microsoft Teams chat by chat ID and message ID. Use to read the content or metadata of a known chat message. Idempotent read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat. A value the product loads from the provider, such as an id; write the value itself. |
| `messageId` | string | yes |  | Message ID. The ID of the message to retrieve. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_delete_chat_message`

**Delete Chat Message.** Soft-deletes a message in a Microsoft Teams chat, identified by chat ID and message ID, on behalf of the authenticated user. Only messages the current user sent can be deleted. Effectively idempotent — re-running on an already-deleted message leaves it deleted. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat. A value the product loads from the provider, such as an id; write the value itself. |
| `messageId` | string | yes |  | Message ID. The ID of the message to delete. |

Output fields:

- `success`: Success (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID

### `microsoft_teams_get_channel_message`

**Get Channel Message.** Retrieves a single channel message from Microsoft Teams by team ID, channel ID, and message ID; supply an optional reply ID to fetch a specific reply under that message instead. Use to read the content or metadata of a known channel post. Idempotent read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelId` | string | yes |  | Channel. A value the product loads from the provider, such as an id; write the value itself. |
| `messageId` | string | yes |  | Message ID. The ID of the message in the channel. |
| `replyId` | string | no |  | Reply ID. Fill in to get this reply instead of the message. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_find_channel`

**Find Channel.** Searches the channels of a Microsoft Teams team (by team ID) for ones whose display name exactly matches the given name. Use to resolve a channel name to its ID before posting or reading. Idempotent read-only lookup; match is exact, not a substring search. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelName` | string | yes |  | Channel Name. |

Output fields:

- `found`: Found (boolean)
- `result`: Matching Channels
- `result[].['@odata.id']`: OData ID (url)
- `result[].id`: Channel ID
- `result[].createdDateTime`: Created At (datetime)
- `result[].displayName`: Display Name
- `result[].description`: Description
- `result[].isFavoriteByDefault`: Favorite by Default (boolean)
- `result[].email`: Channel Email (email)
- `result[].tenantId`: Tenant ID
- `result[].webUrl`: Web URL (url)
- `result[].membershipType`: Membership Type
- `result[].layoutType`: Layout Type
- `result[].isArchived`: Archived (boolean)

### `microsoft_teams_find_team_member`

**Find Team Member.** Searches the members of a Microsoft Teams team (by team ID) for those matching a given email or display name, depending on the selected search mode. Use to resolve a person to their member record/ID before mentioning or messaging them. Idempotent read-only lookup; match is exact on the chosen field. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `searchBy` | string | yes | `"email"` | Search By. One of `"email"`, `"name"`. |
| `searchValue` | string | yes |  | Search Value. The exact email address or display name to match. |

Output fields:

- `found`: Found (boolean)
- `result`: Matching Members
- `result[].['@odata.type']`: OData Type
- `result[].id`: Membership ID
- `result[].roles`: Roles
- `result[].displayName`: Display Name
- `result[].visibleHistoryStartDateTime`: History Visible From (datetime)
- `result[].userId`: User ID
- `result[].email`: Email (email)
- `result[].tenantId`: Tenant ID

### `microsoft_teams_get_meeting_transcript`

**Get Meeting Transcript.** Retrieves transcripts for a Microsoft Teams online meeting belonging to the authenticated user, resolved from a meeting identifier (join URL or ID). Operates in two modes: with a transcript ID it fetches that transcript's text content (VTT); without one it lists all available transcripts for the meeting. Idempotent read-only operation. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingIdentifierType` | string | yes | `"meetingId"` | Find Meeting By. How you will identify the meeting. One of `"meetingId"`, `"joinWebUrl"`, `"joinMeetingId"`. |
| `meetingIdentifierValue` | string | yes |  | Meeting. The meeting ID, join link or join ID chosen above. |
| `transcriptId` | string | no |  | Transcript. Leave empty to list all transcripts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `content`: Transcript Content
- `value`: Transcripts
- `value[].id`: Transcript ID
- `value[].meetingId`: Meeting ID
- `value[].callId`: Call ID
- `value[].contentCorrelationId`: Content Correlation ID
- `value[].transcriptContentUrl`: Transcript Content URL (url)
- `value[].createdDateTime`: Created At (datetime)
- `value[].endDateTime`: Ended At (datetime)
- `value[].meetingOrganizer`: Meeting Organizer
- `value[].meetingOrganizer.user`: User
- `value[].meetingOrganizer.user.id`: User ID
- `value[].meetingOrganizer.user.displayName`: Display Name
- `value[].meetingOrganizer.user.tenantId`: Tenant ID

### `microsoft_teams_get_meeting_recording`

**Get Meeting Recording.** Retrieves recordings for a Microsoft Teams online meeting belonging to the authenticated user, resolved from a meeting identifier (join URL or ID). Operates in two modes: with a recording ID it fetches that recording's metadata; without one it lists all available recordings for the meeting. Idempotent read-only operation. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingIdentifierType` | string | yes | `"meetingId"` | Find Meeting By. How you will identify the meeting. One of `"meetingId"`, `"joinWebUrl"`, `"joinMeetingId"`. |
| `meetingIdentifierValue` | string | yes |  | Meeting. The meeting ID, join link or join ID chosen above. |
| `recordingId` | string | no |  | Recording. Leave empty to list all recordings. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Recording ID
- `meetingId`: Meeting ID
- `callId`: Call ID
- `contentCorrelationId`: Content Correlation ID
- `recordingContentUrl`: Recording Content URL (url)
- `createdDateTime`: Created At (datetime)
- `endDateTime`: Ended At (datetime)
- `meetingOrganizer`: Meeting Organizer
- `meetingOrganizer.user`: User
- `meetingOrganizer.user.id`: User ID
- `meetingOrganizer.user.displayName`: Display Name
- `meetingOrganizer.user.tenantId`: Tenant ID
- `value`: Recordings
- `value[].id`: Recording ID
- `value[].meetingId`: Meeting ID
- `value[].callId`: Call ID
- `value[].contentCorrelationId`: Content Correlation ID
- `value[].recordingContentUrl`: Recording Content URL (url)
- `value[].createdDateTime`: Created At (datetime)
- `value[].endDateTime`: Ended At (datetime)
- `value[].meetingOrganizer`: Meeting Organizer
- `value[].meetingOrganizer.user`: User
- `value[].meetingOrganizer.user.id`: User ID
- `value[].meetingOrganizer.user.displayName`: Display Name
- `value[].meetingOrganizer.user.tenantId`: Tenant ID

### `request_approval_in_channel`

**Request Approval in Channel.** Posts an adaptive card with a single button linking to a confirmation page (where the recipient chooses Approve or Disapprove) into a Microsoft Teams channel (by team ID and channel ID) and pauses the flow until they respond, then resumes reporting whether it was approved. Use as a human-in-the-loop gate where channel members decide; for a direct-message gate use Request Approval from a User instead. Not idempotent — each call posts another approval message and creates a new wait. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team. A value the product loads from the provider, such as an id; write the value itself. |
| `channelId` | string | yes |  | Channel. A value the product loads from the provider, such as an id; write the value itself. |
| `message` | string | yes |  | Message. HTML tags are allowed. |

Output fields:

- `approved`: Approved (boolean)

### `request_approval_direct_message`

**Request Approval from a User.** Posts an adaptive card with a single button linking to a confirmation page (where the recipient chooses Approve or Disapprove) into a Microsoft Teams chat (by chat ID) and pauses the flow until they respond, then resumes reporting whether it was approved. Use as a human-in-the-loop gate targeting a specific person via direct chat; for a channel-wide gate use Request Approval in Channel instead. Not idempotent — each call posts another approval message and creates a new wait. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat. A value the product loads from the provider, such as an id; write the value itself. |
| `message` | string | yes |  | Message. HTML tags are allowed. |

Output fields:

- `approved`: Approved (boolean)

### `microsoft_teams_get_team`

**Get Team.** Gets one team by its ID, including its description, visibility, archive state, web URL and member, messaging, guest and fun settings. Team IDs come from List Joined Teams or List Teams. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Team ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `internalId`: Internal ID
- `classification`: Classification
- `specialization`: Specialization
- `visibility`: Visibility
- `webUrl`: Web URL (url)
- `isArchived`: Archived (boolean)
- `isMembershipLimitedToOwners`: Membership Limited to Owners (boolean)
- `discoverySettings`: Discovery Settings
- `discoverySettings.showInTeamsSearchAndSuggestions`: Show in Teams Search and Suggestions (boolean)
- `tagSettings`: Tag Settings
- `memberSettings`: Member Settings
- `memberSettings.allowCreateUpdateChannels`: Allow Create and Update Channels (boolean)
- `memberSettings.allowCreatePrivateChannels`: Allow Create Private Channels (boolean)
- `memberSettings.allowDeleteChannels`: Allow Delete Channels (boolean)
- `memberSettings.allowAddRemoveApps`: Allow Add and Remove Apps (boolean)
- `memberSettings.allowCreateUpdateRemoveTabs`: Allow Create, Update and Remove Tabs (boolean)
- `memberSettings.allowCreateUpdateRemoveConnectors`: Allow Create, Update and Remove Connectors (boolean)
- `guestSettings`: Guest Settings
- `guestSettings.allowCreateUpdateChannels`: Allow Create and Update Channels (boolean)
- `guestSettings.allowDeleteChannels`: Allow Delete Channels (boolean)
- `messagingSettings`: Messaging Settings
- `messagingSettings.allowUserEditMessages`: Allow Users to Edit Messages (boolean)
- `messagingSettings.allowUserDeleteMessages`: Allow Users to Delete Messages (boolean)
- `messagingSettings.allowOwnerDeleteMessages`: Allow Owners to Delete Messages (boolean)
- `messagingSettings.allowTeamMentions`: Allow Team Mentions (boolean)
- `messagingSettings.allowChannelMentions`: Allow Channel Mentions (boolean)
- `funSettings`: Fun Settings
- `funSettings.allowGiphy`: Allow Giphy (boolean)
- `funSettings.giphyContentRating`: Giphy Content Rating
- `funSettings.allowStickersAndMemes`: Allow Stickers and Memes (boolean)
- `funSettings.allowCustomMemes`: Allow Custom Memes (boolean)
- `summary`: Summary
- `summary.ownersCount`: Owners (number)
- `summary.membersCount`: Members (number)
- `summary.guestsCount`: Guests (number)

### `microsoft_teams_list_associated_teams`

**List Associated Teams.** Lists the teams the signed-in user is associated with: teams they are a direct member of plus teams whose shared channels they belong to, with each team ID and tenant ID. Use List Joined Teams for direct memberships only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Associated Teams
- `value[].id`: Team ID
- `value[].tenantId`: Tenant ID
- `value[].displayName`: Display Name

### `microsoft_teams_list_deleted_teams`

**List Deleted Teams.** Lists deleted teams that are still within their restore window, with each team ID. Read-only: restoring a team is not available. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Deleted Teams
- `value[].id`: Team ID

### `microsoft_teams_list_joined_teams`

**List Joined Teams.** Lists every team the signed-in user is a direct member of, with each team ID. Start here to get a team ID for channel, member and message actions; use List Teams to see teams across the organization. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Teams
- `value[].id`: Team ID
- `value[].createdDateTime`: Created At (datetime)
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].internalId`: Internal ID
- `value[].classification`: Classification
- `value[].specialization`: Specialization
- `value[].visibility`: Visibility
- `value[].webUrl`: Web URL (url)
- `value[].isArchived`: Archived (boolean)
- `value[].isMembershipLimitedToOwners`: Membership Limited to Owners (boolean)
- `value[].tenantId`: Tenant ID
- `value[].discoverySettings`: Discovery Settings
- `value[].tagSettings`: Tag Settings
- `value[].memberSettings`: Member Settings
- `value[].guestSettings`: Guest Settings
- `value[].messagingSettings`: Messaging Settings
- `value[].funSettings`: Fun Settings
- `value[].summary`: Summary

### `microsoft_teams_list_teams`

**List Teams.** Lists teams across the whole organization, not only the ones the signed-in user belongs to, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Use List Joined Teams for the user's own teams. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. An OData $filter on team properties, for example startswith(displayName, 'Sales'). |
| `limit` | number | no | `50` | Limit. How many items to return on this page, 1 to 999. Defaults to 50. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Teams
- `value[].id`: Team ID
- `value[].createdDateTime`: Created At (datetime)
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].internalId`: Internal ID
- `value[].classification`: Classification
- `value[].specialization`: Specialization
- `value[].visibility`: Visibility
- `value[].webUrl`: Web URL (url)
- `value[].isArchived`: Archived (boolean)
- `value[].isMembershipLimitedToOwners`: Membership Limited to Owners (boolean)
- `value[].discoverySettings`: Discovery Settings
- `value[].tagSettings`: Tag Settings
- `value[].memberSettings`: Member Settings
- `value[].guestSettings`: Guest Settings
- `value[].messagingSettings`: Messaging Settings
- `value[].funSettings`: Fun Settings
- `value[].summary`: Summary

### `microsoft_teams_create_team_channel`

**Create Team Channel.** Creates a standard or private channel in one team; shared channels are not supported. Team IDs come from List Joined Teams. Not idempotent: each call adds another channel, so check List Channels first for the name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `displayName` | string | yes |  | Channel Name. The channel name, up to 50 characters. |
| `description` | string | no |  | Description. |
| `membershipType` | string | no |  | Membership Type. standard (every team member) or private (only invited members). Defaults to standard. One of `"standard"`, `"private"`. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Channel ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `isFavoriteByDefault`: Favorite by Default (boolean)
- `email`: Channel Email (email)
- `webUrl`: Web URL (url)
- `membershipType`: Membership Type
- `layoutType`: Layout Type
- `isArchived`: Archived (boolean)

### `microsoft_teams_get_channel`

**Get Channel.** Gets one channel of a team by its ID, with its name, description, membership type and web URL. Team IDs come from List Joined Teams and channel IDs from List Channels or List All Channels. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Channel ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `isFavoriteByDefault`: Favorite by Default (boolean)
- `email`: Channel Email (email)
- `tenantId`: Tenant ID
- `webUrl`: Web URL (url)
- `membershipType`: Membership Type
- `layoutType`: Layout Type
- `isArchived`: Archived (boolean)
- `summary`: Summary
- `summary.ownersCount`: Owners (number)
- `summary.membersCount`: Members (number)
- `summary.guestsCount`: Guests (number)
- `summary.hasMembersFromOtherTenants`: Has Members From Other Tenants (boolean)

### `microsoft_teams_get_primary_channel`

**Get Primary Channel.** Gets a team's default General channel, including its channel ID, without listing every channel. Team IDs come from List Joined Teams. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Channel ID
- `createdDateTime`: Created At (datetime)
- `displayName`: Display Name
- `description`: Description
- `isFavoriteByDefault`: Favorite by Default (boolean)
- `email`: Channel Email (email)
- `webUrl`: Web URL (url)
- `membershipType`: Membership Type
- `layoutType`: Layout Type
- `isArchived`: Archived (boolean)

### `microsoft_teams_list_all_channels`

**List All Channels.** Lists the channels hosted in one team plus the channels shared into it from other teams, optionally only those whose name matches Channel Name exactly; use it to resolve a channel name to its ID. Team IDs come from List Joined Teams; use List Incoming Channels for only the shared-in channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelName` | string | no |  | Channel Name. Return only channels whose display name is exactly this. Leave empty for every channel. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Channels
- `value[].['@odata.id']`: OData ID (url)
- `value[].id`: Channel ID
- `value[].createdDateTime`: Created At (datetime)
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].isFavoriteByDefault`: Favorite by Default (boolean)
- `value[].email`: Channel Email (email)
- `value[].tenantId`: Tenant ID
- `value[].webUrl`: Web URL (url)
- `value[].membershipType`: Membership Type
- `value[].layoutType`: Layout Type
- `value[].isArchived`: Archived (boolean)

### `microsoft_teams_list_channels`

**List Channels.** Lists the channels the signed-in user can see in one team, with each channel ID and membership type. Team IDs come from List Joined Teams. Use List All Channels to also include channels shared into the team. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `filter` | string | no |  | Filter. An OData $filter on channel properties, for example membershipType eq 'private'. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Channels
- `value[].id`: Channel ID
- `value[].createdDateTime`: Created At (datetime)
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].isFavoriteByDefault`: Favorite by Default (boolean)
- `value[].email`: Channel Email (email)
- `value[].tenantId`: Tenant ID
- `value[].webUrl`: Web URL (url)
- `value[].membershipType`: Membership Type
- `value[].layoutType`: Layout Type
- `value[].isArchived`: Archived (boolean)

### `microsoft_teams_list_incoming_channels`

**List Incoming Channels.** Lists only the shared channels that other teams have shared into one team, not the team's own channels. Team IDs come from List Joined Teams; use List All Channels for the team's own and shared-in channels together. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Channels
- `value[].id`: Channel ID
- `value[].createdDateTime`: Created At (datetime)
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].isFavoriteByDefault`: Favorite by Default (boolean)
- `value[].email`: Channel Email (email)
- `value[].tenantId`: Tenant ID
- `value[].webUrl`: Web URL (url)
- `value[].membershipType`: Membership Type
- `value[].layoutType`: Layout Type
- `value[].isArchived`: Archived (boolean)

### `microsoft_teams_get_channel_message_by_id`

**Get Channel Message by ID.** Gets one top-level channel message by ID, or one reply in its thread when Reply ID is set. Message IDs come from List Channel Messages and reply IDs from List Channel Message Replies; team IDs from List Joined Teams and channel IDs from List Channels. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `replyId` | string | no |  | Reply ID. A reply ID under that message, from List Channel Message Replies. Leave empty to get the message itself. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions
- `mentions[].id`: Mention ID (number)
- `mentions[].mentionText`: Mention Text
- `mentions[].mentioned`: Mentioned
- `mentions[].mentioned.application`: Application
- `mentions[].mentioned.device`: Device
- `mentions[].mentioned.conversation`: Conversation
- `mentions[].mentioned.tag`: Tag
- `mentions[].mentioned.user`: User
- `mentions[].mentioned.user.['@odata.type']`: OData Type
- `mentions[].mentioned.user.id`: User ID
- `mentions[].mentioned.user.displayName`: Display Name
- `mentions[].mentioned.user.userIdentityType`: User Identity Type
- `mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_get_channel_message_hosted_content`

**Get Channel Message Hosted Content.** Downloads the bytes of one hosted content (inline image, code snippet) of a channel message, or of one reply when Reply ID is set, as base64. Hosted content IDs come from List Channel Message Hosted Contents, called with the same message and reply IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `replyId` | string | no |  | Reply ID. A reply ID under that message, from List Channel Message Replies. Leave empty for the message itself. |
| `hostedContentId` | string | yes |  | Hosted Content ID. The hosted content ID, from List Channel Message Hosted Contents. |

Output fields:

- `id`: Hosted Content ID
- `contentBase64`: Content (Base64)

### `microsoft_teams_list_channel_message_hosted_contents`

**List Channel Message Hosted Contents.** Lists the hosted contents (inline images, code snippets) of one channel message, or of one reply when Reply ID is set; read the bytes of one with Get Channel Message Hosted Content. Message IDs come from List Channel Messages and reply IDs from List Channel Message Replies. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `replyId` | string | no |  | Reply ID. A reply ID under that message, from List Channel Message Replies. Leave empty for the message itself. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Hosted Contents

### `microsoft_teams_list_channel_message_replies`

**List Channel Message Replies.** Lists the replies in the thread of one top-level channel message, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Message IDs come from List Channel Messages; team IDs from List Joined Teams and channel IDs from List Channels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `limit` | number | no | `20` | Limit. How many items to return on this page, 1 to 50. Defaults to 20. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Replies
- `value[].id`: Message ID
- `value[].replyToId`: Reply To ID
- `value[].etag`: Etag
- `value[].messageType`: Message Type
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].lastEditedDateTime`: Last Edited At (datetime)
- `value[].deletedDateTime`: Deleted At (datetime)
- `value[].subject`: Subject
- `value[].summary`: Summary
- `value[].chatId`: Chat ID
- `value[].importance`: Importance
- `value[].locale`: Locale
- `value[].webUrl`: Web URL (url)
- `value[].policyViolation`: Policy Violation
- `value[].from`: From
- `value[].from.application`: Application
- `value[].from.device`: Device
- `value[].from.user`: User
- `value[].from.user.['@odata.type']`: OData Type
- `value[].from.user.id`: User ID
- `value[].from.user.displayName`: Display Name
- `value[].from.user.userIdentityType`: User Identity Type
- `value[].from.user.tenantId`: Tenant ID
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content
- `value[].reactions`: Reactions
- `value[].eventDetail`: Event Detail
- `value[].channelIdentity`: Channel Identity
- `value[].channelIdentity.teamId`: Team ID
- `value[].channelIdentity.channelId`: Channel ID
- `value[].attachments`: Attachments
- `value[].mentions`: Mentions

### `microsoft_teams_list_channel_messages`

**List Channel Messages.** Lists the top-level messages of one channel, newest first, without their replies, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Team IDs come from List Joined Teams and channel IDs from List Channels; use List Channel Message Replies for a thread. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `limit` | number | no | `20` | Limit. How many items to return on this page, 1 to 50. Defaults to 20. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Messages
- `value[].id`: Message ID
- `value[].replyToId`: Reply To ID
- `value[].etag`: Etag
- `value[].messageType`: Message Type
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].lastEditedDateTime`: Last Edited At (datetime)
- `value[].deletedDateTime`: Deleted At (datetime)
- `value[].subject`: Subject
- `value[].summary`: Summary
- `value[].chatId`: Chat ID
- `value[].importance`: Importance
- `value[].locale`: Locale
- `value[].webUrl`: Web URL (url)
- `value[].policyViolation`: Policy Violation
- `value[].from`: From
- `value[].from.application`: Application
- `value[].from.device`: Device
- `value[].from.user`: User
- `value[].from.user.['@odata.type']`: OData Type
- `value[].from.user.id`: User ID
- `value[].from.user.displayName`: Display Name
- `value[].from.user.userIdentityType`: User Identity Type
- `value[].from.user.tenantId`: Tenant ID
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content
- `value[].reactions`: Reactions
- `value[].eventDetail`: Event Detail
- `value[].channelIdentity`: Channel Identity
- `value[].channelIdentity.teamId`: Team ID
- `value[].channelIdentity.channelId`: Channel ID
- `value[].attachments`: Attachments
- `value[].mentions`: Mentions
- `value[].mentions[].id`: Mention ID (number)
- `value[].mentions[].mentionText`: Mention Text
- `value[].mentions[].mentioned`: Mentioned
- `value[].mentions[].mentioned.application`: Application
- `value[].mentions[].mentioned.device`: Device
- `value[].mentions[].mentioned.conversation`: Conversation
- `value[].mentions[].mentioned.tag`: Tag
- `value[].mentions[].mentioned.user`: User
- `value[].mentions[].mentioned.user.['@odata.type']`: OData Type
- `value[].mentions[].mentioned.user.id`: User ID
- `value[].mentions[].mentioned.user.displayName`: Display Name
- `value[].mentions[].mentioned.user.userIdentityType`: User Identity Type
- `value[].mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_post_channel_message_reply`

**Post Channel Message Reply.** Posts a reply in the thread of an existing top-level channel message; use Post Channel Message to start a new thread. Message IDs come from List Channel Messages or Post Channel Message. To @mention users, set Content Type to html, add each user to Mentions (user ID from List Team Members or List Users) and write mention N as <at id="N">displayName</at> in Content, N being its index in Mentions starting at 0; the action rejects mentions with text content or a missing tag. Team IDs come from List Joined Teams and channel IDs from List Channels. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The ID of the top-level message to reply to, from List Channel Messages or Post Channel Message. |
| `content` | string | yes |  | Content. The message body. With mentions, use html and write mention N as <at id="N">displayName</at>, N being its index in Mentions starting at 0. |
| `contentType` | string | yes | `"text"` | Content Type. text or html. Must be html when Mentions is not empty. One of `"text"`, `"html"`. |
| `mentions` | array | no |  | Mentions. Users to @mention. Item N must appear in Content as <at id="N">displayName</at> (N starts at 0), and Content Type must be html. Each item: { `userId`, `displayName` }. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions

### `microsoft_teams_post_channel_message`

**Post Channel Message.** Posts a new top-level message to a channel; use Post Channel Message Reply to answer an existing thread. To @mention users, set Content Type to html, add each user to Mentions (user ID from List Team Members or List Users) and write mention N as <at id="N">displayName</at> in Content, N being its index in Mentions starting at 0; the action rejects mentions with text content or a missing tag. Team IDs come from List Joined Teams and channel IDs from List Channels. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `content` | string | yes |  | Content. The message body. With mentions, use html and write mention N as <at id="N">displayName</at>, N being its index in Mentions starting at 0. |
| `contentType` | string | yes | `"text"` | Content Type. text or html. Must be html when Mentions is not empty. One of `"text"`, `"html"`. |
| `subject` | string | no |  | Subject. An optional subject line shown above the message. |
| `mentions` | array | no |  | Mentions. Users to @mention. Item N must appear in Content as <at id="N">displayName</at> (N starts at 0), and Content Type must be html. Each item: { `userId`, `displayName` }. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `channelIdentity.teamId`: Team ID
- `channelIdentity.channelId`: Channel ID
- `attachments`: Attachments
- `mentions`: Mentions
- `mentions[].id`: Mention ID (number)
- `mentions[].mentionText`: Mention Text
- `mentions[].mentioned`: Mentioned
- `mentions[].mentioned.application`: Application
- `mentions[].mentioned.device`: Device
- `mentions[].mentioned.conversation`: Conversation
- `mentions[].mentioned.tag`: Tag
- `mentions[].mentioned.user`: User
- `mentions[].mentioned.user.['@odata.type']`: OData Type
- `mentions[].mentioned.user.id`: User ID
- `mentions[].mentioned.user.displayName`: Display Name
- `mentions[].mentioned.user.userIdentityType`: User Identity Type
- `mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_set_channel_message_reaction`

**Set Channel Message Reaction.** Adds the signed-in user's reaction, given as a unicode emoji, to a channel message, or to one reply when Reply ID is set; remove it with Unset Channel Message Reaction. Message IDs come from List Channel Messages and reply IDs from List Channel Message Replies. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `replyId` | string | no |  | Reply ID. A reply ID under that message, from List Channel Message Replies. Leave empty to react to the message itself. |
| `reactionType` | string | yes |  | Reaction. The reaction as a unicode emoji, for example 👍 or ❤️. |

Output fields:

- `success`: Success (boolean)
- `reactionType`: Reaction Type

### `microsoft_teams_unset_channel_message_reaction`

**Unset Channel Message Reaction.** Removes the signed-in user's reaction, given as the same unicode emoji it was set with, from a channel message, or from one reply when Reply ID is set; add one with Set Channel Message Reaction. Message IDs come from List Channel Messages and reply IDs from List Channel Message Replies. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `channelId` | string | yes |  | Channel ID. The channel ID, from List Channels. |
| `messageId` | string | yes |  | Message ID. The top-level message ID, from List Channel Messages. |
| `replyId` | string | no |  | Reply ID. A reply ID under that message, from List Channel Message Replies. Leave empty for the message itself. |
| `reactionType` | string | yes |  | Reaction. The reaction to remove, as a unicode emoji, for example 👍. |

Output fields:

- `success`: Success (boolean)
- `reactionType`: Reaction Type

### `microsoft_teams_add_chat_member`

**Add Chat Member.** Adds a user (user ID from List Users) to a group chat (chat ID from List Chats), optionally sharing chat history from a given time. Group chats only; one-on-one and meeting chats are rejected. Use List Chat Members afterwards for the new membership ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `userId` | string | yes |  | User ID. The user ID or user principal name, from List Users. |
| `role` | string | no | `"owner"` | Role. owner for members and out-of-tenant external users, guest for in-tenant guest users. Defaults to owner. One of `"owner"`, `"guest"`. |
| `visibleHistoryStartDateTime` | string | no |  | Share History From. ISO 8601 timestamp; the new member sees messages from this time on. Use 0001-01-01T00:00:00Z for the whole history. Leave empty to share no history. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_create_chat`

**Create Chat.** Creates a chat between the signed-in user (added automatically) and other users by user ID from List Users: oneOnOne takes exactly one other user, group takes two or more and an optional topic. Creating a oneOnOne chat that already exists returns the existing chat. Send messages to it with Post Chat Message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatType` | string | yes |  | Chat Type. oneOnOne for a chat with exactly one other user, group for two or more other users. One of `"oneOnOne"`, `"group"`. |
| `userIds` | array | yes |  | User IDs. The other users to add, by user ID or user principal name, from List Users. Do not include the signed-in user. |
| `topic` | string | no |  | Topic. The chat title. Group chats only; at most 250 characters, no colons. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Chat ID
- `topic`: Topic
- `createdDateTime`: Created At (datetime)
- `lastUpdatedDateTime`: Last Updated At (datetime)
- `chatType`: Chat Type
- `webUrl`: Web URL (url)
- `tenantId`: Tenant ID
- `isHiddenForAllMembers`: Hidden for All Members (boolean)
- `viewpoint`: Viewpoint
- `onlineMeetingInfo`: Online Meeting Info

### `microsoft_teams_get_chat_member`

**Get Chat Member.** Gets one chat membership by chat ID (from List Chats) and membership ID (from List Chat Members), with the user ID, display name, email, roles and visible history start. Membership IDs are not user IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `membershipId` | string | yes |  | Membership ID. The membership ID (the id field), from List Chat Members. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.type']`: OData Type
- `id`: Membership ID
- `roles`: Roles
- `displayName`: Display Name
- `visibleHistoryStartDateTime`: History Visible From (datetime)
- `userId`: User ID
- `email`: Email (email)
- `tenantId`: Tenant ID

### `microsoft_teams_get_chat`

**Get Chat.** Gets one chat the signed-in user is in by its chat ID (from List Chats), with its topic, type, timestamps and web URL. Optionally include its members or a preview of its last message in the same call. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `include` | string | no |  | Include. Extra data to include: the chat members or a preview of the last message. Leave empty for the chat only. One of `"members"`, `"lastMessagePreview"`. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Chat ID
- `topic`: Topic
- `createdDateTime`: Created At (datetime)
- `lastUpdatedDateTime`: Last Updated At (datetime)
- `chatType`: Chat Type
- `webUrl`: Web URL (url)
- `tenantId`: Tenant ID
- `isHiddenForAllMembers`: Hidden for All Members (boolean)
- `viewpoint`: Viewpoint
- `viewpoint.isHidden`: Hidden (boolean)
- `viewpoint.lastMessageReadDateTime`: Last Message Read At (datetime)
- `onlineMeetingInfo`: Online Meeting Info
- `onlineMeetingInfo.calendarEventId`: Calendar Event ID
- `onlineMeetingInfo.joinWebUrl`: Join URL (url)
- `onlineMeetingInfo.organizer`: Organizer
- `onlineMeetingInfo.organizer.id`: User ID
- `onlineMeetingInfo.organizer.displayName`: Display Name
- `onlineMeetingInfo.organizer.userIdentityType`: User Identity Type
- `['members@odata.context']`: Members OData Context (url)
- `members`: Members
- `members[].['@odata.type']`: OData Type
- `members[].id`: Membership ID
- `members[].roles`: Roles
- `members[].displayName`: Display Name
- `members[].visibleHistoryStartDateTime`: History Visible From (datetime)
- `members[].userId`: User ID
- `members[].email`: Email (email)
- `members[].tenantId`: Tenant ID

### `microsoft_teams_hide_chat`

**Hide Chat.** Hides a chat (chat ID from List Chats) from the signed-in user's chat list, for the signed-in user only. Undo with Unhide Chat. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_list_chat_members`

**List Chat Members.** Lists every member of a chat (chat ID from List Chats) with their membership ID, user ID, display name, email and roles. Membership IDs feed Get Chat Member; they are not user IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Members
- `value[].['@odata.type']`: OData Type
- `value[].id`: Membership ID
- `value[].roles`: Roles
- `value[].displayName`: Display Name
- `value[].visibleHistoryStartDateTime`: History Visible From (datetime)
- `value[].userId`: User ID
- `value[].email`: Email (email)
- `value[].tenantId`: Tenant ID

### `microsoft_teams_list_chats`

**List Chats.** Lists the signed-in user's one-on-one, group and meeting chats with each chat ID, topic and type, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Use List Chat Members to see who is in a chat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. How many items to return on this page, 1 to 50. Defaults to 20. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Chats
- `value[].id`: Chat ID
- `value[].topic`: Topic
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastUpdatedDateTime`: Last Updated At (datetime)
- `value[].chatType`: Chat Type
- `value[].webUrl`: Web URL (url)
- `value[].tenantId`: Tenant ID
- `value[].isHiddenForAllMembers`: Hidden for All Members (boolean)
- `value[].viewpoint`: Viewpoint
- `value[].viewpoint.isHidden`: Hidden (boolean)
- `value[].viewpoint.lastMessageReadDateTime`: Last Message Read At (datetime)
- `value[].onlineMeetingInfo`: Online Meeting Info
- `value[].onlineMeetingInfo.calendarEventId`: Calendar Event ID
- `value[].onlineMeetingInfo.joinWebUrl`: Join URL (url)
- `value[].onlineMeetingInfo.organizer`: Organizer
- `value[].onlineMeetingInfo.organizer.id`: User ID
- `value[].onlineMeetingInfo.organizer.displayName`: Display Name
- `value[].onlineMeetingInfo.organizer.userIdentityType`: User Identity Type

### `microsoft_teams_list_pinned_chat_messages`

**List Pinned Chat Messages.** Lists the pinned messages of a chat (chat ID from List Chats), each with its pinned message ID and the full message. The pinned message ID feeds Unpin Chat Message. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Pinned Messages
- `value[].id`: Pinned Message ID
- `value[].message`: Message
- `value[].message.id`: Message ID
- `value[].message.replyToId`: Reply To ID
- `value[].message.etag`: Etag
- `value[].message.messageType`: Message Type
- `value[].message.createdDateTime`: Created At (datetime)
- `value[].message.lastModifiedDateTime`: Last Modified At (datetime)
- `value[].message.lastEditedDateTime`: Last Edited At (datetime)
- `value[].message.deletedDateTime`: Deleted At (datetime)
- `value[].message.subject`: Subject
- `value[].message.summary`: Summary
- `value[].message.chatId`: Chat ID
- `value[].message.importance`: Importance
- `value[].message.locale`: Locale
- `value[].message.webUrl`: Web URL (url)
- `value[].message.policyViolation`: Policy Violation
- `value[].message.from`: From
- `value[].message.from.application`: Application
- `value[].message.from.device`: Device
- `value[].message.from.user`: User
- `value[].message.from.user.['@odata.type']`: OData Type
- `value[].message.from.user.id`: User ID
- `value[].message.from.user.displayName`: Display Name
- `value[].message.from.user.userIdentityType`: User Identity Type
- `value[].message.from.user.tenantId`: Tenant ID
- `value[].message.body`: Body
- `value[].message.body.contentType`: Content Type
- `value[].message.body.content`: Content
- `value[].message.reactions`: Reactions
- `value[].message.eventDetail`: Event Detail
- `value[].message.channelIdentity`: Channel Identity
- `value[].message.attachments`: Attachments
- `value[].message.mentions`: Mentions

### `microsoft_teams_mark_chat_read`

**Mark Chat Read.** Marks every message in a chat (chat ID from List Chats) as read for the signed-in user only. Undo with Mark Chat Unread. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_mark_chat_unread`

**Mark Chat Unread.** Marks a chat (chat ID from List Chats) as unread for the signed-in user only: the last message by default, or every message after Last Read Time. Undo with Mark Chat Read. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `lastMessageReadDateTime` | string | no |  | Last Read Time. ISO 8601 timestamp, e.g. 2024-05-01T09:00:00Z; messages sent after it become unread. Leave empty to mark only the last message unread. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_pin_chat_message`

**Pin Chat Message.** Pins a message (message ID from List Chat Messages) in a chat (chat ID from List Chats) and returns the pinned message ID that Unpin Chat Message takes. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Pinned Message ID

### `microsoft_teams_unhide_chat`

**Unhide Chat.** Shows a chat hidden with Hide Chat in the signed-in user's chat list again, by chat ID from List Chats. Only affects the signed-in user. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_unpin_chat_message`

**Unpin Chat Message.** Unpins a pinned message in a chat (chat ID from List Chats) by its pinned message ID from List Pinned Chat Messages or Pin Chat Message. The message itself is kept and can be pinned again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `pinnedMessageId` | string | yes |  | Pinned Message ID. The pinned message ID (the id field), from List Pinned Chat Messages or Pin Chat Message. |

Output fields:

- `success`: Success (boolean)

### `microsoft_teams_update_chat`

**Update Chat.** Sets the topic (title) of a group chat by chat ID from List Chats. Only group chats have a topic; one-on-one and meeting chats are rejected. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `topic` | string | yes |  | Topic. The new chat title, at most 250 characters, no colons. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Chat ID
- `topic`: Topic
- `createdDateTime`: Created At (datetime)
- `lastUpdatedDateTime`: Last Updated At (datetime)
- `chatType`: Chat Type
- `webUrl`: Web URL (url)
- `tenantId`: Tenant ID
- `isHiddenForAllMembers`: Hidden for All Members (boolean)
- `viewpoint`: Viewpoint
- `viewpoint.isHidden`: Hidden (boolean)
- `viewpoint.lastMessageReadDateTime`: Last Message Read At (datetime)
- `onlineMeetingInfo`: Online Meeting Info
- `onlineMeetingInfo.calendarEventId`: Calendar Event ID
- `onlineMeetingInfo.joinWebUrl`: Join URL (url)
- `onlineMeetingInfo.organizer`: Organizer
- `onlineMeetingInfo.organizer.id`: User ID
- `onlineMeetingInfo.organizer.displayName`: Display Name
- `onlineMeetingInfo.organizer.userIdentityType`: User Identity Type
- `['members@odata.context']`: Members OData Context (url)
- `members`: Members
- `members[].['@odata.type']`: OData Type
- `members[].id`: Membership ID
- `members[].roles`: Roles
- `members[].displayName`: Display Name
- `members[].visibleHistoryStartDateTime`: History Visible From (datetime)
- `members[].userId`: User ID
- `members[].email`: Email (email)
- `members[].tenantId`: Tenant ID

### `microsoft_teams_get_chat_message_by_id`

**Get Chat Message by ID.** Gets one chat message by chat ID and message ID, with its body, sender, mentions, reactions, attachments and edit or delete state. Chat IDs come from List Chats; message IDs from List Chat Messages or Post Chat Message. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages or Post Chat Message. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `attachments`: Attachments
- `mentions`: Mentions
- `mentions[].id`: Mention ID (number)
- `mentions[].mentionText`: Mention Text
- `mentions[].mentioned`: Mentioned
- `mentions[].mentioned.application`: Application
- `mentions[].mentioned.device`: Device
- `mentions[].mentioned.conversation`: Conversation
- `mentions[].mentioned.tag`: Tag
- `mentions[].mentioned.user`: User
- `mentions[].mentioned.user.['@odata.type']`: OData Type
- `mentions[].mentioned.user.id`: User ID
- `mentions[].mentioned.user.displayName`: Display Name
- `mentions[].mentioned.user.userIdentityType`: User Identity Type
- `mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_get_chat_message_hosted_content`

**Get Chat Message Hosted Content.** Downloads the bytes of one hosted content (an inline image or code snippet) of a chat message, base64-encoded. Chat IDs come from List Chats; message IDs from List Chat Messages; hosted content IDs from List Chat Message Hosted Contents. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages or Get Chat Message by ID. |
| `hostedContentId` | string | yes |  | Hosted Content ID. The hosted content ID, from List Chat Message Hosted Contents. |

Output fields:

- `id`: Hosted Content ID
- `chatId`: Chat ID
- `messageId`: Message ID
- `contentBase64`: Content (Base64)

### `microsoft_teams_list_chat_message_hosted_contents`

**List Chat Message Hosted Contents.** Lists the hosted contents (inline images, code snippets) of one chat message, without their bytes; read the bytes with Get Chat Message Hosted Content. Chat IDs come from List Chats; message IDs from List Chat Messages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages or Get Chat Message by ID. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `value`: Hosted Contents

### `microsoft_teams_list_chat_messages`

**List Chat Messages.** Lists the messages of one chat, most recently modified first, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Chat IDs come from List Chats. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `limit` | number | no | `20` | Limit. How many items to return on this page, 1 to 50. Defaults to 20. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Messages
- `value[].id`: Message ID
- `value[].replyToId`: Reply To ID
- `value[].etag`: Etag
- `value[].messageType`: Message Type
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].lastEditedDateTime`: Last Edited At (datetime)
- `value[].deletedDateTime`: Deleted At (datetime)
- `value[].subject`: Subject
- `value[].summary`: Summary
- `value[].chatId`: Chat ID
- `value[].importance`: Importance
- `value[].locale`: Locale
- `value[].webUrl`: Web URL (url)
- `value[].policyViolation`: Policy Violation
- `value[].from`: From
- `value[].from.application`: Application
- `value[].from.device`: Device
- `value[].from.user`: User
- `value[].from.user.['@odata.type']`: OData Type
- `value[].from.user.id`: User ID
- `value[].from.user.displayName`: Display Name
- `value[].from.user.userIdentityType`: User Identity Type
- `value[].from.user.tenantId`: Tenant ID
- `value[].body`: Body
- `value[].body.contentType`: Content Type
- `value[].body.content`: Content
- `value[].reactions`: Reactions
- `value[].eventDetail`: Event Detail
- `value[].eventDetail.['@odata.type']`: OData Type
- `value[].eventDetail.callId`: Call ID
- `value[].eventDetail.callRecordingDisplayName`: Call Recording Name
- `value[].eventDetail.callRecordingUrl`: Call Recording URL (url)
- `value[].eventDetail.callRecordingDuration`: Call Recording Duration (duration)
- `value[].eventDetail.callRecordingStatus`: Call Recording Status
- `value[].eventDetail.meetingOrganizer`: Meeting Organizer
- `value[].eventDetail.meetingOrganizer.application`: Application
- `value[].eventDetail.meetingOrganizer.device`: Device
- `value[].eventDetail.meetingOrganizer.user`: User
- `value[].eventDetail.meetingOrganizer.user.['@odata.type']`: OData Type
- `value[].eventDetail.meetingOrganizer.user.id`: User ID
- `value[].eventDetail.meetingOrganizer.user.displayName`: Display Name
- `value[].eventDetail.meetingOrganizer.user.userIdentityType`: User Identity Type
- `value[].eventDetail.meetingOrganizer.user.tenantId`: Tenant ID
- `value[].eventDetail.initiator`: Initiator
- `value[].eventDetail.initiator.application`: Application
- `value[].eventDetail.initiator.device`: Device
- `value[].eventDetail.initiator.user`: User
- `value[].eventDetail.initiator.user.['@odata.type']`: OData Type
- `value[].eventDetail.initiator.user.id`: User ID
- `value[].eventDetail.initiator.user.displayName`: Display Name
- `value[].eventDetail.initiator.user.userIdentityType`: User Identity Type
- `value[].eventDetail.initiator.user.tenantId`: Tenant ID
- `value[].channelIdentity`: Channel Identity
- `value[].attachments`: Attachments
- `value[].mentions`: Mentions
- `value[].mentions[].id`: Mention ID (number)
- `value[].mentions[].mentionText`: Mention Text
- `value[].mentions[].mentioned`: Mentioned
- `value[].mentions[].mentioned.application`: Application
- `value[].mentions[].mentioned.device`: Device
- `value[].mentions[].mentioned.conversation`: Conversation
- `value[].mentions[].mentioned.tag`: Tag
- `value[].mentions[].mentioned.user`: User
- `value[].mentions[].mentioned.user.['@odata.type']`: OData Type
- `value[].mentions[].mentioned.user.id`: User ID
- `value[].mentions[].mentioned.user.displayName`: Display Name
- `value[].mentions[].mentioned.user.userIdentityType`: User Identity Type
- `value[].mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_post_chat_message`

**Post Chat Message.** Sends a new message into an existing one-on-one, group or meeting chat as text or HTML; each call posts another message. To mention someone, use HTML and write <at id="N">displayName</at> in Content for the mention at index N. Chat IDs come from List Chats; user IDs from List Users. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `content` | string | yes |  | Content. The message body, as plain text or HTML depending on Content Type. |
| `contentType` | string | yes | `"text"` | Content Type. text or html. Must be html when Mentions is not empty. One of `"text"`, `"html"`. |
| `mentions` | array | no |  | Mentions. Users to @mention. Item N must appear in Content as <at id="N">displayName</at> (N starts at 0), and Content Type must be html. Each item: { `userId`, `displayName` }. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: Message ID
- `replyToId`: Reply To ID
- `etag`: Etag
- `messageType`: Message Type
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `lastEditedDateTime`: Last Edited At (datetime)
- `deletedDateTime`: Deleted At (datetime)
- `subject`: Subject
- `summary`: Summary
- `chatId`: Chat ID
- `importance`: Importance
- `locale`: Locale
- `webUrl`: Web URL (url)
- `policyViolation`: Policy Violation
- `from`: From
- `from.application`: Application
- `from.device`: Device
- `from.user`: User
- `from.user.['@odata.type']`: OData Type
- `from.user.id`: User ID
- `from.user.displayName`: Display Name
- `from.user.userIdentityType`: User Identity Type
- `from.user.tenantId`: Tenant ID
- `body`: Body
- `body.contentType`: Content Type
- `body.content`: Content
- `reactions`: Reactions
- `eventDetail`: Event Detail
- `channelIdentity`: Channel Identity
- `attachments`: Attachments
- `mentions`: Mentions
- `mentions[].id`: Mention ID (number)
- `mentions[].mentionText`: Mention Text
- `mentions[].mentioned`: Mentioned
- `mentions[].mentioned.application`: Application
- `mentions[].mentioned.device`: Device
- `mentions[].mentioned.conversation`: Conversation
- `mentions[].mentioned.tag`: Tag
- `mentions[].mentioned.user`: User
- `mentions[].mentioned.user.['@odata.type']`: OData Type
- `mentions[].mentioned.user.id`: User ID
- `mentions[].mentioned.user.displayName`: Display Name
- `mentions[].mentioned.user.userIdentityType`: User Identity Type
- `mentions[].mentioned.user.tenantId`: Tenant ID

### `microsoft_teams_set_chat_message_reaction`

**Set Chat Message Reaction.** Adds the signed-in user's emoji reaction to a chat message; remove it with Unset Chat Message Reaction. Chat IDs come from List Chats; message IDs from List Chat Messages or Post Chat Message. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages or Post Chat Message. |
| `reactionType` | string | yes |  | Reaction. The reaction as a unicode emoji, for example 👍, ❤️ or 😆. |

Output fields:

- `reactionSet`: Reaction Set (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID
- `reactionType`: Reaction Type

### `microsoft_teams_soft_delete_chat_message`

**Soft Delete Chat Message.** Soft-deletes a chat message the signed-in user sent; it stays recoverable with Undo Soft Delete Chat Message. Chat IDs come from List Chats; message IDs from List Chat Messages or Post Chat Message. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The ID of a message the signed-in user sent, from List Chat Messages or Post Chat Message. |

Output fields:

- `softDeleted`: Soft Deleted (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID

### `microsoft_teams_undo_soft_delete_chat_message`

**Undo Soft Delete Chat Message.** Restores a chat message the signed-in user removed with Soft Delete Chat Message. Chat IDs come from List Chats; message IDs from List Chat Messages. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The ID of the soft-deleted message, from List Chat Messages or Soft Delete Chat Message. |

Output fields:

- `restored`: Restored (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID

### `microsoft_teams_unset_chat_message_reaction`

**Unset Chat Message Reaction.** Removes an emoji reaction the signed-in user added to a chat message, for example with Set Chat Message Reaction. Chat IDs come from List Chats; message IDs from List Chat Messages or Post Chat Message. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The message ID, from List Chat Messages or Post Chat Message. |
| `reactionType` | string | yes |  | Reaction. The reaction as a unicode emoji, for example 👍, ❤️ or 😆. |

Output fields:

- `reactionRemoved`: Reaction Removed (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID
- `reactionType`: Reaction Type

### `microsoft_teams_update_chat_message`

**Update Chat Message.** Replaces the whole body of a chat message with new content; only messages the signed-in user sent can be edited. Chat IDs come from List Chats; message IDs from List Chat Messages or Post Chat Message. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chatId` | string | yes |  | Chat ID. The chat ID, from List Chats. |
| `messageId` | string | yes |  | Message ID. The ID of a message the signed-in user sent, from List Chat Messages or Post Chat Message. |
| `content` | string | yes |  | Content. The new message body, replacing the old one, as plain text or HTML depending on Content Type. |
| `contentType` | string | yes | `"text"` | Content Type. text or html. One of `"text"`, `"html"`. |

Output fields:

- `updated`: Updated (boolean)
- `chatId`: Chat ID
- `messageId`: Message ID

### `microsoft_teams_get_team_member`

**Get Team Member.** Gets one team membership by its membership ID, with the user ID, display name, email and roles (owner or member). Membership IDs come from List Team Members; they are not user IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `membershipId` | string | yes |  | Membership ID. The membership ID (the id field), from List Team Members. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.type']`: OData Type
- `id`: Membership ID
- `roles`: Roles
- `displayName`: Display Name
- `visibleHistoryStartDateTime`: History Visible From (datetime)
- `userId`: User ID
- `email`: Email (email)
- `tenantId`: Tenant ID

### `microsoft_teams_list_team_members`

**List Team Members.** Lists the members of one team with each membership ID, user ID, email and roles, one page at a time; set Email or Display Name to find one person (exact match). Team IDs come from List Joined Teams; pass @odata.nextLink back as Next Page Link for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamId` | string | yes |  | Team ID. The team ID, from List Joined Teams. |
| `email` | string | no |  | Email. Only return the member with exactly this email address. |
| `displayName` | string | no |  | Display Name. Only return members with exactly this display name. |
| `limit` | number | no | `100` | Limit. How many items to return on this page, 1 to 999. Defaults to 100. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.count']`: Items on This Page (number)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Members
- `value[].['@odata.type']`: OData Type
- `value[].id`: Membership ID
- `value[].roles`: Roles
- `value[].displayName`: Display Name
- `value[].visibleHistoryStartDateTime`: History Visible From (datetime)
- `value[].userId`: User ID
- `value[].email`: Email (email)
- `value[].tenantId`: Tenant ID

### `microsoft_teams_get_current_user`

**Get Current User.** Gets the signed-in user's profile: user ID, display name, email and user principal name. Use it to learn who the connection acts as, for example before creating a chat that must include the signed-in user. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: User ID
- `displayName`: Display Name
- `givenName`: First Name
- `surname`: Last Name
- `jobTitle`: Job Title
- `mail`: Email (email)
- `userPrincipalName`: User Principal Name (email)
- `businessPhones`: Business Phones
- `mobilePhone`: Mobile Phone
- `officeLocation`: Office Location
- `preferredLanguage`: Preferred Language

### `microsoft_teams_get_teams_licensing_details`

**Get Teams Licensing Details.** Reports whether the signed-in user has a Microsoft Teams license. Use it to explain a Teams error that may come from a missing license; it only covers the signed-in user. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `hasTeamsLicense`: Has Teams License (boolean)

### `microsoft_teams_get_user`

**Get User.** Gets one user's basic profile (user ID, display name, mail, user principal name, job title) by user ID or user principal name. Use it to turn an email-style principal name into the user ID that chat and presence actions take. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user ID or user principal name, from List Users. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: User ID
- `displayName`: Display Name
- `givenName`: First Name
- `surname`: Last Name
- `jobTitle`: Job Title
- `mail`: Email (email)
- `userPrincipalName`: User Principal Name (email)
- `businessPhones`: Business Phones
- `mobilePhone`: Mobile Phone
- `officeLocation`: Office Location
- `preferredLanguage`: Preferred Language

### `microsoft_teams_list_users`

**List Users.** Lists the organization's users with each user ID, display name, mail and user principal name, one page at a time; pass @odata.nextLink back as Next Page Link for the next page. Use Filter to find someone, for example startswith(displayName,'Ann') or mail eq 'ann@contoso.com'. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. An OData $filter on user properties, for example startswith(displayName,'Ann') or mail eq 'ann@contoso.com'. |
| `limit` | number | no | `100` | Limit. How many items to return on this page, 1 to 999. Defaults to 100. |
| `nextLink` | string | no |  | Next Page Link. The @odata.nextLink from the previous page. Leave empty for the first page. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Users
- `value[].id`: User ID
- `value[].displayName`: Display Name
- `value[].givenName`: First Name
- `value[].surname`: Last Name
- `value[].jobTitle`: Job Title
- `value[].mail`: Email (email)
- `value[].userPrincipalName`: User Principal Name (email)
- `value[].businessPhones`: Business Phones
- `value[].mobilePhone`: Mobile Phone
- `value[].officeLocation`: Office Location
- `value[].preferredLanguage`: Preferred Language

### `microsoft_teams_get_my_presence`

**Get My Presence.** Gets the signed-in user's current Teams availability (for example Available, Busy, Away), activity and status message. Use Get User Presence for someone else. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: User ID
- `availability`: Availability
- `activity`: Activity
- `sequenceNumber`: Sequence Number
- `statusMessage`: Status Message
- `workLocation`: Work Location
- `outOfOfficeSettings`: Out of Office Settings
- `outOfOfficeSettings.message`: Message
- `outOfOfficeSettings.isOutOfOffice`: Out of Office (boolean)

### `microsoft_teams_get_presences_by_user_ids`

**Get Presences by User IDs.** Gets the current Teams availability, activity and status message of up to 650 users in one call, by user ID (GUIDs from List Users or Get User). Use Get User Presence for a single user. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userIds` | array | yes |  | User IDs. User IDs (GUIDs), from List Users or Get User. At most 650. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `value`: Presences
- `value[].id`: User ID
- `value[].availability`: Availability
- `value[].activity`: Activity
- `value[].sequenceNumber`: Sequence Number
- `value[].statusMessage`: Status Message
- `value[].workLocation`: Work Location
- `value[].outOfOfficeSettings`: Out of Office Settings
- `value[].outOfOfficeSettings.message`: Message
- `value[].outOfOfficeSettings.isOutOfOffice`: Out of Office (boolean)

### `microsoft_teams_get_user_presence`

**Get User Presence.** Gets one user's current Teams availability (for example Available, Busy, Away), activity and status message by user ID. Use Get Presences by User IDs for several people at once and Get My Presence for the signed-in user. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user ID (a GUID), from List Users or Get User. |

Output fields:

- `['@odata.context']`: OData Context (url)
- `id`: User ID
- `availability`: Availability
- `activity`: Activity
- `sequenceNumber`: Sequence Number
- `statusMessage`: Status Message
- `workLocation`: Work Location
- `outOfOfficeSettings`: Out of Office Settings
- `outOfOfficeSettings.message`: Message
- `outOfOfficeSettings.isOutOfOffice`: Out of Office (boolean)

### `microsoft_teams_get_meeting_recording_details`

**Get Meeting Recording Details.** Gets one recording's metadata (ID, creation and end time, organizer, content URL) for an online meeting the signed-in user organized. Recording IDs come from List Meeting Recordings; the video itself is not downloaded. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. The online meeting ID of a meeting the signed-in user organized (the long ID, not the numeric join ID or the join URL). |
| `recordingId` | string | yes |  | Recording ID. The recording ID, from List Meeting Recordings. |

Output fields:

- `id`: Recording ID
- `meetingId`: Meeting ID
- `callId`: Call ID
- `contentCorrelationId`: Content Correlation ID
- `recordingContentUrl`: Recording Content URL (url)
- `createdDateTime`: Created At (datetime)
- `endDateTime`: Ended At (datetime)
- `meetingOrganizer`: Meeting Organizer
- `meetingOrganizer.user`: User
- `meetingOrganizer.user.id`: User ID
- `meetingOrganizer.user.displayName`: Display Name
- `meetingOrganizer.user.tenantId`: Tenant ID

### `microsoft_teams_get_meeting_transcript_content`

**Get Meeting Transcript Content.** Gets the full text of one transcript of an online meeting the signed-in user organized, as WebVTT with speaker names (vtt) or as plain text without speakers (text). If vtt fails with SpeakerAttributionNotAllowed, call again with text. Transcript IDs come from List Meeting Transcripts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. The online meeting ID of a meeting the signed-in user organized (the long ID, not the numeric join ID or the join URL). |
| `transcriptId` | string | yes |  | Transcript ID. The transcript ID, from List Meeting Transcripts. |
| `format` | string | no | `"vtt"` | Format. vtt: WebVTT with timestamps and speaker names (default). text: plain text without speaker names. One of `"vtt"`, `"text"`. |

Output fields:

- `transcriptId`: Transcript ID
- `format`: Format
- `content`: Content

### `microsoft_teams_get_meeting_transcript_details`

**Get Meeting Transcript Details.** Gets one transcript's metadata (ID, creation and end time, organizer, content URL) for an online meeting the signed-in user organized. Transcript IDs come from List Meeting Transcripts; read the text with Get Meeting Transcript Content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. The online meeting ID of a meeting the signed-in user organized (the long ID, not the numeric join ID or the join URL). |
| `transcriptId` | string | yes |  | Transcript ID. The transcript ID, from List Meeting Transcripts. |

Output fields:

- `id`: Transcript ID
- `meetingId`: Meeting ID
- `callId`: Call ID
- `contentCorrelationId`: Content Correlation ID
- `transcriptContentUrl`: Transcript Content URL (url)
- `createdDateTime`: Created At (datetime)
- `endDateTime`: Ended At (datetime)
- `meetingOrganizer`: Meeting Organizer
- `meetingOrganizer.user`: User
- `meetingOrganizer.user.id`: User ID
- `meetingOrganizer.user.displayName`: Display Name
- `meetingOrganizer.user.tenantId`: Tenant ID

### `microsoft_teams_list_meeting_recordings`

**List Meeting Recordings.** Lists the recordings of one online meeting organized by the signed-in user, with each recording ID, creation time and content URL. Takes the online meeting ID, not a join URL; the video itself is not downloaded. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. The online meeting ID of a meeting the signed-in user organized (the long ID, not the numeric join ID or the join URL). |

Output fields:

- `['@odata.context']`: OData Context (url)
- `value`: Recordings
- `value[].id`: Recording ID
- `value[].meetingId`: Meeting ID
- `value[].callId`: Call ID
- `value[].contentCorrelationId`: Content Correlation ID
- `value[].recordingContentUrl`: Recording Content URL (url)
- `value[].createdDateTime`: Created At (datetime)
- `value[].endDateTime`: Ended At (datetime)
- `value[].meetingOrganizer`: Meeting Organizer
- `value[].meetingOrganizer.user`: User
- `value[].meetingOrganizer.user.id`: User ID
- `value[].meetingOrganizer.user.displayName`: Display Name
- `value[].meetingOrganizer.user.tenantId`: Tenant ID

### `microsoft_teams_list_meeting_transcripts`

**List Meeting Transcripts.** Lists the transcripts of one online meeting organized by the signed-in user, with each transcript ID and creation time. Takes the online meeting ID, not a join URL; read the text with Get Meeting Transcript Content. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meetingId` | string | yes |  | Meeting ID. The online meeting ID of a meeting the signed-in user organized (the long ID, not the numeric join ID or the join URL). |

Output fields:

- `['@odata.context']`: OData Context (url)
- `value`: Transcripts
- `value[].id`: Transcript ID
- `value[].meetingId`: Meeting ID
- `value[].callId`: Call ID
- `value[].contentCorrelationId`: Content Correlation ID
- `value[].transcriptContentUrl`: Transcript Content URL (url)
- `value[].createdDateTime`: Created At (datetime)
- `value[].endDateTime`: Ended At (datetime)
- `value[].meetingOrganizer`: Meeting Organizer
- `value[].meetingOrganizer.user`: User
- `value[].meetingOrganizer.user.id`: User ID
- `value[].meetingOrganizer.user.displayName`: Display Name
- `value[].meetingOrganizer.user.tenantId`: Tenant ID

### `microsoft_teams_search_messages`

**Search Messages.** Full-text search over the Teams chat and channel messages the signed-in user can read, returning matching messages with a summary and their chat or channel IDs. Page with Offset: when moreResultsAvailable is true, call again with Offset increased by Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. Keywords to search for. Supports KQL, for example from:alex budget. |
| `limit` | number | no | `25` | Limit. How many items to return on this page, 1 to 25. Defaults to 25. |
| `offset` | number | no |  | Offset. How many results to skip, for the next page. Defaults to 0. |

Output fields:

- `value`: Search Results
- `value[].searchTerms`: Search Terms
- `value[].hitsContainers`: Hit Containers
- `value[].hitsContainers[].hits`: Hits
- `value[].hitsContainers[].hits[].hitId`: Hit ID
- `value[].hitsContainers[].hits[].rank`: Rank (number)
- `value[].hitsContainers[].hits[].summary`: Summary
- `value[].hitsContainers[].hits[].resource`: Message
- `value[].hitsContainers[].hits[].resource.['@odata.type']`: OData Type
- `value[].hitsContainers[].hits[].resource.id`: Message ID
- `value[].hitsContainers[].hits[].resource.createdDateTime`: Created At (datetime)
- `value[].hitsContainers[].hits[].resource.lastModifiedDateTime`: Last Modified At (datetime)
- `value[].hitsContainers[].hits[].resource.importance`: Importance
- `value[].hitsContainers[].hits[].resource.webLink`: Web Link (url)
- `value[].hitsContainers[].hits[].resource.from`: From
- `value[].hitsContainers[].hits[].resource.from.emailAddress`: Email Address
- `value[].hitsContainers[].hits[].resource.channelIdentity`: Channel Identity
- `value[].hitsContainers[].hits[].resource.channelIdentity.channelId`: Channel ID
- `value[].hitsContainers[].hits[].resource.channelIdentity.teamId`: Team ID
- `value[].hitsContainers[].hits[].resource.etag`: Etag
- `value[].hitsContainers[].hits[].resource.chatId`: Chat ID
- `value[].hitsContainers[].total`: Total Hits (number)
- `value[].hitsContainers[].moreResultsAvailable`: More Results Available (boolean)
- `['@odata.context']`: OData Context (url)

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
