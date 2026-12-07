# Pinecone

Manage vector databases, store embeddings, and perform similarity searches

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pinecone'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Configure your Pinecone API key

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API Key. Enter your Pinecone API key. You can create a new API key in the Pinecone console for your target project. |

## Actions

### `create_index`

**Create Index.** Creates a new Pinecone vector index in the connected project, supporting both serverless (cloud + region) and pod-based (environment + pod type) deployments selected via the index type. Use to provision a fresh index before storing or querying vectors; not for adding data to an existing one. Requires a unique name and, for dense indexes, a positive dimension. Not idempotent: re-running creates or conflicts with an index, though enabling Suppress Conflicts lets a repeat call against an existing index avoid erroring. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Index Name. You must pass a non-empty string for name in order to create an index. |
| `dimension` | number | yes |  | Dimension. You must pass a positive integer for dimension in order to create an index. For dense indexes, this is required. |
| `indexType` | string | yes | `"serverless"` | Index Type. Choose between serverless or pod-based index deployment. One of `"serverless"`, `"pod"`. |
| `cloud` | string | no | `"aws"` | Cloud Provider. The public cloud where you would like your index hosted (for serverless) One of `"aws"`, `"gcp"`, `"azure"`. |
| `region` | string | no | `"us-west-2"` | Region. The region where you would like your index to be created (for serverless) |
| `environment` | string | no |  | Environment. The environment where the index is hosted (for pod-based indexes) |
| `podType` | string | no | `"p1.x1"` | Pod Type. The type of pod to use. One of `"s1.x1"`, `"s1.x2"`, `"s1.x4"`, `"s1.x8"`, `"p1.x1"`, `"p1.x2"`, `"p1.x4"`, `"p1.x8"`, `"p2.x1"`, `"p2.x2"`, `"p2.x4"`, `"p2.x8"`. |
| `replicas` | number | no |  | Replicas. The number of replicas. Replicas duplicate your index for higher availability and throughput. |
| `shards` | number | no |  | Shards. The number of shards. Shards split your data across multiple pods. |
| `pods` | number | no |  | Pods. The number of pods to be used in the index. This should be equal to shards x replicas. |
| `metric` | string | no |  | Metric. The distance metric to use. Defaults to cosine for dense indexes, dotproduct for sparse indexes. One of `"cosine"`, `"euclidean"`, `"dotproduct"`. |
| `vectorType` | string | no | `"dense"` | Vector Type. The type of vectors to store. Dense is default for most use cases. One of `"dense"`, `"sparse"`. |
| `deletionProtection` | boolean | no | `false` | Deletion Protection. Enable deletion protection for the index. |
| `waitUntilReady` | boolean | no | `false` | Wait Until Ready. Wait until the index is ready to receive data before completing. |
| `suppressConflicts` | boolean | no | `false` | Suppress Conflicts. Do not throw if you attempt to create an index that already exists. |
| `tags` | JSON | no |  | Tags. Optional tags for the index (e.g., {"team": "data-science"}) |
| `sourceCollection` | string | no |  | Source Collection. The name of the collection to be used as the source for the index. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `indexName`: Index Name
- `dimension`: Dimension (number)
- `indexType`: Index Type
- `spec`: Spec
- `spec.serverless`: Serverless
- `spec.serverless.cloud`: Cloud
- `spec.serverless.region`: Region
- `metric`: Metric
- `vectorType`: Vector Type
- `tags`: Tags (an object whose keys vary)
- `response`: Index
- `response.name`: Index Name
- `response.dimension`: Dimension (number)
- `response.metric`: Metric
- `response.host`: Host
- `response.deletionProtection`: Deletion Protection
- `response.tags`: Tags (an object whose keys vary)
- `response.embed`: Embedding Model
- `response.embed.model`: Model
- `response.embed.metric`: Metric
- `response.embed.dimension`: Dimension (number)
- `response.embed.vectorType`: Vector Type
- `response.embed.fieldMap`: Field Map (an object whose keys vary)
- `response.embed.readParameters`: Read Parameters (an object whose keys vary)
- `response.embed.writeParameters`: Write Parameters (an object whose keys vary)
- `response.spec`: Spec
- `response.spec.serverless`: Serverless
- `response.spec.serverless.cloud`: Cloud
- `response.spec.serverless.region`: Region
- `response.status`: Status
- `response.status.ready`: Ready (boolean)
- `response.status.state`: State
- `response.vectorType`: Vector Type

### `upsert_vector`

**Upsert Vector.** Writes (inserts or overwrites) vectors into a namespace of a Pinecone index, accepting either a single vector or a batch of vectors supplied as structured rows, chosen via the input method. Use to store or refresh embeddings keyed by ID; each vector requires an ID and numeric values. Idempotent: because writes are keyed on the vector ID, repeating the same call overwrites the same records to the same state without creating duplicates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. The name of the index to upsert vectors into. |
| `indexHost` | string | no |  | Index Host. The unique host for the index (optional, see Pinecone docs for targeting an index) |
| `namespace` | string | no | `"example-namespace"` | Namespace. The namespace where you upsert vectors (e.g., "example-namespace") |
| `vectorsInput` | string | yes | `"single"` | Input Method. Choose how to provide vector data. One of `"single"`, `"multiple"`. |
| `id` | string | no |  | Vector ID. The unique identifier for the vector (e.g., "vec1") |
| `values` | array | no |  | Vector Values. Array of numbers representing the vector (e.g., [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1]) |
| `vectors` | array | no |  | Vectors. Array of vectors to upsert (for multiple vectors input) Each item: { `id`, `values`, `metadataKeys`?, `metadataValues`?, `sparseIndices`?, `sparseValues`? }. |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `indexName`: Index Name
- `namespace`: Namespace
- `upsertedCount`: Upserted Count (number)
- `vectorCount`: Vector Count (number)
- `vectors`: Vectors
- `vectors[].id`: Vector ID
- `vectors[].dimension`: Dimension (number)

### `update_vector`

**Update a Vector.** Updates an existing vector identified by ID in a Pinecone namespace, overwriting any of its dense values, sparse values, or metadata that are provided. Use to modify a stored vector in place rather than to add new ones (use Upsert Vector for that). Requires the index name and a vector ID (1-512 chars). Idempotent: keyed on the vector ID, so repeating the same call leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. The name of the index containing the vector to update. |
| `indexHost` | string | no |  | Index Host. The unique host for the index (optional, see Pinecone docs for targeting an index) |
| `id` | string | yes |  | Vector ID. Vector's unique id (required, string length: 1 - 512) |
| `namespace` | string | no | `"example-namespace"` | Namespace. The namespace containing the vector to update (e.g., "example-namespace") |
| `values` | array | no |  | Vector Values. Vector data to update (e.g., [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]) |
| `sparseIndices` | array | no |  | Sparse Indices. Array of indices for sparse values (optional) |
| `sparseValues` | array | no |  | Sparse Values. Array of sparse values corresponding to indices (must be same length as indices) |
| `metadata` | array | no |  | Metadata. Key-value pairs to set for the vector. Each item: { `key`, `value` }. |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `indexName`: Index Name
- `namespace`: Namespace
- `vectorId`: Vector ID
- `updatedFields`: Updated Fields
- `updatedFields.values`: Values
- `updatedFields.sparseValues`: Sparse Values
- `updatedFields.metadata`: Metadata

### `get_vector`

**Get a Vector.** Fetches one or more stored vectors by their exact IDs from a namespace of a Pinecone index. Use when you already know the vector IDs and want their values and metadata; for similarity lookups use Search Vectors instead. Requires the index name and at least one ID (IDs cannot contain spaces). Idempotent read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. The name of the index to fetch vectors from. |
| `indexHost` | string | no |  | Index Host. The unique host for the index (optional, see Pinecone docs for targeting an index) |
| `ids` | array | yes |  | Vector IDs. The vector IDs to fetch. Does not accept values containing spaces (e.g., ["id-1", "id-2"]) |
| `namespace` | string | no | `"example-namespace"` | Namespace. The namespace containing the vectors to fetch (e.g., "example-namespace") |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `indexName`: Index Name
- `namespace`: Namespace
- `vectors`: Vectors (an object whose keys vary)
- `vectors.id`: Vector ID
- `vectors.values`: Values
- `vectors.sparseValues`: Sparse Values
- `vectors.sparseValues.indices`: Indices
- `vectors.sparseValues.values`: Values
- `vectors.metadata`: Metadata (an object whose keys vary)
- `summary`: Summary
- `summary.requested`: Requested (number)
- `summary.found`: Found (number)
- `summary.foundIds`: Found IDs
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `requestedIds`: Requested IDs

### `delete_vector`

**Delete a Vector.** Removes vectors from a namespace of a Pinecone index, with a delete mode selecting whether to delete a single ID, a list of IDs, all vectors in the namespace, or only vectors matching a metadata filter. Use to permanently remove embeddings; deleting all requires an explicit confirmation flag. Not idempotent: it mutates index contents, and filter/delete-all modes remove whatever currently matches on each call. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. The name of the index to delete vectors from. |
| `indexHost` | string | no |  | Index Host. The unique host for the index (optional, see Pinecone docs for targeting an index) |
| `namespace` | string | no | `"example-namespace"` | Namespace. The namespace to delete vectors from (e.g., "example-namespace") |
| `deleteMode` | string | yes | `"one"` | Delete Mode. Choose how to delete vectors. One of `"one"`, `"many"`, `"all"`, `"filter"`. |
| `id` | string | no |  | Vector ID. The ID of the vector to delete (for single vector deletion) |
| `ids` | array | no |  | Vector IDs. Array of vector IDs to delete (e.g., ["id-2", "id-3"]) |
| `confirmDeleteAll` | boolean | no | `false` | Confirm Delete All. Check this box to confirm you want to delete ALL vectors in the namespace. |
| `filter` | JSON | no |  | Metadata Filter. Metadata filter expression to select vectors to delete. Examples: • {"genre": {"$eq": "documentary"}} • {"year": {"$gt": 2019}} • {"$and": [{"genre": "comedy"}, {"year": {"$gte": 2020}}]}. |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `indexName`: Index Name
- `namespace`: Namespace
- `deleteMode`: Delete Mode
- `operation`: Operation
- `deletedCount`: Deleted Count (number)

### `search_vector`

**Search Vectors.** Runs a similarity search over a namespace of a Pinecone index, returning the top-K nearest vectors. The query can be supplied either as a raw query vector or as the ID of an existing stored vector to search by, selected via the query method, with an optional metadata filter to narrow matches. Use for semantic retrieval over stored embeddings. Requires the index name and a top-K between 1 and 10000. Idempotent read-only search. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. The name of the index to search in. |
| `indexHost` | string | no |  | Index Host. The unique host for the index (optional, see Pinecone docs for targeting an index) |
| `topK` | number | yes | `10` | Top K. The number of results to return for each query (range: 1-10000) |
| `namespace` | string | no | `"example-namespace"` | Namespace. The namespace to query (e.g., "example-namespace") |
| `queryMethod` | string | yes | `"vector"` | Query Method. Choose how to provide the query. One of `"vector"`, `"id"`. |
| `vector` | array | no |  | Query Vector. The query vector. This should be the same length as the dimension of the index (e.g., [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]) |
| `id` | string | no |  | Query Vector ID. The unique ID of the vector to be used as a query vector (max length: 512) |
| `sparseIndices` | array | no |  | Sparse Indices. Array of indices for sparse vector data (optional) |
| `sparseValues` | array | no |  | Sparse Values. Array of sparse values corresponding to indices (must be same length as indices) |
| `filter` | JSON | no |  | Metadata Filter. Filter to apply using vector metadata. Examples: • {"genre": {"$eq": "documentary"}} • {"year": {"$gt": 2019}} • {"$and": [{"genre": {"$in": ["comedy", "drama"]}}, {"year": {"$gte": 2020}}]}. |
| `includeValues` | boolean | no | `false` | Include Values. Whether vector values are included in the response. |
| `includeMetadata` | boolean | no | `false` | Include Metadata. Whether metadata is included in the response. |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `indexName`: Index Name
- `namespace`: Namespace
- `matches`: Matches
- `matches[].id`: Vector ID
- `matches[].score`: Score (number)
- `matches[].values`: Values
- `matches[].sparseValues`: Sparse Values
- `matches[].sparseValues.indices`: Indices
- `matches[].sparseValues.values`: Values
- `matches[].metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `query`: Query
- `query.topK`: Top K (number)
- `query.method`: Method
- `query.queryId`: Query Vector ID
- `query.vectorDimension`: Vector Dimension (number)
- `query.filter`: Filter
- `summary`: Summary
- `summary.matchCount`: Match Count (number)
- `summary.topScore`: Top Score (number)
- `summary.readUnits`: Read Units (number)

### `search_index`

**Search Index.** Discovers indexes in the connected Pinecone project, operating in one of two modes: list all indexes (optionally narrowed by a case-insensitive partial name filter) or describe one specific index by its exact name. Use to enumerate available indexes or confirm an index exists and inspect its configuration before other operations. Idempotent read-only lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchMode` | string | yes | `"list"` | Search Mode. Choose how to search for indexes. One of `"list"`, `"find"`. |
| `indexName` | string | no |  | Index Name. The name of the specific index to search for (when using Find Specific Index mode) |
| `nameFilter` | string | no |  | Name Filter. Filter indexes by name (partial match, case-insensitive) |

Output fields:

- `success`: Success (boolean)
- `error`: Error
- `message`: Message
- `mode`: Mode
- `searchTerm`: Search Term
- `found`: Found (boolean)
- `index`: Index
- `index.name`: Index Name
- `index.dimension`: Dimension (number)
- `index.metric`: Metric
- `index.host`: Host
- `index.deletionProtection`: Deletion Protection
- `index.tags`: Tags (an object whose keys vary)
- `index.embed`: Embedding Model
- `index.embed.model`: Model
- `index.embed.metric`: Metric
- `index.embed.dimension`: Dimension (number)
- `index.embed.vectorType`: Vector Type
- `index.embed.fieldMap`: Field Map (an object whose keys vary)
- `index.embed.readParameters`: Read Parameters (an object whose keys vary)
- `index.embed.writeParameters`: Write Parameters (an object whose keys vary)
- `index.spec`: Spec
- `index.spec.serverless`: Serverless
- `index.spec.serverless.cloud`: Cloud
- `index.spec.serverless.region`: Region
- `index.status`: Status
- `index.status.ready`: Ready (boolean)
- `index.status.state`: State
- `index.vectorType`: Vector Type
- `filter`: Name Filter
- `indexes`: Indexes
- `indexes[].name`: Index Name
- `indexes[].dimension`: Dimension (number)
- `indexes[].metric`: Metric
- `indexes[].host`: Host
- `indexes[].deletionProtection`: Deletion Protection
- `indexes[].tags`: Tags (an object whose keys vary)
- `indexes[].embed`: Embedding Model
- `indexes[].embed.model`: Model
- `indexes[].embed.metric`: Metric
- `indexes[].embed.dimension`: Dimension (number)
- `indexes[].embed.vectorType`: Vector Type
- `indexes[].embed.fieldMap`: Field Map (an object whose keys vary)
- `indexes[].embed.readParameters`: Read Parameters (an object whose keys vary)
- `indexes[].embed.writeParameters`: Write Parameters (an object whose keys vary)
- `indexes[].spec`: Spec
- `indexes[].spec.serverless`: Serverless
- `indexes[].spec.serverless.cloud`: Cloud
- `indexes[].spec.serverless.region`: Region
- `indexes[].status`: Status
- `indexes[].status.ready`: Ready (boolean)
- `indexes[].status.state`: State
- `indexes[].vectorType`: Vector Type
- `totalCount`: Total Count (number)
- `filteredCount`: Filtered Count (number)
- `summary`: Summary
- `summary.total`: Total (number)
- `summary.returned`: Returned (number)
- `summary.filtered`: Filtered (boolean)

### `pinecone_list_indexes`

**List Indexes.** Lists every index in the connected Pinecone project with its name, host, status, deployment and schema. Use it to find the index name that other actions take. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `indexes`: Indexes
- `indexes[].name`: Index Name
- `indexes[].host`: Host
- `indexes[].status`: Status
- `indexes[].status.ready`: Ready (boolean)
- `indexes[].status.state`: State
- `indexes[].deployment`: Deployment
- `indexes[].deployment.deploymentType`: Deployment Type
- `indexes[].deployment.cloud`: Cloud
- `indexes[].deployment.region`: Region
- `indexes[].deployment.environment`: Environment
- `indexes[].readCapacity`: Read Capacity
- `indexes[].readCapacity.mode`: Mode
- `indexes[].readCapacity.status`: Status
- `indexes[].readCapacity.status.state`: State
- `indexes[].schema`: Schema
- `indexes[].schema.fields`: Fields (an object whose keys vary)
- `indexes[].schema.fields.type`: Type
- `indexes[].schema.fields.dimension`: Dimension (number)
- `indexes[].schema.fields.metric`: Metric
- `indexes[].tags`: Tags (an object whose keys vary)
- `indexes[].deletionProtection`: Deletion Protection

### `pinecone_get_index`

**Get Index.** Gets one index by its exact name: host, readiness status, deployment, schema, read capacity, tags and deletion protection. Use it to check an index is ready before writing to it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |

Output fields:

- `name`: Index Name
- `host`: Host
- `status`: Status
- `status.ready`: Ready (boolean)
- `status.state`: State
- `deployment`: Deployment
- `deployment.deploymentType`: Deployment Type
- `deployment.cloud`: Cloud
- `deployment.region`: Region
- `deployment.environment`: Environment
- `readCapacity`: Read Capacity
- `readCapacity.mode`: Mode
- `readCapacity.status`: Status
- `readCapacity.status.state`: State
- `schema`: Schema
- `schema.fields`: Fields (an object whose keys vary)
- `schema.fields.type`: Type
- `schema.fields.dimension`: Dimension (number)
- `schema.fields.metric`: Metric
- `tags`: Tags (an object whose keys vary)
- `deletionProtection`: Deletion Protection

### `pinecone_create_index`

**Create Index.** Creates a serverless index. Without Full-Text Fields it is a vectors index (dense "_values" and/or sparse "_sparse_values"), which the vector actions (Upsert Vectors, Query Vectors…) work with. With Full-Text Fields it is a documents index, which only the document actions work with; its dense field is named "embedding" and its sparse field "sparse_embedding". Set at least one of Dense Dimension, Include Sparse Vectors or Full-Text Fields. The index starts initializing; check readiness with Get Index. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Index Name. Unique name, 1-45 lowercase letters, digits or "-", starting and ending with a letter or digit. |
| `denseDimension` | number | no |  | Dense Dimension. Dimension of the dense vectors, e.g. 1536. Must match the embedding model you use. |
| `metric` | string | no |  | Metric. Distance metric for the dense vectors: cosine, euclidean or dotproduct. Defaults to cosine. One of `"cosine"`, `"euclidean"`, `"dotproduct"`. |
| `includeSparseVectors` | boolean | no |  | Include Sparse Vectors. Add a sparse vector field for keyword or hybrid search. |
| `fullTextFields` | array | no |  | Full-Text Fields. Names of document text fields searched by full-text search, e.g. ["title", "body"]. Setting this makes a documents index. |
| `fullTextLanguage` | string | no |  | Full-Text Language. Language code for full-text search, e.g. "en". Defaults to "en". |
| `cloud` | string | no |  | Cloud. Public cloud for the index: aws, gcp or azure. Set together with Region; defaults to aws us-east-1. One of `"aws"`, `"gcp"`, `"azure"`. |
| `region` | string | no |  | Region. Cloud region for the index, e.g. "us-east-1" on aws, "us-central1" on gcp, "eastus2" on azure. |
| `deletionProtection` | string | no |  | Deletion Protection. Set to "enabled" to block deleting the index until it is set back to "disabled". Leave empty to keep the default (disabled) or the current value. One of `"enabled"`, `"disabled"`. |
| `tags` | JSON | no |  | Tags. Index tags as a JSON object of string values, e.g. {"team": "search"}. At most 20 tags; set a value to "" to remove that tag. |
| `readNodeType` | string | no |  | Dedicated Node Type. Set to use dedicated read nodes instead of on-demand reads: "b1" (balanced) or "t1" (higher throughput). Needs Read Replicas and Read Shards too. One of `"b1"`, `"t1"`. |
| `readReplicas` | number | no |  | Read Replicas. Number of dedicated read replicas. Used only with Dedicated Node Type. |
| `readShards` | number | no |  | Read Shards. Number of dedicated read shards. Used only with Dedicated Node Type. |

Output fields:

- `name`: Index Name
- `host`: Host
- `status`: Status
- `status.ready`: Ready (boolean)
- `status.state`: State
- `deployment`: Deployment
- `deployment.deploymentType`: Deployment Type
- `deployment.cloud`: Cloud
- `deployment.region`: Region
- `deployment.environment`: Environment
- `readCapacity`: Read Capacity
- `readCapacity.mode`: Mode
- `readCapacity.status`: Status
- `readCapacity.status.state`: State
- `schema`: Schema
- `schema.fields`: Fields (an object whose keys vary)
- `schema.fields.type`: Type
- `schema.fields.dimension`: Dimension (number)
- `schema.fields.metric`: Metric
- `tags`: Tags (an object whose keys vary)
- `deletionProtection`: Deletion Protection

### `pinecone_create_index_for_model`

**Create Index for Embedding Model.** Creates a legacy integrated index: Pinecone embeds the text in Text Field with the hosted Model on write and on search. Use Upsert Text Records and Search Text Records with it. Pick a model from List Models. The index starts initializing; check readiness with Get Index. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Index Name. Unique name, 1-45 lowercase letters, digits or "-", starting and ending with a letter or digit. |
| `cloud` | string | yes |  | Cloud. Public cloud that hosts the index: aws, gcp or azure. One of `"aws"`, `"gcp"`, `"azure"`. |
| `region` | string | yes |  | Region. Cloud region for the index, e.g. "us-east-1" on aws, "us-central1" on gcp, "eastus2" on azure. |
| `model` | string | yes |  | Model. Hosted embedding model name, from List Models, e.g. "llama-text-embed-v2" or "pinecone-sparse-english-v0". |
| `textField` | string | yes |  | Text Field. Name of the record field that holds the text to embed, e.g. "chunk_text". |
| `metric` | string | no |  | Metric. Distance metric. Defaults to the model's recommended metric. One of `"cosine"`, `"euclidean"`, `"dotproduct"`. |
| `dimension` | number | no |  | Dimension. Embedding dimension, for models that support several. Defaults to the model's default. |
| `readParameters` | JSON | no |  | Read Parameters. Model parameters used when embedding queries, e.g. {"input_type": "query", "truncate": "END"}. |
| `writeParameters` | JSON | no |  | Write Parameters. Model parameters used when embedding records, e.g. {"input_type": "passage", "truncate": "END"}. |
| `deletionProtection` | string | no |  | Deletion Protection. Set to "enabled" to block deleting the index until it is set back to "disabled". Leave empty to keep the default (disabled) or the current value. One of `"enabled"`, `"disabled"`. |
| `tags` | JSON | no |  | Tags. Index tags as a JSON object of string values, e.g. {"team": "search"}. At most 20 tags; set a value to "" to remove that tag. |
| `readNodeType` | string | no |  | Dedicated Node Type. Set to use dedicated read nodes instead of on-demand reads: "b1" (balanced) or "t1" (higher throughput). Needs Read Replicas and Read Shards too. One of `"b1"`, `"t1"`. |
| `readReplicas` | number | no |  | Read Replicas. Number of dedicated read replicas. Used only with Dedicated Node Type. |
| `readShards` | number | no |  | Read Shards. Number of dedicated read shards. Used only with Dedicated Node Type. |

Output fields:

- `name`: Index Name
- `host`: Host
- `status`: Status
- `status.ready`: Ready (boolean)
- `status.state`: State
- `deployment`: Deployment
- `deployment.deploymentType`: Deployment Type
- `deployment.cloud`: Cloud
- `deployment.region`: Region
- `deployment.environment`: Environment
- `readCapacity`: Read Capacity
- `readCapacity.mode`: Mode
- `readCapacity.status`: Status
- `readCapacity.status.state`: State
- `schema`: Schema
- `schema.fields`: Fields (an object whose keys vary)
- `schema.fields.type`: Type
- `schema.fields.dimension`: Dimension (number)
- `schema.fields.metric`: Metric
- `tags`: Tags (an object whose keys vary)
- `deletionProtection`: Deletion Protection

### `pinecone_configure_index`

**Configure Index.** Updates only the settings you set on an existing index: deletion protection, tags (a tag set to "" is removed), read capacity (on-demand or dedicated read nodes), pod replicas and pod type (existing pod-based indexes only), and the read/write parameters of a legacy integrated index's embedded field. Settings left empty stay as they are. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `deletionProtection` | string | no |  | Deletion Protection. Set to "enabled" to block deleting the index until it is set back to "disabled". Leave empty to keep the default (disabled) or the current value. One of `"enabled"`, `"disabled"`. |
| `tags` | JSON | no |  | Tags. Index tags as a JSON object of string values, e.g. {"team": "search"}. At most 20 tags; set a value to "" to remove that tag. |
| `readCapacityMode` | string | no |  | Read Capacity Mode. Switch read capacity. "Dedicated" also needs Dedicated Node Type, Read Replicas and Read Shards. One of `"OnDemand"`, `"Dedicated"`. |
| `readNodeType` | string | no |  | Dedicated Node Type. Set to use dedicated read nodes instead of on-demand reads: "b1" (balanced) or "t1" (higher throughput). Needs Read Replicas and Read Shards too. One of `"b1"`, `"t1"`. |
| `readReplicas` | number | no |  | Read Replicas. Number of dedicated read replicas. Used only with Dedicated Node Type. |
| `readShards` | number | no |  | Read Shards. Number of dedicated read shards. Used only with Dedicated Node Type. |
| `podReplicas` | number | no |  | Pod Replicas. New replica count, for existing pod-based indexes only. |
| `podType` | string | no |  | Pod Type. New pod size, e.g. "p1.x2", for existing pod-based indexes only. |
| `embedFieldName` | string | no |  | Embedded Field Name. Name of the embedded text field of a legacy integrated index (shown in Get Index schema) whose parameters you change. |
| `embedReadParameters` | JSON | no |  | Embedding Read Parameters. New query-time model parameters for Embedded Field Name, e.g. {"input_type": "query"}. |
| `embedWriteParameters` | JSON | no |  | Embedding Write Parameters. New write-time model parameters for Embedded Field Name, e.g. {"input_type": "passage"}. |

Output fields:

- `name`: Index Name
- `host`: Host
- `status`: Status
- `status.ready`: Ready (boolean)
- `status.state`: State
- `deployment`: Deployment
- `deployment.deploymentType`: Deployment Type
- `deployment.cloud`: Cloud
- `deployment.region`: Region
- `deployment.environment`: Environment
- `readCapacity`: Read Capacity
- `readCapacity.mode`: Mode
- `readCapacity.status`: Status
- `readCapacity.status.state`: State
- `schema`: Schema
- `schema.fields`: Fields (an object whose keys vary)
- `schema.fields.type`: Type
- `schema.fields.dimension`: Dimension (number)
- `schema.fields.metric`: Metric
- `tags`: Tags (an object whose keys vary)
- `deletionProtection`: Deletion Protection

### `pinecone_delete_index`

**Delete Index.** Permanently deletes an index and every record in it; this cannot be undone. Fails while deletion protection is enabled (turn it off with Configure Index first). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `indexName`: Index Name

### `pinecone_get_index_stats`

**Get Index Stats.** Gets statistics for a vector index: total record count, record count per namespace, dimension, metric and fullness. Optionally counts only records matching a metadata filter, on pod-based indexes only: serverless indexes reject a filter. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `filter` | JSON | no |  | Metadata Filter. Pod-based indexes only: count only records whose metadata matches this filter, e.g. {"genre": {"$eq": "drama"}}. Serverless indexes reject it. |

Output fields:

- `namespaces`: Namespaces (an object whose keys vary)
- `namespaces.recordCount`: Record Count (number)
- `dimension`: Dimension (number)
- `indexFullness`: Index Fullness (number)
- `totalRecordCount`: Total Record Count (number)

### `pinecone_upsert_vectors`

**Upsert Vectors.** Writes up to 1000 vector records into a namespace of a vectors index; a record with an existing ID is overwritten. Each record is {"id", "values" (dense), "sparseValues" ({"indices", "values"}), "metadata"}; values must match the index dimension. Does not work on documents indexes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `vectors` | array | yes |  | Vectors. Records to write, e.g. [{"id": "vec-1", "values": [0.1, 0.2, 0.3], "metadata": {"genre": "drama", "year": 2020}}]. Metadata values are strings, numbers, booleans or lists of strings. |

Output fields:

- `upsertedCount`: Upserted Count (number)
- `ids`: IDs

### `pinecone_fetch_vectors`

**Fetch Vectors.** Gets vector records by exact ID from a namespace, with their values and metadata. IDs that do not exist are simply missing from the result. For similarity search use Query Vectors. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `ids` | array | yes |  | Vector IDs. IDs of the records to get, e.g. ["vec-1", "vec-2"], from List Vector IDs or Query Vectors. |

Output fields:

- `records`: Records (an object whose keys vary)
- `records.id`: Vector ID
- `records.values`: Values
- `records.sparseValues`: Sparse Values
- `records.sparseValues.indices`: Indices
- `records.sparseValues.values`: Values
- `records.metadata`: Metadata (an object whose keys vary)
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)

### `pinecone_fetch_vectors_by_metadata`

**Fetch Vectors by Metadata.** Gets vector records whose metadata matches a filter, one page at a time, without a query vector. Pass the returned pagination token with the same filter for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `filter` | JSON | yes |  | Metadata Filter. Metadata filter, e.g. {"genre": {"$eq": "drama"}, "year": {"$gte": 2020}}. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-10000. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `records`: Records (an object whose keys vary)
- `records.id`: Vector ID
- `records.values`: Values
- `records.sparseValues`: Sparse Values
- `records.sparseValues.indices`: Indices
- `records.sparseValues.values`: Values
- `records.metadata`: Metadata (an object whose keys vary)
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_list_vector_ids`

**List Vector IDs.** Lists record IDs in a namespace of a serverless vectors index, optionally only IDs starting with a prefix, one page at a time. Pass the returned pagination token with the same prefix for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `prefix` | string | no |  | ID Prefix. Only list IDs that start with this text, e.g. "doc1#". |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `vectors`: Vectors
- `vectors[].id`: Vector ID
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_update_vector`

**Update Vector.** Updates one record by ID, or every record matching a metadata filter (set exactly one of Vector ID or Filter). Only what you set changes: new dense values, new sparse values, and metadata keys to set (other metadata keys are kept). A filter update can only set metadata. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `id` | string | no |  | Vector ID. ID of the record to update, from List Vector IDs or Query Vectors. |
| `filter` | JSON | no |  | Filter. Update every record matching this metadata filter instead of one ID, e.g. {"genre": {"$eq": "drama"}}. |
| `values` | array | no |  | Values. New dense values, e.g. [0.1, 0.2, 0.3]. Must match the index dimension. |
| `sparseIndices` | array | no |  | Sparse Indices. Sparse vector positions, e.g. [10, 45]. Same length as Sparse Values. |
| `sparseValues` | array | no |  | Sparse Values. Sparse vector values, e.g. [0.5, 0.3]. Same length as Sparse Indices. |
| `setMetadata` | JSON | no |  | Set Metadata. Metadata keys to set or overwrite, e.g. {"genre": "comedy"}. Keys not listed are kept. |

Output fields:

- `updated`: Updated (boolean)
- `id`: Vector ID
- `filter`: Filter

### `pinecone_delete_vectors`

**Delete Vectors.** Permanently deletes records from a namespace: the listed IDs, every record matching a metadata filter, or every record in the namespace. Set exactly one of Vector IDs, Filter or Delete All. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `ids` | array | no |  | Vector IDs. IDs of the records to delete, e.g. ["vec-1", "vec-2"], up to 1000. |
| `filter` | JSON | no |  | Filter. Delete every record matching this metadata filter, e.g. {"genre": {"$eq": "drama"}}. |
| `deleteAll` | boolean | no |  | Delete All. Delete every record in the namespace. |

Output fields:

- `deleted`: Deleted (boolean)
- `mode`: Mode
- `ids`: IDs
- `filter`: Filter
- `namespace`: Namespace

### `pinecone_query_vectors`

**Query Vectors.** Similarity search in a namespace of a vectors index: returns the Top K nearest records with scores. Query by a dense vector (optionally plus sparse values for hybrid search) or by the ID of a stored record; set exactly one of Query Vector or Query Vector ID. Optional metadata filter narrows matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `topK` | number | yes |  | Top K. Number of matches to return, 1-10000. |
| `vector` | array | no |  | Query Vector. Dense query vector, e.g. [0.1, 0.2, 0.3]. Must match the index dimension. |
| `id` | string | no |  | Query Vector ID. ID of a stored record to use as the query, instead of Query Vector. |
| `sparseIndices` | array | no |  | Sparse Indices. Sparse vector positions, e.g. [10, 45]. Same length as Sparse Values. |
| `sparseValues` | array | no |  | Sparse Values. Sparse vector values, e.g. [0.5, 0.3]. Same length as Sparse Indices. |
| `filter` | JSON | no |  | Metadata Filter. Only match records whose metadata matches, e.g. {"genre": {"$in": ["comedy", "drama"]}}. |
| `includeValues` | boolean | no |  | Include Values. Return each match's vector values. |
| `includeMetadata` | boolean | no |  | Include Metadata. Return each match's metadata. |

Output fields:

- `matches`: Matches
- `matches[].id`: Vector ID
- `matches[].score`: Score (number)
- `matches[].values`: Values
- `matches[].sparseValues`: Sparse Values
- `matches[].sparseValues.indices`: Indices
- `matches[].sparseValues.values`: Values
- `matches[].metadata`: Metadata (an object whose keys vary)
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)

### `pinecone_list_namespaces`

**List Namespaces.** Lists the namespaces of an index with their record counts, optionally only names starting with a prefix, one page at a time. Pass the returned pagination token with the same prefix for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `prefix` | string | no |  | Name Prefix. Only list namespaces whose name starts with this text. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `namespaces`: Namespaces
- `namespaces[].name`: Namespace
- `namespaces[].recordCount`: Record Count
- `namespaces[].sizeBytes`: Size (filesize)
- `namespaces[].schema`: Schema
- `namespaces[].schema.fields`: Filterable Fields (an object whose keys vary)
- `namespaces[].schema.fields.filterable`: Filterable (boolean)
- `totalCount`: Total Count (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_create_namespace`

**Create Namespace.** Creates an empty namespace in a serverless index, optionally listing the metadata fields to index for filtering (other fields are then not filterable). Writing records to a new namespace also creates it, so this is only needed to set filterable fields up front. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `name` | string | yes |  | Namespace Name. Name of the new namespace. |
| `filterableFields` | array | no |  | Filterable Metadata Fields. Metadata field names to index for filtering, e.g. ["genre", "year"]. Leave empty to index every field. |

Output fields:

- `name`: Namespace
- `recordCount`: Record Count
- `sizeBytes`: Size (filesize)
- `schema`: Schema
- `schema.fields`: Filterable Fields (an object whose keys vary)
- `schema.fields.filterable`: Filterable (boolean)

### `pinecone_get_namespace`

**Get Namespace.** Gets one namespace of an index by name: record count and indexed metadata fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | yes |  | Namespace. Namespace name, from List Namespaces. |

Output fields:

- `name`: Namespace
- `recordCount`: Record Count
- `sizeBytes`: Size (filesize)

### `pinecone_delete_namespace`

**Delete Namespace.** Permanently deletes a namespace and every record in it; this cannot be undone. Serverless indexes only. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | yes |  | Namespace. Namespace name, from List Namespaces. |

Output fields:

- `deleted`: Deleted (boolean)
- `namespace`: Namespace

### `pinecone_list_namespace_aliases`

**List Namespace Aliases.** Lists the namespace aliases of an index and the namespace each points to, one page at a time, optionally filtered by name prefix or target namespace. Pass the returned pagination token with the same filters for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `prefix` | string | no |  | Name Prefix. Only list aliases whose name starts with this text. |
| `targetNamespace` | string | no |  | Target Namespace. Only list aliases that point to this namespace. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `namespace_aliases`: Namespace Aliases
- `namespace_aliases[].name`: Alias Name
- `namespace_aliases[].target_namespace`: Target Namespace
- `namespace_aliases[].created_at`: Created At (datetime)
- `namespace_aliases[].updated_at`: Updated At (datetime)
- `total_count`: Total Count (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_create_namespace_alias`

**Create Namespace Alias.** Creates a namespace alias: a second name that reads and writes go to the target namespace through. Repoint it later with Repoint Namespace Alias to switch traffic without changing callers. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `aliasName` | string | yes |  | Alias Name. Name of the new alias. |
| `targetNamespace` | string | yes |  | Target Namespace. Namespace the alias points to, from List Namespaces. |

Output fields:

- `name`: Alias Name
- `target_namespace`: Target Namespace
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `pinecone_get_namespace_alias`

**Get Namespace Alias.** Gets one namespace alias by name and the namespace it points to. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `aliasName` | string | yes |  | Alias Name. Namespace alias name, from List Namespace Aliases. |

Output fields:

- `name`: Alias Name
- `target_namespace`: Target Namespace
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `pinecone_repoint_namespace_alias`

**Repoint Namespace Alias.** Points an existing namespace alias at a different target namespace; callers using the alias switch over at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `aliasName` | string | yes |  | Alias Name. Namespace alias name, from List Namespace Aliases. |
| `targetNamespace` | string | yes |  | Target Namespace. Namespace the alias points to, from List Namespaces. |

Output fields:

- `name`: Alias Name
- `target_namespace`: Target Namespace
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `pinecone_delete_namespace_alias`

**Delete Namespace Alias.** Deletes a namespace alias. The namespace it pointed to and its records are kept. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `aliasName` | string | yes |  | Alias Name. Namespace alias name, from List Namespace Aliases. |

Output fields:

- `deleted`: Deleted (boolean)
- `aliasName`: Alias Name

### `pinecone_upsert_documents`

**Upsert Documents.** Writes documents into a namespace; a document with an existing "_id" is replaced whole. Each document is {"_id": "...", <field>: <value>} where fields match the index schema (text fields, "embedding" dense values) plus any metadata fields. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `documents` | array | yes |  | Documents. Documents to write, e.g. [{"_id": "doc-1", "title": "Intro", "body": "Pinecone is a vector database.", "year": 2024}]. |

Output fields:

- `upsertedCount`: Upserted Count (number)

### `pinecone_fetch_documents`

**Fetch Documents.** Gets documents from a namespace by exact IDs or by a metadata filter (set exactly one), returning the fields you ask for, one page at a time. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `ids` | array | no |  | Document IDs. IDs of the documents to get, e.g. ["doc-1"], from List Documents or Search Documents. |
| `filter` | JSON | no |  | Filter. Metadata filter selecting documents, e.g. {"year": {"$gte": 2020}}. |
| `includeFields` | array | no |  | Include Fields. Document fields to return, e.g. ["title", "body"]. Leave empty to return only IDs and scores. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 10. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `documents`: Documents (an object whose keys vary)
- `documents._id`: Document ID
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_list_documents`

**List Documents.** Lists document IDs in a namespace, optionally only IDs starting with a prefix, one page at a time. Pass the returned pagination token with the same prefix for the next page. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `prefix` | string | no |  | ID Prefix. Only list IDs that start with this text. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `documents`: Documents
- `documents[]._id`: Document ID
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_search_documents`

**Search Documents.** Searches a namespace and returns the Top K documents. Scoring Method: "text" (BM25 over Fields with Query), "query_string" (Lucene syntax in Query), "dense_vector" (Query Vector against Field, e.g. "embedding") or "sparse_vector" (Sparse Indices/Values against Field). Optional metadata filter. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `scoringMethod` | string | yes |  | Scoring Method. How documents are ranked: text, query_string, dense_vector or sparse_vector. One of `"text"`, `"query_string"`, `"dense_vector"`, `"sparse_vector"`. |
| `topK` | number | yes |  | Top K. Number of documents to return, 1-10000. |
| `query` | string | no |  | Query. Text query, for text and query_string scoring. |
| `fields` | array | no |  | Fields. Full-text fields to search, for text scoring, e.g. ["title", "body"]. |
| `field` | string | no |  | Field. Vector field to score against, for dense_vector or sparse_vector scoring, e.g. "embedding". |
| `vector` | array | no |  | Query Vector. Dense query vector, for dense_vector scoring. |
| `sparseIndices` | array | no |  | Sparse Indices. Sparse query positions, for sparse_vector scoring. |
| `sparseValues` | array | no |  | Sparse Values. Sparse query values, for sparse_vector scoring. |
| `filter` | JSON | no |  | Metadata Filter. Only return documents matching this filter, e.g. {"year": {"$gte": 2020}}. |
| `includeFields` | array | no |  | Include Fields. Document fields to return, e.g. ["title", "body"]. Leave empty to return only IDs and scores. |

Output fields:

- `matches`: Matches
- `matches[]._id`: Document ID
- `matches[]._score`: Score (number)
- `matches[]`: Document Fields (an object whose keys vary)
- `namespace`: Namespace
- `usage`: Usage
- `usage.readUnits`: Read Units (number)

### `pinecone_update_documents`

**Update Documents.** Patches documents without replacing them: either per-ID patches in Documents ([{"_id", <field>: <new value>, "_remove_fields": [...]}]), or Set Fields / Remove Fields applied to every document matching Filter. Set exactly one of Documents or Filter. Fields not mentioned are kept. Remove Fields with Filter removes metadata fields only; remove full-text or vector fields per document. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `documents` | array | no |  | Documents. Per-ID patches, e.g. [{"_id": "doc-1", "year": 2025, "_remove_fields": ["draft"]}]. |
| `filter` | JSON | no |  | Filter. Patch every document matching this metadata filter, e.g. {"status": "draft"}. |
| `setFields` | JSON | no |  | Set Fields. With Filter: fields to set, e.g. {"status": "published"}. |
| `removeFields` | array | no |  | Remove Fields. With Filter: metadata field names to remove, e.g. ["draft_notes"]. Full-text and vector fields can only be removed per document, with "_remove_fields" in Documents. |

Output fields:

- `updated`: Updated (boolean)
- `ids`: IDs
- `filter`: Filter
- `matchedRecords`: Matched Records (number)

### `pinecone_delete_documents`

**Delete Documents.** Permanently deletes documents from a namespace: the listed IDs, every document matching a metadata filter, or every document in the namespace. Set exactly one of Document IDs, Filter or Delete All. Cannot be undone. Works only on documents indexes (created by Create Index with Full-Text Fields). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `ids` | array | no |  | Document IDs. IDs of the documents to delete, e.g. ["doc-1"]. |
| `filter` | JSON | no |  | Filter. Delete every document matching this metadata filter. |
| `deleteAll` | boolean | no |  | Delete All. Delete every document in the namespace. |

Output fields:

- `deleted`: Deleted (boolean)
- `mode`: Mode
- `ids`: IDs
- `filter`: Filter
- `namespace`: Namespace
- `matchedRecords`: Matched Records (number)

### `pinecone_upsert_text_records`

**Upsert Text Records.** Writes up to 96 records into a namespace of an index made by Create Index for Embedding Model; Pinecone embeds the index's text field for you. Each record is {"_id": "...", <text field>: "...", <other metadata fields>}; a record with an existing ID is overwritten. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `records` | array | yes |  | Records. Records to write, e.g. [{"_id": "rec-1", "chunk_text": "Apples are rich in fiber.", "category": "nutrition"}]. The text field name is the one given when the index was created. |

Output fields:

- `upsertedCount`: Upserted Count (number)
- `ids`: IDs

### `pinecone_search_text_records`

**Search Text Records.** Searches a namespace and returns the Top K records. Query by Query Text (needs an index from Create Index for Embedding Model), by Query Vector, or by Query Record ID; set exactly one. Optional metadata filter, returned Fields, and reranking with a hosted model (from List Models) over Rerank Fields. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `namespace` | string | no |  | Namespace. Namespace inside the index, from List Namespaces. Leave empty for the default namespace ("__default__"). |
| `topK` | number | yes |  | Top K. Number of records to return. |
| `queryText` | string | no |  | Query Text. Text to search for; Pinecone embeds it with the index's model. |
| `vector` | array | no |  | Query Vector. Dense query vector, e.g. [0.1, 0.2]. |
| `id` | string | no |  | Query Record ID. ID of a stored record to use as the query. |
| `filter` | JSON | no |  | Metadata Filter. Only match records whose metadata matches, e.g. {"category": {"$eq": "nutrition"}}. |
| `fields` | array | no |  | Fields. Record fields to return, e.g. ["chunk_text", "category"]. Leave empty for all. |
| `rerankModel` | string | no |  | Rerank Model. Hosted reranking model, from List Models, e.g. "bge-reranker-v2-m3". Needs Rerank Fields and Query Text. |
| `rerankFields` | array | no |  | Rerank Fields. Record fields the reranker reads, e.g. ["chunk_text"]. |
| `rerankTopN` | number | no |  | Rerank Top N. Number of reranked records to return. Defaults to Top K. |

Output fields:

- `result`: Result
- `result.hits`: Hits
- `result.hits[]._id`: Record ID
- `result.hits[]._score`: Score (number)
- `result.hits[].fields`: Fields (an object whose keys vary)
- `usage`: Usage
- `usage.readUnits`: Read Units (number)
- `usage.embedTotalTokens`: Embedding Tokens (number)
- `usage.rerankUnits`: Rerank Units (number)

### `pinecone_start_import`

**Start Import.** Starts an asynchronous import of Parquet (vectors indexes) or JSONL (documents indexes) files from an S3, GCS or Azure storage URI into a serverless index, and returns the import ID. Poll it with Get Import. The URI scheme must match the index cloud: s3:// for aws, gs:// for gcp, https:// (Azure Blob) for azure. The import cannot target an existing namespace. Private buckets need a storage integration ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `uri` | string | yes |  | Storage URI. Directory prefix to import, e.g. "s3://my-bucket/vectors/". Use s3:// for an aws index, gs:// for gcp, https:// for azure. |
| `integrationId` | string | no |  | Storage Integration ID. ID of the storage integration set up in the Pinecone console, for private buckets. |
| `errorMode` | string | no |  | On Error. "continue" skips bad records, "abort" stops the import. Defaults to continue. One of `"continue"`, `"abort"`. |

Output fields:

- `id`: Import ID

### `pinecone_list_imports`

**List Imports.** Lists the recent bulk imports of an index with status and progress, one page at a time. Pass the returned pagination token for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `data`: Imports
- `data[].id`: Import ID
- `data[].uri`: Storage URI
- `data[].status`: Status
- `data[].percentComplete`: Percent Complete (number)
- `data[].recordsImported`: Records Imported (number)
- `data[].error`: Error
- `data[].createdAt`: Created At (datetime)
- `data[].finishedAt`: Finished At (datetime)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_get_import`

**Get Import.** Gets one bulk import by ID, once: status, percent complete, records imported and any error. Use it to poll an import started with Start Import. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `importId` | string | yes |  | Import ID. Import operation ID, from Start Import or List Imports. |

Output fields:

- `id`: Import ID
- `uri`: Storage URI
- `status`: Status
- `percentComplete`: Percent Complete (number)
- `recordsImported`: Records Imported (number)
- `error`: Error
- `createdAt`: Created At (datetime)
- `finishedAt`: Finished At (datetime)

### `pinecone_cancel_import`

**Cancel Import.** Cancels a bulk import that has not finished. Records already imported stay in the index. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `indexName` | string | yes |  | Index Name. Name of the index, from List Indexes. The action looks up the index host itself. |
| `importId` | string | yes |  | Import ID. Import operation ID, from Start Import or List Imports. |

Output fields:

- `cancelled`: Cancelled (boolean)
- `importId`: Import ID

### `pinecone_generate_embeddings`

**Generate Embeddings.** Embeds up to 96 texts with a hosted model (from List Models) and returns one vector per input, in order. Most models (e.g. llama-text-embed-v2, multilingual-e5-large) require Input Type. Use the vectors with Upsert Vectors or Query Vectors on an index of the same dimension. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. Embedding model, from List Models, e.g. "llama-text-embed-v2", "multilingual-e5-large" or "pinecone-sparse-english-v0". |
| `inputs` | array | yes |  | Texts. Texts to embed, e.g. ["Apples are rich in fiber."]. |
| `inputType` | string | no |  | Input Type. "passage" for text you store, "query" for text you search with. One of `"passage"`, `"query"`. |
| `parameters` | JSON | no |  | Other Parameters. Other model parameters as strings, e.g. {"truncate": "END", "dimension": "512"}. |

Output fields:

- `model`: Model
- `vectorType`: Vector Type
- `data`: Embeddings
- `data[].vectorType`: Vector Type
- `data[].values`: Values
- `data[].sparseIndices`: Sparse Indices
- `data[].sparseValues`: Sparse Values
- `usage`: Usage
- `usage.totalTokens`: Total Tokens (number)

### `pinecone_rerank_documents`

**Rerank Documents.** Scores documents against a query with a hosted reranking model (from List Models) and returns them most relevant first with scores and original positions. Documents are strings, or objects whose Rank Fields hold the text. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes |  | Model. Reranking model, from List Models, e.g. "bge-reranker-v2-m3" or "cohere-rerank-3.5". |
| `query` | string | yes |  | Query. The question the documents are ranked against. |
| `documents` | array | yes |  | Documents. Texts, or objects of string fields, e.g. ["Apples are…"] or [{"id": "1", "text": "Apples are…"}]. |
| `rankFields` | array | no |  | Rank Fields. For object documents: the field(s) holding the text. Defaults to ["text"]. |
| `topN` | number | no |  | Top N. Number of documents to return. Defaults to all. |
| `returnDocuments` | boolean | no |  | Return Documents. Include each document in the result, not just its index and score. |

Output fields:

- `model`: Model
- `data`: Ranked Documents
- `data[].index`: Input Position (number)
- `data[].score`: Score (number)
- `data[].document`: Document (an object whose keys vary)
- `usage`: Usage
- `usage.rerankUnits`: Rerank Units (number)

### `pinecone_list_models`

**List Models.** Lists the Pinecone-hosted models with their type (embed or rerank), vector type, dimensions and limits. Use a model name with Generate Embeddings, Rerank Documents or Create Index for Embedding Model. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. Only list embedding or reranking models. One of `"embed"`, `"rerank"`. |
| `vectorType` | string | no |  | Vector Type. Only list embedding models producing dense or sparse vectors. One of `"dense"`, `"sparse"`. |

Output fields:

- `models`: Models
- `models[].model`: Model
- `models[].shortDescription`: Description
- `models[].type`: Type
- `models[].vectorType`: Vector Type
- `models[].defaultDimension`: Default Dimension (number)
- `models[].modality`: Modality
- `models[].maxSequenceLength`: Max Sequence Length (number)
- `models[].maxBatchSize`: Max Batch Size (number)
- `models[].providerName`: Provider
- `models[].supportedDimensions`: Supported Dimensions
- `models[].supportedMetrics`: Supported Metrics
- `models[].supportedParameters`: Supported Parameters
- `models[].supportedParameters[].parameter`: Parameter
- `models[].supportedParameters[].type`: Type
- `models[].supportedParameters[].valueType`: Value Type
- `models[].supportedParameters[].required`: Required (boolean)
- `models[].supportedParameters[].allowedValues`: Allowed Values
- `models[].supportedParameters[]._default`: Default
- `models[].supportedParameters[].min`: Min (number)
- `models[].supportedParameters[].max`: Max (number)

### `pinecone_get_model`

**Get Model.** Gets one hosted model by name: type, supported dimensions, metrics, parameters and limits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `modelName` | string | yes |  | Model Name. Hosted model name, from List Models, e.g. "llama-text-embed-v2". |

Output fields:

- `model`: Model
- `shortDescription`: Description
- `type`: Type
- `vectorType`: Vector Type
- `defaultDimension`: Default Dimension (number)
- `modality`: Modality
- `maxSequenceLength`: Max Sequence Length (number)
- `maxBatchSize`: Max Batch Size (number)
- `providerName`: Provider
- `supportedDimensions`: Supported Dimensions
- `supportedMetrics`: Supported Metrics
- `supportedParameters`: Supported Parameters
- `supportedParameters[].parameter`: Parameter
- `supportedParameters[].type`: Type
- `supportedParameters[].valueType`: Value Type
- `supportedParameters[].required`: Required (boolean)
- `supportedParameters[].allowedValues`: Allowed Values
- `supportedParameters[]._default`: Default
- `supportedParameters[].min`: Min (number)
- `supportedParameters[].max`: Max (number)

### `pinecone_list_assistants`

**List Assistants.** Lists every assistant in the project with its name, status, host, instructions and metadata. Use the name with the other assistant actions. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `assistants`: Assistants
- `assistants[].name`: Assistant Name
- `assistants[].instructions`: Instructions
- `assistants[].metadata`: Metadata (an object whose keys vary)
- `assistants[].status`: Status
- `assistants[].host`: Host (url)
- `assistants[].region`: Region
- `assistants[].createdAt`: Created At (datetime)
- `assistants[].updatedAt`: Updated At (datetime)

### `pinecone_create_assistant`

**Create Assistant.** Creates an assistant that answers questions from files you add with Upload Assistant File. It starts initializing; check readiness with Get Assistant. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Assistant Name. Unique name, lowercase letters, digits or "-". |
| `instructions` | string | no |  | Instructions. Directions for how the assistant answers, e.g. "Answer in one paragraph and cite the policy.". |
| `metadata` | JSON | no |  | Metadata. String key-value pairs to store, e.g. {"team": "support"}. |
| `region` | string | no |  | Region. Where the assistant's data is stored. Defaults to us. One of `"us"`, `"eu"`. |

Output fields:

- `name`: Assistant Name
- `instructions`: Instructions
- `metadata`: Metadata (an object whose keys vary)
- `status`: Status
- `host`: Host (url)
- `region`: Region
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `pinecone_get_assistant`

**Get Assistant.** Gets one assistant by name: status (Initializing, Ready, Failed…), host, instructions and metadata. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |

Output fields:

- `name`: Assistant Name
- `instructions`: Instructions
- `metadata`: Metadata (an object whose keys vary)
- `status`: Status
- `host`: Host (url)
- `region`: Region
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `pinecone_update_assistant`

**Update Assistant.** Updates only what you set on an assistant: instructions, and metadata (replaces the whole metadata object). Settings left empty stay as they are. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `instructions` | string | no |  | Instructions. New directions for how the assistant answers. |
| `metadata` | JSON | no |  | Metadata. New string key-value pairs; replaces the current metadata. |

Output fields:

- `instructions`: Instructions
- `metadata`: Metadata (an object whose keys vary)

### `pinecone_delete_assistant`

**Delete Assistant.** Permanently deletes an assistant and every file uploaded to it; this cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |

Output fields:

- `deleted`: Deleted (boolean)
- `assistantName`: Assistant Name

### `pinecone_chat_with_assistant`

**Chat with Assistant.** Sends the conversation to an assistant and returns its answer grounded in the assistant's files, with citations to the file pages used. Not streamed. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `messages` | array | yes |  | Messages. Conversation so far, oldest first, e.g. [{"role": "user", "content": "What is our refund policy?"}]. Roles are "user" or "assistant". |
| `model` | string | no |  | Model. Large language model to answer with, e.g. "gpt-4o", "claude-3-5-sonnet" or "gemini-2.5-pro". Defaults to gpt-4o. |
| `temperature` | number | no |  | Temperature. Randomness of the answer, 0-2. Lower is more deterministic. |
| `filter` | JSON | no |  | File Metadata Filter. Only use files whose metadata matches, e.g. {"department": "support"}. |
| `jsonResponse` | boolean | no |  | JSON Answer. Ask for the answer as a JSON string. |
| `includeHighlights` | boolean | no |  | Include Highlights. Include the cited text snippets in the citations. |

Output fields:

- `id`: Response ID
- `message`: Message
- `message.role`: Role
- `message.content`: Content
- `finishReason`: Finish Reason
- `model`: Model
- `citations`: Citations
- `citations[].position`: Position (number)
- `citations[].references`: References
- `citations[].references[].file`: File
- `citations[].references[].file.id`: File ID
- `citations[].references[].file.name`: File Name
- `citations[].references[].file.size`: Size (filesize)
- `citations[].references[].file.metadata`: Metadata (an object whose keys vary)
- `citations[].references[].file.status`: Status
- `citations[].references[].file.multimodal`: Multimodal (boolean)
- `citations[].references[].file.createdOn`: Created On (datetime)
- `citations[].references[].file.updatedOn`: Updated On (datetime)
- `citations[].references[].file.signedUrl`: Download URL (url)
- `citations[].references[].pages`: Pages
- `citations[].references[].highlight`: Highlight
- `citations[].references[].highlight.type`: Type
- `citations[].references[].highlight.content`: Content
- `contextSnippetCount`: Context Snippet Count (number)
- `contentFilterResults`: Content Filter Results
- `usage`: Usage
- `usage.promptTokens`: Prompt Tokens (number)
- `usage.completionTokens`: Completion Tokens (number)
- `usage.totalTokens`: Total Tokens (number)

### `pinecone_chat_completion_with_assistant`

**Chat with Assistant (OpenAI Format).** Same as Chat with Assistant but returns an OpenAI-compatible chat completion (choices, usage) without citations. Use it when the next step expects OpenAI's format. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `messages` | array | yes |  | Messages. Conversation so far, oldest first, e.g. [{"role": "user", "content": "What is our refund policy?"}]. Roles are "user" or "assistant". |
| `model` | string | no |  | Model. Large language model to answer with, e.g. "gpt-4o", "claude-3-5-sonnet" or "gemini-2.5-pro". Defaults to gpt-4o. |
| `temperature` | number | no |  | Temperature. Randomness of the answer, 0-2. Lower is more deterministic. |
| `filter` | JSON | no |  | File Metadata Filter. Only use files whose metadata matches, e.g. {"department": "support"}. |

Output fields:

- `id`: Response ID
- `choices`: Choices
- `choices[].index`: Index (number)
- `choices[].message`: Message
- `choices[].message.role`: Role
- `choices[].message.content`: Content
- `choices[].finishReason`: Finish Reason
- `model`: Model
- `usage`: Usage
- `usage.promptTokens`: Prompt Tokens (number)
- `usage.completionTokens`: Completion Tokens (number)
- `usage.totalTokens`: Total Tokens (number)

### `pinecone_retrieve_assistant_context`

**Retrieve Assistant Context.** Returns the snippets from an assistant's files most relevant to a query (or to a conversation), with file references and scores, without asking a model to answer. Set exactly one of Query or Messages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `query` | string | no |  | Query. Text to find relevant snippets for. |
| `messages` | array | no |  | Messages. Conversation to find snippets for, e.g. [{"role": "user", "content": "…"}], instead of Query. |
| `filter` | JSON | no |  | File Metadata Filter. Only use files whose metadata matches, e.g. {"department": "support"}. |
| `topK` | number | no |  | Top K. Maximum number of snippets, 1-64. Defaults to 16. |
| `snippetSize` | number | no |  | Snippet Size. Maximum tokens per snippet. Defaults to 2048. |

Output fields:

- `id`: Response ID
- `snippets`: Snippets
- `snippets[].type`: Type
- `snippets[].content`: Content
- `snippets[].score`: Score (number)
- `snippets[].reference`: Reference
- `snippets[].reference.type`: Type
- `snippets[].reference.file`: File
- `snippets[].reference.file.id`: File ID
- `snippets[].reference.file.name`: File Name
- `snippets[].reference.file.size`: Size (filesize)
- `snippets[].reference.file.metadata`: Metadata (an object whose keys vary)
- `snippets[].reference.file.status`: Status
- `snippets[].reference.file.multimodal`: Multimodal (boolean)
- `snippets[].reference.file.createdOn`: Created On (datetime)
- `snippets[].reference.file.updatedOn`: Updated On (datetime)
- `snippets[].reference.file.signedUrl`: Download URL (url)
- `usage`: Usage
- `usage.promptTokens`: Prompt Tokens (number)
- `usage.completionTokens`: Completion Tokens (number)
- `usage.totalTokens`: Total Tokens (number)

### `pinecone_list_assistant_files`

**List Assistant Files.** Lists the files uploaded to an assistant with their IDs, status and metadata, optionally only files whose metadata matches a filter. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `filter` | JSON | no |  | Metadata Filter. Only list files whose metadata matches, e.g. {"department": "support"}. |

Output fields:

- `files`: Files
- `files[].id`: File ID
- `files[].name`: File Name
- `files[].size`: Size (filesize)
- `files[].metadata`: Metadata (an object whose keys vary)
- `files[].status`: Status
- `files[].multimodal`: Multimodal (boolean)
- `files[].createdOn`: Created On (datetime)
- `files[].updatedOn`: Updated On (datetime)

### `pinecone_upload_assistant_file`

**Upload Assistant File.** Uploads a file to an assistant and returns the processing operation. The file is usable once processing finishes: poll Get Assistant Operation or Get Assistant File. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `file` | file | yes |  | File. File to add: PDF, DOCX, TXT, Markdown or JSON. Files are not supported; an action that needs one fails. |
| `multimodal` | boolean | no |  | Multimodal. Also extract images from a PDF so the assistant can use them. |
| `metadata` | JSON | no |  | Metadata. Key-value pairs (strings or numbers) to filter on later, e.g. {"department": "support"}. |

Output fields:

- `id`: Operation ID
- `operationType`: Operation Type
- `fileId`: File ID
- `status`: Status
- `percentComplete`: Percent Complete (number)
- `createdOn`: Created On (datetime)

### `pinecone_get_assistant_file`

**Get Assistant File.** Gets one assistant file by ID: name, status (Processing, Available, Failed…), percent done, metadata and, optionally, a temporary download URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `fileId` | string | yes |  | File ID. Assistant file ID, from List Assistant Files or Upload Assistant File. |
| `includeUrl` | boolean | no |  | Include Download URL. Also return a temporary signed URL to download the file. |

Output fields:

- `id`: File ID
- `name`: File Name
- `size`: Size (filesize)
- `metadata`: Metadata (an object whose keys vary)
- `status`: Status
- `multimodal`: Multimodal (boolean)
- `createdOn`: Created On (datetime)
- `updatedOn`: Updated On (datetime)
- `signedUrl`: Download URL (url)

### `pinecone_replace_assistant_file`

**Replace Assistant File.** Replaces an existing assistant file with new content under the same file ID (or creates it with that ID), and returns the processing operation. Poll Get Assistant Operation until it finishes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `fileId` | string | yes |  | File ID. Assistant file ID, from List Assistant Files or Upload Assistant File. |
| `file` | file | yes |  | File. File to add: PDF, DOCX, TXT, Markdown or JSON. Files are not supported; an action that needs one fails. |
| `multimodal` | boolean | no |  | Multimodal. Also extract images from a PDF so the assistant can use them. |

Output fields:

- `id`: Operation ID
- `operationType`: Operation Type
- `fileId`: File ID
- `status`: Status
- `percentComplete`: Percent Complete (number)
- `createdOn`: Created On (datetime)

### `pinecone_delete_assistant_file`

**Delete Assistant File.** Removes a file from an assistant so it is no longer used in answers, and returns the deletion operation. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `fileId` | string | yes |  | File ID. Assistant file ID, from List Assistant Files or Upload Assistant File. |

Output fields:

- `id`: Operation ID
- `operationType`: Operation Type
- `fileId`: File ID
- `status`: Status
- `percentComplete`: Percent Complete (number)
- `createdOn`: Created On (datetime)

### `pinecone_list_assistant_operations`

**List Assistant Operations.** Lists an assistant's file operations (uploads, replacements, deletions) with status, one page at a time, optionally filtered by type or status. Pass the returned pagination token with the same filters for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `operationType` | string | no |  | Operation Type. Only list this type: upload_file, upsert_file, delete_file or update_file_metadata. One of `"upload_file"`, `"upsert_file"`, `"delete_file"`, `"update_file_metadata"`. |
| `status` | string | no |  | Status. Only list this status: Processing, Completed or Failed. One of `"Processing"`, `"Completed"`, `"Failed"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return, 1-100. Defaults to 100. |
| `paginationToken` | string | no |  | Pagination Token. The `next` token from the previous page of this same list, to fetch the following page. |

Output fields:

- `operations`: Operations
- `operations[].id`: Operation ID
- `operations[].operationType`: Operation Type
- `operations[].fileId`: File ID
- `operations[].status`: Status
- `operations[].percentComplete`: Percent Complete (number)
- `operations[].createdOn`: Created On (datetime)
- `operations[].completedOn`: Completed On (datetime)
- `operations[].ingestionUnits`: Ingestion Units (number)
- `pagination`: Pagination
- `pagination.next`: Next Page Token

### `pinecone_get_assistant_operation`

**Get Assistant Operation.** Gets one assistant file operation by ID, once: status, percent done and any error. Use it to poll Upload, Replace or Delete Assistant File. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `assistantName` | string | yes |  | Assistant Name. Name of the assistant, from List Assistants. |
| `operationId` | string | yes |  | Operation ID. Operation ID, from Upload, Replace or Delete Assistant File, or List Assistant Operations. |

Output fields:

- `id`: Operation ID
- `operationType`: Operation Type
- `fileId`: File ID
- `status`: Status
- `percentComplete`: Percent Complete (number)
- `createdOn`: Created On (datetime)
- `completedOn`: Completed On (datetime)
- `ingestionUnits`: Ingestion Units (number)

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
