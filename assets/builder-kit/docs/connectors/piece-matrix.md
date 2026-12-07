# Matrix

Open standard for interoperable, decentralized, real-time communication

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-matrix'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To obtain access token & Home server:
>
> 1. Log in to the account you want to get the access token for on Element.
> 2. Click on the name in the top left corner of the screen, then select "Settings" from the dropdown menu.
> 3. In the Settings dialog, click the "Help & About" tab on the left side of the screen.
> 4. Scroll to the bottom of the page and click on the "click to reveal" part of the "Access Token" section.
> 5. Copy your access token & Home Server URL and paste them into the fields below.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes |  | Home Server. The client API address of your homeserver, e.g. https://matrix-client.matrix.org (shown under Help & About in Element). |
| `access_token` | string | yes |  | Access Token. |

## Actions

### `send_message`

**Send Message.** Send a message to a room. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `room` | string | no |  | Room. Pick one of the rooms this account has joined, or fill Room Alias instead. A value the product loads from the provider, such as an id; write the value itself. |
| `room_alias` | string | no |  | Room Alias. Used when no Room is picked, e.g. #room:example.org. |
| `message` | string | yes |  | Message. The message to send (markdown) |

Output fields:

- `eventId`: Event ID
- `roomId`: Room ID
- `transactionId`: Transaction ID

### `ban_user`

**Ban User.** Bans a user (@user:server) from a room (roomId !...): removes them if present and blocks rejoining until unban_user. Needs ban power level. Banning an already banned user succeeds and changes nothing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `userId` | string | yes |  | User ID. e.g. @alice:example.org. |
| `reason` | string | no |  | Reason. |

Output fields:

- `roomId`: Room ID
- `userId`: User ID
- `membership`: Membership

### `create_room`

**Create Room.** Creates a new Matrix room owned by this account and returns its roomId (and alias when aliasName was given). preset private_chat (default, invite only), public_chat (anyone can join) or trusted_private_chat (invitees become admins). publishToDirectory lists it in the public room directory. invite takes user IDs (@user:server). aliasName is only the local part (e.g. "team-ops" makes #team-ops:yourserver) and fails if taken. Each call creates another room. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. |
| `topic` | string | no |  | Topic. |
| `preset` | string | no | `"private_chat"` | Preset. One of `"private_chat"`, `"public_chat"`, `"trusted_private_chat"`. |
| `publishToDirectory` | boolean | no | `false` | Publish to Room Directory. |
| `aliasName` | string | no |  | Alias (local part). e.g. team-ops for #team-ops:yourserver. |
| `invite` | array | no |  | Invite User IDs. User IDs like @alice:example.org. |

Output fields:

- `roomId`: Room ID
- `alias`: Alias

### `edit_message`

**Edit Message.** Edits a message previously sent by this account by posting an m.replace edit event; clients then show the new text with an "(edited)" marker. Needs roomId (!...) and eventId ($...) of the original message. Only the original sender can edit, and only text, notice and emote messages; the edit keeps the original message type. The original text stays in the room history. Each call adds a new edit event; a retry after a failed call, or a repeated transactionId, returns the original edit event instead of adding another. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `eventId` | string | yes |  | Event ID. The message to edit ($...). |
| `text` | string | yes |  | New Text. |
| `format` | string | no | `"markdown"` | Format. One of `"markdown"`, `"plain"`. |
| `transactionId` | string | no |  | Transaction ID. |

Output fields:

- `eventId`: Event ID
- `roomId`: Room ID
- `transactionId`: Transaction ID
- `editedEventId`: Edited Event ID

### `get_current_user`

**Get Current User.** Returns the user ID (@name:server), device ID and guest flag of the account behind this connection, plus the homeserver URL. Use it to learn who "me" is before acting on rooms. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `userId`: User ID
- `deviceId`: Device ID
- `isGuest`: Guest (boolean)
- `homeserver`: Homeserver (url)

### `get_message`

**Get Message.** Fetches one event by roomId (!...) and eventId ($...) and returns sender, type, body, formattedBody, timestamp and relation fields. Encrypted events come back with encrypted true and no body (this piece cannot decrypt). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `eventId` | string | yes |  | Event ID. |

Output fields:

- `eventId`: Event ID
- `roomId`: Room ID
- `sender`: Sender
- `type`: Event Type
- `msgtype`: Message Type
- `body`: Body
- `formattedBody`: Formatted Body (html)
- `timestamp`: Sent At (datetime)
- `relType`: Relation Type
- `relatesToEventId`: Relates To Event ID
- `inReplyToEventId`: In Reply To Event ID
- `stateKey`: State Key
- `encrypted`: Encrypted (boolean)
- `redacted`: Redacted (boolean)

### `get_room`

**Get Room.** Looks up a room by room ID (!...) or alias (#room:server) and returns roomId, name, topic, canonicalAlias, encrypted, joinRule, historyVisibility, roomVersion, creator, roomType (m.space for spaces) and joined/invited member counts. Use it to turn an alias into a room ID. The account must be in the room (or the room must be world-readable). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `room` | string | yes |  | Room. Room ID (!...) or alias (#...). |

Output fields:

- `roomId`: Room ID
- `name`: Name
- `topic`: Topic
- `canonicalAlias`: Alias
- `altAliases`: Other Aliases
- `encrypted`: Encrypted (boolean)
- `joinRule`: Join Rule
- `historyVisibility`: History Visibility
- `roomVersion`: Room Version
- `creator`: Creator
- `roomType`: Room Type
- `joinedMemberCount`: Joined Members (number)
- `invitedMemberCount`: Invited Members (number)

### `get_user_profile`

**Get User Profile.** Returns the global display name and avatar mxc URI of a user ID (@user:server), on any server. Fails with not found when the user does not exist or hides their profile. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. e.g. @alice:example.org. |

Output fields:

- `userId`: User ID
- `displayName`: Display Name
- `avatarUrl`: Avatar (mxc URI)

### `invite_user`

**Invite User.** Invites a user (@user:server) to a room (roomId !...) this account is in; the user must accept before joining. Needs invite power level in the room. Inviting a user whose invite is still pending succeeds and changes nothing; it errors if the user has already joined or is banned (unban first). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `userId` | string | yes |  | User ID. e.g. @alice:example.org. |
| `reason` | string | no |  | Reason. |

Output fields:

- `roomId`: Room ID
- `userId`: User ID
- `membership`: Membership

### `join_room`

**Join Room.** Joins a room (or accepts a pending invite) by room ID (!...) or alias (#room:server) and returns the roomId. Rooms on other servers may need via (server names that are in the room). Joining a room the account is already in succeeds and changes nothing. Fails for invite-only rooms without an invite. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `room` | string | yes |  | Room. Room ID (!...) or alias (#...). |
| `via` | array | no |  | Via Servers. Optional server names, e.g. matrix.org. |

Output fields:

- `roomId`: Room ID

### `kick_user`

**Kick User.** Removes a user (@user:server) from a room (roomId !...), or revokes their pending invite. They can rejoin if the room allows it (use ban_user to stop that). Needs kick power level. Errors if the user is neither joined nor invited (e.g. on a repeat call). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `userId` | string | yes |  | User ID. e.g. @alice:example.org. |
| `reason` | string | no |  | Reason. |

Output fields:

- `roomId`: Room ID
- `userId`: User ID
- `membership`: Membership

### `leave_room`

**Leave Room.** Leaves a room, or rejects a pending invite, by roomId (!...). With forget true the room is also removed from this account's room list and history. Rejoining a private room afterwards needs a new invite. Leaving again succeeds. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `forget` | boolean | no | `false` | Forget Room. |
| `reason` | string | no |  | Reason. |

Output fields:

- `roomId`: Room ID
- `left`: Left (boolean)
- `forgotten`: Forgotten (boolean)

### `list_joined_rooms`

**List Joined Rooms.** Lists rooms the account is joined to, with room ID and name (null when the room has no name, e.g. most direct chats). Returns up to limit (1-100, default 50) rooms starting at offset; total is the number of joined rooms and nextOffset the offset of the next page (null at the end). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. 1-100, default 50. |
| `offset` | number | no |  | Offset. Default 0. |

Output fields:

- `items`: Rooms
- `items[].roomId`: Room ID
- `items[].name`: Name
- `count`: Count (number)
- `total`: Total Joined Rooms (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `list_messages`

**List Messages.** Lists the timeline of a room, newest first, up to limit (1-100, default 20). room accepts a room ID or alias. By default only m.room.message events are returned; set messagesOnly false to include reactions, state and other events. When hasMore is true pass nextToken back as from for the next older page. Encrypted rooms return encrypted true events without body. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `room` | string | yes |  | Room. Room ID (!...) or alias (#...). |
| `limit` | number | no |  | Limit. 1-100, default 20. |
| `from` | string | no |  | From. nextToken of the previous page. |
| `messagesOnly` | boolean | no | `true` | Messages Only. |

Output fields:

- `items`: Events
- `items[].eventId`: Event ID
- `items[].roomId`: Room ID
- `items[].sender`: Sender
- `items[].type`: Event Type
- `items[].msgtype`: Message Type
- `items[].body`: Body
- `items[].formattedBody`: Formatted Body (html)
- `items[].timestamp`: Sent At (datetime)
- `items[].relType`: Relation Type
- `items[].relatesToEventId`: Relates To Event ID
- `items[].inReplyToEventId`: In Reply To Event ID
- `items[].stateKey`: State Key
- `items[].encrypted`: Encrypted (boolean)
- `items[].redacted`: Redacted (boolean)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextToken`: Next Token

### `list_room_members`

**List Room Members.** Lists every joined member of a room (roomId !...) with user ID, display name and avatar mxc URI. Invited, left and banned users are not included. The account must be in the room. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |

Output fields:

- `items`: Members
- `items[].userId`: User ID
- `items[].displayName`: Display Name
- `items[].avatarUrl`: Avatar (mxc URI)
- `count`: Count (number)

### `react_to_message`

**React to Message.** Adds a reaction (usually one emoji such as 👍) to an event in a room. Needs roomId (!...) and eventId ($...). If this account already reacted with the same key the call succeeds with alreadyReacted true and no new event. Remove a reaction with redact_message on the reaction event ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `eventId` | string | yes |  | Event ID. |
| `key` | string | yes |  | Reaction. Usually a single emoji, e.g. 👍. |
| `transactionId` | string | no |  | Transaction ID. |

Output fields:

- `eventId`: Reaction Event ID
- `roomId`: Room ID
- `reactedToEventId`: Reacted To Event ID
- `key`: Reaction
- `alreadyReacted`: Already Reacted (boolean)
- `transactionId`: Transaction ID

### `redact_message`

**Delete (Redact) Message.** Redacts (deletes) an event in a room: its content is stripped for every member and cannot be restored. Works on messages, edits and reactions. Needs roomId (!...) and eventId ($...); other users' events need moderator power level. Redacting an already redacted event succeeds and changes nothing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `eventId` | string | yes |  | Event ID. |
| `reason` | string | no |  | Reason. |
| `transactionId` | string | no |  | Transaction ID. |

Output fields:

- `redactionEventId`: Redaction Event ID
- `roomId`: Room ID
- `redactedEventId`: Redacted Event ID
- `transactionId`: Transaction ID

### `search_public_rooms`

**Search Public Rooms.** Searches the public room directory of the connection's homeserver (or of server, e.g. matrix.org) by a term matched against name, topic and alias. Returns up to limit (1-100, default 20) rooms; when hasMore is true pass nextToken back as since for the next page. Leave query empty to browse. Read-only; does not join anything. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Term. |
| `server` | string | no |  | Server. Directory of another server, e.g. matrix.org. Empty = your homeserver. |
| `limit` | number | no |  | Limit. 1-100, default 20. |
| `since` | string | no |  | Since. nextToken of the previous page. |

Output fields:

- `items`: Rooms
- `items[].roomId`: Room ID
- `items[].name`: Name
- `items[].topic`: Topic
- `items[].canonicalAlias`: Alias
- `items[].numJoinedMembers`: Members (number)
- `items[].worldReadable`: World Readable (boolean)
- `items[].guestCanJoin`: Guests Can Join (boolean)
- `items[].joinRule`: Join Rule
- `items[].roomType`: Room Type
- `items[].avatarUrl`: Avatar (mxc URI)
- `count`: Count (number)
- `totalEstimate`: Total (estimate) (number)
- `hasMore`: Has More (boolean)
- `nextToken`: Next Token

### `search_users`

**Search Users.** Searches the homeserver user directory by display name or user ID and returns up to limit (1-50, default 10) users. Most servers only return users who share a room with this account or are in public rooms. limited true means more matched than returned; refine the term. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Term. |
| `limit` | number | no |  | Limit. 1-50, default 10. |

Output fields:

- `items`: Users
- `items[].userId`: User ID
- `items[].displayName`: Display Name
- `items[].avatarUrl`: Avatar (mxc URI)
- `count`: Count (number)
- `limited`: Limited (boolean)

### `send_text_message`

**Send Text Message.** Posts a message to a Matrix room the account has joined. room accepts a room ID (!abc:server) or an alias (#room:server). format markdown (default) also sends sanitized HTML; plain sends text only. msgtype m.text (default), m.notice (bot-style) or m.emote (/me). Set replyToEventId to send it as a reply to that event. Each call posts a new message. If a send fails (for example a timeout after the server stored it), the automatic retry of that same send reuses its transaction ID, so the server returns the original eventId instead of posting twice. Passing a transactionId that repeats a previous call from the same connection also returns the original eventId. Text sent into an end-to-end encrypted room is delivered unencrypted. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `room` | string | yes |  | Room. Room ID (!abc:server) or alias (#room:server). |
| `text` | string | yes |  | Text. |
| `format` | string | no | `"markdown"` | Format. One of `"markdown"`, `"plain"`. |
| `msgtype` | string | no | `"m.text"` | Message Type. One of `"m.text"`, `"m.notice"`, `"m.emote"`. |
| `replyToEventId` | string | no |  | Reply To Event ID. Event ID ($...) to reply to. |
| `transactionId` | string | no |  | Transaction ID. Optional. Reuse the same value to retry a send without posting twice. |

Output fields:

- `eventId`: Event ID
- `roomId`: Room ID
- `transactionId`: Transaction ID

### `set_room_name`

**Set Room Name.** Sets the display name of a room (roomId !...). An empty name clears it, so clients fall back to the alias or member names. Needs state-event power level. Setting the same name again is harmless. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `name` | string | no |  | Name. Leave empty to clear it. |

Output fields:

- `eventId`: State Event ID
- `roomId`: Room ID

### `set_room_topic`

**Set Room Topic.** Sets the topic (description line) of a room (roomId !...). An empty topic clears it. Needs state-event power level. Setting the same topic again is harmless. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `topic` | string | no |  | Topic. Leave empty to clear it. |

Output fields:

- `eventId`: State Event ID
- `roomId`: Room ID

### `unban_user`

**Unban User.** Lifts the ban of a user (@user:server) in a room (roomId !...). It does not re-invite or rejoin them. Needs ban power level. Errors (M_BAD_STATE) if the user is not banned, e.g. on a repeat call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `roomId` | string | yes |  | Room ID. |
| `userId` | string | yes |  | User ID. e.g. @alice:example.org. |
| `reason` | string | no |  | Reason. |

Output fields:

- `roomId`: Room ID
- `userId`: User ID
- `membership`: Membership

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
