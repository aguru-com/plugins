# MongoDB

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-mongodb'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `host` | string | yes |  | Host. The hostname or address of the MongoDB server (e.g., localhost:27017 or cluster.example.mongodb.net) |
| `useAtlasUrl` | boolean | yes | `false` | Use MongoDB Atlas URL Format. Enable this if connecting to MongoDB Atlas (uses mongodb+srv:// protocol) |
| `database` | string | no |  | Database. The MongoDB database to connect to (can be specified per action if left empty) |
| `username` | string | yes |  | Username. The username to use for connecting to the MongoDB server. |
| `password` | string | yes |  | Password. The password to use to identify at the MongoDB server. |
| `authSource` | string | no | `"admin"` | Auth Source. The database to authenticate against (default: admin) |

## Actions

### `find_documents`

**Find Documents.** Reads documents from a MongoDB collection, optionally filtered by a query, with projection, sort, limit, and skip. An empty query returns all documents in the collection; pass a query object to filter to matching documents. Use to look up or list records when you need raw documents rather than aggregated results. Requires a collection (and a database, from the action or the connection). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `query` | JSON | no | `{}` | Filter. Fields to match, e.g. {"status": "active"}. Empty returns all. |
| `projection` | JSON | no | `{}` | Projection. Fields to return, e.g. {"name": 1, "_id": 0}. |
| `sort` | JSON | no | `{}` | Sort. Sort order, e.g. {"createdAt": -1} for newest first. |
| `limit` | number | no |  | Limit. Most documents to return. Empty or 0 returns every match. |
| `skip` | number | no | `0` | Skip. Matching documents to skip before returning results. |

Output fields:

- `documents`: Documents
- `count`: Count (number)

### `insert_documents`

**Insert Documents.** Inserts new documents into a MongoDB collection; accepts either a single document object or an array of documents. Use to add records. Not idempotent: each call creates new documents with fresh _id values, so repeating it appends duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `documents` | JSON | yes |  | Documents. One document, or an array of documents to insert in one go. |

Output fields:

- `insertedId`: Inserted ID
- `acknowledged`: Acknowledged (boolean)
- `insertedCount`: Inserted Count (number)
- `insertedIds`: Inserted IDs (an object whose keys vary)

### `update_documents`

**Update Documents.** Applies MongoDB update operators (e.g. $set, $inc) to every document matching a filter via updateMany; optionally upserts a new document when nothing matches. Use to modify existing records in bulk. Both filter and update are required. Not idempotent in general: operators like $inc change state on each call and upsert can insert, though a pure $set repeated on the same matches yields the same end state. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | JSON | yes |  | Filter. Fields to match, e.g. {"status": "pending"}. |
| `update` | JSON | yes |  | Update Operators. e.g. {"$set": {"status": "done"}}. Use $ operators only. |
| `upsert` | boolean | no | `false` | Insert If Nothing Matches. Upsert: create a new document when no document matches the filter. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `upsertedCount`: Upserted Count (number)

### `delete_documents`

**Delete Documents.** Removes every document matching a filter from a MongoDB collection via deleteMany. Use to delete records in bulk; an empty filter would match and delete all documents in the collection, so scope the filter carefully. The filter is required. Mutating and destructive; repeating the call deletes whatever now matches, so it is not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | JSON | yes |  | Filter. Fields to match, e.g. {"_id": {"$oid": "…"}}. |

Output fields:

- `deletedCount`: Deleted Count (number)

### `find_and_update_documents`

**Find and Update Documents.** Applies MongoDB update operators to all documents matching a filter via updateMany, then optionally re-reads and returns the matched documents in their post-update state. Choose this over plain Update Documents when the agent needs to see the resulting documents, not just counts. Filter and update are required; supports upsert. Not idempotent: it mutates state and operators like $inc compound on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | JSON | yes |  | Filter. Fields to match, e.g. {"status": "pending"}. |
| `update` | JSON | yes |  | Update Operators. e.g. {"$set": {"status": "done"}}. Use $ operators only. |
| `upsert` | boolean | no | `false` | Insert If Nothing Matches. Upsert: create a new document when no document matches the filter. |
| `returnUpdated` | boolean | no | `true` | Return Updated Documents. Off: return only the counts. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `upsertedCount`: Upserted Count (number)
- `documents`: Updated Documents

### `find_and_replace_documents`

**Find and Replace Document.** Replaces the first document matching a filter with an entirely new document via replaceOne (the whole document is overwritten, not patched), and can return either the before or after version. Choose this over Update Documents when swapping a full document rather than applying field-level operators. Filter and replacement are required; supports upsert. Mutating and not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | JSON | yes |  | Filter. Fields to match, e.g. {"_id": {"$oid": "…"}}. |
| `replacement` | JSON | yes |  | Replacement Document. The new document, without $ operators, e.g. {"name": "Ada"}. |
| `upsert` | boolean | no | `false` | Insert If Nothing Matches. Upsert: create a new document when no document matches the filter. |
| `returnDocument` | string | no | `"after"` | Return Document. The document as it was before the replace, or as it is after. One of `"before"`, `"after"`. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `document`: Document

### `aggregate_documents`

**Aggregate Documents.** Runs a MongoDB aggregation pipeline over a collection and returns the resulting documents. Use for grouping, joining, computed fields, faceting, or any read that goes beyond a simple find filter. The pipeline must be an array of stage objects (e.g. $match, $group, $sort). Read-only and idempotent for read-only pipelines (avoid write stages like $out/$merge). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Leave empty to use the database from your connection. |
| `collection` | string | yes |  | Collection. A value the product loads from the provider, such as an id; write the value itself. |
| `pipeline` | JSON | yes |  | Pipeline. Array of stages, e.g. [{"$match": {"status": "active"}}]. |

Output fields:

- `result`: Results
- `count`: Count (number)

### `mongodb_list_databases`

**List Databases.** Lists the databases the connection can see, with their size on disk. Use it to find a database name for the other MongoDB actions. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `databases`: Databases
- `databases[].name`: Name
- `databases[].sizeOnDisk`: Size on Disk (filesize)
- `databases[].empty`: Empty (boolean)
- `totalSize`: Total Size (filesize)
- `totalSizeMb`: Total Size (MB) (number)
- `ok`: OK (number)

### `mongodb_list_collections`

**List Collections.** Lists the collections and views in a database, with their type and options. Use it to find a collection name for the other MongoDB actions; the database comes from List Databases or the connection. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |

Output fields:

- `collections`: Collections
- `collections[].name`: Name
- `collections[].type`: Type
- `collections[].options`: Options
- `collections[].info`: Info
- `collections[].info.readOnly`: Read Only (boolean)
- `collections[].info.uuid`: UUID
- `collections[].idIndex`: ID Index
- `collections[].idIndex.v`: Index Version (number)
- `collections[].idIndex.key`: Keys (an object whose keys vary)
- `collections[].idIndex.name`: Name
- `count`: Count (number)

### `mongodb_count_documents`

**Count Documents.** Returns the exact number of documents in a collection that match a filter, without returning the documents. Pick it over Find Documents when only the number matters. The collection comes from List Collections. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | no |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |

Output fields:

- `count`: Count (number)

### `mongodb_distinct_values`

**Get Distinct Values.** Returns the unique values of one field across the documents that match a filter; array fields contribute each element, an explicit null counts as a value, and documents without the field are skipped. Use it to discover categories, statuses or other enumerations in a collection. Returns at most the limit (default 100, max 1000). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `field` | string | yes |  | Field. Field path to read, e.g. "status" or "address.city". |
| `filter` | JSON | no |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `limit` | number | no |  | Limit. Maximum number of results to return (1-1000). Defaults to 100. |

Output fields:

- `values`: Values
- `count`: Count (number)

### `mongodb_find_documents`

**Find Documents.** Reads documents from a collection that match a filter, with projection, sort, skip and limit (default 100, max 1000). Use Find One Document for a single document by _id, Count Documents when only the number matters, and Aggregate Documents for grouping or joins. The collection comes from List Collections. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | no |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `projection` | JSON | no |  | Projection. Fields to include or exclude, e.g. {"name": 1, "_id": 0}. Omit to return every field. |
| `sort` | JSON | no |  | Sort. Sort order, 1 ascending and -1 descending, e.g. {"createdAt": -1}. |
| `skip` | number | no |  | Skip. Number of matching documents to skip, for paging. Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of results to return (1-1000). Defaults to 100. |

Output fields:

- `documents`: Documents
- `count`: Count (number)

### `mongodb_find_one_document`

**Find One Document.** Returns one document, looked up by its _id (as returned by Find Documents or Insert Documents) or by the first match of a filter; pass exactly one of the two. A 24-character hex _id matches both an ObjectId and the plain string. The document is null when nothing matches. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `documentId` | string | no |  | Document ID. The document _id, e.g. "65f1c0a2b3d4e5f6a7b8c9d0". Leave empty when using Filter. |
| `filter` | JSON | no |  | Filter. MongoDB query object, e.g. {"email": "a@b.com"}; the first match is returned. Leave empty when using Document ID. |
| `projection` | JSON | no |  | Projection. Fields to include or exclude, e.g. {"name": 1, "_id": 0}. Omit to return every field. |

Output fields:

- `found`: Found (boolean)
- `document`: Document

### `mongodb_insert_documents`

**Insert Documents.** Inserts one document (an object) or several (an array of objects) into a collection, creating the collection if it does not exist, and returns the new _id values. Each call adds new documents, so repeating it creates duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `documents` | JSON | yes |  | Documents. One document object, or an array of document objects, e.g. [{"name": "Ada"}, {"name": "Alan"}]. Use {"$date": "<ISO date>"} for a date and {"$oid": "<24-hex id>"} for an ObjectId. |

Output fields:

- `insertedId`: Inserted ID
- `acknowledged`: Acknowledged (boolean)
- `insertedCount`: Inserted Count (number)
- `insertedIds`: Inserted IDs (an object whose keys vary)

### `mongodb_update_documents`

**Update Documents.** Applies update operators such as $set or $inc to every document matching a filter and returns the matched and modified counts; with upsert it inserts a document when nothing matches. Use Find and Update Documents to also get the updated documents back. Not idempotent: $inc and upsert change state on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `update` | JSON | yes |  | Update. MongoDB update operators, e.g. {"$set": {"status": "done"}, "$inc": {"views": 1}}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `upsert` | string | no |  | Upsert. Insert a new document when nothing matches the filter. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `upsertedCount`: Upserted Count (number)

### `mongodb_update_one_document`

**Update One Document.** Applies update operators such as $set or $inc to at most one document, the first that matches the filter; with upsert it inserts one when nothing matches. Pick it over Update Documents when exactly one record should change, e.g. by _id ({"_id": {"$oid": "<id>"}}). Not idempotent: $inc and upsert change state on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `update` | JSON | yes |  | Update. MongoDB update operators, e.g. {"$set": {"status": "done"}, "$inc": {"views": 1}}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `upsert` | string | no |  | Upsert. Insert a new document when nothing matches the filter. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `upsertedCount`: Upserted Count (number)

### `mongodb_find_and_update_documents`

**Find and Update Documents.** Applies update operators to every document matching a filter, then re-reads the documents that match the same filter and returns them with the counts. Pick it over Update Documents when the updated documents are needed; if the update changes a field the filter uses, the re-read can miss them. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `update` | JSON | yes |  | Update. MongoDB update operators, e.g. {"$set": {"status": "done"}, "$inc": {"views": 1}}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `upsert` | string | no |  | Upsert. Insert a new document when nothing matches the filter. Defaults to false. One of `"true"`, `"false"`. |
| `returnUpdated` | string | no |  | Return Updated Documents. Return the documents after the update. Defaults to true. One of `"true"`, `"false"`. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `upsertedCount`: Upserted Count (number)
- `documents`: Updated Documents

### `mongodb_find_and_replace_document`

**Find and Replace Document.** Overwrites the first document matching a filter with a whole new document (fields not in the replacement are removed; _id is kept) and returns it as it was before or after. Use Update Documents to change only some fields. Supports upsert. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |
| `replacement` | JSON | yes |  | Replacement Document. The full new document, without update operators, e.g. {"name": "Ada", "status": "active"}. |
| `upsert` | string | no |  | Upsert. Insert a new document when nothing matches the filter. Defaults to false. One of `"true"`, `"false"`. |
| `returnDocument` | string | no |  | Return Document. Return the document as it was before or after the replacement. Defaults to after. One of `"before"`, `"after"`. |

Output fields:

- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `upsertedId`: Upserted ID
- `document`: Document

### `mongodb_delete_documents`

**Delete Documents.** Permanently deletes every document matching a filter and returns how many were deleted; there is no undo. An empty filter is rejected; to delete every document on purpose pass {"_id": {"$exists": true}}. Use Count Documents first to check how many match. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |

Output fields:

- `deletedCount`: Deleted Count (number)

### `mongodb_delete_one_document`

**Delete One Document.** Permanently deletes at most one document, the first that matches the filter; there is no undo. Pick it over Delete Documents when exactly one record should go, e.g. by _id ({"_id": {"$oid": "<id>"}}). An empty filter is rejected. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `filter` | JSON | yes |  | Filter. MongoDB query object, e.g. {"status": "active"}. Use MongoDB Extended JSON for special types: {"$oid": "<24-hex id>"} for an ObjectId, {"$date": "<ISO date>"} for a date. |

Output fields:

- `deletedCount`: Deleted Count (number)

### `mongodb_bulk_write`

**Bulk Write.** Runs a list of single-document operations (insertOne, updateOne, replaceOne, deleteOne) on one collection in one call, e.g. to upsert many records that each need different values. At most 500 operations; updateMany and deleteMany are not allowed. Ordered by default: it stops at the first failure and the error says how many operations ran. Not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `operations` | JSON | yes |  | Operations. Array of operations, each an object with exactly one key: {"insertOne": {"document": {...}}}, {"updateOne": {"filter": {...}, "update": {"$set": {...}}, "upsert": true}}, {"replaceOne": {"filter": {...}, "replacement": {...}}} or {"deleteOne": {"filter": {...}}}. Use {"$oid": "<24-hex id>"} for an … |
| `ordered` | string | no |  | Ordered. true: run in order and stop at the first failure. false: run every operation and report all failures. Defaults to true. One of `"true"`, `"false"`. |

Output fields:

- `insertedCount`: Inserted Count (number)
- `matchedCount`: Matched Count (number)
- `modifiedCount`: Modified Count (number)
- `deletedCount`: Deleted Count (number)
- `upsertedCount`: Upserted Count (number)
- `insertedIds`: Inserted IDs (an object whose keys vary)
- `upsertedIds`: Upserted IDs (an object whose keys vary)

### `mongodb_aggregate_documents`

**Aggregate Documents.** Runs an aggregation pipeline (an array of stages such as $match, $group, $sort, $lookup) over a collection and returns the resulting documents. Use it for grouping, joins, computed fields or totals; use Find Documents for a plain filtered read. Stages $out and $merge write to another collection, so leave them out unless asked. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `pipeline` | JSON | yes |  | Pipeline. Array of stages, e.g. [{"$match": {"status": "active"}}, {"$group": {"_id": "$category", "total": {"$sum": 1}}}]. Use {"$oid": "<24-hex id>"} for an ObjectId and {"$date": "<ISO date>"} for a date. |

Output fields:

- `result`: Results
- `count`: Count (number)

### `mongodb_create_collection`

**Create Collection.** Creates an empty collection. On MongoDB 7.0 and later, creating a collection that already exists succeeds without changing it; older servers return an error. Inserting into a missing collection also creates it, so this is only needed for an empty one. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Name of the new collection, e.g. "orders". |

Output fields:

- `ok`: OK (number)
- `database`: Database
- `collection`: Collection

### `mongodb_drop_collection`

**Drop Collection.** Permanently deletes a collection with every document and index in it; there is no undo. Use Delete Documents instead to remove only some documents. The collection comes from List Collections. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |

Output fields:

- `nIndexesWas`: Indexes Before Drop (number)
- `ok`: OK (number)
- `ns`: Namespace
- `database`: Database
- `collection`: Collection

### `mongodb_list_indexes`

**List Indexes.** Lists the indexes on a collection with their name, keys and options such as unique. Use it before Create Index to avoid duplicates, or to get the name Drop Index needs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |

Output fields:

- `indexes`: Indexes
- `indexes[].v`: Index Version (number)
- `indexes[].key`: Keys (an object whose keys vary)
- `indexes[].name`: Name
- `indexes[].unique`: Unique (boolean)
- `count`: Count (number)

### `mongodb_create_index`

**Create Index.** Creates an index on one or more fields of a collection and returns its name. Repeating the call with the same keys and options is a no-op; the same keys with different options fail. A unique index fails if existing documents already hold duplicate values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `keys` | JSON | yes |  | Keys. Fields and direction, e.g. {"email": 1} or {"lastName": 1, "createdAt": -1}. Use "text" for a text index. |
| `indexName` | string | no |  | Index Name. Name for the index. Defaults to a name MongoDB builds from the keys, e.g. "email_1". |
| `unique` | string | no |  | Unique. Whether the indexed values must be unique. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `indexName`: Index Name

### `mongodb_drop_index`

**Drop Index.** Removes one index from a collection by name; documents are not touched. The name comes from List Indexes; the default "_id_" index cannot be dropped. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name. Defaults to the database in the connection. Use List Databases to find it. |
| `collection` | string | yes |  | Collection. Collection name, e.g. "users". Use List Collections to find it. |
| `indexName` | string | yes |  | Index Name. Name of the index, e.g. "email_1". Use List Indexes to find it. |

Output fields:

- `nIndexesWas`: Indexes Before Drop (number)
- `ok`: OK (number)
