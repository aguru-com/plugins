# Gotify

Self-hosted push notification service

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-gotify'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To connect Gotify:
>
> 1. Log in to your Gotify web UI.
> 2. Open **Apps**, create an application (or pick one) and copy its token into **App Token**. It is used to send notifications.
> 3. Optional: open **Clients**, create a client and copy its token into **Client Token**. It is needed to read and delete messages and to manage applications.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes |  | Server URL. The address of your Gotify server, e.g. https://gotify.example.com. |
| `app_token` | string | yes |  | App Token. Token of a Gotify application. Used to send notifications. |
| `client_token` | string | no |  | Client Token. Token of a Gotify client. Needed to read or delete messages and manage applications. |

## Actions

### `send_notification`

**Send Notification.** Sends a push notification (title, message, optional 0-10 priority, optional Markdown rendering, click URL and big image URL) to the self-hosted Gotify server in the connection, using its App Token. Returns the created message with its id. Not idempotent: each call posts a new message, so repeating it delivers a duplicate notification. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. The title of the notification. |
| `message` | string | yes |  | Message. The message to send. |
| `priority` | number | no |  | Priority. 0 (lowest) to 10. Empty uses the application default. |
| `markdown` | boolean | no | `false` | Render as Markdown. Ask Gotify clients to render the message as Markdown. |
| `click_url` | string | no |  | Click URL. URL opened when the notification is tapped (http or https). |
| `big_image_url` | string | no |  | Big Image URL. Image shown in the expanded notification on Android (http or https). |

Output fields:

- `id`: Message ID (number)
- `appid`: Application ID (number)
- `title`: Title
- `message`: Message
- `priority`: Priority (number)
- `date`: Date (datetime)
- `extras`: Extras

### `list_messages`

**List Messages.** Lists Gotify messages newest first (all applications, or one application when applicationId is given). Returns up to limit (1-200, default 100) messages plus hasMore and nextSince; pass nextSince back as since to get the next older page. Needs the Client Token. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `applicationId` | string | no |  | Application ID. Only list messages of this application. Empty = all. |
| `limit` | number | no |  | Limit. Maximum number of messages to return (1-200). Default 100. |
| `since` | number | no |  | Since. Only messages with a lower ID (nextSince of the previous page). |

Output fields:

- `messages`: Messages
- `messages[].id`: Message ID (number)
- `messages[].appid`: Application ID (number)
- `messages[].title`: Title
- `messages[].message`: Message
- `messages[].priority`: Priority (number)
- `messages[].date`: Date (datetime)
- `messages[].extras`: Extras
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextSince`: Next Since (number)

### `delete_message`

**Delete Message.** Permanently deletes one Gotify message by its numeric id (from List Messages). Needs the Client Token. A repeat call on a message that no longer exists returns deleted=false, alreadyDeleted=true instead of failing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `messageId` | string | yes |  | Message ID. Numeric ID of the message to delete. |

Output fields:

- `id`: Message ID (number)
- `deleted`: Deleted (boolean)
- `alreadyDeleted`: Already Deleted (boolean)

### `delete_application_messages`

**Delete Application Messages.** Permanently deletes every message of one Gotify application, by its numeric application id (from List Applications). The application itself is kept. Needs the Client Token. Fails if the application does not exist; repeating it on an existing application changes nothing more. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `applicationId` | string | yes |  | Application ID. Numeric ID of the application whose messages are deleted. |

Output fields:

- `applicationId`: Application ID (number)
- `deleted`: Deleted (boolean)

### `list_applications`

**List Applications.** Lists every Gotify application of the connected user (id, name, description, defaultPriority, lastUsed). App tokens are not returned. Needs the Client Token. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `applications`: Applications
- `applications[].id`: Application ID (number)
- `applications[].name`: Name
- `applications[].description`: Description
- `applications[].defaultPriority`: Default Priority (number)
- `applications[].internal`: Internal (boolean)
- `applications[].image`: Image Path
- `applications[].lastUsed`: Last Used (datetime)
- `count`: Count (number)

### `create_application`

**Create Application.** Creates a Gotify application (name, optional description, optional default priority 0-10) and returns it with its id and its secret app token. Needs the Client Token. Not idempotent: each call creates another application, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `defaultPriority` | number | no |  | Default Priority. Priority (0-10) used for messages sent without one. |

Output fields:

- `id`: Application ID (number)
- `name`: Name
- `description`: Description
- `defaultPriority`: Default Priority (number)
- `internal`: Internal (boolean)
- `image`: Image Path
- `lastUsed`: Last Used (datetime)
- `token`: App Token

### `update_application`

**Update Application.** Updates a Gotify application by numeric id: only the fields you pass change (name, description, defaultPriority 0-10); set clearDescription=true to blank the description. Omitted fields keep their current value: Gotify has no partial update or version check, so the action reads the application and re-sends all three fields; concurrent updates of the same application can overwrite each other, so run them one at a time. Needs the Client Token. Idempotent: the same input gives the same end state. Returns the application without its token. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `applicationId` | string | yes |  | Application ID. |
| `name` | string | no |  | Name. |
| `description` | string | no |  | Description. |
| `clearDescription` | boolean | no | `false` | Clear Description. |
| `defaultPriority` | number | no |  | Default Priority. 0-10. |

Output fields:

- `id`: Application ID (number)
- `name`: Name
- `description`: Description
- `defaultPriority`: Default Priority (number)
- `internal`: Internal (boolean)
- `image`: Image Path
- `lastUsed`: Last Used (datetime)

### `delete_application`

**Delete Application.** Permanently deletes a Gotify application by numeric id, together with all its messages; its app token stops working. Needs the Client Token. A repeat call on an application that no longer exists returns deleted=false, alreadyDeleted=true instead of failing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `applicationId` | string | yes |  | Application ID. |

Output fields:

- `id`: Application ID (number)
- `deleted`: Deleted (boolean)
- `alreadyDeleted`: Already Deleted (boolean)

### `list_clients`

**List Clients.** Lists the Gotify clients (phones, browsers, integrations that receive messages) of the connected user with id, name and lastUsed. Client tokens are not returned. Needs the Client Token. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `clients`: Clients
- `clients[].id`: Client ID (number)
- `clients[].name`: Name
- `clients[].lastUsed`: Last Used (datetime)
- `count`: Count (number)

### `get_current_user`

**Get Current User.** Returns the Gotify user that owns the connection's Client Token (id, name, admin flag). Needs the Client Token. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID (number)
- `name`: Name
- `admin`: Admin (boolean)

### `get_server_health`

**Get Server Health.** Checks the connected Gotify server: health and database status ("green" when fine; an unhealthy server returns "orange"/"red" instead of failing) plus version, commit and build date. Needs no token. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `health`: Health
- `database`: Database
- `version`: Version
- `commit`: Commit
- `buildDate`: Build Date

### `custom_api_call`

**Custom API Call.** Make a request to any Gotify API endpoint with the Client Token. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `path` | string | yes |  | Path. Endpoint path on your Gotify server, for example /message or /application/1. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PUT"`, `"PATCH"`, `"DELETE"`. |
| `queryParams` | object | no |  | Query Parameters. |
| `body` | JSON | no |  | Body. JSON body (ignored for GET). |
