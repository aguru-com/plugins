# Raindrop

Bookmark manager to save, search, and organize content from the web

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-raindrop'
```

Categories: PRODUCTIVITY, CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

## Actions

### `create_raindrop`

**Create Bookmark.** Creates a new bookmark (raindrop) in Raindrop.io from a URL, optionally setting title, excerpt, note, tags, target collection, and favourite flag. Use to save a web page to a user's account. The URL is required; if no title is given Raindrop auto-extracts it from the page. Not idempotent: each call adds another bookmark, even for a URL already saved. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `link` | string | yes |  | URL. The URL of the page to bookmark. |
| `title` | string | no |  | Title. Custom title for the bookmark. If left empty, Raindrop will extract it from the URL automatically. |
| `excerpt` | string | no |  | Excerpt. Short description or summary of the page. |
| `note` | string | no |  | Note. Personal note to attach to this bookmark. |
| `collection_id` | string | no |  | Collection. Select the collection to use. Leave empty to use "Unsorted" (default inbox). A value the product loads from the provider, such as an id; write the value itself. |
| `tags` | array | no |  | Tags. List of tags to organize the bookmark (press Enter to add each tag) |
| `important` | boolean | no | `false` | Mark as Favourite. Mark this bookmark as important / favourite. |

Output fields:

- `id`: Bookmark ID (number)
- `title`: Title
- `excerpt`: Excerpt
- `note`: Note
- `link`: URL (url)
- `type`: Type
- `tags`: Tags
- `important`: Favorite (boolean)
- `collection_id`: Collection ID (number)
- `cover`: Cover (image)
- `created_at`: Created (datetime)
- `updated_at`: Last Updated (datetime)

### `get_raindrop`

**Get Bookmark.** Fetches a single Raindrop.io bookmark by its numeric ID. Use when you already have a bookmark ID and need its full details (title, link, tags, collection, etc.); to locate bookmarks by keyword or collection instead, use Find Bookmarks. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindrop_id` | string | yes |  | Bookmark ID. The numeric ID of the bookmark. You can find it in the URL when viewing the bookmark in Raindrop.io (e.g. raindrop.io/app/raindrop/123456789). |

Output fields:

- `id`: Bookmark ID (number)
- `title`: Title
- `excerpt`: Excerpt
- `note`: Note
- `link`: URL (url)
- `type`: Type
- `tags`: Tags
- `important`: Favorite (boolean)
- `collection_id`: Collection ID (number)
- `cover`: Cover (image)
- `created_at`: Created (datetime)
- `updated_at`: Last Updated (datetime)

### `update_raindrop`

**Update Bookmark.** Updates an existing Raindrop.io bookmark identified by its numeric ID, changing any of title, excerpt, note, tags, collection, or favourite flag. Only supplied fields are changed; supplying tags replaces the existing tag list. Idempotent: repeating the same update yields the same final state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindrop_id` | string | yes |  | Bookmark ID. The numeric ID of the bookmark to update. You can find it in the URL when viewing the bookmark in Raindrop.io (e.g. raindrop.io/app/raindrop/123456789). |
| `title` | string | no |  | New Title. Updated title for the bookmark. |
| `excerpt` | string | no |  | New Excerpt. Updated short description or summary of the page. |
| `note` | string | no |  | New Note. Updated personal note attached to the bookmark. |
| `collection_id` | string | no |  | Collection. Select the collection to use. Leave empty to use "Unsorted" (default inbox). A value the product loads from the provider, such as an id; write the value itself. |
| `tags` | array | no |  | Tags. New list of tags (replaces existing tags). Leave empty to keep existing tags unchanged. |
| `important` | boolean | no |  | Mark as Favourite. Mark or unmark this bookmark as important / favourite. |

Output fields:

- `id`: Bookmark ID (number)
- `title`: Title
- `excerpt`: Excerpt
- `note`: Note
- `link`: URL (url)
- `type`: Type
- `tags`: Tags
- `important`: Favorite (boolean)
- `collection_id`: Collection ID (number)
- `cover`: Cover (image)
- `created_at`: Created (datetime)
- `updated_at`: Last Updated (datetime)

### `delete_raindrop`

**Delete Bookmark.** Moves a Raindrop.io bookmark, identified by its numeric ID, to the trash (a soft delete; emptying the trash in Raindrop.io is a separate manual step). Use to remove a bookmark from a user's active collections. Not idempotent: a repeat call on an already-trashed or missing ID errors rather than no-ops. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindrop_id` | string | yes |  | Bookmark ID. The numeric ID of the bookmark to delete. You can find it in the URL when viewing the bookmark in Raindrop.io (e.g. raindrop.io/app/raindrop/123456789). |

Output fields:

- `success`: Success (boolean)
- `deleted_id`: Deleted Bookmark ID

### `find_raindrops`

**Find Bookmarks.** Lists bookmarks from a Raindrop.io collection, sorted newest-first. Operates in two modes: with an empty search it returns all bookmarks in the collection, and with a search query it filters by keyword (supporting operators like #tag or type:article). Defaults to a collection covering all bookmarks when none is chosen; returns up to 50 per call. Use to discover bookmark IDs or browse saved content. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | no |  | Collection. Select the collection to use. Leave empty to use "Unsorted" (default inbox). A value the product loads from the provider, such as an id; write the value itself. |
| `search` | string | no |  | Search Query. Filter bookmarks by keyword. Supports operators like #tag or type:article. Leave empty to list all bookmarks. |
| `limit` | number | no | `25` | Limit. Maximum number of bookmarks to return (max 50) |

Output fields:

- `[].id`: Bookmark ID (number)
- `[].title`: Title
- `[].excerpt`: Excerpt
- `[].note`: Note
- `[].link`: URL (url)
- `[].type`: Type
- `[].tags`: Tags
- `[].important`: Favorite (boolean)
- `[].collection_id`: Collection ID (number)
- `[].cover`: Cover (image)
- `[].created_at`: Created (datetime)
- `[].updated_at`: Last Updated (datetime)

### `raindrop_create_backup`

**Create Backup.** Starts generating a new full backup in the background; Raindrop.io emails the account owner when it is ready. Returns no backup ID: poll List Backups until a new entry appears, then fetch it with Download Backup. Not idempotent: each call queues another backup and another email. Needs authentication.

Kind: write, not safe to repeat.

No inputs.

Output fields:

- `result`: Queued (boolean)
- `message`: Message

### `raindrop_download_backup`

**Download Backup.** Downloads one backup as an HTML (browser bookmarks format) or CSV file and returns the stored file. Get the Backup ID from List Backups; a backup started with Create Backup only appears there once it is ready. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `backupId` | string | yes |  | Backup ID. Backup ID from List Backups, e.g. "659d42a35ffbb2eb5ae1cb86". |
| `format` | string | yes |  | Format. File format of the download. One of `"html"`, `"csv"`. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `raindrop_list_backups`

**List Backups.** Lists the account's backups with their IDs and creation dates, newest first. Use it to get the Backup ID for Download Backup, or to check whether a backup started with Create Backup is ready. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)
- `items`: Backups
- `items[]._id`: Backup ID
- `items[].created`: Created (datetime)

### `raindrop_create_bookmark`

**Create Bookmark.** Saves a URL as a new Raindrop.io bookmark, optionally with title, excerpt, note, tags, collection and favourite flag. Missing title, excerpt and cover are parsed from the page in the background. Not idempotent: each call adds another bookmark, even for a URL already saved (use Check URLs Exist first to avoid duplicates). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `link` | string | yes |  | URL. The URL to bookmark, e.g. "https://example.com/article". |
| `title` | string | no |  | Title. Bookmark title. Parsed from the page when omitted. |
| `excerpt` | string | no |  | Excerpt. Short description of the page. |
| `note` | string | no |  | Note. Personal note on the bookmark. |
| `collectionId` | string | no |  | Collection ID. Collection ID to save into, from List Collections. Defaults to Unsorted (-1). |
| `tags` | array | no |  | Tags. Tag names, e.g. ["reading", "ai"]. |
| `important` | string | no |  | Favourite. Mark the bookmark as a favourite. One of `"true"`, `"false"`. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.important`: Favorite (boolean)
- `item.media`: Media

### `raindrop_create_bookmarks`

**Create Bookmarks.** Saves 1 to 100 bookmarks in one call; each item needs a "link" and may set title, excerpt, note, tags, important and collection ({"$id": <ID from List Collections>}). Use Create Bookmark for a single URL. Not idempotent: repeating it saves duplicates (use Check URLs Exist first). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | JSON | yes |  | Bookmarks. JSON array of 1 to 100 bookmark objects, e.g. [{"link": "https://example.com", "title": "Example", "tags": ["ai"], "collection": {"$id": 123}}]. Missing title, excerpt and cover are parsed from the page. |

Output fields:

- `result`: Success (boolean)
- `items`: Bookmarks
- `items[]._id`: Bookmark ID (number)
- `items[].title`: Title
- `items[].link`: URL (url)
- `items[].domain`: Domain
- `items[].excerpt`: Excerpt
- `items[].note`: Note
- `items[].type`: Type
- `items[].cover`: Cover (image)
- `items[].tags`: Tags
- `items[].removed`: In Trash (boolean)
- `items[].collectionId`: Collection ID (number)
- `items[].collection`: Collection
- `items[].collection.$id`: ID (number)
- `items[].user`: Owner
- `items[].user.$id`: ID (number)
- `items[].created`: Created (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].creatorRef`: Created By (User ID) (number)
- `items[].media`: Media
- `items[].highlights`: Highlights

### `raindrop_delete_bookmark`

**Delete Bookmark.** Deletes one bookmark by ID (from List Bookmarks). The first call moves it to Trash (recoverable); calling it on a bookmark already in Trash deletes it permanently, so do not repeat it. Use Delete Bookmarks for many at once. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. Numeric bookmark ID, e.g. "123456789". Use List Bookmarks or Create Bookmark to get it. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.media`: Media

### `raindrop_delete_bookmarks`

**Delete Bookmarks.** Moves every bookmark in a collection that matches the given IDs and/or search to Trash, or the whole collection when All Bookmarks is true (an empty ID list never means all). With collection -99 (Trash) they are deleted permanently. Collection 0 covers every collection except Trash; use Delete Bookmark for a single bookmark. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Collection ID holding the bookmarks, from List Collections. -1 = Unsorted, -99 = Trash (permanent delete); 0 = all collections except Trash. |
| `ids` | array | no |  | Bookmark IDs. Only delete these bookmark IDs, from List Bookmarks. |
| `allBookmarks` | string | no |  | All Bookmarks. Set to true to delete every bookmark in the collection. Required when neither Bookmark IDs nor Search is set. One of `"true"`, `"false"`. |
| `search` | string | no |  | Search. Only delete bookmarks matching this Raindrop search query, e.g. "#old". |

Output fields:

- `result`: Success (boolean)
- `matched`: Bookmarks Matched (number)
- `modified`: Bookmarks Changed (number)

### `raindrop_export_bookmarks`

**Export Bookmarks.** Exports all bookmarks of a collection (0 = all), optionally filtered by search, as a CSV, HTML or ZIP file and returns the file. Use List Bookmarks to read bookmarks as data instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections. Defaults to 0 (all bookmarks); -1 = Unsorted, -99 = Trash. |
| `format` | string | yes |  | Format. File format of the export. One of `"csv"`, `"html"`, `"zip"`. |
| `search` | string | no |  | Search. Only export bookmarks matching this Raindrop search query, e.g. "#ai". |
| `sort` | string | no |  | Sort. Sort order. Defaults to newest first (-created). One of `"-created"`, `"created"`, `"score"`, `"-sort"`, `"title"`, `"-title"`, `"domain"`, `"-domain"`. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `raindrop_get_bookmark`

**Get Bookmark.** Gets one bookmark by ID, including its tags, collection, cover and highlights. Use it when you already have the ID from List Bookmarks or Create Bookmark; use List Bookmarks to search by text instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. Numeric bookmark ID, e.g. "123456789". Use List Bookmarks or Create Bookmark to get it. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.important`: Favorite (boolean)
- `item.media`: Media
- `item.media[].link`: URL (image)
- `item.media[].type`: Type
- `item.highlights`: Highlights
- `item.file`: Uploaded File
- `item.file.name`: File Name
- `item.file.size`: Size (filesize)
- `item.file.type`: MIME Type
- `author`: You Are the Author (boolean)

### `raindrop_list_bookmarks`

**List Bookmarks.** Lists one page of bookmarks from a collection (0 = all except Trash), optionally filtered by a Raindrop search query and sorted. Use it to find bookmark IDs for Get Bookmark, Update Bookmark or Delete Bookmark. Returns at most 50 bookmarks per call; raise Page to read further. A bookmark created or bulk-updated seconds ago may not match a search yet. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections or List Child Collections. Defaults to 0 (all bookmarks except Trash); -1 = Unsorted, -99 = Trash. |
| `search` | string | no |  | Search. Raindrop search query, the same text that works in the Raindrop app search box, e.g. "#ai type:article". |
| `sort` | string | no |  | Sort. Sort order. Defaults to newest first (-created). One of `"-created"`, `"created"`, `"score"`, `"-sort"`, `"title"`, `"-title"`, `"domain"`, `"-domain"`. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perpage` | number | no |  | Per Page. Bookmarks per page, 1 to 50. Defaults to 25. |
| `nested` | string | no |  | Include Nested Collections. Yes also includes bookmarks from child collections. Defaults to No. One of `"true"`, `"false"`. |

Output fields:

- `result`: Success (boolean)
- `items`: Bookmarks
- `items[]._id`: Bookmark ID (number)
- `items[].title`: Title
- `items[].link`: URL (url)
- `items[].domain`: Domain
- `items[].excerpt`: Excerpt
- `items[].note`: Note
- `items[].type`: Type
- `items[].cover`: Cover (image)
- `items[].tags`: Tags
- `items[].removed`: In Trash (boolean)
- `items[].collectionId`: Collection ID (number)
- `items[].collection`: Collection
- `items[].collection.$id`: ID (number)
- `items[].user`: Owner
- `items[].user.$id`: ID (number)
- `items[].creatorRef`: Created By
- `items[].creatorRef._id`: User ID (number)
- `items[].creatorRef.name`: Username
- `items[].creatorRef.email`: Email (email)
- `items[].creatorRef.avatar`: Avatar (image)
- `items[].created`: Created (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].important`: Favorite (boolean)
- `items[].media`: Media
- `items[].highlights`: Highlights
- `items[].highlight`: Search Match
- `items[].highlight.link`: URL Match (html)
- `items[].highlight.title`: Title Match (html)
- `count`: Total Count (number)
- `collectionId`: Collection ID (number)

### `raindrop_update_bookmark`

**Update Bookmark.** Changes only the fields you set on one bookmark (ID from List Bookmarks): URL, title, excerpt, note, cover, collection, tags or favourite flag. Tags replace the existing list; set Clear Tags to remove them all. Use Update Bookmarks to change many bookmarks at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. Numeric bookmark ID, e.g. "123456789". Use List Bookmarks or Create Bookmark to get it. |
| `link` | string | no |  | URL. New URL for the bookmark. |
| `title` | string | no |  | Title. New title. |
| `excerpt` | string | no |  | Excerpt. New short description of the page. |
| `note` | string | no |  | Note. New personal note. |
| `cover` | string | no |  | Cover URL. New cover image URL. Use Upload Bookmark Cover to upload an image file instead. |
| `collectionId` | string | no |  | Collection ID. Collection ID to move the bookmark into, from List Collections. -1 = Unsorted, -99 = Trash. |
| `tags` | array | no |  | Tags. Tag names that replace the current tags, e.g. ["reading", "ai"]. |
| `clearTags` | string | no |  | Clear Tags. Remove all tags from the bookmark. Cannot be combined with Tags. One of `"true"`, `"false"`. |
| `important` | string | no |  | Favourite. Mark or unmark the bookmark as a favourite. One of `"true"`, `"false"`. |
| `order` | number | no |  | Order. Sort position in its collection, ascending; 0 moves it to the top. |
| `pleaseParse` | string | no |  | Re-parse Metadata. Re-read cover, type and content from the URL in the background. One of `"true"`, `"false"`. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.important`: Favorite (boolean)
- `item.media`: Media
- `item.media[].link`: URL (image)
- `item.media[].type`: Type
- `item.highlights`: Highlights

### `raindrop_update_bookmarks`

**Update Bookmarks.** Updates every bookmark in a collection that matches the given IDs and/or search, or the whole collection when All Bookmarks is true (an empty ID list never means all): favourite flag, cover, move to another collection, or tags (appended; Clear Tags removes all). Collection 0 covers every collection except Trash. Use Update Bookmark for a single bookmark or to replace its tags. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Collection ID holding the bookmarks, from List Collections. -1 = Unsorted, -99 = Trash; 0 = all collections except Trash. |
| `ids` | array | no |  | Bookmark IDs. Only update these bookmark IDs, from List Bookmarks. |
| `allBookmarks` | string | no |  | All Bookmarks. Set to true to update every bookmark in the collection. Required when neither Bookmark IDs nor Search is set. One of `"true"`, `"false"`. |
| `search` | string | no |  | Search. Only update bookmarks matching this Raindrop search query, e.g. "#ai". |
| `important` | string | no |  | Favourite. Mark or unmark the bookmarks as favourites. One of `"true"`, `"false"`. |
| `tags` | array | no |  | Tags. Tag names to add to the bookmarks, e.g. ["reading"]. Existing tags are kept. |
| `clearTags` | string | no |  | Clear Tags. Remove all tags from the bookmarks. Cannot be combined with Tags. One of `"true"`, `"false"`. |
| `cover` | string | no |  | Cover URL. Cover image URL to set, or "<screenshot>" to use a page screenshot. |
| `targetCollectionId` | string | no |  | Move to Collection ID. Collection ID to move the bookmarks into, from List Collections. |

Output fields:

- `result`: Success (boolean)
- `matched`: Bookmarks Matched (number)
- `modified`: Bookmarks Changed (number)

### `raindrop_upload_bookmark_cover`

**Upload Bookmark Cover.** Uploads a PNG, GIF or JPEG file and sets it as the cover of one bookmark (ID from List Bookmarks), replacing the current cover. To set a cover from an image URL, use Update Bookmark instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. Numeric bookmark ID, e.g. "123456789". Use List Bookmarks or Create Bookmark to get it. |
| `cover` | file | yes |  | Cover Image. PNG, GIF or JPEG image file. Files are not supported; an action that needs one fails. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.important`: Favorite (boolean)
- `item.media`: Media
- `item.media[].link`: URL (image)
- `item.media[].type`: Type

### `raindrop_upload_file`

**Upload File.** Uploads a file (image, PDF, document) to Raindrop.io and saves it as a new bookmark in Unsorted; move it with Update Bookmark. Use Create Bookmark to save a web URL instead. Not idempotent: each call stores another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The file to upload. Files are not supported; an action that needs one fails. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.media`: Media
- `item.file`: Uploaded File
- `item.file.name`: File Name
- `item.file.size`: Size (filesize)
- `item.file.type`: MIME Type

### `raindrop_create_collection`

**Create Collection.** Creates a new collection, at the root or nested under a parent collection, with an optional cover. Raindrop ignores visibility and view on create; set them afterwards with Update Collection. Not idempotent: each call adds another collection, even with the same title (use List Collections first to avoid duplicates). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Name of the collection. |
| `parentId` | string | no |  | Parent Collection ID. ID of the parent collection, from List Collections or List Child Collections. Omit to create a root collection. |
| `cover` | array | no |  | Cover URLs. Cover image URLs, e.g. one from Search Covers or List Featured Covers. |

Output fields:

- `result`: Success (boolean)
- `item`: Collection
- `item._id`: Collection ID (number)
- `item.title`: Title
- `item.description`: Description
- `item.slug`: Slug
- `item.color`: Color
- `item.view`: View
- `item.public`: Public (boolean)
- `item.expanded`: Expanded (boolean)
- `item.count`: Bookmark Count (number)
- `item.cover`: Cover URLs
- `item.parent`: Parent Collection
- `item.parent.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.access`: Your Access
- `item.access.for`: User ID (number)
- `item.access.level`: Access Level (number)
- `item.access.root`: Root Collection (boolean)
- `item.access.draggable`: Draggable (boolean)
- `item.author`: You Are the Author (boolean)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.lastAction`: Last Activity (datetime)

### `raindrop_delete_collection`

**Delete Collection.** Deletes one collection and all of its nested collections; their bookmarks move to Trash. Get the collection ID from List Collections or List Child Collections. Use Delete Collections to remove several at once. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Numeric collection ID from List Collections or List Child Collections. System collections: 0 = all bookmarks, -1 = Unsorted, -99 = Trash. |

Output fields:

- `result`: Success (boolean)

### `raindrop_delete_collections`

**Delete Collections.** Deletes several collections in one call; their bookmarks move to Trash. Nested collections are not removed with their parent here, so list their IDs too (from List Child Collections). Use Delete Collection for a single collection with all its descendants. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `ids` | array | yes |  | Collection IDs. IDs of the collections to delete, from List Collections or List Child Collections, e.g. ["123", "456"]. |

Output fields:

- `result`: Success (boolean)
- `modified`: Collections Changed (number)
- `ids`: Collection IDs

### `raindrop_delete_empty_collections`

**Delete Empty Collections.** Deletes every collection that holds no bookmarks and returns how many were removed. Repeating it removes nothing more. Use Delete Collection or Delete Collections to remove specific collections. Needs authentication.

Kind: destructive, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)
- `count`: Collections Removed (number)

### `raindrop_empty_trash`

**Empty Trash.** Permanently deletes every bookmark in the Trash collection (-99); they cannot be recovered. Get Collection Counts shows how many are in Trash first. Needs authentication.

Kind: destructive, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)

### `raindrop_expand_collections`

**Expand Collections.** Expands or collapses the sub-collections of every collection at once. To change a single collection use Update Collection with Expanded. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `expanded` | string | yes |  | Expanded. Yes expands all collections, No collapses all. One of `"true"`, `"false"`. |

Output fields:

- `result`: Success (boolean)

### `raindrop_get_collection_counts`

**Get Collection Counts.** Returns the bookmark count of each system collection (0 = all bookmarks, -1 = Unsorted, -99 = Trash) plus the number of duplicate and broken bookmarks. For a user collection's count use Get Collection. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)
- `items`: Collection Counts
- `items[]._id`: Collection ID (number)
- `items[].count`: Bookmark Count (number)
- `meta`: Account Summary
- `meta._id`: User ID (number)
- `meta.changedBookmarksDate`: Bookmarks Last Changed (datetime)
- `meta.pro`: Pro (boolean)

### `raindrop_get_collection`

**Get Collection.** Returns one collection by ID with its title, bookmark count, cover, view, visibility, access level and parent. Get the ID from List Collections or List Child Collections. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Numeric collection ID from List Collections or List Child Collections. System collections: 0 = all bookmarks, -1 = Unsorted, -99 = Trash. |

Output fields:

- `result`: Success (boolean)
- `item`: Collection
- `item._id`: Collection ID (number)
- `item.title`: Title
- `item.description`: Description
- `item.slug`: Slug
- `item.color`: Color
- `item.view`: View
- `item.public`: Public (boolean)
- `item.expanded`: Expanded (boolean)
- `item.count`: Bookmark Count (number)
- `item.cover`: Cover URLs
- `item.parent`: Parent Collection
- `item.parent.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.access`: Your Access
- `item.access.for`: User ID (number)
- `item.access.level`: Access Level (number)
- `item.access.root`: Root Collection (boolean)
- `item.access.draggable`: Draggable (boolean)
- `item.author`: You Are the Author (boolean)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.lastAction`: Last Activity (datetime)

### `raindrop_list_child_collections`

**List Child Collections.** Returns every nested collection (one that has a parent), each with its ID, title, bookmark count and parent.$id. Use List Collections for root collections; this action does not include them. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Collections
- `items[]._id`: Collection ID (number)
- `items[].title`: Title
- `items[].description`: Description
- `items[].slug`: Slug
- `items[].color`: Color
- `items[].view`: View
- `items[].public`: Public (boolean)
- `items[].expanded`: Expanded (boolean)
- `items[].count`: Bookmark Count (number)
- `items[].cover`: Cover URLs
- `items[].parent`: Parent Collection
- `items[].parent.$id`: ID (number)
- `items[].user`: Owner
- `items[].user.$id`: ID (number)
- `items[].creatorRef`: Created By
- `items[].creatorRef._id`: User ID (number)
- `items[].creatorRef.name`: Username
- `items[].creatorRef.email`: Email (email)
- `items[].access`: Your Access
- `items[].access.for`: User ID (number)
- `items[].access.level`: Access Level (number)
- `items[].access.root`: Root Collection (boolean)
- `items[].access.draggable`: Draggable (boolean)
- `items[].author`: You Are the Author (boolean)
- `items[].created`: Created (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].lastAction`: Last Activity (datetime)
- `count`: Total Count (number)

### `raindrop_list_collections`

**List Collections.** Returns every root (top-level) collection with its ID, title, bookmark count, sort position and settings. Use List Child Collections for nested collections; together they give every collection ID other actions take. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Collections
- `items[]._id`: Collection ID (number)
- `items[].title`: Title
- `items[].description`: Description
- `items[].slug`: Slug
- `items[].view`: View
- `items[].public`: Public (boolean)
- `items[].expanded`: Expanded (boolean)
- `items[].count`: Bookmark Count (number)
- `items[].cover`: Cover URLs
- `items[].parent`: Parent Collection
- `items[].parent.$id`: ID (number)
- `items[].user`: Owner
- `items[].user.$id`: ID (number)
- `items[].creatorRef`: Created By
- `items[].creatorRef._id`: User ID (number)
- `items[].creatorRef.name`: Username
- `items[].creatorRef.email`: Email (email)
- `items[].access`: Your Access
- `items[].access.for`: User ID (number)
- `items[].access.level`: Access Level (number)
- `items[].access.root`: Root Collection (boolean)
- `items[].access.draggable`: Draggable (boolean)
- `items[].author`: You Are the Author (boolean)
- `items[].created`: Created (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].lastAction`: Last Activity (datetime)
- `count`: Total Count (number)

### `raindrop_list_featured_covers`

**List Featured Covers.** Returns the featured cover icon sets, each with its icon image URLs. Pass a returned URL as a cover to Create Collection or Update Collection. Use Search Covers to find icons by keyword. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)
- `items`: Icon Sets
- `items[].title`: Title
- `items[].icons`: Icons
- `items[].icons[].png`: PNG (image)
- `items[].link`: Author URL (url)

### `raindrop_merge_collections`

**Merge Collections.** Moves the bookmarks of the listed collections into a target collection and removes the merged collections. Get all IDs from List Collections or List Child Collections. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `to` | string | yes |  | Target Collection ID. ID of the collection to merge into, from List Collections or List Child Collections. |
| `ids` | array | yes |  | Collection IDs. IDs of the collections to merge into the target, e.g. ["123", "456"]. |

Output fields:

- `result`: Success (boolean)
- `modified`: Collections Changed (number)
- `ids`: Collection IDs

### `raindrop_search_covers`

**Search Covers.** Searches the cover icon library by keyword and returns icon image URLs grouped by source. Pass a returned URL as a cover to Create Collection or Update Collection. Use List Featured Covers to browse without a keyword. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Search Text. Keyword to search for, e.g. "pokemon". |

Output fields:

- `result`: Success (boolean)
- `items`: Icon Sets
- `items[].title`: Title
- `items[].icons`: Icons
- `items[].icons[].png`: PNG (image)

### `raindrop_sort_collections`

**Sort Collections.** Reorders all of the user's collections at once: alphabetically ascending or descending, or by bookmark count descending. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sort` | string | yes |  | Sort By. Order to apply to all collections. One of `"title"`, `"-title"`, `"-count"`. |

Output fields:

- `result`: Success (boolean)

### `raindrop_update_collection`

**Update Collection.** Changes only the fields you set on an existing collection: title, parent, visibility, view, cover or expanded state. Get the collection ID from List Collections or List Child Collections. To upload a cover image file use Upload Collection Cover instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Numeric collection ID from List Collections or List Child Collections. System collections: 0 = all bookmarks, -1 = Unsorted, -99 = Trash. |
| `title` | string | no |  | Title. New name of the collection. |
| `parentId` | string | no |  | Parent Collection ID. ID of the new parent collection, from List Collections or List Child Collections. |
| `public` | string | no |  | Public. Make the collection and its bookmarks accessible without authentication. One of `"true"`, `"false"`. |
| `view` | string | no |  | View. How bookmarks in the collection are displayed. One of `"list"`, `"simple"`, `"grid"`, `"masonry"`. |
| `cover` | array | no |  | Cover URLs. Cover image URLs, e.g. one from Search Covers or List Featured Covers. Replaces the current cover. |
| `clearCover` | string | no |  | Clear Cover. Yes removes the current cover. Cannot be combined with Cover URLs. One of `"true"`, `"false"`. |
| `moveToRoot` | string | no |  | Move to Root. Yes makes the collection a root collection. Cannot be combined with Parent Collection ID. One of `"true"`, `"false"`. |
| `expanded` | string | no |  | Expanded. Show the collection's sub-collections expanded. One of `"true"`, `"false"`. |

Output fields:

- `result`: Success (boolean)
- `item`: Collection
- `item._id`: Collection ID (number)
- `item.title`: Title
- `item.description`: Description
- `item.slug`: Slug
- `item.color`: Color
- `item.view`: View
- `item.public`: Public (boolean)
- `item.expanded`: Expanded (boolean)
- `item.count`: Bookmark Count (number)
- `item.cover`: Cover URLs
- `item.parent`: Parent Collection
- `item.parent.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.access`: Your Access
- `item.access.for`: User ID (number)
- `item.access.level`: Access Level (number)
- `item.access.root`: Root Collection (boolean)
- `item.access.draggable`: Draggable (boolean)
- `item.author`: You Are the Author (boolean)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.lastAction`: Last Activity (datetime)

### `raindrop_upload_collection_cover`

**Upload Collection Cover.** Uploads a PNG, GIF or JPEG file and sets it as the cover of a collection, replacing the current one. Get the collection ID from List Collections or List Child Collections. To set a cover from a URL use Update Collection instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. Numeric collection ID from List Collections or List Child Collections. System collections: 0 = all bookmarks, -1 = Unsorted, -99 = Trash. |
| `cover` | file | yes |  | Cover Image. PNG, GIF or JPEG image file. Files are not supported; an action that needs one fails. |

Output fields:

- `result`: Success (boolean)
- `item`: Collection
- `item._id`: Collection ID (number)
- `item.title`: Title
- `item.description`: Description
- `item.slug`: Slug
- `item.color`: Color
- `item.view`: View
- `item.public`: Public (boolean)
- `item.expanded`: Expanded (boolean)
- `item.count`: Bookmark Count (number)
- `item.cover`: Cover URLs
- `item.parent`: Parent Collection
- `item.parent.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.access`: Your Access
- `item.access.for`: User ID (number)
- `item.access.level`: Access Level (number)
- `item.access.root`: Root Collection (boolean)
- `item.access.draggable`: Draggable (boolean)
- `item.author`: You Are the Author (boolean)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.lastAction`: Last Activity (datetime)

### `raindrop_add_highlight`

**Add Highlight.** Adds one highlight (a quoted passage) to a bookmark, with an optional color (yellow by default). Not idempotent: each call adds another highlight, even with the same text. The new highlight ID is in the returned bookmark's highlights list; use Update Highlight to change an existing one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. Numeric bookmark ID, e.g. "123456789". Use List Bookmarks or Create Bookmark to get it. |
| `text` | string | yes |  | Text. The highlighted passage, e.g. "Some quote". |
| `color` | string | no |  | Color. Highlight color. Defaults to yellow. One of `"yellow"`, `"blue"`, `"brown"`, `"cyan"`, `"gray"`, `"green"`, `"indigo"`, `"orange"`, `"pink"`, `"purple"`, `"red"`, `"teal"`. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.media`: Media
- `item.highlights`: Highlights
- `item.highlights[]._id`: Highlight ID
- `item.highlights[].text`: Highlighted Text
- `item.highlights[].note`: Note
- `item.highlights[].color`: Color
- `item.highlights[].created`: Created (datetime)
- `item.highlights[].lastUpdate`: Last Updated (datetime)
- `item.highlights[].creatorRef`: Created By (User ID) (number)

### `raindrop_delete_highlight`

**Delete Highlight.** Permanently removes one highlight from a bookmark; the bookmark itself stays. Needs the bookmark ID and the highlight ID, both from List Highlights (raindropRef and _id). Repeating the call leaves the bookmark unchanged. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. ID of the bookmark the highlight is on: raindropRef from List Highlights. |
| `highlightId` | string | yes |  | Highlight ID. Highlight _id from List Highlights, e.g. "62388e9e48b63606f41e44a6". |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.media`: Media
- `item.highlights`: Highlights

### `raindrop_list_highlights`

**List Highlights.** Lists highlights with their text, color, tags and the bookmark they belong to (raindropRef), newest first, one page at a time. Set Collection ID (from List Collections) to limit to one collection; leave it empty for all. Returns the highlight IDs Update Highlight and Delete Highlight need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections to list highlights of. Leave empty for highlights in all collections. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |
| `perpage` | number | no |  | Per Page. Highlights per page, 1 to 50. Defaults to 25. |

Output fields:

- `result`: Success (boolean)
- `items`: Highlights
- `items[]._id`: Highlight ID
- `items[].text`: Highlighted Text
- `items[].note`: Note
- `items[].color`: Color
- `items[].created`: Created (datetime)
- `items[].raindropRef`: Bookmark ID (number)
- `items[].title`: Bookmark Title
- `items[].link`: Bookmark URL (url)
- `items[].tags`: Bookmark Tags
- `count`: Total Count (number)

### `raindrop_update_highlight`

**Update Highlight.** Changes the text and/or color of one existing highlight; fields left empty stay as they are. Needs the bookmark ID and the highlight ID, both from List Highlights (raindropRef and _id). Use Add Highlight for a new one and Delete Highlight to remove one. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `raindropId` | string | yes |  | Bookmark ID. ID of the bookmark the highlight is on: raindropRef from List Highlights. |
| `highlightId` | string | yes |  | Highlight ID. Highlight _id from List Highlights, e.g. "62388e9e48b63606f41e44a6". |
| `text` | string | no |  | Text. New highlighted passage. |
| `color` | string | no |  | Color. New highlight color. One of `"yellow"`, `"blue"`, `"brown"`, `"cyan"`, `"gray"`, `"green"`, `"indigo"`, `"orange"`, `"pink"`, `"purple"`, `"red"`, `"teal"`. |

Output fields:

- `result`: Success (boolean)
- `item`: Bookmark
- `item._id`: Bookmark ID (number)
- `item.title`: Title
- `item.link`: URL (url)
- `item.domain`: Domain
- `item.excerpt`: Excerpt
- `item.note`: Note
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.tags`: Tags
- `item.removed`: In Trash (boolean)
- `item.collectionId`: Collection ID (number)
- `item.collection`: Collection
- `item.collection.$id`: ID (number)
- `item.user`: Owner
- `item.user.$id`: ID (number)
- `item.creatorRef`: Created By
- `item.creatorRef._id`: User ID (number)
- `item.creatorRef.name`: Username
- `item.creatorRef.email`: Email (email)
- `item.creatorRef.avatar`: Avatar (image)
- `item.created`: Created (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.media`: Media
- `item.highlights`: Highlights
- `item.highlights[]._id`: Highlight ID
- `item.highlights[].text`: Highlighted Text
- `item.highlights[].note`: Note
- `item.highlights[].color`: Color
- `item.highlights[].created`: Created (datetime)
- `item.highlights[].lastUpdate`: Last Updated (datetime)
- `item.highlights[].creatorRef`: Created By (User ID) (number)

### `raindrop_check_urls_exist`

**Check URLs Exist.** Checks which of the given URLs are already saved in Raindrop.io and returns the IDs of the matching bookmarks (empty when none are saved). Call it before Create Bookmark to avoid duplicates. Requires at least one URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `urls` | array | yes |  | URLs. URLs to look up, e.g. ["https://example.com/a", "https://example.com/b"]. |

Output fields:

- `result`: Any Exist (boolean)
- `ids`: Existing Bookmark IDs
- `id`: First Existing Bookmark ID (number)
- `duplicates`: Duplicates
- `duplicates[]._id`: Bookmark ID (number)
- `duplicates[].link`: URL (url)

### `raindrop_parse_import_file`

**Parse Import File.** Converts an HTML bookmarks file (Netscape browser export, Pocket or Instapaper format) into a JSON tree of folders and bookmarks. Nothing is saved: create the bookmarks afterwards with Create Bookmark. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Bookmarks File. HTML bookmarks file in Netscape, Pocket or Instapaper export format. Files are not supported; an action that needs one fails. |

Output fields:

- `result`: Success (boolean)
- `items`: Folders
- `items[].title`: Title
- `items[].created`: Created (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].folders`: Subfolders
- `items[].bookmarks`: Bookmarks
- `items[].bookmarks[].title`: Title
- `items[].bookmarks[].link`: URL (url)
- `items[].bookmarks[].excerpt`: Excerpt
- `items[].bookmarks[].note`: Note
- `items[].bookmarks[].tags`: Tags
- `items[].bookmarks[].cover`: Cover (image)
- `items[].bookmarks[].important`: Favorite (boolean)
- `items[].bookmarks[].media`: Media
- `items[].bookmarks[].highlights`: Highlights
- `items[].bookmarks[].created`: Created (datetime)
- `items[].bookmarks[].lastUpdate`: Last Updated (datetime)
- `count`: Totals
- `count.bookmarks`: Bookmarks (number)
- `count.duplicates`: Duplicates (number)
- `count.folders`: Folders (number)
- `count.tags`: Tags (number)
- `count.highlights`: Highlights (number)

### `raindrop_parse_url`

**Parse URL.** Fetches a URL and returns what Raindrop.io would parse from it (title, excerpt, cover media, type, canonical link) without saving anything. Use it to preview a page before Create Bookmark; use Check URLs Exist to see whether a URL is already saved. Fails when the URL is unreachable or invalid. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The URL to parse, e.g. "https://example.com/article". |

Output fields:

- `result`: Success (boolean)
- `item`: Page
- `item.title`: Title
- `item.excerpt`: Excerpt
- `item.type`: Type
- `item.cover`: Cover (image)
- `item.media`: Media
- `item.meta`: Metadata
- `item.meta.tags`: Tags

### `raindrop_accept_invitation`

**Accept Invitation.** Joins a collection another user shared with you, using the secret token from the invitation email sent by Share Collection. Fails if the token is wrong or expired, or if you already own the collection. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the collection you were invited to, from the invitation email. |
| `token` | string | yes |  | Invitation Token. Secret token from the invitation email link. |

Output fields:

- `result`: Result (boolean)
- `role`: Role

### `raindrop_list_collaborators`

**List Collaborators.** Lists the collaborators of a shared collection (ID from List Collections) with their user ID, name, email and role. Use it to get the User ID that Update Collaborator and Remove Collaborator take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the shared collection, from List Collections. |

Output fields:

- `result`: Success (boolean)
- `items`: Collaborators
- `items[]._id`: User ID (number)
- `items[].fullName`: Full Name
- `items[].name`: Username
- `items[].email`: Email (email)
- `items[].avatar`: Avatar (image)
- `items[].emailConfirmed`: Email Confirmed (boolean)
- `items[].pro`: Pro (boolean)
- `items[].registered`: Registered (datetime)
- `items[].lastAction`: Last Activity (datetime)
- `items[].lastUpdate`: Last Updated (datetime)
- `items[].role`: Role
- `items[].level`: Access Level (number)
- `items[].me`: Is You (boolean)
- `items[].config`: Settings
- `items[].config.raindrops_hide`: Hidden Bookmark Elements
- `items[].config.nested_view_legacy`: Legacy Nested View (boolean)

### `raindrop_remove_collaborator`

**Remove Collaborator.** Removes one collaborator from a shared collection; they lose access until invited again with Share Collection. Collection ID comes from List Collections, User ID from List Collaborators. To remove everyone at once use Unshare Collection. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the shared collection, from List Collections. |
| `userId` | string | yes |  | User ID. Collaborator user ID, from List Collaborators. |

Output fields:

- `result`: Success (boolean)

### `raindrop_share_collection`

**Share Collection.** Sends invitation emails to join a collection (ID from List Collections) as a member (can edit and invite others) or viewer (read-only). Takes 1 to 10 emails per call. Not idempotent: each call sends the invitations again; use List Collaborators to see who already joined. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the collection to share, from List Collections. |
| `emails` | array | yes |  | Emails. Email addresses to invite, 1 to 10 per call, e.g. ["someone@example.com"]. |
| `role` | string | yes |  | Role. Access level: "member" can edit and invite more people, "viewer" is read-only. One of `"member"`, `"viewer"`. |

Output fields:

- `result`: Success (boolean)
- `token`: Invitation Token
- `link`: Invitation Link (url)

### `raindrop_unshare_collection`

**Unshare Collection.** For a collection you own, unshares it and removes every collaborator; for a collection shared with you, removes you from it. Collection ID comes from List Collections. To remove a single person use Remove Collaborator. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the shared collection, from List Collections. |

Output fields:

- `result`: Success (boolean)

### `raindrop_update_collaborator`

**Update Collaborator.** Sets a collaborator's role on a shared collection to member (can edit and invite) or viewer (read-only). Collection ID comes from List Collections, User ID from List Collaborators. Use Remove Collaborator to take access away instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | yes |  | Collection ID. ID of the shared collection, from List Collections. |
| `userId` | string | yes |  | User ID. Collaborator user ID, from List Collaborators. |
| `role` | string | yes |  | Role. New access level: "member" can edit and invite more people, "viewer" is read-only. One of `"member"`, `"viewer"`. |

Output fields:

- `result`: Success (boolean)

### `raindrop_delete_tags`

**Delete Tags.** Removes the given tags from all bookmarks that carry them, everywhere or only within one collection; the bookmarks themselves stay. Tag names come from List Tags. Cannot be undone, but repeating the call changes nothing more. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tags` | array | yes |  | Tags. Tag names to remove, exactly as returned by List Tags, e.g. ["old", "temp"]. |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections to limit the removal to. Leave empty to remove from all collections. |

Output fields:

- `result`: Success (boolean)

### `raindrop_get_filters`

**Get Filters.** Returns bookmark counts for a collection (or all bookmarks): per tag, per type (article, image, video, ...), favourites, untagged, broken links and duplicates, optionally narrowed by a search query. Use List Tags when only tag names are needed. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections. Defaults to 0 (all bookmarks). |
| `tagsSort` | string | no |  | Sort Tags By. Order of the tags list. Defaults to count. One of `"-count"`, `"_id"`. |
| `search` | string | no |  | Search. Raindrop search query to count only matching bookmarks, e.g. "#reading" or "apple". |

Output fields:

- `result`: Success (boolean)
- `collectionId`: Collection ID (number)
- `total`: All Bookmarks
- `total.count`: Count (number)
- `notag`: Untagged
- `notag.count`: Count (number)
- `note`: With Notes
- `note.count`: Count (number)
- `tags`: Tags
- `tags[]._id`: Tag
- `tags[].count`: Bookmark Count (number)
- `types`: Types
- `types[]._id`: Type
- `types[].count`: Bookmark Count (number)
- `domains`: Domains
- `domains[]._id`: Domain
- `domains[].count`: Bookmark Count (number)
- `created`: Created by Month
- `created[]._id`: Month
- `created[].count`: Bookmark Count (number)

### `raindrop_list_tags`

**List Tags.** Lists every tag name (_id) with its bookmark count, across all collections or within one. Use it to find exact tag names before Rename Tag, Merge Tags or Delete Tags; use Get Filters for tag counts alongside type, favourite and broken-link counts. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections to list tags of. Leave empty for tags in all collections. |

Output fields:

- `result`: Success (boolean)
- `items`: Tags
- `items[]._id`: Tag
- `items[].count`: Bookmark Count (number)

### `raindrop_merge_tags`

**Merge Tags.** Replaces each of the given tags with one target tag on every bookmark that has them, everywhere or only within one collection. Tag names come from List Tags. To rename a single tag, use Rename Tag. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tags` | array | yes |  | Tags. Tag names to merge, exactly as returned by List Tags, e.g. ["js", "javascript"]. |
| `newName` | string | yes |  | Merged Tag Name. Name of the tag they are merged into. Can be one of the listed tags or a new name. |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections to limit the merge to. Leave empty to merge in all collections. |

Output fields:

- `result`: Success (boolean)

### `raindrop_rename_tag`

**Rename Tag.** Renames one tag on all bookmarks that carry it, everywhere or only within one collection. Tag names come from List Tags. To fold several tags into one, use Merge Tags. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tag` | string | yes |  | Tag. Current tag name, exactly as returned by List Tags. |
| `newName` | string | yes |  | New Name. New tag name. |
| `collectionId` | string | no |  | Collection ID. Collection ID from List Collections to limit the rename to. Leave empty to rename in all collections. |

Output fields:

- `result`: Success (boolean)

### `raindrop_get_current_user`

**Get Current User.** Returns the connected Raindrop.io account: name, email, Pro status, storage usage, settings (config) and the sidebar collection groups. Read it before Update User, whose groups input replaces the whole list. Use Get User by Name for someone else's public profile. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `result`: Success (boolean)
- `user`: User
- `user._id`: User ID (number)
- `user.fullName`: Full Name
- `user.name`: Username
- `user.email`: Email (email)
- `user.avatar`: Avatar (image)
- `user.emailConfirmed`: Email Confirmed (boolean)
- `user.pro`: Pro (boolean)
- `user.registered`: Registered (datetime)
- `user.lastAction`: Last Activity (datetime)
- `user.lastUpdate`: Last Updated (datetime)
- `user.provider`: Sign-in Provider
- `user.lastVisit`: Last Visit (datetime)
- `user.tfa`: Two-Factor Auth
- `user.tfa.enabled`: Enabled (boolean)
- `user.google`: Google Sign-in
- `user.google.enabled`: Enabled (boolean)
- `user.files`: File Storage
- `user.files.used`: Used (filesize)
- `user.files.size`: Quota (filesize)
- `user.files.lastCheckPoint`: Quota Period Start (datetime)
- `user.groups`: Collection Groups
- `user.groups[].title`: Title
- `user.groups[].hidden`: Hidden (boolean)
- `user.groups[].collections`: Collection IDs
- `user.config`: Settings
- `user.config.raindrops_hide`: Hidden Bookmark Elements
- `user.config.nested_view_legacy`: Legacy Nested View (boolean)
- `user.config.default_collection_view`: Default Collection View
- `user.config.raindrops_buttons`: Bookmark Buttons
- `user.config.raindrops_search_by_score`: Search by Relevance (boolean)
- `user.config.raindrops_search_incollection`: Search in Current Collection (boolean)
- `user.config.raindrops_sort`: Bookmark Sort Order
- `user.config.broken_level`: Broken Link Check Level
- `user.config.font_size`: Font Size (number)
- `user.config.font_color`: Font Color
- `user.config.add_default_collection`: Default Collection for New Bookmarks (number)
- `user.config.acknowledge`: Acknowledged Notices
- `user.config.ai_suggestions`: AI Suggestions (boolean)
- `user.config.ai_assistant`: AI Assistant (boolean)

### `raindrop_get_user_by_name`

**Get User by Name.** Returns the public profile (ID, full name, Pro status, registration date) of any Raindrop.io user by username. Use Get Current User for the connected account's own details. Fails with 404 when the username does not exist. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Username. The Raindrop.io username, as shown in the user's public profile URL. |

Output fields:

- `result`: Success (boolean)
- `user`: User
- `user._id`: User ID (number)
- `user.fullName`: Full Name
- `user.name`: Username
- `user.email`: Email (email)
- `user.avatar`: Avatar (image)
- `user.emailConfirmed`: Email Confirmed (boolean)
- `user.pro`: Pro (boolean)
- `user.registered`: Registered (datetime)
- `user.lastAction`: Last Activity (datetime)
- `user.lastUpdate`: Last Updated (datetime)
- `user.config`: Settings
- `user.config.raindrops_hide`: Hidden Bookmark Elements
- `user.config.nested_view_legacy`: Legacy Nested View (boolean)

### `raindrop_update_user`

**Update User.** Changes the connected account's full name, email, settings (config) or sidebar collection groups; only the inputs you set are sent. Groups replaces the whole list, so read the current groups with Get Current User first and send the full edited list; there is no revision check, so a concurrent edit can be overwritten. Password changes are not supported. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fullName` | string | no |  | Full Name. New display name. |
| `email` | string | no |  | Email. New account email address. |
| `config` | JSON | no |  | Settings. Settings keys to change, e.g. {"raindrops_sort": "-created", "raindrops_view": "grid", "lang": "en_US"}. Keys as returned in "config" by Get Current User. |
| `groups` | JSON | no |  | Collection Groups. Full list of sidebar groups, replacing the current one, e.g. [{"title": "My Collections", "hidden": false, "sort": 0, "collections": [8364483, 8364403]}]. Collection IDs from List Collections. |

Output fields:

- `result`: Success (boolean)
- `user`: User
- `user._id`: User ID (number)
- `user.fullName`: Full Name
- `user.name`: Username
- `user.email`: Email (email)
- `user.avatar`: Avatar (image)
- `user.emailConfirmed`: Email Confirmed (boolean)
- `user.pro`: Pro (boolean)
- `user.registered`: Registered (datetime)
- `user.lastAction`: Last Activity (datetime)
- `user.lastUpdate`: Last Updated (datetime)
- `user.provider`: Sign-in Provider
- `user.lastVisit`: Last Visit (datetime)
- `user.tfa`: Two-Factor Auth
- `user.tfa.enabled`: Enabled (boolean)
- `user.google`: Google Sign-in
- `user.google.enabled`: Enabled (boolean)
- `user.files`: File Storage
- `user.files.used`: Used (filesize)
- `user.files.size`: Quota (filesize)
- `user.files.lastCheckPoint`: Quota Period Start (datetime)
- `user.groups`: Collection Groups
- `user.groups[].title`: Title
- `user.groups[].hidden`: Hidden (boolean)
- `user.groups[].collections`: Collection IDs
- `user.config`: Settings
- `user.config.raindrops_hide`: Hidden Bookmark Elements
- `user.config.nested_view_legacy`: Legacy Nested View (boolean)
- `user.config.default_collection_view`: Default Collection View
- `user.config.raindrops_buttons`: Bookmark Buttons
- `user.config.raindrops_search_by_score`: Search by Relevance (boolean)
- `user.config.raindrops_search_incollection`: Search in Current Collection (boolean)
- `user.config.raindrops_sort`: Bookmark Sort Order
- `user.config.broken_level`: Broken Link Check Level
- `user.config.font_size`: Font Size (number)
- `user.config.font_color`: Font Color
- `user.config.add_default_collection`: Default Collection for New Bookmarks (number)
- `user.config.acknowledge`: Acknowledged Notices
- `user.config.ai_suggestions`: AI Suggestions (boolean)
- `user.config.ai_assistant`: AI Assistant (boolean)
- `item`: Updated User
- `item._id`: User ID (number)
- `item.fullName`: Full Name
- `item.name`: Username
- `item.email`: Email (email)
- `item.avatar`: Avatar (image)
- `item.emailConfirmed`: Email Confirmed (boolean)
- `item.pro`: Pro (boolean)
- `item.registered`: Registered (datetime)
- `item.lastAction`: Last Activity (datetime)
- `item.lastUpdate`: Last Updated (datetime)
- `item.provider`: Sign-in Provider
- `item.lastVisit`: Last Visit (datetime)
- `item.tfa`: Two-Factor Auth
- `item.tfa.enabled`: Enabled (boolean)
- `item.google`: Google Sign-in
- `item.google.enabled`: Enabled (boolean)
- `item.files`: File Storage
- `item.files.used`: Used (filesize)
- `item.files.size`: Quota (filesize)
- `item.files.lastCheckPoint`: Quota Period Start (datetime)
- `item.groups`: Collection Groups
- `item.groups[].title`: Title
- `item.groups[].hidden`: Hidden (boolean)
- `item.groups[].collections`: Collection IDs
- `item.config`: Settings
- `item.config.raindrops_hide`: Hidden Bookmark Elements
- `item.config.nested_view_legacy`: Legacy Nested View (boolean)
- `item.config.default_collection_view`: Default Collection View
- `item.config.raindrops_buttons`: Bookmark Buttons
- `item.config.raindrops_search_by_score`: Search by Relevance (boolean)
- `item.config.raindrops_search_incollection`: Search in Current Collection (boolean)
- `item.config.raindrops_sort`: Bookmark Sort Order
- `item.config.broken_level`: Broken Link Check Level
- `item.config.font_size`: Font Size (number)
- `item.config.font_color`: Font Color
- `item.config.add_default_collection`: Default Collection for New Bookmarks (number)
- `item.config.acknowledge`: Acknowledged Notices
- `item.config.ai_suggestions`: AI Suggestions (boolean)
- `item.config.ai_assistant`: AI Assistant (boolean)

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
