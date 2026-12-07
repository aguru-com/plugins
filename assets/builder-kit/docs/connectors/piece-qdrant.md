# Qdrant

Make any action on your qdrant vector database

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-qdrant'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> ### Using Qdrant cloud
> 1. Connect to your [Qdrant cloud account](https://cloud.qdrant.io)
> 2. Create a new cluster if it's the first time you  use Qdrant
> 3. Go to Data Access Control and create a new api key and copy it
> 4. Go to clusters, click on the arrow `>` and copy the Cluster URL.
>
> ### Using self-hosted Qdrant
> Try to create your own qdrant instance using the [documentation guides](https://qdrant.tech/documentation/guides/)

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `serverAddress` | string | yes |  | Server Address. The url of the Qdrant instance. |
| `key` | string | yes |  | API KEY. Enter the API Key of your Qdrant account. |

## Actions

### `add_points_to_collection`

**Add points to collection.** Upsert one or more points (vectors plus optional payload) into a Qdrant collection, auto-creating the collection with the chosen distance metric if it does not yet exist. Use to load embeddings into a vector store. Embeddings are passed as a file and must all share the same dimensionality. Not idempotent: when point ids are omitted they are randomly generated, so each call appends new points; supply stable ids to overwrite the same points instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |
| `embeddings` | file | yes |  | Embeddings. Embeddings (= vectors) for the points. Files are not supported; an action that needs one fails. |
| `embeddingsIds` | array | no |  | Embeddings Ids. The ids of the embeddings for the points. If not provided, the ids will be generated automatically. |
| `distance` | string | yes | `"Cosine"` | Calculation Method of distance. The calculation method helps to rank vectors when you want to find the closest points, the method to use depends on the model who's created the embeddings, see the documentation of your model. One of `"Cosine"`, `"Euclid"`, `"Dot"`. |
| `payload` | JSON | no |  | Additional Payload. Please follow [payload documentation](https://qdrant.tech/documentation/concepts/payload/) to add additional information to the points. |
| `storage` | string | no | `"Disk"` | Storage. Define where points will be stored. One of `"Disk"`, `"Memory"`. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `collection_list`

**Get Collection List.** List all collections in the connected Qdrant instance. Use to discover available collection names before targeting one with another action. Takes no input. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `collections`: Collections
- `collections[].name`: Collection Name

### `collection_infos`

**Get Collection Infos.** Retrieve configuration and status details for a single Qdrant collection by name (vector params, point counts, indexing state, etc.). Use to inspect a collection before reading from or writing to it. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |

Output fields:

- `status`: Status
- `optimizer_status`: Optimizer Status
- `points_count`: Points Count (number)
- `indexed_vectors_count`: Indexed Vectors Count (number)
- `segments_count`: Segments Count (number)
- `config`: Configuration
- `config.params`: Parameters
- `config.params.vectors`: Vectors (an object whose keys vary)
- `config.params.sparse_vectors`: Sparse Vectors (an object whose keys vary)
- `config.params.shard_number`: Shard Number (number)
- `config.params.replication_factor`: Replication Factor (number)
- `config.params.write_consistency_factor`: Write Consistency Factor (number)
- `config.params.on_disk_payload`: On-Disk Payload (boolean)
- `config.hnsw_config`: HNSW Config (an object whose keys vary)
- `config.optimizer_config`: Optimizer Config (an object whose keys vary)
- `config.wal_config`: WAL Config (an object whose keys vary)
- `config.quantization_config`: Quantization Config
- `payload_schema`: Payload Indexes (an object whose keys vary)

### `delete_collection`

**Delete Collection.** Permanently delete an entire Qdrant collection, including all of its points, identified by collection name. Use to tear down a vector store. Idempotent: re-running once the collection is gone leaves the same end state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |

### `delete_points`

**Delete Points.** Delete points from a Qdrant collection, selecting them either by an explicit list of ids or by a payload filter (must / must_not conditions). Use to remove specific vectors from a collection. Idempotent: deleting points that are already absent leaves the same end state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |
| `getPointsBy` | string | yes | `"Ids"` | Choose Points By. The method to use to get the points. One of `"Ids"`, `"Filtering"`. |
| `infosToGetPoint` | object | yes |  | By ids or filtering. The infos to select points. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `get_points`

**Get Points.** Fetch points from a Qdrant collection, selecting them either by an explicit list of ids or by a payload filter (must / must_not conditions). Use to look up known points or scroll through points matching metadata, as opposed to vector-similarity search. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |
| `getPointsBy` | string | yes | `"Ids"` | Choose Points By. The method to use to get the points. One of `"Ids"`, `"Filtering"`. |
| `infosToGetPoint` | object | yes |  | By ids or filtering. The infos to select points. An object whose fields depend on other inputs; the product shows them. |

### `search_points`

**Search Points.** Run a vector-similarity search against a Qdrant collection, returning the points nearest to a supplied query embedding, optionally narrowed by a payload filter and steered away from an optional negative vector. Use this for semantic / nearest-neighbor retrieval; use Get Points instead when selecting by id or metadata only. The query vector is passed as a file and must match the collection dimensionality. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. The name of the collection needed for this action. |
| `vector` | file | yes |  | Embedding. The vector (= embedding) you want to search for. Files are not supported; an action that needs one fails. |
| `must` | object | no |  | Must Have. If the point have this property in his payload it will be selected. |
| `must_not` | object | no |  | Must Not Have. If the point have this property in his payload it will not be selected. |
| `negativeVector` | file | no |  | Negative Vector. The vector (= embedding) you want to be the farthest. Files are not supported; an action that needs one fails. |
| `limitResult` | number | no | `20` | Limit Result. The max number of results you want to get. |

Output fields:

- `[].id`: Point ID
- `[].score`: Score (number)
- `[].version`: Version (number)
- `[].payload`: Payload (an object whose keys vary)

### `qdrant_list_collections`

**List Collections.** List the names of all collections in the connected Qdrant instance. Use first to find the collection name every other action needs. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `collections`: Collections
- `collections[].name`: Collection Name

### `qdrant_get_collection`

**Get Collection.** Get one collection's configuration and status: vector size and distance (or named vectors), point count, indexing status and payload schema (indexed fields). Use before writing to learn the vector sizes and names the collection expects. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `status`: Status
- `optimizer_status`: Optimizer Status
- `points_count`: Points Count (number)
- `indexed_vectors_count`: Indexed Vectors Count (number)
- `segments_count`: Segments Count (number)
- `config`: Configuration
- `config.params`: Parameters
- `config.params.vectors`: Vectors (an object whose keys vary)
- `config.params.sparse_vectors`: Sparse Vectors (an object whose keys vary)
- `config.params.shard_number`: Shard Number (number)
- `config.params.replication_factor`: Replication Factor (number)
- `config.params.write_consistency_factor`: Write Consistency Factor (number)
- `config.params.on_disk_payload`: On-Disk Payload (boolean)
- `config.hnsw_config`: HNSW Config (an object whose keys vary)
- `config.optimizer_config`: Optimizer Config (an object whose keys vary)
- `config.wal_config`: WAL Config (an object whose keys vary)
- `config.quantization_config`: Quantization Config
- `payload_schema`: Payload Indexes (an object whose keys vary)

### `qdrant_collection_exists`

**Collection Exists.** Check whether a collection with the given name exists, returning exists true or false instead of failing. Use before Create Collection, which fails on an existing name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `exists`: Exists (boolean)

### `qdrant_create_collection`

**Create Collection.** Create a collection with either one unnamed dense vector (Vector Size and Distance) or several named vectors, plus optional sparse vectors. Fails if the name already exists (check with Collection Exists). Points written later must use exactly these vector sizes and names. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `vectorSize` | number | no |  | Vector Size. Dimension of the single unnamed dense vector, e.g. 1536. Set together with Distance, or use Named Vectors instead. |
| `distance` | string | no |  | Distance. Distance metric for the unnamed vector. Required with Vector Size. One of `"Cosine"`, `"Euclid"`, `"Dot"`, `"Manhattan"`. |
| `namedVectors` | JSON | no |  | Named Vectors. Named dense vectors as a map of name to parameters, e.g. {"text": {"size": 768, "distance": "Cosine"}, "image": {"size": 512, "distance": "Dot"}}. Use instead of Vector Size. |
| `sparseVectors` | JSON | no |  | Sparse Vectors. Named sparse vectors as a map of name to parameters, e.g. {"keywords": {}}. |
| `additionalSettings` | JSON | no |  | Additional Settings. Other create parameters, e.g. {"on_disk_payload": true, "hnsw_config": {"m": 16}}. The fields above take precedence. |

Output fields:

- `success`: Success (boolean)

### `qdrant_update_collection`

**Update Collection.** Change parameters of an existing collection: optimizer, HNSW, quantization, replication or per-vector settings. Only the keys you send change, and vector sizes and distances can't be changed. Repeating the same update is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `settings` | JSON | yes |  | Settings. Parameters to change, e.g. {"optimizers_config": {"indexing_threshold": 10000}}, {"params": {"replication_factor": 2}}, {"hnsw_config": {"m": 32}} or {"vectors": {"text": {"on_disk": true}}}. |

Output fields:

- `success`: Success (boolean)

### `qdrant_delete_collection`

**Delete Collection.** Permanently delete a collection and every point in it. Cannot be undone; run Create Snapshot first to keep a backup. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `success`: Success (boolean)

### `qdrant_list_aliases`

**List Aliases.** List every alias in the instance with the collection it points to. An alias works wherever a collection name is accepted. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `aliases`: Aliases
- `aliases[].alias_name`: Alias Name
- `aliases[].collection_name`: Collection Name

### `qdrant_list_collection_aliases`

**List Collection Aliases.** List the aliases that point to one collection. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `aliases`: Aliases
- `aliases[].alias_name`: Alias Name
- `aliases[].collection_name`: Collection Name

### `qdrant_create_alias`

**Create Alias.** Point an alias at a collection, so readers can use a stable name while the collection behind it changes. If the alias already exists it is moved to this collection, so repeating the call converges on the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Collection the alias points to. Use List Collections to find it. |
| `aliasName` | string | yes |  | Alias Name. New alias name, e.g. "products-live". |

Output fields:

- `success`: Success (boolean)

### `qdrant_rename_alias`

**Rename Alias.** Rename an existing alias. The collection it points to does not change. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `oldAliasName` | string | yes |  | Current Alias Name. Alias to rename. Use List Aliases to find it. |
| `newAliasName` | string | yes |  | New Alias Name. New name for the alias. |

Output fields:

- `success`: Success (boolean)

### `qdrant_delete_alias`

**Delete Alias.** Delete an alias. The collection it pointed to and its points are not affected. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `aliasName` | string | yes |  | Alias Name. Alias to delete. Use List Aliases to find it. |

Output fields:

- `success`: Success (boolean)

### `qdrant_create_snapshot`

**Create Snapshot.** Create a snapshot (a full backup file stored on the Qdrant server) of a collection and wait until it is written. Returns the snapshot name that Delete Snapshot takes. Each call creates a new snapshot. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `name`: Snapshot Name
- `creation_time`: Created At (datetime)
- `size`: Size (filesize)
- `checksum`: Checksum

### `qdrant_list_snapshots`

**List Snapshots.** List a collection's snapshots with their name, creation time and size. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |

Output fields:

- `snapshots`: Snapshots
- `snapshots[].name`: Snapshot Name
- `snapshots[].creation_time`: Created At (datetime)
- `snapshots[].size`: Size (filesize)
- `snapshots[].checksum`: Checksum
- `count`: Count (number)

### `qdrant_delete_snapshot`

**Delete Snapshot.** Permanently delete one snapshot file of a collection. The collection itself is not affected. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `snapshotName` | string | yes |  | Snapshot Name. Snapshot file name, e.g. "products-2026-10-24-10-00-00.snapshot". Use List Snapshots to find it. |

Output fields:

- `success`: Success (boolean)

### `qdrant_create_payload_index`

**Create Payload Index.** Create an index on a payload field so filters, Facet Payload and ordering on it are fast; collections in strict mode only filter on indexed fields. Waits until the index is built. Creating an index that already exists with the same type is a no-op. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `fieldName` | string | yes |  | Field Name. Payload key to index; nested keys use dots, e.g. "metadata.city". |
| `fieldSchema` | string | yes |  | Field Type. Type of the values stored in the field. One of `"keyword"`, `"integer"`, `"float"`, `"bool"`, `"geo"`, `"datetime"`, `"text"`, `"uuid"`. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_delete_payload_index`

**Delete Payload Index.** Delete the index on a payload field. The payload values stay; only the index is removed. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `fieldName` | string | yes |  | Field Name. Indexed payload key, e.g. "metadata.city". Get Collection lists indexed fields under payload_schema. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_upsert_points`

**Upsert Points.** Insert points, or fully replace the vector and payload of points with the same id. The collection must already exist (Create Collection) and vectors must match its sizes and names. Waits until applied. Repeating with the same ids converges on the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `points` | array | yes |  | Points. Points as a JSON array of objects with id (unsigned integer or UUID), vector and optional payload, e.g. [{"id": 1, "vector": [0.1, 0.2, 0.3], "payload": {"city": "London"}}]. For named vectors, vector is a map: {"text": [0.1, 0.2]}. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_get_points`

**Get Points.** Get points by id with their payload and, optionally, vectors. Ids that do not exist are left out of the result instead of failing. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `pointIds` | array | yes |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `withPayload` | boolean | no | `true` | Include Payload. Return each point's payload. Defaults to true. |
| `withVector` | boolean | no | `false` | Include Vectors. Return each point's vectors. Defaults to false; vectors can be large. |

Output fields:

- `points`: Points
- `points[].id`: Point ID
- `points[].payload`: Payload (an object whose keys vary)
- `points[].vector`: Vector (an object whose keys vary)
- `count`: Count (number)

### `qdrant_scroll_points`

**Scroll Points.** Page through points in id order, optionally narrowed by a payload filter, without vector similarity (use Query Points for that). Returns next_page_offset: pass it as Offset with the same filter to get the next page; null means there are no more pages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |
| `limit` | number | no |  | Limit. Maximum number of results to return. Defaults to 10. |
| `offset` | string | no |  | Offset. next_page_offset from a previous Scroll Points call, to get the next page. Leave empty for the first page. |
| `withPayload` | boolean | no | `true` | Include Payload. Return each point's payload. Defaults to true. |
| `withVector` | boolean | no | `false` | Include Vectors. Return each point's vectors. Defaults to false; vectors can be large. |

Output fields:

- `points`: Points
- `points[].id`: Point ID
- `points[].payload`: Payload (an object whose keys vary)
- `points[].vector`: Vector (an object whose keys vary)
- `next_page_offset`: Next Page Offset

### `qdrant_count_points`

**Count Points.** Count the points in a collection, optionally only those matching a payload filter. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |
| `exact` | boolean | no | `true` | Exact. Count exactly. Set false for a faster estimate. Defaults to true. |

Output fields:

- `count`: Count (number)

### `qdrant_delete_points`

**Delete Points.** Permanently delete the points selected by exactly one of Point IDs or Filter. Waits until applied. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_set_payload`

**Set Payload.** Set payload keys on the points selected by exactly one of Point IDs or Filter. Only the given keys change; other keys stay. Use Overwrite Payload to replace the whole payload. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `payload` | JSON | yes |  | Payload. Payload keys and values as a JSON object, e.g. {"status": "archived", "tags": ["a", "b"]}. |
| `nestedKey` | string | no |  | Nested Key. Payload path to write the keys under, e.g. "metadata.address". Leave empty to write at the top level. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_overwrite_payload`

**Overwrite Payload.** Replace the entire payload of the points selected by exactly one of Point IDs or Filter; keys not in the new payload are removed. Use Set Payload to change only some keys. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `payload` | JSON | yes |  | Payload. Payload keys and values as a JSON object, e.g. {"status": "archived", "tags": ["a", "b"]}. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_delete_payload_keys`

**Delete Payload Keys.** Remove the given payload keys from the points selected by exactly one of Point IDs or Filter. Other keys and the vectors stay. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `keys` | array | yes |  | Keys. Payload keys to remove, e.g. ["status", "metadata.city"]. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_clear_payload`

**Clear Payload.** Remove the entire payload from the points selected by exactly one of Point IDs or Filter. The vectors stay. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_update_vectors`

**Update Vectors.** Replace the vectors of existing points; payloads stay, and for named vectors only the names you send change. The points must already exist (Upsert Points creates them). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `points` | array | yes |  | Points. JSON array of {id, vector}. vector is an array of numbers, or a map of vector name to values for named vectors, e.g. [{"id": 1, "vector": {"text": [0.1, 0.2]}}]. |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_delete_vectors`

**Delete Vectors.** Remove the given named vectors from the points selected by exactly one of Point IDs or Filter. The points and their other vectors stay; the unnamed vector cannot be removed. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `vectorNames` | array | yes |  | Vector Names. Names of the named vectors to remove, e.g. ["image"]. Get Collection lists the names. |
| `pointIds` | array | no |  | Point IDs. Point IDs: unsigned integers (e.g. 42) or UUID strings. Returned by Scroll Points and Query Points. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |

Output fields:

- `operation_id`: Operation ID (number)
- `status`: Status

### `qdrant_query_points`

**Query Points.** Find the points most similar to a vector or to an existing point, on the unnamed or a named vector, optionally filtered by payload. Also runs hybrid search by fusing Prefetch sub-queries. Use Scroll Points to list by filter only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `query` | JSON | no |  | Query. What to rank by, as JSON. Nearest to a vector: {"nearest": [0.1, 0.2, 0.3]}. Nearest to an existing point: {"nearest": 42}. Fuse prefetch results: {"fusion": "rrf"}. Order by a payload field: {"order_by": "price"}. Leave empty to return points matching the filter. |
| `using` | string | no |  | Vector Name. Named vector to search with, e.g. "text". Leave empty for a collection with one unnamed vector. Get Collection lists the names. |
| `prefetch` | JSON | no |  | Prefetch. Sub-queries run first, whose results Query then ranks; needed for fusion, e.g. [{"query": [0.1, 0.2], "using": "text", "limit": 20}, {"query": [0.3, 0.4], "using": "image", "limit": 20}]. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |
| `limit` | number | no |  | Limit. Maximum number of results to return. Defaults to 10. |
| `scoreThreshold` | number | no |  | Score Threshold. Only return points scoring at least this; for Euclidean distance, at most this. |
| `withPayload` | boolean | no | `true` | Include Payload. Return each point's payload. Defaults to true. |
| `withVector` | boolean | no | `false` | Include Vectors. Return each point's vectors. Defaults to false; vectors can be large. |

Output fields:

- `points`: Points
- `points[].id`: Point ID
- `points[].score`: Score (number)
- `points[].version`: Version (number)
- `points[].payload`: Payload (an object whose keys vary)
- `points[].vector`: Vector (an object whose keys vary)

### `qdrant_query_points_groups`

**Query Points Groups.** Like Query Points, but returns the best matches grouped by a payload field (e.g. the top chunks per document), so one group cannot fill all the results. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `query` | JSON | no |  | Query. What to rank by, as JSON. Nearest to a vector: {"nearest": [0.1, 0.2, 0.3]}. Nearest to an existing point: {"nearest": 42}. Fuse prefetch results: {"fusion": "rrf"}. Order by a payload field: {"order_by": "price"}. Leave empty to return points matching the filter. |
| `using` | string | no |  | Vector Name. Named vector to search with, e.g. "text". Leave empty for a collection with one unnamed vector. Get Collection lists the names. |
| `groupBy` | string | yes |  | Group By. Payload field to group results by, e.g. "document_id". |
| `groupSize` | number | no |  | Group Size. Maximum points per group. Defaults to 3. |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |
| `limit` | number | no |  | Limit. Maximum number of groups to return. Defaults to 10. |
| `withPayload` | boolean | no | `true` | Include Payload. Return each point's payload. Defaults to true. |
| `withVector` | boolean | no | `false` | Include Vectors. Return each point's vectors. Defaults to false; vectors can be large. |

Output fields:

- `groups`: Groups
- `groups[].id`: Group Value
- `groups[].hits`: Hits
- `groups[].hits[].id`: Point ID
- `groups[].hits[].score`: Score (number)
- `groups[].hits[].version`: Version (number)
- `groups[].hits[].payload`: Payload (an object whose keys vary)

### `qdrant_facet_payload`

**Facet Payload.** Count how many points have each distinct value of a payload field, optionally within a filter, e.g. points per category. The field needs a keyword, integer, boolean or UUID payload index (Create Payload Index). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collectionName` | string | yes |  | Collection Name. Exact name of the collection, e.g. "products". Use List Collections to find it. |
| `key` | string | yes |  | Field Name. Payload field to count the values of, e.g. "category". |
| `filter` | JSON | no |  | Filter. Qdrant filter object with must, should and must_not condition lists, e.g. {"must": [{"key": "city", "match": {"value": "London"}}]}. Filtering on a field is fastest with a payload index (Create Payload Index). |
| `limit` | number | no |  | Limit. Maximum number of distinct values to return. Defaults to 10. |
| `exact` | boolean | no | `false` | Exact. Count exactly; slower on large collections. Defaults to false. |

Output fields:

- `hits`: Values
- `hits[].value`: Value
- `hits[].count`: Points Count (number)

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
