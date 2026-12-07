# Letta

Letta is the platform for building stateful agents: open AI with advanced memory that can learn and self-improve over time.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-letta'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To authenticate with Letta:
>
> 1. **For Letta Cloud**: Get your API key from [Letta Cloud](https://cloud.letta.ai)
> 2. **For Self-hosted**: Leave API key empty and provide your server URL (e.g., http://localhost:8283)

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | no |  | API Key. Your Letta API key (required for Letta Cloud, leave empty for self-hosted) |
| `baseUrl` | string | no |  | Base URL. Server URL for self-hosted instances (e.g., http://localhost:8283). Leave empty to use Letta Cloud. |

## Actions

### `createAgentFromTemplate`

**Create Agent From Template.** Letta Cloud only. Deploys a new stateful Letta agent from an existing template version (identified by its template version ID), optionally seeding it with a name, identities, tags, memory/tool variables, and an initial message sequence. Use to provision a fresh agent instance from a reusable blueprint. Not idempotent: each call creates a new agent (or deployment) even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `templateVersion` | string | yes |  | Template Version. The template version ID to create the agent from. |
| `agentName` | string | no |  | Agent Name. The name of the agent (optional, a random name will be assigned if not provided) |
| `identityIds` | array | no |  | Identities. Select identities to assign to the agent. Values the product loads from the provider, such as ids; write an array of them. |
| `tags` | array | no |  | Tags. Tags to assign to the agent. Each item: { `tag` }. |
| `memoryVariables` | object | no |  | Memory Variables. Memory variables to assign to the agent (key-value pairs) |
| `toolVariables` | object | no |  | Tool Variables. Tool variables to assign to the agent (key-value pairs) |
| `initialMessageSequence` | array | no |  | Initial Message Sequence. Initial sequence of messages to start the agent with. Each item: { `content`, `role`, `name`? }. |

Output fields:

- `agentIds`: Agent IDs
- `deploymentId`: Deployment ID
- `groupId`: Group ID
- `success`: Success (boolean)

### `createIdentity`

**Create Identity.** Creates a Letta identity. Letta Cloud no longer supports Identities; this only works on self-hosted Letta servers that still serve them. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `identifierKey` | string | yes |  | Identifier Key. External, user-generated identifier key of the identity. |
| `name` | string | yes |  | Name. The name of the identity. |
| `identityType` | string | yes |  | Identity Type. The type of the identity. One of `"org"`, `"user"`, `"other"`. |
| `projectId` | string | no |  | Project ID. The project ID of the identity (optional) |
| `properties` | array | no |  | Properties. List of properties associated with the identity. Each item: { `key`, `type`, `value` }. |

Output fields:

- `id`: Identity ID
- `identifierKey`: Identifier Key
- `name`: Name
- `identityType`: Identity Type
- `projectId`: Project ID
- `properties`: Properties
- `properties[].key`: Key
- `properties[].type`: Type
- `properties[].value`: Value
- `success`: Success (boolean)

### `sendMessageToAgent`

**Send Message to Agent.** Send message to an agent. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | string | yes |  | Agent. Select the agent to send a message to. A value the product loads from the provider, such as an id; write the value itself. |
| `input` | string | yes |  | Message. The message content to send to the agent. |
| `maxSteps` | number | no |  | Max Steps. Maximum number of steps the agent should take to process the request. |

Output fields:

- `messages`: Messages
- `messages[].id`: Message ID
- `messages[].message_type`: Message Type
- `messages[].date`: Date (datetime)
- `messages[].otid`: Offline Threading ID
- `messages[].name`: Name
- `messages[].sender_id`: Sender ID
- `messages[].seq_id`: Sequence ID (number)
- `messages[].is_err`: Is Error (boolean)
- `messages[].content`: Content
- `messages[].reasoning`: Reasoning
- `messages[].source`: Reasoning Source
- `messages[].signature`: Reasoning Signature
- `messages[].tool_call`: Tool Call
- `messages[].tool_call.name`: Tool Name
- `messages[].tool_call.arguments`: Arguments
- `messages[].tool_call.tool_call_id`: Tool Call ID
- `messages[].tool_return`: Tool Return
- `messages[].run_id`: Run ID
- `messages[].step_id`: Step ID
- `stopReason`: Stop Reason
- `stopReason.stop_reason`: Reason
- `stopReason.message_type`: Record Type
- `usage`: Usage
- `usage.prompt_tokens`: Prompt Tokens (number)
- `usage.completion_tokens`: Completion Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.step_count`: Step Count (number)
- `usage.context_tokens`: Context Tokens (number)
- `usage.cached_input_tokens`: Cached Input Tokens (number)
- `usage.cache_write_tokens`: Cache Write Tokens (number)
- `usage.reasoning_tokens`: Reasoning Tokens (number)
- `usage.run_ids`: Run IDs
- `usage.message_type`: Usage Record Type
- `success`: Success (boolean)

### `getIdentities`

**Get Identities.** Searches for identities in your Letta Project. Letta Cloud no longer supports Identities; this only works on self-hosted Letta servers that still serve them. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `identifierKey` | string | no |  | Identifier Key. Filter by identifier key. |
| `name` | string | no |  | Name. Filter by identity name. |
| `identityType` | string | no |  | Identity Type. Filter by identity type. One of `"org"`, `"user"`, `"other"`. |
| `projectId` | string | no |  | Project ID. Filter by project ID. |
| `limit` | number | no | `100` | Limit. Maximum number of identities to return (1 to 1000, default 100). |

Output fields:

- `identities`: Identities
- `identities[].id`: Identity ID
- `identities[].identifier_key`: Identifier Key
- `identities[].name`: Name
- `identities[].identity_type`: Identity Type
- `identities[].project_id`: Project ID
- `identities[].agent_ids`: Agent IDs
- `identities[].block_ids`: Block IDs
- `identities[].properties`: Properties
- `identities[].properties[].key`: Key
- `identities[].properties[].type`: Type
- `identities[].properties[].value`: Value
- `count`: Count (number)
- `success`: Success (boolean)

### `letta_list_agents`

**List Agents.** Lists Letta agents (newest first by default) with optional filters: exact name, free-text query over agent names, and tags (match any, or all when Match All Tags is yes). Returns one page plus next_cursor; pass it as After to page. Use to find an agent ID for other Letta tools. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Exact agent name to match. |
| `query_text` | string | no |  | Search Text. Free-text search over agent names. |
| `tags` | array | no |  | Tags. Only agents carrying these tags. |
| `match_all_tags` | string | no |  | Match All Tags. yes = agent must have every tag; no (default) = any tag. One of `"yes"`, `"no"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"desc"` | Order. Sort order by creation time. Defaults to newest first (desc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Agents
- `items[].id`: Agent ID
- `items[].name`: Name
- `items[].agent_type`: Agent Type
- `items[].model`: Model
- `items[].embedding`: Embedding Model
- `items[].description`: Description
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].last_run_completion`: Last Run Completed At (datetime)
- `items[].last_stop_reason`: Last Stop Reason
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_get_agent`

**Get Agent.** Retrieves one Letta agent by ID, including its system prompt, model, core memory blocks (label, value, limit), attached tools and identity IDs. Use before editing an agent or its memory. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |

Output fields:

- `id`: Agent ID
- `name`: Name
- `agent_type`: Agent Type
- `model`: Model
- `embedding`: Embedding Model
- `description`: Description
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `last_run_completion`: Last Run Completed At (datetime)
- `last_stop_reason`: Last Stop Reason
- `system`: System Prompt
- `blocks`: Memory Blocks
- `blocks[].id`: Block ID
- `blocks[].label`: Label
- `blocks[].value`: Value
- `blocks[].limit`: Character Limit (number)
- `blocks[].description`: Description
- `tools`: Tools
- `tools[].id`: Tool ID
- `tools[].name`: Name
- `tools[].tool_type`: Tool Type
- `identity_ids`: Identity IDs

### `letta_create_agent`

**Create Agent.** Creates a new Letta agent. Model and embedding are provider/model handles from List Models (for example openai/gpt-4o-mini). Memory Blocks is a JSON array of {label, value, limit?, description?} that seeds core memory (commonly labels human and persona). Optional tags, tool IDs, existing block IDs and identity IDs are attached at creation. Not idempotent: every call creates another agent, and free plans cap the number of agents. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Agent name. Letta assigns a random name when empty. |
| `model` | string | no |  | Model. Model handle such as openai/gpt-4o-mini. Get handles from List Models. |
| `embedding` | string | no |  | Embedding Model. Embedding handle such as openai/text-embedding-3-small. Get handles from List Models with Embedding Models = yes. |
| `system` | string | no |  | System Prompt. Custom system prompt. Leave empty for the default. |
| `description` | string | no |  | Description. Short description of the agent. |
| `memory_blocks` | JSON | no |  | Memory Blocks. JSON array of {"label": "human", "value": "...", "limit": 5000, "description": "..."} objects. |
| `tags` | array | no |  | Tags. Tags to add to the agent. |
| `tool_ids` | array | no |  | Tool IDs. IDs of tools to attach. Get them from List Tools. |
| `block_ids` | array | no |  | Block IDs. IDs of existing shared blocks to attach. |
| `identity_ids` | array | no |  | Identity IDs. IDs of identities to link. |
| `include_base_tools` | string | no |  | Include Base Tools. yes (Letta default) adds the built-in memory tools; no leaves them out. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Agent ID
- `name`: Name
- `agent_type`: Agent Type
- `model`: Model
- `embedding`: Embedding Model
- `description`: Description
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `last_run_completion`: Last Run Completed At (datetime)
- `last_stop_reason`: Last Stop Reason
- `system`: System Prompt
- `blocks`: Memory Blocks
- `blocks[].id`: Block ID
- `blocks[].label`: Label
- `blocks[].value`: Value
- `blocks[].limit`: Character Limit (number)
- `blocks[].description`: Description
- `tools`: Tools
- `tools[].id`: Tool ID
- `tools[].name`: Name
- `tools[].tool_type`: Tool Type
- `identity_ids`: Identity IDs

### `letta_update_agent`

**Update Agent.** Updates a Letta agent with PATCH semantics: only the fields you fill are sent, empty fields are left unchanged. Tags, when given, replace the whole tag list; set Clear Tags to yes (without Tags) to remove all tags. Use Attach/Detach Tool and the block tools to change tools and memory instead. Idempotent: repeating the same update leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `name` | string | no |  | Name. New agent name. |
| `model` | string | no |  | Model. New model handle from List Models. |
| `embedding` | string | no |  | Embedding Model. New embedding handle. |
| `system` | string | no |  | System Prompt. New system prompt. |
| `description` | string | no |  | Description. New description. |
| `tags` | array | no |  | Tags. Replaces all tags on the agent. |
| `clear_tags` | string | no |  | Clear Tags. yes = remove every tag from the agent. Cannot be combined with Tags. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Agent ID
- `name`: Name
- `agent_type`: Agent Type
- `model`: Model
- `embedding`: Embedding Model
- `description`: Description
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `last_run_completion`: Last Run Completed At (datetime)
- `last_stop_reason`: Last Stop Reason
- `system`: System Prompt
- `blocks`: Memory Blocks
- `blocks[].id`: Block ID
- `blocks[].label`: Label
- `blocks[].value`: Value
- `blocks[].limit`: Character Limit (number)
- `blocks[].description`: Description
- `tools`: Tools
- `tools[].id`: Tool ID
- `tools[].name`: Name
- `tools[].tool_type`: Tool Type
- `identity_ids`: Identity IDs

### `letta_delete_agent`

**Delete Agent.** Permanently deletes a Letta agent and its message history. This cannot be undone. Not idempotent: deleting an already deleted agent returns a not-found error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |

Output fields:

- `agent_id`: Agent ID
- `deleted`: Deleted (boolean)

### `letta_send_message`

**Send Message.** Sends a user message to a Letta agent and waits for the full (non-streaming) response. Returns assistant_text (the agent reply), every message the step produced (reasoning, tool calls, tool returns, assistant messages), the stop reason and token usage. Do not send to the same agent concurrently; Letta treats parallel requests to one agent as undefined behaviour. Not idempotent: each call adds to the agent's memory. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `message` | string | yes |  | Message. The user message to send. |
| `max_steps` | number | no |  | Max Steps. Maximum reasoning steps the agent may take (Letta default applies when empty). |

Output fields:

- `assistant_text`: Assistant Reply
- `messages`: Messages
- `messages[].id`: Message ID
- `messages[].message_type`: Message Type
- `messages[].date`: Date (datetime)
- `messages[].text`: Text
- `messages[].tool_name`: Tool Name
- `messages[].tool_arguments`: Tool Arguments
- `messages[].tool_status`: Tool Status
- `messages[].run_id`: Run ID
- `messages[].step_id`: Step ID
- `stop_reason`: Stop Reason
- `usage`: Usage
- `usage.prompt_tokens`: Prompt Tokens (number)
- `usage.completion_tokens`: Completion Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.step_count`: Step Count (number)
- `usage.context_tokens`: Context Tokens (number)
- `usage.cached_input_tokens`: Cached Input Tokens (number)
- `usage.cache_write_tokens`: Cache Write Tokens (number)
- `usage.reasoning_tokens`: Reasoning Tokens (number)
- `usage.run_ids`: Run IDs
- `usage.message_type`: Usage Record Type

### `letta_list_agent_messages`

**List Agent Messages.** Lists messages in a Letta agent's history (newest first by default): user, assistant, reasoning, tool call and tool return messages with their text. Returns one page plus next_cursor for paging. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"desc"` | Order. Sort order by creation time. Defaults to newest first (desc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Messages
- `items[].id`: Message ID
- `items[].message_type`: Message Type
- `items[].date`: Date (datetime)
- `items[].text`: Text
- `items[].tool_name`: Tool Name
- `items[].tool_arguments`: Tool Arguments
- `items[].tool_status`: Tool Status
- `items[].run_id`: Run ID
- `items[].step_id`: Step ID
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_reset_agent_messages`

**Reset Agent Messages.** Resets a Letta agent's message history so the conversation starts fresh; core memory blocks are kept. Removed messages cannot be restored. Idempotent: resetting twice leaves the same empty history. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `add_default_initial_messages` | string | no |  | Add Default Initial Messages. yes = re-add Letta's default starter messages after the reset; no (default) = leave history empty. One of `"yes"`, `"no"`. |

Output fields:

- `agent_id`: Agent ID
- `reset`: Reset (boolean)

### `letta_get_run`

**Get Run.** Retrieves a Letta run by ID: status (created, running, completed, failed, cancelled), stop reason and timing. Use to check how a run that Send Message started ended (find run_id on its messages). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `run_id` | string | yes |  | Run ID. The run ID (run-...) taken from the run_id of a message (Send Message or List Agent Messages). |

Output fields:

- `id`: Run ID
- `agent_id`: Agent ID
- `status`: Status
- `stop_reason`: Stop Reason
- `created_at`: Created At (datetime)
- `completed_at`: Completed At (datetime)
- `total_duration_ns`: Total Duration (ns) (number)

### `letta_list_run_messages`

**List Run Messages.** Lists the messages a Letta run produced (oldest first by default, so the final assistant reply comes last). Use after Get Run reports completed. Returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `run_id` | string | yes |  | Run ID. The run ID (run-...) taken from the run_id of a message (Send Message or List Agent Messages). |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"asc"` | Order. Sort order by creation time. Defaults to oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Messages
- `items[].id`: Message ID
- `items[].message_type`: Message Type
- `items[].date`: Date (datetime)
- `items[].text`: Text
- `items[].tool_name`: Tool Name
- `items[].tool_arguments`: Tool Arguments
- `items[].tool_status`: Tool Status
- `items[].run_id`: Run ID
- `items[].step_id`: Step ID
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_list_agent_blocks`

**List Agent Memory Blocks.** Lists the core memory blocks attached to a Letta agent (label, value, character limit). Use to read what the agent currently remembers before updating a block. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |

Output fields:

- `items`: Blocks
- `items[].id`: Block ID
- `items[].label`: Label
- `items[].value`: Value
- `items[].limit`: Character Limit (number)
- `items[].description`: Description
- `items[].read_only`: Read Only (boolean)
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_get_agent_block`

**Get Agent Memory Block.** Retrieves one core memory block of a Letta agent by its label (for example human or persona). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `block_label` | string | yes |  | Block Label. The memory block label, such as human or persona. Get labels from List Agent Memory Blocks. |

Output fields:

- `id`: Block ID
- `label`: Label
- `value`: Value
- `limit`: Character Limit (number)
- `description`: Description
- `read_only`: Read Only (boolean)

### `letta_update_agent_block`

**Update Agent Memory Block.** Updates one core memory block of a Letta agent by label. Value replaces the whole block text (it is not appended), so read the block first if you want to keep existing content. Only filled fields are sent. Idempotent: the same update gives the same block. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `block_label` | string | yes |  | Block Label. The memory block label, such as human or persona. Get labels from List Agent Memory Blocks. |
| `value` | string | no |  | Value. New full text of the block. Replaces the current value. |
| `description` | string | no |  | Description. New block description. |
| `limit` | number | no |  | Character Limit. New maximum characters for the block. |

Output fields:

- `id`: Block ID
- `label`: Label
- `value`: Value
- `limit`: Character Limit (number)
- `description`: Description
- `read_only`: Read Only (boolean)

### `letta_attach_block`

**Attach Memory Block.** Attaches an existing shared memory block to a Letta agent's core memory so the agent can read and edit it. Returns the agent's resulting block list. Idempotent in intent: attaching an already attached block leaves the same set. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `block_id` | string | yes |  | Block ID. The block ID (block-...). Get it from List Blocks. |

Output fields:

- `agent_id`: Agent ID
- `block_id`: Block ID
- `blocks`: Agent Memory Blocks
- `blocks[].id`: Block ID
- `blocks[].label`: Label

### `letta_detach_block`

**Detach Memory Block.** Detaches a memory block from a Letta agent; the block itself is kept and can be attached again. Returns the agent's remaining block list. Idempotent: detaching a block that is not attached succeeds with already_detached true. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `block_id` | string | yes |  | Block ID. The block ID (block-...). Get it from List Blocks. |

Output fields:

- `agent_id`: Agent ID
- `block_id`: Block ID
- `detached`: Detached (boolean)
- `already_detached`: Was Already Detached (boolean)
- `blocks`: Agent Memory Blocks
- `blocks[].id`: Block ID
- `blocks[].label`: Label

### `letta_list_blocks`

**List Blocks.** Lists memory blocks across the Letta project, optionally by exact label or a label search. Use to find a block ID to attach, update or delete. Returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `label` | string | no |  | Label. Exact block label to match. |
| `label_search` | string | no |  | Label Search. Partial label text to search for. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"desc"` | Order. Sort order by creation time. Defaults to newest first (desc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Blocks
- `items[].id`: Block ID
- `items[].label`: Label
- `items[].value`: Value
- `items[].limit`: Character Limit (number)
- `items[].description`: Description
- `items[].read_only`: Read Only (boolean)
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_create_block`

**Create Block.** Creates a standalone Letta memory block (label + value) that can then be attached to one or more agents with Attach Memory Block. Not idempotent: each call creates another block. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `label` | string | yes |  | Label. Block label, such as customer_profile. |
| `value` | string | yes |  | Value. Initial block text. |
| `description` | string | no |  | Description. What the block is for; agents read this. |
| `limit` | number | no |  | Character Limit. Maximum characters the block may hold. |

Output fields:

- `id`: Block ID
- `label`: Label
- `value`: Value
- `limit`: Character Limit (number)
- `description`: Description
- `read_only`: Read Only (boolean)

### `letta_update_block`

**Update Block.** Updates a Letta memory block by ID; only filled fields are sent. Value replaces the whole text. Changes are visible to every agent the block is attached to. Idempotent: the same update gives the same block. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `block_id` | string | yes |  | Block ID. The block ID (block-...). Get it from List Blocks. |
| `label` | string | no |  | Label. New label. |
| `value` | string | no |  | Value. New full text. Replaces the current value. |
| `description` | string | no |  | Description. New description. |
| `limit` | number | no |  | Character Limit. New maximum characters. |

Output fields:

- `id`: Block ID
- `label`: Label
- `value`: Value
- `limit`: Character Limit (number)
- `description`: Description
- `read_only`: Read Only (boolean)

### `letta_delete_block`

**Delete Block.** Permanently deletes a Letta memory block; it is removed from every agent it was attached to. Cannot be undone. Not idempotent: a second delete returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `block_id` | string | yes |  | Block ID. The block ID (block-...). Get it from List Blocks. |

Output fields:

- `block_id`: Block ID
- `deleted`: Deleted (boolean)

### `letta_list_archival_memory`

**List Archival Memory.** Lists passages in a Letta agent's archival memory (long-term storage), optionally filtered by a text match. Embedding vectors are not returned. Returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `search` | string | no |  | Search Text. Only passages whose text contains this. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"desc"` | Order. Sort order by creation time. Defaults to newest first (desc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Memories
- `items[].id`: Memory ID
- `items[].text`: Text
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_insert_archival_memory`

**Insert Archival Memory.** Stores a text passage in a Letta agent's archival (long-term) memory, optionally tagged, so the agent can recall it later via search. Returns the stored passages without embedding vectors. Not idempotent: repeating stores a duplicate passage. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `text` | string | yes |  | Text. The text to remember. |
| `tags` | array | no |  | Tags. Tags to attach to the passage. |

Output fields:

- `items`: Inserted Memories
- `items[].id`: Memory ID
- `items[].text`: Text
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `count`: Inserted Count (number)

### `letta_delete_archival_memory`

**Delete Archival Memory.** Permanently deletes one passage from a Letta agent's archival memory. Get the memory ID from List Archival Memory. Cannot be undone. Not idempotent: a second delete returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `memory_id` | string | yes |  | Memory ID. The passage ID (passage-...). |

Output fields:

- `agent_id`: Agent ID
- `memory_id`: Memory ID
- `deleted`: Deleted (boolean)

### `letta_list_tools`

**List Tools.** Lists tools in the Letta project (built-in and custom), optionally by exact name or a search text. Use to find a tool ID for Attach Tool or Create Agent. Returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Exact tool name. |
| `search` | string | no |  | Search Text. Partial tool name to search for. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |
| `order` | string | no | `"desc"` | Order. Sort order by creation time. Defaults to newest first (desc). One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Tools
- `items[].id`: Tool ID
- `items[].name`: Name
- `items[].tool_type`: Tool Type
- `items[].description`: Description
- `items[].tags`: Tags
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_list_agent_tools`

**List Agent Tools.** Lists the tools currently attached to a Letta agent. Returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |

Output fields:

- `items`: Tools
- `items[].id`: Tool ID
- `items[].name`: Name
- `items[].tool_type`: Tool Type
- `items[].description`: Description
- `items[].tags`: Tags
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor

### `letta_attach_tool`

**Attach Tool.** Attaches an existing tool to a Letta agent so the agent can call it. Returns the agent's resulting tool list. Idempotent in intent: attaching an attached tool leaves the same set. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `tool_id` | string | yes |  | Tool ID. The tool ID (tool-...). Get it from List Tools. |

Output fields:

- `agent_id`: Agent ID
- `tool_id`: Tool ID
- `tools`: Agent Tools
- `tools[].id`: Tool ID
- `tools[].name`: Name
- `tools[].tool_type`: Tool Type

### `letta_detach_tool`

**Detach Tool.** Detaches a tool from a Letta agent; the tool itself is kept and can be attached again. Returns the agent's remaining tool list. Idempotent in intent: detaching a detached tool leaves the same set. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. The agent ID (agent-...). Get it from List Agents. |
| `tool_id` | string | yes |  | Tool ID. The tool ID (tool-...). Get it from List Tools. |

Output fields:

- `agent_id`: Agent ID
- `tool_id`: Tool ID
- `tools`: Agent Tools
- `tools[].id`: Tool ID
- `tools[].name`: Name
- `tools[].tool_type`: Tool Type

### `letta_list_models`

**List Models.** Lists the models the Letta server can use. Each item has a handle to pass as Model (or Embedding Model) to Create Agent / Update Agent. Set Embedding Models to yes to list embedding models instead of LLMs. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `embedding` | string | no |  | Embedding Models. yes = list embedding models; no (default) = list LLMs. One of `"yes"`, `"no"`. |
| `provider_name` | string | no |  | Provider Name. Only LLMs from this provider, such as openai. Ignored for embedding models. |

Output fields:

- `items`: Models
- `items[].handle`: Handle
- `items[].name`: Name
- `items[].display_name`: Display Name
- `items[].kind`: Kind
- `items[].provider_type`: Provider Type
- `items[].context_window`: Context Window (number)
- `items[].embedding_dim`: Embedding Dimensions (number)
- `count`: Count (number)

### `letta_list_tags`

**List Tags.** Lists the distinct tags used on Letta agents, alphabetically, optionally filtered by a search text. Use the tags with List Agents. Returns one page plus next_cursor (the last tag). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query_text` | string | no |  | Search Text. Only tags containing this text. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-100). Defaults to 50. |
| `after` | string | no |  | After (Cursor). Return items after this ID. Pass the next_cursor value from a previous call to get the next page. |

Output fields:

- `items`: Tags
- `count`: Returned Count (number)
- `has_more`: May Have More (boolean)
- `next_cursor`: Next Cursor
