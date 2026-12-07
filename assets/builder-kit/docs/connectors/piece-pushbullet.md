# Pushbullet

Cross-device notification service

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pushbullet'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Token

> 1. Log in to your Pushbullet account.
> 2. Go to **https://www.pushbullet.com/#settings/account**.
> 3. Click **Create Access Token**, copy the token and paste it here.

## Actions

### `sendALink`

**Send a Link.** Sends a clickable link notification to your devices, one device or an email address. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL to send. The link that opens when the notification is clicked, e.g. https://example.com. |
| `title` | string | no |  | Title. The headline of the notification. |
| `body` | string | no |  | Body. Optional text shown under the title. |
| `device` | string | no |  | Device. Send the push to one of your devices only. Leave empty to send it to all of your devices. Do not combine with Email. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. Send the push to this email address instead of your own devices. If the person has no Pushbullet account they get an email. Do not combine with Device. |

Output fields:

- `iden`: Push ID
- `type`: Type
- `title`: Title
- `body`: Body
- `url`: URL (url)
- `active`: Active (boolean)
- `dismissed`: Dismissed (boolean)
- `created`: Created (number)
- `modified`: Modified (number)
- `direction`: Direction
- `sender_iden`: Sender ID
- `sender_email`: Sender Email (email)
- `sender_email_normalized`: Sender Email (Normalized) (email)
- `sender_name`: Sender Name
- `receiver_iden`: Receiver ID
- `receiver_email`: Receiver Email (email)
- `receiver_email_normalized`: Receiver Email (Normalized) (email)
- `target_device_iden`: Target Device ID
- `source_device_iden`: Source Device ID
- `channel_iden`: Channel ID
- `channel_tag`: Channel Tag
- `sent_to_channel`: Sent to Channel (boolean)
- `file_name`: File Name
- `file_type`: File Type
- `file_url`: File URL (url)
- `image_url`: Image URL (image)

### `sendANote`

**Send a Note.** Sends a text notification to your devices, one device or an email address. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Note Title. The headline of the notification. |
| `body` | string | yes |  | Note Body. The text shown under the title. |
| `device` | string | no |  | Device. Send the push to one of your devices only. Leave empty to send it to all of your devices. Do not combine with Email. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. Send the push to this email address instead of your own devices. If the person has no Pushbullet account they get an email. Do not combine with Device. |

Output fields:

- `iden`: Push ID
- `type`: Type
- `title`: Title
- `body`: Body
- `url`: URL (url)
- `active`: Active (boolean)
- `dismissed`: Dismissed (boolean)
- `created`: Created (number)
- `modified`: Modified (number)
- `direction`: Direction
- `sender_iden`: Sender ID
- `sender_email`: Sender Email (email)
- `sender_email_normalized`: Sender Email (Normalized) (email)
- `sender_name`: Sender Name
- `receiver_iden`: Receiver ID
- `receiver_email`: Receiver Email (email)
- `receiver_email_normalized`: Receiver Email (Normalized) (email)
- `target_device_iden`: Target Device ID
- `source_device_iden`: Source Device ID
- `channel_iden`: Channel ID
- `channel_tag`: Channel Tag
- `sent_to_channel`: Sent to Channel (boolean)
- `file_name`: File Name
- `file_type`: File Type
- `file_url`: File URL (url)
- `image_url`: Image URL (image)

### `ai_send_note`

**Send Note.** Sends a plain-text note push (title and body) through Pushbullet. With no target it goes to all of the account owner's devices; set exactly one of deviceIden (from List Devices), email (any address, e.g. from List Chats) or channelTag (a channel the user owns) to narrow it. Returns the created push, whose iden works with Dismiss Push and Delete Push. Every call creates a new push, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Title. The headline of the notification. |
| `body` | string | yes |  | Body. The note text. |
| `deviceIden` | string | no |  | Device ID. Send only to this device. Get the ID from List Devices. Use at most one of Device ID, Email and Channel Tag; leave all empty to send to all of your own devices. |
| `email` | string | no |  | Email. Send to this email address (a Pushbullet user or, if none, a plain email). Chat contacts come from List Chats. |
| `channelTag` | string | no |  | Channel Tag. Send to all subscribers of a channel you own, by its tag. |

Output fields:

- `iden`: Push ID
- `type`: Type
- `title`: Title
- `body`: Body
- `url`: URL (url)
- `active`: Active (boolean)
- `dismissed`: Dismissed (boolean)
- `created`: Created (number)
- `modified`: Modified (number)
- `direction`: Direction
- `sender_iden`: Sender ID
- `sender_email`: Sender Email (email)
- `sender_email_normalized`: Sender Email (Normalized) (email)
- `sender_name`: Sender Name
- `receiver_iden`: Receiver ID
- `receiver_email`: Receiver Email (email)
- `receiver_email_normalized`: Receiver Email (Normalized) (email)
- `target_device_iden`: Target Device ID
- `source_device_iden`: Source Device ID
- `channel_iden`: Channel ID
- `channel_tag`: Channel Tag
- `sent_to_channel`: Sent to Channel (boolean)
- `file_name`: File Name
- `file_type`: File Type
- `file_url`: File URL (url)
- `image_url`: Image URL (image)

### `ai_send_link`

**Send Link.** Sends a link push through Pushbullet: the recipient sees the title and body and opens the URL on click. With no target it goes to all of the account owner's devices; set exactly one of deviceIden (from List Devices), email or channelTag to narrow it. Returns the created push, whose iden works with Dismiss Push and Delete Push. Every call creates a new push, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The full link to open, e.g. https://example.com/report. |
| `title` | string | no |  | Title. The headline of the notification. |
| `body` | string | no |  | Body. Optional text shown under the title. |
| `deviceIden` | string | no |  | Device ID. Send only to this device. Get the ID from List Devices. Use at most one of Device ID, Email and Channel Tag; leave all empty to send to all of your own devices. |
| `email` | string | no |  | Email. Send to this email address (a Pushbullet user or, if none, a plain email). Chat contacts come from List Chats. |
| `channelTag` | string | no |  | Channel Tag. Send to all subscribers of a channel you own, by its tag. |

Output fields:

- `iden`: Push ID
- `type`: Type
- `title`: Title
- `body`: Body
- `url`: URL (url)
- `active`: Active (boolean)
- `dismissed`: Dismissed (boolean)
- `created`: Created (number)
- `modified`: Modified (number)
- `direction`: Direction
- `sender_iden`: Sender ID
- `sender_email`: Sender Email (email)
- `sender_email_normalized`: Sender Email (Normalized) (email)
- `sender_name`: Sender Name
- `receiver_iden`: Receiver ID
- `receiver_email`: Receiver Email (email)
- `receiver_email_normalized`: Receiver Email (Normalized) (email)
- `target_device_iden`: Target Device ID
- `source_device_iden`: Source Device ID
- `channel_iden`: Channel ID
- `channel_tag`: Channel Tag
- `sent_to_channel`: Sent to Channel (boolean)
- `file_name`: File Name
- `file_type`: File Type
- `file_url`: File URL (url)
- `image_url`: Image URL (image)

### `ai_list_pushes`

**List Pushes.** Lists pushes on the Pushbullet account (sent and received), newest first by modification time, one page at a time. Use it to find a push iden for Dismiss Push or Delete Push, or to read incoming notes and links. Only non-deleted pushes are returned. Set modifiedAfter (Unix seconds) to get only pushes changed since then, and pass the returned cursor to fetch the next page; an empty cursor means no more pages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modifiedAfter` | number | no |  | Modified After. Only pushes created or changed after this Unix time in seconds, e.g. 1735689600. |
| `limit` | number | no |  | Limit. Maximum pushes in this page (1–500). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The cursor from a previous call, to get the next page. |

Output fields:

- `pushes`: Pushes
- `pushes[].iden`: Push ID
- `pushes[].type`: Type
- `pushes[].title`: Title
- `pushes[].body`: Body
- `pushes[].url`: URL (url)
- `pushes[].active`: Active (boolean)
- `pushes[].dismissed`: Dismissed (boolean)
- `pushes[].created`: Created (number)
- `pushes[].modified`: Modified (number)
- `pushes[].direction`: Direction
- `pushes[].sender_iden`: Sender ID
- `pushes[].sender_email`: Sender Email (email)
- `pushes[].sender_email_normalized`: Sender Email (Normalized) (email)
- `pushes[].sender_name`: Sender Name
- `pushes[].receiver_iden`: Receiver ID
- `pushes[].receiver_email`: Receiver Email (email)
- `pushes[].receiver_email_normalized`: Receiver Email (Normalized) (email)
- `pushes[].target_device_iden`: Target Device ID
- `pushes[].source_device_iden`: Source Device ID
- `pushes[].channel_iden`: Channel ID
- `pushes[].channel_tag`: Channel Tag
- `pushes[].sent_to_channel`: Sent to Channel (boolean)
- `pushes[].file_name`: File Name
- `pushes[].file_type`: File Type
- `pushes[].file_url`: File URL (url)
- `pushes[].image_url`: Image URL (image)
- `cursor`: Next Page Cursor

### `ai_dismiss_push`

**Dismiss Push.** Marks a Pushbullet push as dismissed, which clears its notification on all devices but keeps it in history (use Delete Push to remove it). Needs the push iden from List Pushes. Dismissing an already dismissed push succeeds and changes nothing, so repeat calls are safe. Returns the updated push. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `iden` | string | yes |  | Push ID. The iden of the push, from List Pushes or a send action. |

Output fields:

- `iden`: Push ID
- `type`: Type
- `title`: Title
- `body`: Body
- `url`: URL (url)
- `active`: Active (boolean)
- `dismissed`: Dismissed (boolean)
- `created`: Created (number)
- `modified`: Modified (number)
- `direction`: Direction
- `sender_iden`: Sender ID
- `sender_email`: Sender Email (email)
- `sender_email_normalized`: Sender Email (Normalized) (email)
- `sender_name`: Sender Name
- `receiver_iden`: Receiver ID
- `receiver_email`: Receiver Email (email)
- `receiver_email_normalized`: Receiver Email (Normalized) (email)
- `target_device_iden`: Target Device ID
- `source_device_iden`: Source Device ID
- `channel_iden`: Channel ID
- `channel_tag`: Channel Tag
- `sent_to_channel`: Sent to Channel (boolean)
- `file_name`: File Name
- `file_type`: File Type
- `file_url`: File URL (url)
- `image_url`: Image URL (image)

### `ai_delete_push`

**Delete Push.** Permanently deletes a Pushbullet push from history on every device. This cannot be undone; to only clear the notification use Dismiss Push. Needs the push iden from List Pushes. Deleting a push that is already gone returns an error, so it is not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `iden` | string | yes |  | Push ID. The iden of the push, from List Pushes or a send action. |

Output fields:

- `success`: Deleted (boolean)
- `iden`: Push ID

### `ai_list_devices`

**List Devices.** Lists the active devices (phones, browsers, desktop apps) connected to the Pushbullet account, with their iden, nickname, model and whether they can receive pushes. Use the iden as deviceIden in Send Note or Send Link to target one device. An empty list means no device is installed, and pushes then only reach the account history. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `devices`: Devices
- `devices[].iden`: Device ID
- `devices[].nickname`: Nickname
- `devices[].manufacturer`: Manufacturer
- `devices[].model`: Model
- `devices[].type`: Type
- `devices[].pushable`: Can Receive Pushes (boolean)
- `devices[].active`: Active (boolean)
- `devices[].created`: Created (number)
- `devices[].modified`: Modified (number)

### `ai_list_chats`

**List Chats.** Lists the Pushbullet chats (contacts the account owner has pushed to or received from), each with the contact's email and name under "with". Use the email as the email target in Send Note or Send Link to reach that person. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `chats`: Chats
- `chats[].iden`: Chat ID
- `chats[].muted`: Muted (boolean)
- `chats[].active`: Active (boolean)
- `chats[].created`: Created (number)
- `chats[].modified`: Modified (number)
- `chats[].with`: Contact
- `chats[].with.email`: Email (email)
- `chats[].with.name`: Name
- `chats[].with.type`: Type
- `chats[].with.iden`: User ID
- `chats[].with.image_url`: Image URL (image)

### `ai_get_current_user`

**Get Current User.** Returns the profile of the connected Pushbullet account: iden, email, name and max upload size. Use it to learn whose account is connected, e.g. to tell pushes sent by the owner (sender_email equals this email) from incoming ones. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `iden`: User ID
- `email`: Email (email)
- `email_normalized`: Normalized Email (email)
- `name`: Name
- `image_url`: Image URL (image)
- `max_upload_size`: Max Upload Size (filesize)
- `created`: Created (number)
- `modified`: Modified (number)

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
