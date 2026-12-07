# Figma

Collaborative interface design tool

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-figma'
```

Categories: PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect your Figma account. Connections made before version 0.7.0 must be reconnected to use versions, library, current user and trigger steps.

## Actions

### `get_file`

**Get File.** Fetches the raw JSON document tree of a Figma file. Read-only and idempotent. Agents should use Get File Outline instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `depth` | number | no |  | Depth. How deep to read the tree: 1 = pages only, 2 = pages and their top-level layers. Leave empty for the whole file (can be very large). |
| `ids` | array | no |  | Node IDs. Only return these nodes and their parents (e.g. 1:2). Leave empty for the whole file. |
| `version` | string | no |  | Version ID. Read an older version of the file. Leave empty for the current version. |
| `branch_data` | boolean | no | `false` | Include Branches. Also return the list of branches of the file. |

Output fields:

- `success`: Success (boolean)
- `response_body`: File
- `response_body.name`: File Name
- `response_body.lastModified`: Last Modified (datetime)
- `response_body.version`: Version ID
- `response_body.editorType`: Editor Type
- `response_body.role`: Your Role
- `response_body.thumbnailUrl`: Thumbnail (image)
- `response_body.mainFileKey`: Main File Key
- `response_body.document`: Document
- `response_body.document.id`: Document ID
- `response_body.document.name`: Document Name
- `response_body.document.children`: Pages
- `response_body.document.children[].id`: Page ID
- `response_body.document.children[].name`: Page Name
- `response_body.document.children[].type`: Type
- `response_body.components`: Components (an object whose keys vary)
- `response_body.components.key`: Component Key
- `response_body.components.name`: Name
- `response_body.components.description`: Description
- `response_body.styles`: Styles (an object whose keys vary)
- `response_body.styles.key`: Style Key
- `response_body.styles.name`: Name
- `response_body.styles.styleType`: Style Type

### `get_file_outline`

**Get File Outline.** Returns a trimmed outline of a Figma file: its pages and, per page, the layers down to the requested depth, each as {id, name, type}. Accepts a file URL or key. Use it to find node IDs before Get File Nodes or Export Node Images. Costs one Tier 1 call (View/Collab seats get about 20 per month), so call it once per file. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `depth` | number | no | `2` | Depth. 1 = pages only, 2 = pages and their top-level layers (default), 3 = one more level. |

Output fields:

- `fileKey`: File Key
- `name`: File Name
- `lastModified`: Last Modified (datetime)
- `version`: Version ID
- `editorType`: Editor Type
- `thumbnailUrl`: Thumbnail (image)
- `pages`: Pages
- `pages[].id`: Node ID
- `pages[].name`: Name
- `pages[].type`: Type
- `pages[].children`: Layers
- `pages[].children[].id`: Node ID
- `pages[].children[].name`: Name
- `pages[].children[].type`: Type
- `pages[].children[].children`: Child Layers
- `pages[].children[].children[].id`: Node ID
- `pages[].children[].children[].name`: Name
- `pages[].children[].children[].type`: Type

### `get_file_metadata`

**Get File Metadata.** Returns metadata of a Figma file (name, project name, last edited time and user, creator, editor type, version, URL) without the document tree. Accepts a file URL or key. Cheap Tier 3 call: prefer it over Get File Outline when only metadata is needed. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |

Output fields:

- `fileKey`: File Key
- `name`: File Name
- `folder_name`: Project Name
- `last_touched_at`: Last Edited At (datetime)
- `editorType`: Editor Type
- `version`: Version ID
- `role`: Your Role
- `link_access`: Link Access
- `url`: File URL (url)
- `thumbnail_url`: Thumbnail (image)
- `creator`: Creator
- `creator.id`: User ID
- `creator.handle`: Name
- `creator.img_url`: Avatar (image)
- `last_touched_by`: Last Edited By
- `last_touched_by.id`: User ID
- `last_touched_by.handle`: Name
- `last_touched_by.img_url`: Avatar (image)

### `get_file_nodes`

**Get File Nodes.** Returns the JSON of the given nodes of a Figma file (e.g. frames found with Get File Outline), as a list of {nodeId, found, document}. Node IDs look like 1:2; the 1-2 form from a Figma URL is accepted. Set depth to limit the subtree. Tier 1 call (about 20 per month on View/Collab seats). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `ids` | array | yes |  | Node IDs. Node IDs like 1:2 (or 1-2 as in the node-id of a Figma URL). |
| `depth` | number | no |  | Depth. How many levels below each node to return. Leave empty for the full subtree. |
| `version` | string | no |  | Version ID. Read an older version of the file. Leave empty for the current version. |

Output fields:

- `fileKey`: File Key
- `name`: File Name
- `lastModified`: Last Modified (datetime)
- `version`: Version ID
- `nodes`: Nodes
- `nodes[].nodeId`: Node ID
- `nodes[].found`: Found (boolean)
- `nodes[].document.name`: Name
- `nodes[].document.type`: Type
- `nodes[].document`: Node Tree

### `export_node_images`

**Export Node Images.** Renders the given nodes of a Figma file to images and returns [{nodeId, url, error}]. URLs are public links that expire after 30 days. Format png, jpg, svg or pdf; scale 0.01 to 4 (png/jpg only matter). Leave Download Files off unless a later step needs the file itself. Tier 1 call (about 20 per month on View/Collab seats). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `ids` | array | yes |  | Node IDs. Node IDs to render, like 1:2 (up to 50). |
| `format` | string | no | `"png"` | Format. One of `"png"`, `"jpg"`, `"svg"`, `"pdf"`. |
| `scale` | number | no |  | Scale. Image scale from 0.01 to 4. Default 1. |
| `download` | boolean | no | `false` | Download Files. Also download the images and store them as files for later steps (up to 10 images, 50 MB each). |

Output fields:

- `fileKey`: File Key
- `format`: Format
- `scale`: Scale (number)
- `images`: Images
- `images[].nodeId`: Node ID
- `images[].url`: Image URL (valid 30 days) (url)
- `images[].error`: Error
- `images[].file`: Downloaded File
- `images[].size`: File Size (filesize)

### `list_file_versions`

**List File Versions.** Lists versions of a Figma file newest first as {items, nextCursor, hasMore}; each item has id, label, description, created_at and user. Pass nextCursor back as Cursor for older versions. Named versions have a label; autosaves have none. Needs the file_versions:read scope. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `limit` | number | no |  | Limit. Versions per page, 1 to 50. Default 30. |
| `cursor` | string | no |  | Cursor. Leave empty for the first page. To get the next page, pass the Next Cursor from the previous run. |

Output fields:

- `items`: Versions
- `items[].id`: Version ID
- `items[].label`: Label
- `items[].description`: Description
- `items[].created_at`: Created At (datetime)
- `items[].thumbnail_url`: Thumbnail (image)
- `items[].user`: Created By
- `items[].user.id`: User ID
- `items[].user.handle`: Name
- `items[].user.img_url`: Avatar (image)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `get_comments`

**Get File Comments.** Lists all comments on a Figma file (file URL or key) under response_body.comments; each has id, message, parent_id (empty for top-level), user, created_at, resolved_at and client_meta.node_id. Filters: Unresolved Only, Created After. Use the id with Post File Comment (reply), Delete Comment or the reaction actions. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `as_md` | boolean | no | `false` | Messages as Markdown. Return comment messages as Markdown instead of plain text. |
| `unresolved_only` | boolean | no | `false` | Unresolved Only. Skip comments that were resolved. |
| `since` | ISO date-time string | no |  | Created After. Only return comments created after this date and time. |

Output fields:

- `success`: Success (boolean)
- `response_body`: Response
- `response_body.comments`: Comments
- `response_body.comments[].id`: Comment ID
- `response_body.comments[].message`: Message
- `response_body.comments[].file_key`: File Key
- `response_body.comments[].parent_id`: Parent Comment ID
- `response_body.comments[].order_id`: Comment Number
- `response_body.comments[].created_at`: Created At (datetime)
- `response_body.comments[].resolved_at`: Resolved At (datetime)
- `response_body.comments[].user`: Author
- `response_body.comments[].user.id`: User ID
- `response_body.comments[].user.handle`: Name
- `response_body.comments[].user.img_url`: Avatar (image)
- `response_body.comments[].client_meta`: Position
- `response_body.comments[].client_meta.node_id`: Node ID
- `response_body.comments[].client_meta.x`: X (number)
- `response_body.comments[].client_meta.y`: Y (number)
- `response_body.comments[].reactions`: Reactions
- `response_body.comments[].reactions[].emoji`: Emoji
- `response_body.comments[].reactions[].created_at`: Created At (datetime)
- `response_body.comments[].reactions[].user`: User
- `response_body.comments[].reactions[].user.id`: User ID
- `response_body.comments[].reactions[].user.handle`: Name
- `response_body.comments[].reactions[].user.img_url`: Avatar (image)

### `post_comment`

**Post File Comment.** Posts a comment on a Figma file (file URL or key). Optional Reply To Comment ID makes it a reply (must be a top-level comment, not a reply); optional Pin to Node ID attaches it to a layer like 1:2 (not allowed for replies). Returns the created comment under response_body. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `message` | string | yes |  | Comment. The comment text. |
| `comment_id` | string | no |  | Reply To Comment ID. Post as a reply to this top-level comment. Leave empty for a new comment. |
| `node_id` | string | no |  | Pin to Node ID. Attach the comment to this layer (e.g. 1:2). Not used for replies. Leave empty to post on the canvas. |

Output fields:

- `success`: Success (boolean)
- `response_body`: Comment
- `response_body.id`: Comment ID
- `response_body.message`: Message
- `response_body.file_key`: File Key
- `response_body.parent_id`: Parent Comment ID
- `response_body.order_id`: Comment Number
- `response_body.created_at`: Created At (datetime)
- `response_body.resolved_at`: Resolved At (datetime)
- `response_body.user`: Author
- `response_body.user.id`: User ID
- `response_body.user.handle`: Name
- `response_body.user.img_url`: Avatar (image)
- `response_body.client_meta`: Position
- `response_body.client_meta.node_id`: Node ID
- `response_body.client_meta.x`: X (number)
- `response_body.client_meta.y`: Y (number)
- `response_body.reactions`: Reactions
- `response_body.reactions[].emoji`: Emoji
- `response_body.reactions[].created_at`: Created At (datetime)
- `response_body.reactions[].user`: User
- `response_body.reactions[].user.id`: User ID
- `response_body.reactions[].user.handle`: Name
- `response_body.reactions[].user.img_url`: Avatar (image)

### `delete_comment`

**Delete Comment.** Permanently deletes one comment from a Figma file by file URL/key and comment ID. Only the comment author can delete it. Cannot be undone; a second call fails with 404 because the comment is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `comment_id` | string | yes |  | Comment ID. The ID of the comment to delete (from Get File Comments). |

Output fields:

- `deleted`: Deleted (boolean)
- `fileKey`: File Key
- `commentId`: Comment ID

### `list_comment_reactions`

**List Comment Reactions.** Lists emoji reactions on one Figma comment as {items, nextCursor, hasMore}; each item has emoji (shortcode like :heart:), user and created_at. Pass nextCursor back as Cursor for more. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `comment_id` | string | yes |  | Comment ID. The comment whose reactions to list. |
| `cursor` | string | no |  | Cursor. Leave empty for the first page. To get the next page, pass the Next Cursor from the previous run. |

Output fields:

- `items`: Reactions
- `items[].emoji`: Emoji
- `items[].created_at`: Created At (datetime)
- `items[].user`: User
- `items[].user.id`: User ID
- `items[].user.handle`: Name
- `items[].user.img_url`: Avatar (image)
- `nextCursor`: Next Cursor
- `hasMore`: Has More (boolean)

### `add_comment_reaction`

**Add Comment Reaction.** Adds an emoji reaction (shortcode like :heart: or :+1:) from the connected user to a Figma comment. Idempotent: reacting again with the same emoji keeps one reaction. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `comment_id` | string | yes |  | Comment ID. The comment to react to. |
| `emoji` | string | yes |  | Emoji. Emoji shortcode with colons, e.g. :heart:, :+1: or :eyes:. |

Output fields:

- `added`: Added (boolean)
- `fileKey`: File Key
- `commentId`: Comment ID
- `emoji`: Emoji

### `remove_comment_reaction`

**Remove Comment Reaction.** Removes the connected user's emoji reaction (shortcode like :heart:) from a Figma comment. Only your own reactions can be removed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma file URL (e.g. https://www.figma.com/design/<key>/<name>) or just the file key from it. Branch URLs target the branch. |
| `comment_id` | string | yes |  | Comment ID. The comment to remove the reaction from. |
| `emoji` | string | yes |  | Emoji. Emoji shortcode with colons, e.g. :heart:, :+1: or :eyes:. |

Output fields:

- `removed`: Removed (boolean)
- `fileKey`: File Key
- `commentId`: Comment ID
- `emoji`: Emoji

### `list_file_components`

**List File Components.** Lists the published components of a Figma library file as {fileKey, items, count}; each has key, name, description, node_id, thumbnail_url and containing_frame. Unpublished components are not returned. Branch URLs use the main file. Needs the library_content:read scope. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma library file URL or file key (main file, not a branch). |

Output fields:

- `fileKey`: File Key
- `items`: Components
- `items[].key`: Key
- `items[].name`: Name
- `items[].description`: Description
- `items[].node_id`: Node ID
- `items[].thumbnail_url`: Thumbnail (image)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].user`: Last Published By
- `items[].user.id`: User ID
- `items[].user.handle`: Name
- `items[].user.img_url`: Avatar (image)
- `items[].containing_frame`: Containing Frame
- `items[].containing_frame.name`: Frame Name
- `items[].containing_frame.nodeId`: Frame Node ID
- `items[].containing_frame.pageName`: Page Name
- `count`: Count (number)

### `list_file_styles`

**List File Styles.** Lists the published styles of a Figma library file as {fileKey, items, count}; each has key, name, style_type (FILL, TEXT, EFFECT, GRID), description and node_id. Branch URLs use the main file. Needs the library_content:read scope. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_key` | string | yes |  | File Key. The Figma library file URL or file key (main file, not a branch). |

Output fields:

- `fileKey`: File Key
- `items`: Styles
- `items[].key`: Key
- `items[].name`: Name
- `items[].description`: Description
- `items[].node_id`: Node ID
- `items[].thumbnail_url`: Thumbnail (image)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].user`: Last Published By
- `items[].user.id`: User ID
- `items[].user.handle`: Name
- `items[].user.img_url`: Avatar (image)
- `items[].style_type`: Style Type
- `count`: Count (number)

### `get_current_user`

**Get Current User.** Returns the connected Figma user {id, handle, email, img_url}. Use the id to recognise your own comments or reactions. Needs the current_user:read scope. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `handle`: Name
- `email`: Email (email)
- `img_url`: Avatar (image)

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
