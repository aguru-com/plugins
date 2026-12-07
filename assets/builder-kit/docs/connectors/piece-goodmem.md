# GoodMem

Store documents as memories with vector embeddings and perform similarity-based semantic retrieval using GoodMem

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-goodmem'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: GoodMem Authentication

> Connect to your GoodMem API instance for vector-based memory storage and semantic retrieval

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `baseUrl` | string | yes |  | Base URL. The base URL of your GoodMem API server (e.g., https://api.goodmem.ai or http://localhost:8080) |
| `apiKey` | string | yes |  | API Key. Your GoodMem API key for authentication (X-API-Key) |

## Actions

### `create_space`

**Create Space.** Create a new space or reuse an existing one. A space is a logical container for organizing related memories, configured with embedders that convert text to vector embeddings. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Space Name. A unique name for the space. If a space with this name already exists, its ID will be returned instead of creating a duplicate. |
| `embedderId` | string | yes |  | Embedder. The embedder model that converts text into vector representations for similarity search. A value the product loads from the provider, such as an id; write the value itself. |
| `advancedChunking` | object | no |  | Advanced Chunking Options. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `spaceId`: Space ID
- `name`: Name
- `embedderId`: Embedder ID
- `reused`: Reused Existing Space (boolean)
- `chunkingConfig`: Chunking Config
- `message`: Message

### `create_memory`

**Create Memory.** Store a document as a new memory in a space. The memory is processed asynchronously - chunked into searchable pieces and embedded into vectors. Accepts a file or plain text. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. Select a space to use. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | no |  | File. A file to store as memory (PDF, DOCX, image, etc.). Connect the output of a trigger or action that provides a file. Content type is auto-detected from the file extension. Files are not supported; an action that needs one fails. |
| `textContent` | string | no |  | Text Content. Plain text content to store as memory (sent as text/plain). If both File and Text Content are provided, the file takes priority. |
| `source` | string | no |  | Source. Where this memory came from (e.g., "google-drive", "gmail", "manual upload"). Stored in metadata.source. |
| `author` | string | no |  | Author. The author or creator of the content. Stored in metadata.author. |
| `tags` | string | no |  | Tags. Comma-separated tags for categorization (e.g., "legal,research,important"). Stored in metadata.tags as an array. |
| `metadata` | JSON | no |  | Additional Metadata. Extra key-value metadata as JSON. Merged with Source, Author, and Tags fields above. |

Output fields:

- `memoryId`: Memory ID
- `spaceId`: Space ID
- `contentType`: Content Type
- `processingStatus`: Processing Status
- `metadata`: Metadata
- `createdAt`: Created At

### `retrieve_memories`

**Retrieve Memories.** Perform similarity-based semantic retrieval across one or more spaces. Returns matching chunks ranked by relevance, with optional full memory definitions. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. A natural language query used to find semantically similar memory chunks. |
| `spaceIds` | array | yes |  | Spaces. Select one or more spaces to search across. Values the product loads from the provider, such as ids; write an array of them. |
| `maxResults` | number | no | `5` | Maximum Results. Limit the number of returned memories. |
| `includeMemoryDefinition` | boolean | no | `true` | Include Memory Definition. Fetch the full memory metadata (source document info, processing status) alongside the matched chunks. |
| `waitForIndexing` | boolean | no | `true` | Wait for Indexing. Retry for up to 60 seconds when no results are found. Enable this when memories were just added and may still be undergoing chunking and embedding. |
| `rerankerId` | string | no |  | Reranker. Optional reranker model to improve result ordering. A value the product loads from the provider, such as an id; write the value itself. |
| `llmId` | string | no |  | LLM. Optional LLM to generate contextual responses alongside retrieved chunks. A value the product loads from the provider, such as an id; write the value itself. |
| `relevanceThreshold` | number | no |  | Relevance Threshold. Minimum score (0-1) for including results. Only used when Reranker or LLM is set. |
| `llmTemperature` | number | no |  | LLM Temperature. Creativity setting for LLM generation (0-2). Only used when LLM ID is set. |
| `chronologicalResort` | boolean | no | `false` | Chronological Resort. Reorder results by creation time instead of relevance score. |

Output fields:

- `resultSetId`: Result Set ID
- `results`: Results
- `results[].chunkId`: Chunk ID
- `results[].chunkText`: Chunk Text
- `results[].memoryId`: Memory ID
- `results[].relevanceScore`: Relevance Score (number)
- `results[].memoryIndex`: Memory Index (number)
- `memories`: Memories
- `memories[].memoryId`: Memory ID
- `memories[].spaceId`: Space ID
- `memories[].contentType`: Content Type
- `memories[].processingStatus`: Processing Status
- `memories[].metadata`: Metadata
- `memories[].createdAt`: Created At
- `totalResults`: Total Results (number)
- `query`: Query
- `abstractReply`: Generated Answer

### `get_memory`

**Get Memory.** Looks up a single GoodMem memory by its ID and returns its metadata and processing status, optionally including the original document content. Use it when you already have a memory ID (from Store Memory, List Memories or a retrieval result) and need its full details. Fails if the memory does not exist. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `memoryId` | string | yes |  | Memory ID. The UUID of the memory to fetch (returned by Create Memory) |
| `includeContent` | boolean | no | `true` | Include Content. Fetch the original document content of the memory in addition to its metadata. |

Output fields:

- `success`: Success (boolean)
- `memory`: Memory
- `memory.memoryId`: Memory ID
- `memory.spaceId`: Space ID
- `memory.contentType`: Content Type
- `memory.processingStatus`: Processing Status
- `memory.metadata`: Metadata
- `memory.createdAt`: Created At
- `memory.originalContent`: Original Content

### `delete_memory`

**Delete Memory.** Permanently deletes a GoodMem memory and its associated chunks and vector embeddings, identified by memory ID. Use it to remove stored content from a space. Not idempotent: deleting a memory that no longer exists fails with a not-found error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `memoryId` | string | yes |  | Memory ID. The UUID of the memory to delete (returned by Create Memory) |

Output fields:

- `success`: Success (boolean)
- `memoryId`: Memory ID
- `message`: Message

### `list_spaces`

**List Spaces.** Lists GoodMem spaces (memory containers) with their IDs, names and embedders. Use it to find the space ID needed by Store Memory, List Memories or Retrieve Memories. Optionally filter by name. Returns up to Maximum Results spaces plus a nextToken when more exist; pass that token back to get the next page. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name Filter. Only return spaces whose name matches this glob, e.g. project-*. |
| `maxResults` | number | no | `100` | Maximum Results. How many spaces to return (1-1000) |
| `nextToken` | string | no |  | Next Page Token. The nextToken from a previous call, for the next page. |

Output fields:

- `spaces`: Spaces
- `spaces[].spaceId`: Space ID
- `spaces[].name`: Name
- `spaces[].createTime`: Created
- `spaces[].spaceEmbedders`: Embedders
- `count`: Count (number)
- `nextToken`: Next Page Token

### `ai_create_space`

**Create Space.** Provisions a GoodMem space (a named container of memories with one embedder model) and returns its ID, which Store Memory and Retrieve Memories need. Needs an embedder ID (get one from List Models). Idempotent on the name: if a space with exactly this name already exists, its ID is returned with reused=true and nothing is created. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Space Name. A unique name for the space. |
| `embedderId` | string | yes |  | Embedder ID. The ID of the embedder model (from List Models) |
| `chunkSize` | number | no |  | Chunk Size. Characters per chunk when splitting documents (default 256) |
| `chunkOverlap` | number | no |  | Chunk Overlap. Overlap between chunks (default 25, smaller than Chunk Size) |

Output fields:

- `spaceId`: Space ID
- `name`: Name
- `embedderId`: Embedder ID
- `reused`: Reused Existing Space (boolean)
- `chunkingConfig`: Chunking Config
- `message`: Message

### `ai_store_memory`

**Store Memory.** Stores a piece of text as a new memory in a GoodMem space; it is chunked and embedded in the background and becomes searchable with Retrieve Memories after a short delay. Needs a space ID (from List Spaces or Create Space). Optional source, author, tags and extra metadata are saved with it and can be used in List Memories filters. Not idempotent: every call creates a separate memory. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The ID of the space to store the memory in. |
| `text` | string | yes |  | Text. The text content to store. |
| `source` | string | no |  | Source. Where the content came from, stored in metadata.source. |
| `author` | string | no |  | Author. Author of the content, stored in metadata.author. |
| `tags` | array | no |  | Tags. Tags stored in metadata.tags. |
| `metadata` | JSON | no |  | Additional Metadata. Extra key-value metadata as a JSON object. |

Output fields:

- `memoryId`: Memory ID
- `spaceId`: Space ID
- `contentType`: Content Type
- `processingStatus`: Processing Status
- `metadata`: Metadata
- `createdAt`: Created At

### `ai_retrieve_memories`

**Retrieve Memories.** Runs a semantic (vector-similarity) search over one or more GoodMem spaces with a natural-language query and returns matching chunks ranked by relevance, with the memory IDs they came from. Needs space IDs (from List Spaces). Optionally pass a reranker ID or LLM ID (from List Models); with an LLM the result also carries a generated answer. Returns immediately by default; set Wait for Indexing to yes to retry for up to 60 seconds when memories were just stored. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The natural-language question or text to search for. |
| `spaceIds` | array | yes |  | Space IDs. IDs of the spaces to search. |
| `maxResults` | number | no |  | Maximum Results. How many chunks to return (default 5) |
| `rerankerId` | string | no |  | Reranker ID. Optional reranker model ID. |
| `llmId` | string | no |  | LLM ID. Optional LLM ID that generates an answer from the retrieved chunks. |
| `relevanceThreshold` | number | no |  | Relevance Threshold. Minimum score (0-1); only applied when a reranker or LLM is set. |
| `waitForIndexing` | string | no | `"no"` | Wait for Indexing. yes = retry for up to 60 seconds when nothing is found yet. One of `"no"`, `"yes"`. |

Output fields:

- `resultSetId`: Result Set ID
- `results`: Results
- `results[].chunkId`: Chunk ID
- `results[].chunkText`: Chunk Text
- `results[].memoryId`: Memory ID
- `results[].relevanceScore`: Relevance Score (number)
- `results[].memoryIndex`: Memory Index (number)
- `memories`: Memories
- `memories[].memoryId`: Memory ID
- `memories[].spaceId`: Space ID
- `memories[].contentType`: Content Type
- `memories[].processingStatus`: Processing Status
- `memories[].metadata`: Metadata
- `memories[].createdAt`: Created At
- `totalResults`: Total Results (number)
- `query`: Query
- `abstractReply`: Generated Answer

### `ai_list_memories`

**List Memories.** Lists the memories stored in one GoodMem space, with their IDs, content type, processing status and metadata. Use it to find a memory ID for Get Memory or Delete Memory, or to check whether stored content has finished processing. Needs a space ID (get one from List Spaces). Optionally narrow with a filter expression such as val('$.source') = 'docs' or exists('$.source'). Returns a nextToken when more memories exist. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The ID of the space whose memories to list (from List Spaces) |
| `filter` | string | no |  | Filter. Optional metadata filter, for example val('$.source') = 'docs'. |
| `maxResults` | number | no | `50` | Maximum Results. How many memories to return (1-1000) |
| `nextToken` | string | no |  | Next Page Token. The nextToken from a previous call, to fetch the following page. |

Output fields:

- `memories`: Memories
- `memories[].memoryId`: Memory ID
- `memories[].spaceId`: Space ID
- `memories[].contentType`: Content Type
- `memories[].processingStatus`: Processing Status
- `memories[].metadata`: Metadata
- `memories[].createdAt`: Created At
- `count`: Count (number)
- `nextToken`: Next Page Token

### `ai_list_models`

**List Models.** Lists the models configured on the GoodMem server: embedders (needed by Create Space), rerankers and LLMs (optional for Retrieve Memories), with their IDs and display names. Use it to find a model ID before creating a space or running a reranked or LLM-assisted retrieval. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `kind` | string | no | `"all"` | Model Type. Which kind of model to list. One of `"all"`, `"embedders"`, `"rerankers"`, `"llms"`. |

Output fields:

- `embedders`: Embedders
- `embedders[].embedderId`: Embedder ID
- `embedders[].displayName`: Display Name
- `embedders[].modelIdentifier`: Model
- `rerankers`: Rerankers
- `rerankers[].rerankerId`: Reranker ID
- `rerankers[].displayName`: Display Name
- `rerankers[].modelIdentifier`: Model
- `llms`: LLMs
- `llms[].llmId`: LLM ID
- `llms[].displayName`: Display Name
- `llms[].modelIdentifier`: Model
