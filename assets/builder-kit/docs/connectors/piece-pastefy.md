# Pastefy

Sharing code snippets platform

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pastefy'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Pastefy Connection

> To connect Pastefy:
> 1. Sign in at [pastefy.app](https://pastefy.app) (or your own Pastefy instance).
> 2. Open [API Keys](https://pastefy.app/apikeys) and create a key with the paste and folder permissions you need.
> 3. Paste the key below (optional: without it you can only create and read pastes anonymously). Leave the instance URL as is unless you run your own Pastefy server.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `instance_url` | string | no | `"https://pastefy.app"` | Pastefy Instance URL. Base URL of your Pastefy server, for example https://pastefy.app. |
| `token` | string | no |  | API Key. Optional. Without a key you can only create and read pastes anonymously; folders, your own pastes, editing and deleting need a key. |

## Actions

### `create_paste`

**Create Paste.** Creates a new paste with content, optional title, folder picked from a dropdown, visibility, expiry and tags. With an encryption password the content and title are AES-encrypted before upload. Creates a new paste with a new ID on every call, so it is not idempotent. Works without an API key (anonymous paste); a folder needs a key. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. |
| `title` | string | no |  | Title. |
| `password` | string | no |  | Encryption Password. Encrypts the content and title before upload. It cannot be recovered. |
| `folder_id` | string | no |  | Folder. Folder to put the paste in. A value the product loads from the provider, such as an id; write the value itself. |
| `visibility` | string | no |  | Visibility. Who can see the paste. Pastefy defaults to Unlisted. One of `"PUBLIC"`, `"UNLISTED"`, `"PRIVATE"`. |
| `expiry` | ISO date-time string | no |  | Expiry Date. When Pastefy deletes the paste. |
| `tags` | array | no |  | Tags. Tags to add to the paste. |

Output fields:

- `id`: Paste ID
- `title`: Title
- `content`: Content
- `encrypted`: Encrypted (boolean)
- `folder`: Folder ID
- `user_id`: Owner User ID
- `visibility`: Visibility
- `type`: Type
- `raw_url`: Raw URL (url)
- `forked_from`: Forked From Paste ID
- `created_at`: Created At
- `expire_at`: Expires At
- `tags`: Tags
- `starred`: Starred (boolean)
- `exists`: Exists (boolean)
- `user`: Owner
- `user.id`: User ID
- `user.name`: Username
- `user.display_name`: Display Name
- `user.avatar`: Avatar URL (url)
- `decrypted`: Decrypted (boolean)

### `get_paste`

**Get Paste.** Gets one paste by its 8-character ID: content, title, visibility, folder ID, tags, owner and raw URL. For an encrypted paste give the encryption password to get plain text (decrypted: true); a wrong password fails the step, and without one the content stays ciphertext. Read-only and idempotent. Works without an API key for public and unlisted pastes. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paste_id` | string | yes |  | Paste ID. The 8-character paste ID, as in https://pastefy.app/<id>. Get it from List My Pastes or Search Public Pastes. |
| `password` | string | no |  | Encryption Password. Decrypts an encrypted paste with this password. |

Output fields:

- `id`: Paste ID
- `title`: Title
- `content`: Content
- `encrypted`: Encrypted (boolean)
- `folder`: Folder ID
- `user_id`: Owner User ID
- `visibility`: Visibility
- `type`: Type
- `raw_url`: Raw URL (url)
- `forked_from`: Forked From Paste ID
- `created_at`: Created At
- `expire_at`: Expires At
- `tags`: Tags
- `starred`: Starred (boolean)
- `exists`: Exists (boolean)
- `user`: Owner
- `user.id`: User ID
- `user.name`: Username
- `user.display_name`: Display Name
- `user.avatar`: Avatar URL (url)
- `decrypted`: Decrypted (boolean)

### `edit_paste`

**Edit Paste.** Updates a paste you own by ID, changing only the given fields (content, title, folder picked from a dropdown, visibility, expiry, tags) and returns the updated paste. An encrypted paste stays encrypted; changing its content or title needs its password. Re-applying the same values gives the same result, so it is idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paste_id` | string | yes |  | Paste ID. The 8-character paste ID, as in https://pastefy.app/<id>. Get it from List My Pastes or Search Public Pastes. |
| `content` | string | no |  | Content. |
| `title` | string | no |  | Title. |
| `password` | string | no |  | Encryption Password. Needed to edit an encrypted paste; on a plain paste it encrypts it. |
| `folder_id` | string | no |  | Folder. Move the paste to this folder. A value the product loads from the provider, such as an id; write the value itself. |
| `visibility` | string | no |  | Visibility. New visibility. One of `"PUBLIC"`, `"UNLISTED"`, `"PRIVATE"`. |
| `expiry` | ISO date-time string | no |  | Expiry Date. |
| `tags` | array | no |  | Tags. Replaces all tags of the paste. |
| `clear_tags` | boolean | no | `false` | Clear Tags. Remove all tags (ignored when Tags is filled). |

Output fields:

- `id`: Paste ID
- `title`: Title
- `content`: Content
- `encrypted`: Encrypted (boolean)
- `folder`: Folder ID
- `user_id`: Owner User ID
- `visibility`: Visibility
- `type`: Type
- `raw_url`: Raw URL (url)
- `forked_from`: Forked From Paste ID
- `created_at`: Created At
- `expire_at`: Expires At
- `tags`: Tags
- `starred`: Starred (boolean)
- `exists`: Exists (boolean)
- `user`: Owner
- `user.id`: User ID
- `user.name`: Username
- `user.display_name`: Display Name
- `user.avatar`: Avatar URL (url)
- `decrypted`: Decrypted (boolean)

### `delete_paste`

**Delete Paste.** Permanently deletes a paste you own by its ID. Returns {deleted: true, id}; if the paste does not exist (already deleted) it returns {deleted: false, id} instead of failing, so repeat calls are safe and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paste_id` | string | yes |  | Paste ID. The 8-character paste ID, as in https://pastefy.app/<id>. Get it from List My Pastes or Search Public Pastes. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `create_folder`

**Create Folder.** Creates a folder, optionally inside a parent folder picked from a dropdown. Creates a new folder with a new ID on every call, so it is not idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `parent_id` | string | no |  | Parent Folder. Create the folder inside this folder. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Folder ID
- `name`: Name
- `user_id`: Owner User ID
- `created`: Created At
- `exists`: Exists (boolean)
- `children`: Subfolders
- `children[].id`: Folder ID
- `children[].name`: Name
- `children[].user_id`: Owner User ID
- `children[].created`: Created At
- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)

### `get_folder`

**Get Folder.** Gets one folder picked from a dropdown, with its pastes and subfolders (each with their own pastes and subfolders) unless Include Contents is off; then only the direct subfolders (ID, name) are listed and pastes is empty. Read-only and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folder_id` | string | yes |  | Folder. The folder to get. A value the product loads from the provider, such as an id; write the value itself. |
| `include_contents` | boolean | no | `true` | Include Contents. Add pastes and subfolder contents. |

Output fields:

- `id`: Folder ID
- `name`: Name
- `user_id`: Owner User ID
- `created`: Created At
- `exists`: Exists (boolean)
- `children`: Subfolders
- `children[].id`: Folder ID
- `children[].name`: Name
- `children[].user_id`: Owner User ID
- `children[].created`: Created At
- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)

### `get_folder_hierarchy`

**Get Folder Hierarchy.** Returns the full nested folder tree of the account in one request, or the subtree under a start folder picked from a dropdown. Read-only and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parent_id` | string | no |  | Start Folder. Only return the folders inside this folder. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Folder ID
- `name`: Name
- `children`: Subfolders
- `children[].id`: Folder ID
- `children[].name`: Name
- `children[].children`: Subfolders

### `delete_folder`

**Delete Folder.** Permanently deletes a folder picked from a dropdown. Fails when the folder no longer exists, so a repeat call is not silent; not idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folder_id` | string | yes |  | Folder. The folder to delete. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `list_my_pastes`

**List My Pastes.** Lists pastes owned by the connected account, newest first, filtered by search text, folder ID and tags. Returns one page {pastes, page, page_limit, count, has_more}; has_more true means request page + 1. Content is cut to 300 characters unless Shorten Content is off. Read-only and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for in title and content. |
| `folder_id` | string | no |  | Folder ID. Only pastes in this folder (ID from Get Folder Hierarchy or List Folders). |
| `tags` | array | no |  | Tags. Only pastes with these tags. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `page_limit` | number | no | `20` | Page Size. Pastes per page, 1 to 50. |
| `shorten_content` | boolean | no | `true` | Shorten Content. Cut content to 300 characters. |

Output fields:

- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)
- `page`: Page (number)
- `page_limit`: Page Size (number)
- `count`: Count On This Page (number)
- `has_more`: Has More (boolean)

### `search_public_pastes`

**Search Public Pastes.** Searches PUBLIC pastes from all users on the Pastefy instance by text and tags, from all public pastes, the latest or the trending list. Returns one page {pastes, page, page_limit, count, has_more}; has_more true means request page + 1. Content is cut to 300 characters unless Shorten Content is off. Read-only and idempotent. Works without an API key. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `list` | string | no | `"public"` | List. Which public list to search. One of `"public"`, `"latest"`, `"trending"`. |
| `tags` | array | no |  | Tags. Only pastes with these tags. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `page_limit` | number | no | `20` | Page Size. Pastes per page, 1 to 50. |
| `shorten_content` | boolean | no | `true` | Shorten Content. Cut content to 300 characters. |

Output fields:

- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)
- `page`: Page (number)
- `page_limit`: Page Size (number)
- `count`: Count On This Page (number)
- `has_more`: Has More (boolean)

### `create_paste_ai`

**Create Paste (by Folder ID).** Creates a new paste (code or text snippet) and returns it with its ID and raw_url. Optional: title, folder_id (from List Folders; the step fails if Pastefy did not file it there), visibility PUBLIC/UNLISTED/PRIVATE (default UNLISTED), expiry as an ISO 8601 date-time in the future, tags, and an encryption password that AES-encrypts content and title before upload. Creates a new paste on every call, so it is not idempotent. Works without an API key (anonymous paste); folder_id needs a key. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. |
| `title` | string | no |  | Title. |
| `password` | string | no |  | Encryption Password. Encrypts content and title with this password. |
| `folder_id` | string | no |  | Folder ID. Folder ID from List Folders. |
| `visibility` | string | no |  | Visibility. PUBLIC, UNLISTED or PRIVATE. Default UNLISTED. One of `"PUBLIC"`, `"UNLISTED"`, `"PRIVATE"`. |
| `expiry` | string | no |  | Expiry Date. ISO 8601 date-time, for example 2026-12-31T18:00:00Z. |
| `tags` | array | no |  | Tags. Tags to add. |

Output fields:

- `id`: Paste ID
- `title`: Title
- `content`: Content
- `encrypted`: Encrypted (boolean)
- `folder`: Folder ID
- `user_id`: Owner User ID
- `visibility`: Visibility
- `type`: Type
- `raw_url`: Raw URL (url)
- `forked_from`: Forked From Paste ID
- `created_at`: Created At
- `expire_at`: Expires At
- `tags`: Tags
- `starred`: Starred (boolean)
- `exists`: Exists (boolean)
- `user`: Owner
- `user.id`: User ID
- `user.name`: Username
- `user.display_name`: Display Name
- `user.avatar`: Avatar URL (url)
- `decrypted`: Decrypted (boolean)

### `edit_paste_ai`

**Update Paste (by IDs).** Updates a paste you own by paste_id and returns the updated paste. Only the fields you give change: content, title, folder_id (from List Folders), visibility, expiry (ISO 8601, future), tags (replace all) or clear_tags. An encrypted paste stays encrypted; changing its content or title needs its password, and a password on a plain paste encrypts it (content required). Re-applying the same values gives the same result, so it is idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paste_id` | string | yes |  | Paste ID. The 8-character paste ID, as in https://pastefy.app/<id>. Get it from List My Pastes or Search Public Pastes. |
| `content` | string | no |  | Content. |
| `title` | string | no |  | Title. |
| `password` | string | no |  | Encryption Password. |
| `folder_id` | string | no |  | Folder ID. Move the paste to this folder (ID from List Folders). |
| `visibility` | string | no |  | Visibility. PUBLIC, UNLISTED or PRIVATE. One of `"PUBLIC"`, `"UNLISTED"`, `"PRIVATE"`. |
| `expiry` | string | no |  | Expiry Date. ISO 8601 date-time in the future. |
| `tags` | array | no |  | Tags. Replaces all tags. |
| `clear_tags` | boolean | no | `false` | Clear Tags. Remove all tags (ignored when Tags is given). |

Output fields:

- `id`: Paste ID
- `title`: Title
- `content`: Content
- `encrypted`: Encrypted (boolean)
- `folder`: Folder ID
- `user_id`: Owner User ID
- `visibility`: Visibility
- `type`: Type
- `raw_url`: Raw URL (url)
- `forked_from`: Forked From Paste ID
- `created_at`: Created At
- `expire_at`: Expires At
- `tags`: Tags
- `starred`: Starred (boolean)
- `exists`: Exists (boolean)
- `user`: Owner
- `user.id`: User ID
- `user.name`: Username
- `user.display_name`: Display Name
- `user.avatar`: Avatar URL (url)
- `decrypted`: Decrypted (boolean)

### `create_folder_ai`

**Create Folder (by Parent ID).** Creates a folder and returns it with its ID. Give parent_folder_id (from List Folders) to nest it; the step fails if that parent does not exist. Creates a new folder on every call, even with the same name, so it is not idempotent: call List Folders first to reuse an existing one. Needs an API key in the Pastefy connection. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `parent_folder_id` | string | no |  | Parent Folder ID. Folder ID from List Folders. |

Output fields:

- `id`: Folder ID
- `name`: Name
- `user_id`: Owner User ID
- `created`: Created At
- `exists`: Exists (boolean)
- `children`: Subfolders
- `children[].id`: Folder ID
- `children[].name`: Name
- `children[].user_id`: Owner User ID
- `children[].created`: Created At
- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)

### `get_folder_ai`

**Get Folder (by ID).** Gets one folder by folder_id (from List Folders): name, owner, created date its pastes and subfolders with their contents. With include_contents false, pastes is empty and subfolders carry only ID and name. Read-only and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folder_id` | string | yes |  | Folder ID. Folder ID from List Folders. |
| `include_contents` | boolean | no | `true` | Include Contents. Add pastes and subfolder contents. |

Output fields:

- `id`: Folder ID
- `name`: Name
- `user_id`: Owner User ID
- `created`: Created At
- `exists`: Exists (boolean)
- `children`: Subfolders
- `children[].id`: Folder ID
- `children[].name`: Name
- `children[].user_id`: Owner User ID
- `children[].created`: Created At
- `pastes`: Pastes
- `pastes[].id`: Paste ID
- `pastes[].title`: Title
- `pastes[].content`: Content
- `pastes[].encrypted`: Encrypted (boolean)
- `pastes[].folder`: Folder ID
- `pastes[].user_id`: Owner User ID
- `pastes[].visibility`: Visibility
- `pastes[].type`: Type
- `pastes[].raw_url`: Raw URL (url)
- `pastes[].forked_from`: Forked From Paste ID
- `pastes[].created_at`: Created At
- `pastes[].expire_at`: Expires At
- `pastes[].tags`: Tags
- `pastes[].starred`: Starred (boolean)
- `pastes[].exists`: Exists (boolean)
- `pastes[].user`: Owner
- `pastes[].user.id`: User ID
- `pastes[].user.name`: Username
- `pastes[].user.display_name`: Display Name
- `pastes[].user.avatar`: Avatar URL (url)

### `delete_folder_ai`

**Delete Folder (by ID).** Permanently deletes a folder you own by folder_id (from List Folders). Returns {deleted: true, id}; if the folder does not exist it returns {deleted: false, id} instead of failing, so repeat calls are safe and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folder_id` | string | yes |  | Folder ID. Folder ID from List Folders. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `list_folders`

**List Folders.** Lists every folder of the connected account in one call as a flat list of {id, name, path, parent_id}, where path joins names from the top folder down with " / ". Use it to find a folder_id by name before creating, moving or listing pastes. Read-only and idempotent. Needs an API key in the Pastefy connection. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `folders`: Folders
- `folders[].id`: Folder ID
- `folders[].name`: Name
- `folders[].path`: Path
- `folders[].parent_id`: Parent Folder ID
- `count`: Count (number)

### `custom_api_call`

**Custom API Call.** Sends a raw request to the Pastefy API v2 of the connected instance (<instance>/api/v2), with the API key when the connection has one. Needs a method and a path relative to that base; absolute URLs outside it are refused. Returns the HTTP status, response headers and body. Needs authentication.

Kind: write, not safe to repeat.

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
| `followRedirects` | boolean | no | `false` | Follow redirects. Has no effect here: redirects are never followed, so the API key is not sent to another host. |
