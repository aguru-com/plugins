# Mem

Capture and organize your thoughts using Mem.ai

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-mem'
```

Categories: PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Create an API key in Mem under **Settings → API** and paste it here.

## Actions

### `create_mem`

**Create Mem.** Sends raw content (HTML, emails, transcripts, or plain notes) to Mem's asynchronous "mem-it" endpoint, which processes and files it into the knowledge base; optionally accepts processing instructions, background context and a timestamp. Returns only request_id because processing is asynchronous; the resulting note appears in Mem a few seconds later and cannot be read from this step output. Use to capture unstructured material and let Mem decide how to organize it; use Create Note to write a specific note. Not idempotent: each call ingests the content again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `input` | string | yes |  | Input. Raw content to remember, such as HTML, an email, a transcript or a simple note. |
| `instructions` | string | no |  | Instructions. Optional guidance on how Mem should process or remember this content. |
| `context` | string | no |  | Context. Additional background that relates this content to your existing knowledge. |
| `timestamp` | ISO date-time string | no |  | Timestamp. When the content was captured. Defaults to now. |

Output fields:

- `request_id`: Request ID (the note appears in Mem a few seconds later)

### `create_note`

**Create Note.** Creates a Markdown note in Mem; the first line of content becomes the title. Optionally links it to existing collections given by ID (UUID) or exact title (case-insensitive); titles that match no collection are ignored and no collection is created. Use List Collections or Search Collections to find collection IDs. Not idempotent: each call creates a new note, and a reused Note ID fails with 409. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `content` | string | yes |  | Content. Markdown content (up to 200,000 characters). The first line becomes the note title. |
| `id` | string | no |  | Note ID. Optional UUID for the new note. Mem returns a 409 conflict if a note with this ID already exists. |
| `add_to_collections` | array | no |  | Add to Collections. Existing collection IDs or exact collection titles. Titles that match no collection are ignored; collections are not created. |
| `created_at` | ISO date-time string | no |  | Created At. Optional creation timestamp for the note. Defaults to now. |

Output fields:

- `id`: Note ID
- `title`: Title
- `content`: Content
- `version`: Version (number)
- `collection_ids`: Collection IDs
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `trashed_at`: Trashed At (datetime)

### `get_note`

**Get Note.** Reads one Mem note by ID and returns its full Markdown content, title, current version, collection IDs, timestamps, attachment metadata and trashed_at (set when the note is in trash). Use before Update Note to get the current version, or after List/Search Notes to read a note in full. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the note to read. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `id`: Note ID
- `title`: Title
- `content`: Content
- `version`: Version (number)
- `collection_ids`: Collection IDs
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `trashed_at`: Trashed At (datetime)
- `attachment_metadata`: Attachments
- `attachment_metadata[].attachment_id`: Attachment ID
- `attachment_metadata[].attachment_kind`: Kind
- `attachment_metadata[].summary`: Summary
- `attachment_metadata[].ocr_text`: OCR Text

### `list_notes`

**List Notes.** Lists Mem notes ordered by created_at or updated_at with cursor pagination, optionally limited to one collection, a date range (inclusive) or notes containing tasks, open tasks, images or files (several contains filters are ORed). Returns results, total and next_page; pass next_page back as Page Cursor to get the next page. Use for chronological browsing; use Search Notes for relevance-ranked text search. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | no |  | Collection. Only list notes in this collection. A value the product loads from the provider, such as an id; write the value itself. |
| `order_by` | string | no |  | Order By. Which timestamp to sort by. Defaults to Updated At. One of `"updated_at"`, `"created_at"`. |
| `created_after` | ISO date-time string | no |  | Created After. Only include items created at or after this time (inclusive). |
| `created_before` | ISO date-time string | no |  | Created Before. Only include items created at or before this time (inclusive). |
| `updated_after` | ISO date-time string | no |  | Updated After. Only include items updated at or after this time (inclusive). |
| `updated_before` | ISO date-time string | no |  | Updated Before. Only include items updated at or before this time (inclusive). |
| `contains_open_tasks` | string | no |  | Contains Open Tasks. Pick Yes to return only notes with open tasks. Leave empty to include all notes. One of `"yes"`. |
| `contains_tasks` | string | no |  | Contains Tasks. Pick Yes to return only notes with any tasks. Leave empty to include all notes. One of `"yes"`. |
| `contains_images` | string | no |  | Contains Images. Pick Yes to return only notes with images. Leave empty to include all notes. One of `"yes"`. |
| `contains_files` | string | no |  | Contains Files. Pick Yes to return only notes with files. Leave empty to include all notes. One of `"yes"`. |
| `include_note_content` | string | no |  | Include Note Content. Return the full Markdown content of each note. One of `"yes"`, `"no"`. |
| `limit` | number | no |  | Limit. Notes per page, 1 to 100. Defaults to 50. |
| `page` | string | no |  | Page Cursor. The next_page value from a previous call. |

Output fields:

- `results`: Notes
- `results[].id`: Note ID
- `results[].title`: Title
- `results[].snippet`: Snippet
- `results[].content`: Content
- `results[].collection_ids`: Collection IDs
- `results[].audio_recording_ids`: Audio Recording IDs
- `results[].created_at`: Created At (datetime)
- `results[].updated_at`: Updated At (datetime)
- `total`: Total (number)
- `next_page`: Next Page Cursor

### `search_notes`

**Search Notes.** Runs a relevance-ranked free-text search over Mem notes, optionally filtered by collection IDs, date range (inclusive) and contains filters (ORed). Results come from a bounded snapshot of at most 100 matches; for later pages pass the returned snapshot_id with a higher offset. Returns results, total, offset, limit, has_next_page and snapshot_id. Use List Notes instead for chronological listing. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. Free-text search query. |
| `collection_ids` | array | no |  | Collection IDs. Only return notes in any of these collections. |
| `created_after` | ISO date-time string | no |  | Created After. Only include items created at or after this time (inclusive). |
| `created_before` | ISO date-time string | no |  | Created Before. Only include items created at or before this time (inclusive). |
| `updated_after` | ISO date-time string | no |  | Updated After. Only include items updated at or after this time (inclusive). |
| `updated_before` | ISO date-time string | no |  | Updated Before. Only include items updated at or before this time (inclusive). |
| `contains_open_tasks` | string | no |  | Contains Open Tasks. Pick Yes to return only notes with open tasks. Leave empty to include all notes. One of `"yes"`. |
| `contains_tasks` | string | no |  | Contains Tasks. Pick Yes to return only notes with any tasks. Leave empty to include all notes. One of `"yes"`. |
| `contains_images` | string | no |  | Contains Images. Pick Yes to return only notes with images. Leave empty to include all notes. One of `"yes"`. |
| `contains_files` | string | no |  | Contains Files. Pick Yes to return only notes with files. Leave empty to include all notes. One of `"yes"`. |
| `include_note_content` | string | no |  | Include Note Content. Return the full Markdown content of each note. One of `"yes"`, `"no"`. |
| `limit` | number | no |  | Limit. Results per page, 1 to 50. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip (zero-based). Requires Snapshot ID when above 0. |
| `snapshot_id` | string | no |  | Snapshot ID. The snapshot_id from a previous search, for later pages. |

Output fields:

- `results`: Notes
- `results[].id`: Note ID
- `results[].title`: Title
- `results[].snippet`: Snippet
- `results[].content`: Content
- `results[].collection_ids`: Collection IDs
- `results[].audio_recording_ids`: Audio Recording IDs
- `results[].created_at`: Created At (datetime)
- `results[].updated_at`: Updated At (datetime)
- `total`: Total (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `has_next_page`: Has Next Page (boolean)
- `snapshot_id`: Snapshot ID

### `find_related_notes`

**Find Related Notes.** Finds Mem notes semantically related to the current content of a source note (by note ID), ranked by score. Works on newly created or updated notes. Returns up to 20 results with title, snippet, preview, score and collections. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the source note. Find it with List Notes or Search Notes, or map it from a previous step. |
| `limit` | number | no |  | Limit. Maximum related notes to return, 1 to 20. Defaults to 10. |

Output fields:

- `results`: Related Notes
- `results[].id`: Note ID
- `results[].title`: Title
- `results[].snippet`: Snippet
- `results[].preview`: Preview
- `results[].score`: Score (number)
- `results[].collection_ids`: Collection IDs
- `results[].collections`: Collections
- `results[].collections[].id`: Collection ID
- `results[].collections[].title`: Title
- `results[].created_at`: Created At (datetime)
- `results[].updated_at`: Updated At (datetime)
- `total`: Total (number)

### `update_note`

**Update Note.** Replaces the entire Markdown body of a Mem note (not a partial patch); the first line becomes the title. Mem requires the note's current version: pass it from Get Note to guard against overwriting concurrent edits, or leave it empty to fetch the current version first. A stale version is rejected. Trashed notes cannot be updated. Repeating the same content leaves the note unchanged apart from its version and updated_at. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the note to update. Find it with List Notes or Search Notes, or map it from a previous step. |
| `content` | string | yes |  | Content. The complete new Markdown body. It replaces the existing content. |
| `version` | number | no |  | Version. Current note version from Get Note. Leave empty to fetch it automatically. |
| `updated_at` | ISO date-time string | no |  | Updated At. Optional last-updated timestamp. Defaults to now. |

Output fields:

- `id`: Note ID
- `title`: Title
- `content`: Content
- `version`: Version (number)
- `collection_ids`: Collection IDs
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `trashed_at`: Trashed At (datetime)

### `set_note_created_at`

**Set Note Created At.** Sets the visible creation timestamp of a Mem note without changing its content. The time must not be in the future and can only move the date earlier than when the note was really created. Trashed notes must be restored first. Idempotent: repeating with the same timestamp leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the note to backdate. Find it with List Notes or Search Notes, or map it from a previous step. |
| `created_at` | ISO date-time string | yes |  | Created At. New creation time. Must be in the past and earlier than the original creation time. |

Output fields:

- `id`: Note ID
- `title`: Title
- `content`: Content
- `version`: Version (number)
- `collection_ids`: Collection IDs
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `trashed_at`: Trashed At (datetime)

### `trash_note`

**Trash Note.** Moves a Mem note to the trash (recoverable with Restore Note); Get Note then shows trashed_at. Prefer this over Delete Note when the removal may need to be undone. Trashed notes cannot be updated until restored with Restore Note. Idempotent: trashing a note that is already in the trash succeeds and leaves it trashed. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the note to move to the trash. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `restore_note`

**Restore Note.** Restores a Mem note from the trash by ID; Get Note then shows trashed_at as null and the note can be updated again. Use after Trash Note to undo the removal. Does not work for notes removed with Delete Note, which are permanent. Idempotent: restoring a note that is not in the trash succeeds and leaves it restored. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the trashed note to restore. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `delete_note`

**Delete Note.** Permanently deletes a single Mem note by ID; a hard-deleted note cannot be restored. Prefer Trash Note when the removal might need to be undone. Destructive and not idempotent: a repeat call with the same ID fails because the note no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. The ID of the note to delete permanently. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `create_collection`

**Create Collection.** Creates a Mem collection with a title and optional description and returns its ID. Use Add Note to Collection to put notes in it. Not idempotent: each call creates another collection, even with the same title. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Collection title (up to 1,000 characters). |
| `description` | string | no |  | Description. Optional collection description. |

Output fields:

- `id`: Collection ID
- `title`: Title
- `description`: Description
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_collection`

**Get Collection.** Reads one Mem collection by ID and returns its title, description, note count and timestamps (metadata only, not its notes; use List Notes with a collection to get them). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | yes |  | Collection. The collection to read. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Collection ID
- `title`: Title
- `description`: Description
- `note_count`: Note Count (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `list_collections`

**List Collections.** Lists Mem collections ordered by created_at or updated_at with cursor pagination and optional inclusive date filters. Returns results (id, title, description, note_count, timestamps), total and next_page; pass next_page back as Page Cursor for more. Use to find collection IDs for other actions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order_by` | string | no |  | Order By. Which timestamp to sort by. Defaults to Updated At. One of `"updated_at"`, `"created_at"`. |
| `created_after` | ISO date-time string | no |  | Created After. Only include items created at or after this time (inclusive). |
| `created_before` | ISO date-time string | no |  | Created Before. Only include items created at or before this time (inclusive). |
| `updated_after` | ISO date-time string | no |  | Updated After. Only include items updated at or after this time (inclusive). |
| `updated_before` | ISO date-time string | no |  | Updated Before. Only include items updated at or before this time (inclusive). |
| `limit` | number | no |  | Limit. Collections per page, 1 to 100. Defaults to 50. |
| `page` | string | no |  | Page Cursor. The next_page value from a previous call. |

Output fields:

- `results`: Collections
- `results[].id`: Collection ID
- `results[].title`: Title
- `results[].description`: Description
- `results[].note_count`: Note Count (number)
- `results[].created_at`: Created At (datetime)
- `results[].updated_at`: Updated At (datetime)
- `total`: Total (number)
- `next_page`: Next Page Cursor

### `search_collections`

**Search Collections.** Runs a relevance-ranked text search over Mem collections, optionally with inclusive date filters. Returns a bounded result set (results and total) without paging; use List Collections for full chronological paging. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Query. Free-text query. Leave empty to match all collections. |
| `created_after` | ISO date-time string | no |  | Created After. Only include items created at or after this time (inclusive). |
| `created_before` | ISO date-time string | no |  | Created Before. Only include items created at or before this time (inclusive). |
| `updated_after` | ISO date-time string | no |  | Updated After. Only include items updated at or after this time (inclusive). |
| `updated_before` | ISO date-time string | no |  | Updated Before. Only include items updated at or before this time (inclusive). |

Output fields:

- `results`: Collections
- `results[].id`: Collection ID
- `results[].title`: Title
- `results[].description`: Description
- `results[].note_count`: Note Count (number)
- `results[].created_at`: Created At (datetime)
- `results[].updated_at`: Updated At (datetime)
- `total`: Total (number)

### `update_collection`

**Update Collection.** Updates the title and/or description of a Mem collection; omitted fields stay unchanged. Idempotent: repeating with the same values leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | yes |  | Collection. The collection to update. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. New title. Leave empty to keep the current one. |
| `description` | string | no |  | Description. New description. Leave empty to keep the current one. |

Output fields:

- `id`: Collection ID
- `title`: Title
- `description`: Description
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `add_note_to_collection`

**Add Note to Collection.** Links an existing Mem note to an existing collection without changing either. Set semantics: adding a note that is already in the collection leaves the same membership. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | yes |  | Collection. The collection to add the note to. A value the product loads from the provider, such as an id; write the value itself. |
| `note_id` | string | yes |  | Note ID. The ID of the note to add. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `remove_note_from_collection`

**Remove Note from Collection.** Removes the link between a Mem note and a collection; neither the note nor the collection is deleted. Use Move Note to move it to another collection in one step. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | yes |  | Collection. The collection to remove the note from. A value the product loads from the provider, such as an id; write the value itself. |
| `note_id` | string | yes |  | Note ID. The ID of the note to remove. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `move_note`

**Move Note.** Moves a Mem note from a source collection to a target collection: adds it to the target, then removes it from the source. Note and collection content are unchanged. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `source_collection_id` | string | yes |  | Source Collection. The collection that currently contains the note. A value the product loads from the provider, such as an id; write the value itself. |
| `target_collection_id` | string | yes |  | Target Collection. The collection to move the note to. A value the product loads from the provider, such as an id; write the value itself. |
| `note_id` | string | yes |  | Note ID. The ID of the note to move. Find it with List Notes or Search Notes, or map it from a previous step. |

Output fields:

- `request_id`: Request ID

### `delete_collection`

**Delete Collection.** Permanently deletes a Mem collection by ID. The notes in it are kept. Destructive but idempotent: repeating the call with the same ID also returns success and leaves the collection deleted. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection_id` | string | yes |  | Collection. The collection to delete. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `request_id`: Request ID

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
