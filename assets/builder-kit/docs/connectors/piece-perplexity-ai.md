# Perplexity AI

AI powered search engine

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-perplexity-ai'
```

Categories: ARTIFICIAL_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Open [API Keys](https://console.perplexity.ai/project/keys) in the Perplexity API Console.
> 2. Create a new key.
> 3. Copy the key and paste it here.

## Actions

### `ask-ai`

**Ask AI.** Sends a question to a Perplexity Sonar model, which answers from a live web search with source citations rather than model memory alone, choosing between the plain sonar models for fast grounded answers and the sonar-reasoning models for step-by-step reasoning. Pick it for a quick cited answer; use Create Agent Response to choose any catalogued model or tools, and Search the Web for raw results without an answer. Runs stateless - earlier turns must be supplied in the optional roles array, which alternates user and assistant after any system message; requires a model and a question, and is not idempotent: each call runs a new search and produces a fresh completion. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"sonar-pro"` | Model. Pro models dig deeper and Reasoning models think before answering. One of `"sonar"`, `"sonar-pro"`, `"sonar-reasoning-pro"`. |
| `prompt` | string | yes |  | Question. What you want the model to answer or do. |
| `temperature` | number | no | `0.2` | Temperature. From 0 to 2. Lower is more focused, higher is more varied. |
| `max_tokens` | number | no |  | Maximum Tokens. Longest reply in tokens, about 4 characters each. |
| `top_p` | number | no | `0.9` | Top P. From 0 to 1. Adjust this or Temperature, not both. |
| `presence_penalty` | number | no | `0` | Presence Penalty. Higher values push the model toward new topics. |
| `frequency_penalty` | number | no | `1` | Frequency Penalty. Higher values make the model repeat itself less. |
| `roles` | JSON | no | `[{"role":"system","content":"You are a helpful assistant."}]` | Roles. Messages sent before the question, such as a system instruction. |

Output fields:

- `result`: Answer
- `citations`: Citations

### `perplexity_ai_cancel_agent_response`

**Cancel Agent Response.** Asks Perplexity to stop a queued or running Agent API response, typically a background one from Create Agent Response. Returns status "cancelling" at once; the run stops shortly after, so poll Get Agent Response for the final status. Work already done is still billed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. Response id ("resp_..."), from Create Agent Response. |

Output fields:

- `response_id`: Response ID
- `status`: Status

### `perplexity_ai_create_agent_response`

**Create Agent Response.** Runs one Agent API request: a model (or fallback chain, or a preset effort level) answers the input, calling any tools given (web_search, fetch_url, finance_search and others) and returns the completed response with its id, output items and token usage. Set at least one of Model, Models or Effort; use List Models for model ids. Anthropic models need Max Output Tokens. With Background set, it returns at once with status "queued": poll it with Get Agent Response and stop it with Cancel Agent Response. Pass a completed response id as Previous Response ID to continue a conversation. Not idempotent: every call runs and bills a new response. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `input` | string | yes |  | Input. The question or task for the model. |
| `model` | string | no |  | Model. Model id in provider/model form, e.g. "openai/gpt-6-luna" or "perplexity/sonar". Use List Models for the available ids. Set this, Models or Effort. |
| `models` | array | no |  | Models. Fallback chain of up to 5 model ids, tried in order until one succeeds. Takes precedence over Model. |
| `effort` | string | no |  | Effort. Preset effort level that picks the model, system prompt and search settings, e.g. "fast", "low", "medium" or "high", optionally pinned as "name@<version>". Cannot be combined with Profile. |
| `profile` | string | no |  | Profile. Saved, versioned configuration to run with. Cannot be combined with Effort. |
| `instructions` | string | no |  | Instructions. System instructions for the model. |
| `tools` | JSON | no |  | Tools. Array of tools the model may call, each an object with a "type": web_search, image_search, finance_search, people_search, fetch_url, function, sandbox, mcp or connector, e.g. [{"type":"web_search"}]. Each tool call is billed. Omit for no tools. |
| `toolChoice` | JSON | no |  | Tool Choice. Tool choice strategy, e.g. {"type":"image_search"} to force image search. |
| `skills` | JSON | no |  | Skills. Array of skills available to the model, e.g. [{"type":"custom","name":"<skill name>"}] for a skill from List Skills. Selecting any skill enables the billed sandbox tool. |
| `previousResponseId` | string | no |  | Previous Response ID. Id of a completed response from this action or Get Agent Response, to continue that conversation. |
| `maxOutputTokens` | number | no |  | Max Output Tokens. Maximum tokens to generate. Required for anthropic/* models. |
| `maxSteps` | number | no |  | Max Steps. Maximum research loop steps. Defaults to 1 for a direct model, or the effort level's own value. |
| `reasoningEffort` | string | no |  | Reasoning Effort. How much the model reasons before answering, for models that support it. One of `"minimal"`, `"low"`, `"medium"`, `"high"`, `"xhigh"`, `"max"`. |
| `responseFormat` | JSON | no |  | Response Format. Desired output format, e.g. {"type":"json_schema","json_schema":{"name":"answer","schema":{...}}}. |
| `languagePreference` | string | no |  | Language. ISO 639-1 code of the language to answer in, e.g. "en". |
| `temperature` | number | no |  | Temperature. Sampling temperature. |
| `topP` | number | no |  | Top P. Nucleus sampling parameter. |
| `background` | string | no |  | Background. "true" returns at once with status "queued"; poll with Get Agent Response. Defaults to "false", which waits for the answer. One of `"true"`, `"false"`. |
| `store` | string | no |  | Store. "false" hides the response from Get Agent Response. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `id`: Response ID
- `object`: Object Type
- `status`: Status
- `model`: Model
- `output`: Output
- `output[].type`: Type
- `output[].id`: Item ID
- `output[].role`: Role
- `output[].status`: Status
- `output[].content`: Content
- `output[].content[].type`: Type
- `output[].content[].text`: Text
- `output[].content[].annotations`: Annotations
- `output[].queries`: Search Queries
- `output[].results`: Search Results
- `output[].results[].title`: Title
- `output[].results[].url`: URL (url)
- `output[].results[].snippet`: Snippet
- `output[].results[].date`: Published (date)
- `output[].results[].last_updated`: Last Updated (date)
- `error`: Error
- `incomplete_details`: Incomplete Details
- `background`: Background (boolean)
- `store`: Stored (boolean)
- `previous_response_id`: Previous Response ID
- `instructions`: Instructions
- `max_output_tokens`: Max Output Tokens (number)
- `max_tool_calls`: Max Tool Calls (number)
- `tools`: Tools
- `tools[].type`: Type
- `tool_choice`: Tool Choice
- `parallel_tool_calls`: Parallel Tool Calls (boolean)
- `reasoning`: Reasoning
- `text`: Text Format
- `text.format`: Format
- `text.format.type`: Type
- `temperature`: Temperature (number)
- `top_p`: Top P (number)
- `top_logprobs`: Top Logprobs (number)
- `frequency_penalty`: Frequency Penalty (number)
- `presence_penalty`: Presence Penalty (number)
- `truncation`: Truncation
- `service_tier`: Service Tier
- `prompt_cache_key`: Prompt Cache Key
- `safety_identifier`: Safety Identifier
- `user`: User
- `metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.input_tokens_details.cache_read_input_tokens`: Cache Read Tokens (number)
- `usage.input_tokens_details.cache_creation_input_tokens`: Cache Write Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.cost`: Cost
- `usage.cost.total_cost`: Total Cost (currency)
- `usage.cost.input_cost`: Input Cost (currency)
- `usage.cost.output_cost`: Output Cost (currency)
- `usage.cost.cache_creation_cost`: Cache Write Cost (currency)
- `usage.cost.tool_calls_cost`: Tool Calls Cost (currency)
- `usage.cost.tool_calls_cost_details`: Tool Calls Cost by Tool (an object whose keys vary)
- `usage.cost.currency`: Currency
- `usage.tool_calls_details`: Tool Calls by Tool (an object whose keys vary)
- `usage.tool_calls_details.invocation`: Calls (number)
- `usage.tool_calls_details.cost_usd`: Cost (currency)
- `created_at`: Created At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)

### `perplexity_ai_download_agent_response_file`

**Download Agent Response File.** Downloads one file an Agent API response delivered with the share_file tool and returns it as a file reference. Get the file id and name from List Agent Response Files. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. Response id ("resp_..."), from Create Agent Response. |
| `fileId` | string | yes |  | File ID. File id from List Agent Response Files. |
| `fileName` | string | no |  | File Name. Name to save the file as, e.g. the filename from List Agent Response Files. Defaults to the file id. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)

### `perplexity_ai_get_agent_response`

**Get Agent Response.** Reads one Agent API response once, with its status (queued, in_progress, completed, failed, incomplete or cancelled), output items and usage. Use it to poll a background response from Create Agent Response until the status is terminal; it never waits itself. Responses created with Store "false" are not retrievable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. Response id ("resp_..."), from Create Agent Response. |

Output fields:

- `id`: Response ID
- `object`: Object Type
- `status`: Status
- `model`: Model
- `output`: Output
- `output[].type`: Type
- `output[].id`: Item ID
- `output[].role`: Role
- `output[].status`: Status
- `output[].content`: Content
- `output[].content[].type`: Type
- `output[].content[].text`: Text
- `output[].content[].annotations`: Annotations
- `output[].queries`: Search Queries
- `output[].results`: Search Results
- `output[].results[].title`: Title
- `output[].results[].url`: URL (url)
- `output[].results[].snippet`: Snippet
- `output[].results[].date`: Published (date)
- `output[].results[].last_updated`: Last Updated (date)
- `error`: Error
- `incomplete_details`: Incomplete Details
- `background`: Background (boolean)
- `store`: Stored (boolean)
- `previous_response_id`: Previous Response ID
- `instructions`: Instructions
- `max_output_tokens`: Max Output Tokens (number)
- `max_tool_calls`: Max Tool Calls (number)
- `tools`: Tools
- `tools[].type`: Type
- `tool_choice`: Tool Choice
- `parallel_tool_calls`: Parallel Tool Calls (boolean)
- `reasoning`: Reasoning
- `text`: Text Format
- `text.format`: Format
- `text.format.type`: Type
- `temperature`: Temperature (number)
- `top_p`: Top P (number)
- `top_logprobs`: Top Logprobs (number)
- `frequency_penalty`: Frequency Penalty (number)
- `presence_penalty`: Presence Penalty (number)
- `truncation`: Truncation
- `service_tier`: Service Tier
- `prompt_cache_key`: Prompt Cache Key
- `safety_identifier`: Safety Identifier
- `user`: User
- `metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.input_tokens_details.cache_read_input_tokens`: Cache Read Tokens (number)
- `usage.input_tokens_details.cache_creation_input_tokens`: Cache Write Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.cost`: Cost
- `usage.cost.total_cost`: Total Cost (currency)
- `usage.cost.input_cost`: Input Cost (currency)
- `usage.cost.output_cost`: Output Cost (currency)
- `usage.cost.cache_creation_cost`: Cache Write Cost (currency)
- `usage.cost.tool_calls_cost`: Tool Calls Cost (currency)
- `usage.cost.tool_calls_cost_details`: Tool Calls Cost by Tool (an object whose keys vary)
- `usage.cost.currency`: Currency
- `usage.tool_calls_details`: Tool Calls by Tool (an object whose keys vary)
- `usage.tool_calls_details.invocation`: Calls (number)
- `usage.tool_calls_details.cost_usd`: Cost (currency)
- `created_at`: Created At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)

### `perplexity_ai_list_agent_response_files`

**List Agent Response Files.** Lists the files an Agent API response delivered from its sandbox with the share_file tool, with each file id, name and size. Use the file id with Download Agent Response File. Responses that used no sandbox have none. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. Response id ("resp_..."), from Create Agent Response. |

Output fields:

- `data`: Files
- `data[].id`: File ID
- `data[].filename`: File Name
- `data[].bytes`: Size (filesize)
- `data[].object`: Object Type
- `data[].created_at`: Created At (Unix Seconds) (number)
- `object`: Object Type

### `perplexity_ai_list_models`

**List Models.** Lists the model ids (provider/model form, e.g. "openai/gpt-6-luna") that Create Agent Response accepts in Model and Models. For Orchestrator models and their prices use List Orchestrator Models. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `data`: Models
- `data[].id`: Model ID
- `data[].owned_by`: Provider
- `data[].object`: Object Type
- `data[].created`: Created (Unix Seconds) (number)
- `data[].pricing`: Pricing
- `data[].pricing.input`: Input per 1M Tokens (currency)
- `data[].pricing.output`: Output per 1M Tokens (currency)
- `data[].pricing.cache_read`: Cache Read per 1M Tokens (currency)
- `data[].pricing.cache_write`: Cache Write per 1M Tokens (currency)
- `data[].pricing.unit`: Unit
- `object`: Object Type

### `perplexity_ai_search_web`

**Search the Web.** Runs a Perplexity web search and returns raw ranked results (title, url, snippet, dates) with extracted page content, without an AI-written answer. Pick it when you need sources to read yourself; use Create Agent Response or Ask AI for a written, cited answer. Up to 5 queries in one call are billed as one request; dates are MM/DD/YYYY. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | array | yes |  | Queries. One to five search queries. |
| `searchType` | string | no |  | Search Type. "web" (default), "fast" for lower latency and cost, or "people" for people search. One of `"web"`, `"fast"`, `"people"`. |
| `maxResults` | number | no |  | Max Results. Results to return, 1-20 for web search and up to 50 for people search. Defaults to 10. |
| `maxTokens` | number | no |  | Max Tokens. Maximum page content tokens returned across all results. |
| `maxTokensPerPage` | number | no |  | Max Tokens Per Page. Maximum content tokens extracted from each result page. |
| `country` | string | no |  | Country. ISO 3166-1 alpha-2 country code to localize results, e.g. "US". |
| `searchLanguageFilter` | array | no |  | Languages. ISO 639-1 language codes to limit results to, e.g. "en". |
| `searchDomainFilter` | array | no |  | Domains. Up to 20 domains to limit results to, e.g. "wikipedia.org". |
| `searchRecencyFilter` | string | no |  | Recency. Only results published within the last hour, day, week, month or year. One of `"hour"`, `"day"`, `"week"`, `"month"`, `"year"`. |
| `searchAfterDateFilter` | string | no |  | Published After. Only results published after this date, MM/DD/YYYY. |
| `searchBeforeDateFilter` | string | no |  | Published Before. Only results published before this date, MM/DD/YYYY. |
| `lastUpdatedAfterFilter` | string | no |  | Updated After. Only results updated after this date, MM/DD/YYYY. |
| `lastUpdatedBeforeFilter` | string | no |  | Updated Before. Only results updated before this date, MM/DD/YYYY. |

Output fields:

- `id`: Search ID
- `results`: Results
- `results[].title`: Title
- `results[].url`: URL (url)
- `results[].snippet`: Snippet
- `results[].date`: Published (date)
- `results[].last_updated`: Last Updated (date)

### `perplexity_ai_create_contextualized_embeddings`

**Create Contextualized Embeddings.** Embeds document chunks so chunks of the same document share context, which improves retrieval over plain Create Embeddings. Input is an array of documents, each an array of chunk strings in order; returns base64-encoded vectors grouped the same way, plus token usage. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `input` | JSON | yes |  | Documents. Array of documents, each an array of chunk strings in reading order, e.g. [["chunk 1","chunk 2"],["other doc chunk"]]. Up to 512 documents. |
| `model` | string | yes | `"pplx-embed-context-v1-0.6b"` | Model. "pplx-embed-context-v1-0.6b" (1024 dimensions, cheaper) or "pplx-embed-context-v1-4b" (2560 dimensions). One of `"pplx-embed-context-v1-0.6b"`, `"pplx-embed-context-v1-4b"`. |
| `dimensions` | number | no |  | Dimensions. Output dimensions, 128 up to the model maximum (1024 or 2560). Defaults to the maximum. |
| `encodingFormat` | string | no |  | Encoding Format. "base64_int8" (default) or "base64_binary" (1 bit per dimension). One of `"base64_int8"`, `"base64_binary"`. |

Output fields:

- `data`: Documents
- `data[].index`: Document Index (number)
- `data[].data`: Chunk Embeddings
- `data[].data[].index`: Index (number)
- `data[].data[].embedding`: Embedding (Base64)
- `data[].data[].object`: Object Type
- `data[].object`: Object Type
- `model`: Model
- `object`: Object Type
- `usage`: Usage
- `usage.prompt_tokens`: Prompt Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.cost`: Cost
- `usage.cost.input_cost`: Input Cost (currency)
- `usage.cost.total_cost`: Total Cost (currency)
- `usage.cost.currency`: Currency

### `perplexity_ai_create_embeddings`

**Create Embeddings.** Embeds up to 512 independent texts (queries, sentences, documents) and returns one base64-encoded vector per text, in input order, plus token usage. For chunks of the same document that should share context, use Create Contextualized Embeddings. Empty strings are rejected. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `input` | array | yes |  | Texts. Texts to embed, up to 512, each up to 32K tokens and 120K tokens in total. |
| `model` | string | yes | `"pplx-embed-v1-0.6b"` | Model. "pplx-embed-v1-0.6b" (1024 dimensions, cheaper) or "pplx-embed-v1-4b" (2560 dimensions). One of `"pplx-embed-v1-0.6b"`, `"pplx-embed-v1-4b"`. |
| `dimensions` | number | no |  | Dimensions. Output dimensions, 128 up to the model maximum (1024 or 2560). Defaults to the maximum. |
| `encodingFormat` | string | no |  | Encoding Format. "base64_int8" (default) or "base64_binary" (1 bit per dimension). One of `"base64_int8"`, `"base64_binary"`. |

Output fields:

- `data`: Embeddings
- `data[].index`: Index (number)
- `data[].embedding`: Embedding (Base64)
- `data[].object`: Object Type
- `model`: Model
- `object`: Object Type
- `usage`: Usage
- `usage.prompt_tokens`: Prompt Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `usage.cost`: Cost
- `usage.cost.input_cost`: Input Cost (currency)
- `usage.cost.total_cost`: Total Cost (currency)
- `usage.cost.currency`: Currency

### `perplexity_ai_evaluate_decisions`

**Evaluate Decisions.** Answers 1-128 named questions about one piece of content in a single call: "noul" (yes/no), "choice" (pick an option) and "score" (pick a level) questions, each returned under its own name with probabilities. Pick it for classification, moderation or grading; use Create Agent Response for open-ended answers. Set exactly one of Content Text or Content JSON; content plus any one question must fit in 256K tokens. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `model` | string | yes | `"pplx-decider-flash-v1.2"` | Model. "pplx-decider-flash-v1.2" (cheaper) or "pplx-decider-v1.2" (more accurate), or a -latest alias. One of `"pplx-decider-flash-v1.2"`, `"pplx-decider-v1.2"`, `"pplx-decider-flash-latest"`, `"pplx-decider-latest"`. |
| `stateText` | string | no |  | Content Text. The text every question refers to. Set this or Content JSON. |
| `state` | JSON | no |  | Content JSON. The content every question refers to as an object or array; may hold OpenAI-style image_url parts with base64 data URLs. Set this or Content Text. |
| `questions` | JSON | yes |  | Questions. Object of questions keyed by a name you choose, e.g. {"defect":{"type":"noul","instructions":"Does the review report a defect?"},"sentiment":{"type":"choice","instructions":"Overall sentiment?","criteria":{"positive":null,"negative":null}},"severity":{"type":"score","instructions":"How severe?","cr… |

Output fields:

- `answers`: Answers (an object whose keys vary)
- `answers.type`: Question Type
- `answers.noul`: Probability of Yes (number)
- `answers.choice`: Choice
- `answers.score`: Score (number)
- `answers.confidence`: Confidence (number)
- `answers.probabilities`: Probabilities (an object whose keys vary)
- `answers.legend`: Score Levels (an object whose keys vary)
- `model`: Model
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.output_tokens`: Output Tokens (number)

### `perplexity_ai_create_skill`

**Create Skill.** Creates a custom skill in the project from a zip bundle; the bundle's SKILL.md supplies the name and description. Returns the skill id and revision, needed by Update Skill and Delete Skill. Not idempotent: each call creates another skill, and a duplicate name fails with 409. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Bundle. Zip file containing SKILL.md. Files are not supported; an action that needs one fails. |

Output fields:

- `skill_id`: Skill ID
- `name`: Name
- `description`: Description
- `revision`: Revision
- `latest_revision`: Latest Revision
- `created_at`: Created At (datetime)

### `perplexity_ai_delete_skill`

**Delete Skill.** Permanently deletes a skill and all its revisions; it cannot be restored. Expected Revision must be the current revision (from Get Skill), else it fails with 409 so a newer update is never deleted by mistake. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `skillId` | string | yes |  | Skill ID. Skill id from List Skills or Create Skill. |
| `expectedRevision` | string | yes |  | Expected Revision. The skill's current revision, from Get Skill. |

Output fields:

- `skill_id`: Skill ID
- `deleted`: Deleted (boolean)

### `perplexity_ai_get_skill`

**Get Skill.** Reads one skill's metadata, at the active revision or at a given one; latest_revision always names the newest. Use its revision as Expected Revision in Update Skill or Delete Skill. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `skillId` | string | yes |  | Skill ID. Skill id from List Skills or Create Skill. |
| `revision` | string | no |  | Revision. Revision token from List Skill Revisions. Defaults to the active revision. |

Output fields:

- `skill_id`: Skill ID
- `name`: Name
- `description`: Description
- `revision`: Revision
- `latest_revision`: Latest Revision
- `created_at`: Created At (datetime)

### `perplexity_ai_get_skill_download_url`

**Get Skill Download URL.** Returns a short-lived URL to download a skill's zip bundle, at the active revision or a given one. It does not fetch the bundle. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `skillId` | string | yes |  | Skill ID. Skill id from List Skills or Create Skill. |
| `revision` | string | no |  | Revision. Revision token from List Skill Revisions. Defaults to the active revision. |

Output fields:

- `download_url`: Download URL (url)
- `name`: Name
- `revision`: Revision

### `perplexity_ai_list_skill_revisions`

**List Skill Revisions.** Lists a skill's revisions, newest first, with each revision token and creation time. Pass next_page_token back as Page Token for the next page; pass a revision to Get Skill or Get Skill Download URL. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `skillId` | string | yes |  | Skill ID. Skill id from List Skills or Create Skill. |
| `limit` | number | no |  | Limit. Revisions to return, 1-200. Defaults to 20. |
| `pageToken` | string | no |  | Page Token. next_page_token from the previous page. |

Output fields:

- `revisions`: Revisions
- `revisions[].revision`: Revision
- `revisions[].name`: Name
- `revisions[].created_at`: Created At (datetime)
- `next_page_token`: Next Page Token

### `perplexity_ai_list_skills`

**List Skills.** Lists custom skills in the API key's project, newest first, with each skill id, name and revision. Pass next_page_token back as Page Token for the next page. Use a skill name in Create Agent Response Skills. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Skills to return, 1-200. Defaults to 20. |
| `pageToken` | string | no |  | Page Token. next_page_token from the previous page. |

Output fields:

- `skills`: Skills
- `skills[].skill_id`: Skill ID
- `skills[].name`: Name
- `skills[].revision`: Revision
- `skills[].created_at`: Created At (datetime)
- `skills[].updated_at`: Updated At (datetime)
- `next_page_token`: Next Page Token

### `perplexity_ai_update_skill`

**Update Skill.** Uploads a new zip bundle as the next revision of an existing skill; name and description are re-read from its SKILL.md. Expected Revision must be the skill's current revision (from Get Skill), else it fails with 409 instead of overwriting a newer change. Not idempotent: each call adds a revision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `skillId` | string | yes |  | Skill ID. Skill id from List Skills or Create Skill. |
| `expectedRevision` | string | yes |  | Expected Revision. The skill's current revision, from Get Skill. |
| `file` | file | yes |  | Bundle. Zip file containing SKILL.md. Files are not supported; an action that needs one fails. |

Output fields:

- `skill_id`: Skill ID
- `name`: Name
- `description`: Description
- `revision`: Revision
- `latest_revision`: Latest Revision
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `perplexity_ai_cancel_batch`

**Cancel Batch.** Moves a batch to "cancelling"; it becomes "cancelled" once running lines stop. Lines already completed stay in the output file and are billed. Cancelling an already cancelled batch returns it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `batchId` | string | yes |  | Batch ID. Batch id ("batch_..."), from Create Batch or List Batches. |

Output fields:

- `id`: Batch ID
- `object`: Object Type
- `status`: Status
- `endpoint`: Endpoint
- `input_file_id`: Input File ID
- `output_file_id`: Output File ID
- `error_file_id`: Error File ID
- `completion_window`: Completion Window
- `request_counts`: Request Counts
- `request_counts.total`: Total (number)
- `request_counts.completed`: Completed (number)
- `request_counts.failed`: Failed (number)
- `errors`: Errors
- `metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `created_at`: Created At (Unix Seconds) (number)
- `in_progress_at`: In Progress At (Unix Seconds) (number)
- `finalizing_at`: Finalizing At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)
- `failed_at`: Failed At (Unix Seconds) (number)
- `cancelling_at`: Cancelling At (Unix Seconds) (number)
- `cancelled_at`: Cancelled At (Unix Seconds) (number)
- `expires_at`: Expires At (Unix Seconds) (number)
- `expired_at`: Expired At (Unix Seconds) (number)

### `perplexity_ai_create_batch`

**Create Batch.** Starts a batch that runs every request line of a file from Upload Batch File as Agent API responses within 24 hours. Returns the batch id with status "validating"; poll Get Batch for progress and its output_file_id. Every completed line is billed. Set Idempotency Key to make a retry with the same inputs return the same batch instead of starting another; reusing a key with different inputs fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inputFileId` | string | yes |  | Input File ID. File id ("file_...") from Upload Batch File. |
| `metadata` | JSON | no |  | Metadata. Up to 16 string key-value pairs. |
| `idempotencyKey` | string | no |  | Idempotency Key. Unique key; repeating it returns the original batch. |

Output fields:

- `id`: Batch ID
- `object`: Object Type
- `status`: Status
- `endpoint`: Endpoint
- `input_file_id`: Input File ID
- `output_file_id`: Output File ID
- `error_file_id`: Error File ID
- `completion_window`: Completion Window
- `request_counts`: Request Counts
- `request_counts.total`: Total (number)
- `request_counts.completed`: Completed (number)
- `request_counts.failed`: Failed (number)
- `errors`: Errors
- `metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `created_at`: Created At (Unix Seconds) (number)
- `in_progress_at`: In Progress At (Unix Seconds) (number)
- `finalizing_at`: Finalizing At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)
- `failed_at`: Failed At (Unix Seconds) (number)
- `cancelling_at`: Cancelling At (Unix Seconds) (number)
- `cancelled_at`: Cancelled At (Unix Seconds) (number)
- `expires_at`: Expires At (Unix Seconds) (number)
- `expired_at`: Expired At (Unix Seconds) (number)

### `perplexity_ai_delete_file`

**Delete Batch File.** Permanently deletes a batch file; it cannot be restored. Batches already created from it are not affected. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File id ("file_..."), from List Batch Files. |

Output fields:

- `id`: File ID
- `deleted`: Deleted (boolean)
- `object`: Object Type

### `perplexity_ai_download_file_content`

**Download Batch File Content.** Downloads a batch file, typically a finished batch's output_file_id or error_file_id from Get Batch, and returns it as a file reference. Output files are JSONL, one result per input line. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File id ("file_..."), from Get Batch or List Batch Files. |
| `fileName` | string | no |  | File Name. Name to save the file as. Defaults to "<file id>.jsonl". |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)

### `perplexity_ai_get_batch`

**Get Batch.** Reads one batch once: status, request counts and, when done, output_file_id and error_file_id for Download Batch File Content. Use it to poll a batch from Create Batch; it never waits itself. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `batchId` | string | yes |  | Batch ID. Batch id ("batch_..."), from Create Batch or List Batches. |

Output fields:

- `id`: Batch ID
- `object`: Object Type
- `status`: Status
- `endpoint`: Endpoint
- `input_file_id`: Input File ID
- `output_file_id`: Output File ID
- `error_file_id`: Error File ID
- `completion_window`: Completion Window
- `request_counts`: Request Counts
- `request_counts.total`: Total (number)
- `request_counts.completed`: Completed (number)
- `request_counts.failed`: Failed (number)
- `errors`: Errors
- `metadata`: Metadata (an object whose keys vary)
- `usage`: Usage
- `usage.input_tokens`: Input Tokens (number)
- `usage.input_tokens_details`: Input Token Details
- `usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `usage.output_tokens`: Output Tokens (number)
- `usage.output_tokens_details`: Output Token Details
- `usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `usage.total_tokens`: Total Tokens (number)
- `created_at`: Created At (Unix Seconds) (number)
- `in_progress_at`: In Progress At (Unix Seconds) (number)
- `finalizing_at`: Finalizing At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)
- `failed_at`: Failed At (Unix Seconds) (number)
- `cancelling_at`: Cancelling At (Unix Seconds) (number)
- `cancelled_at`: Cancelled At (Unix Seconds) (number)
- `expires_at`: Expires At (Unix Seconds) (number)
- `expired_at`: Expired At (Unix Seconds) (number)

### `perplexity_ai_get_file`

**Get Batch File.** Reads one batch file's metadata: name, purpose, size and expiry. Use Download Batch File Content for its content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. File id ("file_..."), from Upload Batch File, List Batch Files or a batch's output_file_id. |

Output fields:

- `id`: File ID
- `object`: Object Type
- `filename`: File Name
- `purpose`: Purpose
- `bytes`: Size (filesize)
- `created_at`: Created At (Unix Seconds) (number)
- `expires_at`: Expires At (Unix Seconds) (number)

### `perplexity_ai_list_batches`

**List Batches.** Lists the organization's batches, newest first, with each batch id, status and request counts. For the next page pass last_id as After ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Batches to return. Defaults to 20. |
| `afterId` | string | no |  | After ID. last_id from the previous page. |

Output fields:

- `data`: Batches
- `data[].id`: Batch ID
- `data[].object`: Object Type
- `data[].status`: Status
- `data[].endpoint`: Endpoint
- `data[].input_file_id`: Input File ID
- `data[].output_file_id`: Output File ID
- `data[].error_file_id`: Error File ID
- `data[].completion_window`: Completion Window
- `data[].request_counts`: Request Counts
- `data[].request_counts.total`: Total (number)
- `data[].request_counts.completed`: Completed (number)
- `data[].request_counts.failed`: Failed (number)
- `data[].errors`: Errors
- `data[].metadata`: Metadata (an object whose keys vary)
- `data[].usage`: Usage
- `data[].usage.input_tokens`: Input Tokens (number)
- `data[].usage.input_tokens_details`: Input Token Details
- `data[].usage.input_tokens_details.cached_tokens`: Cached Tokens (number)
- `data[].usage.output_tokens`: Output Tokens (number)
- `data[].usage.output_tokens_details`: Output Token Details
- `data[].usage.output_tokens_details.reasoning_tokens`: Reasoning Tokens (number)
- `data[].usage.total_tokens`: Total Tokens (number)
- `data[].created_at`: Created At (Unix Seconds) (number)
- `data[].in_progress_at`: In Progress At (Unix Seconds) (number)
- `data[].finalizing_at`: Finalizing At (Unix Seconds) (number)
- `data[].completed_at`: Completed At (Unix Seconds) (number)
- `data[].failed_at`: Failed At (Unix Seconds) (number)
- `data[].cancelling_at`: Cancelling At (Unix Seconds) (number)
- `data[].cancelled_at`: Cancelled At (Unix Seconds) (number)
- `data[].expires_at`: Expires At (Unix Seconds) (number)
- `data[].expired_at`: Expired At (Unix Seconds) (number)
- `first_id`: First ID
- `last_id`: Last ID
- `has_more`: Has More (boolean)
- `object`: Object Type

### `perplexity_ai_list_files`

**List Batch Files.** Lists the organization's batch files, uploads and the output and error files batches write, with each file id, name, purpose and size. For the next page pass last_id as After ID. Deleted and expired files are not listed. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Files to return. Defaults to 20. |
| `afterId` | string | no |  | After ID. last_id from the previous page. |
| `order` | string | no |  | Order. "desc" for newest first or "asc". One of `"desc"`, `"asc"`. |
| `purpose` | string | no |  | Purpose. "batch" for uploads or "batch_output" for files batches wrote. One of `"batch"`, `"batch_output"`. |

Output fields:

- `data`: Files
- `data[].id`: File ID
- `data[].object`: Object Type
- `data[].filename`: File Name
- `data[].purpose`: Purpose
- `data[].bytes`: Size (filesize)
- `data[].created_at`: Created At (Unix Seconds) (number)
- `data[].expires_at`: Expires At (Unix Seconds) (number)
- `first_id`: First ID
- `last_id`: Last ID
- `has_more`: Has More (boolean)
- `object`: Object Type

### `perplexity_ai_upload_file`

**Upload Batch File.** Uploads a JSONL file of up to 50,000 request lines and 200 MB as batch input; every line is validated first. Returns the file id to pass to Create Batch. Files expire after 30 days. Not idempotent: each call stores another file. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. JSONL file, one request per line: {"custom_id":"1","method":"POST","url":"/v1/responses","body":{"model":"openai/gpt-6-luna","input":"..."}}. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: File ID
- `object`: Object Type
- `filename`: File Name
- `purpose`: Purpose
- `bytes`: Size (filesize)
- `created_at`: Created At (Unix Seconds) (number)
- `expires_at`: Expires At (Unix Seconds) (number)
