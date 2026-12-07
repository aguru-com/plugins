# Retell AI

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-retell-ai'
```

Categories: BUSINESS_INTELLIGENCE, PRODUCTIVITY, COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To get your Retell AI API key:
>
> 1. Log in to your Retell AI dashboard.
> 2. Open **Settings > API Keys**.
> 3. Copy an existing key or create a new one.
> 4. To use the webhook triggers, use the key marked with the **webhook** badge: Retell signs webhooks with that key only.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | API Key. Your Retell AI API Key. |

## Actions

### `make_phone_call`

**Make Phone Call.** Places an outbound phone call from a Retell number, handled by a Retell voice agent. Billed per minute; each run dials again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromNumber` | string | yes |  | From Number. The number you own in E.164 format. Must be a number purchased from Retell or imported to Retell. |
| `toNumber` | string | yes |  | To Number. The number you want to call, in E.164 format. If using a number purchased from Retell, only US numbers are supported as destination. |
| `overrideAgentId` | string | no |  | Agent. Select the Retell AI agent. A value the product loads from the provider, such as an id; write the value itself. |
| `overrideAgentVersion` | number | no |  | Override Agent Version. For this particular call, override the agent version used with this version. This does not bind the agent version to this number, this is for one time override. |
| `metadata` | object | no |  | Metadata. An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. |
| `dynamicVariables` | object | no |  | Dynamic Variables. Key-value pairs for the agent prompt. Values are sent as text. |
| `customSipHeaders` | object | no |  | Custom SIP Headers. Add optional custom SIP headers to the call. |

Output fields:

- `call_id`: Call ID
- `call_type`: Call Type
- `call_status`: Call Status
- `direction`: Direction
- `from_number`: From Number
- `to_number`: To Number
- `agent_id`: Agent ID
- `agent_version`: Agent Version (number)
- `start_timestamp`: Start Timestamp (ms) (number)
- `end_timestamp`: End Timestamp (ms) (number)
- `duration_ms`: Duration (ms) (number)
- `disconnection_reason`: Disconnection Reason
- `transcript`: Transcript
- `recording_url`: Recording URL (url)
- `public_log_url`: Public Log URL (url)
- `metadata`: Metadata
- `retell_llm_dynamic_variables`: Dynamic Variables
- `call_analysis`: Call Analysis
- `call_analysis.call_summary`: Call Summary
- `call_analysis.user_sentiment`: User Sentiment
- `call_analysis.call_successful`: Call Successful (boolean)
- `call_analysis.in_voicemail`: In Voicemail (boolean)
- `call_analysis.custom_analysis_data`: Custom Analysis Data
- `call_cost`: Call Cost
- `call_cost.combined_cost`: Combined Cost (cents) (number)
- `call_cost.total_duration_seconds`: Billed Duration (s) (number)

### `create_phone_number`

**Create Phone Number.** Buys a new Retell phone number (monthly fee) and binds inbound/outbound agents. Each run buys another number. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inboundAgentId` | string | no |  | Inbound Agent. Select the Retell AI agent. A value the product loads from the provider, such as an id; write the value itself. |
| `outboundAgentId` | string | no |  | Outbound Agent. Select the Retell AI agent. A value the product loads from the provider, such as an id; write the value itself. |
| `inboundAgentVersion` | number | no |  | Inbound Agent Version. Version of the inbound agent to bind to the number. If not provided, will default to latest version. |
| `outboundAgentVersion` | number | no |  | Outbound Agent Version. Version of the outbound agent to bind to the number. If not provided, will default to latest version. |
| `areaCode` | number | no |  | Area Code. 3-digit US area code. Leave empty when Phone Number is set. |
| `nickname` | string | yes |  | Nickname. Nickname of the number. This is for your reference only. |
| `inboundWebhookUrl` | string | no |  | Inbound Webhook URL. If set, will send a webhook for inbound calls, where you can to override agent id, set dynamic variables and other fields specific to that call. |
| `numberProvider` | string | no | `"twilio"` | Number Provider. The provider to purchase the phone number from. One of `"twilio"`, `"telnyx"`. |
| `countryCode` | string | no | `"US"` | Country Code. The country code for the phone number. One of `"US"`, `"CA"`. |
| `tollFree` | boolean | no | `false` | Toll Free. Whether to purchase a toll-free number. Toll-free numbers incur higher costs. |
| `phoneNumber` | string | no |  | Phone Number. Exact E.164 number to buy. Leave empty when Area Code is set. |

Output fields:

- `phone_number`: Phone Number
- `phone_number_pretty`: Phone Number (Formatted)
- `phone_number_type`: Phone Number Type
- `nickname`: Nickname
- `area_code`: Area Code (number)
- `inbound_agents`: Inbound Agents
- `inbound_agents[].agent_id`: Agent ID
- `inbound_agents[].agent_version`: Agent Version
- `inbound_agents[].weight`: Weight (number)
- `outbound_agents`: Outbound Agents
- `outbound_agents[].agent_id`: Agent ID
- `outbound_agents[].agent_version`: Agent Version
- `outbound_agents[].weight`: Weight (number)
- `inbound_webhook_url`: Inbound Webhook URL (url)
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)

### `get_call`

**Get Call.** Returns one Retell call with status, transcript, recording and analysis. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `callId` | string | yes |  | Call ID. The 100 most recent calls. Map a Call ID from an earlier step for older calls. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `call_id`: Call ID
- `call_type`: Call Type
- `call_status`: Call Status
- `direction`: Direction
- `from_number`: From Number
- `to_number`: To Number
- `agent_id`: Agent ID
- `agent_version`: Agent Version (number)
- `start_timestamp`: Start Timestamp (ms) (number)
- `end_timestamp`: End Timestamp (ms) (number)
- `duration_ms`: Duration (ms) (number)
- `disconnection_reason`: Disconnection Reason
- `transcript`: Transcript
- `recording_url`: Recording URL (url)
- `public_log_url`: Public Log URL (url)
- `metadata`: Metadata
- `retell_llm_dynamic_variables`: Dynamic Variables
- `call_analysis`: Call Analysis
- `call_analysis.call_summary`: Call Summary
- `call_analysis.user_sentiment`: User Sentiment
- `call_analysis.call_successful`: Call Successful (boolean)
- `call_analysis.in_voicemail`: In Voicemail (boolean)
- `call_analysis.custom_analysis_data`: Custom Analysis Data
- `call_cost`: Call Cost
- `call_cost.combined_cost`: Combined Cost (cents) (number)
- `call_cost.total_duration_seconds`: Billed Duration (s) (number)

### `get_phone_number`

**Get Phone Number.** Returns one Retell phone number (E.164) with its nickname and the inbound/outbound agents bound to it. Use List Phone Numbers to discover numbers. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phoneNumber` | string | yes |  | Phone Number. E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. Example: "+14157774444". |

Output fields:

- `phone_number`: Phone Number
- `phone_number_pretty`: Phone Number (Formatted)
- `phone_number_type`: Phone Number Type
- `nickname`: Nickname
- `area_code`: Area Code (number)
- `inbound_agents`: Inbound Agents
- `inbound_agents[].agent_id`: Agent ID
- `inbound_agents[].agent_version`: Agent Version
- `inbound_agents[].weight`: Weight (number)
- `outbound_agents`: Outbound Agents
- `outbound_agents[].agent_id`: Agent ID
- `outbound_agents[].agent_version`: Agent Version
- `outbound_agents[].weight`: Weight (number)
- `inbound_webhook_url`: Inbound Webhook URL (url)
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)

### `get_voice`

**Get Voice.** Returns one Retell voice (provider, accent, gender, preview URL). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `voiceId` | string | yes |  | Voice. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `voice_id`: Voice ID
- `voice_name`: Voice Name
- `provider`: Provider
- `accent`: Accent
- `gender`: Gender
- `age`: Age
- `preview_audio_url`: Preview Audio URL (url)

### `get_agent`

**Get Agent.** Returns the configuration of one Retell voice agent, optionally a specific version. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agentId` | string | yes |  | Agent ID. Select the Retell AI agent. A value the product loads from the provider, such as an id; write the value itself. |
| `version` | number | no |  | Version. Agent version to return. Leave empty for the latest version. |

Output fields:

- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `voice_id`: Voice ID
- `language`: Language
- `webhook_url`: Webhook URL (url)
- `response_engine`: Response Engine
- `response_engine.type`: Type
- `response_engine.llm_id`: Retell LLM ID
- `response_engine.conversation_flow_id`: Conversation Flow ID
- `response_engine.version`: Version (number)
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)

### `create_batch_call`

**Create Batch Call.** Schedules one outbound call per listed number from a Retell number, now or at a set time (mass dialing, billed per minute per call). Use Create Phone Call for a single call. Each run creates a new batch and dials everyone again; only use with numbers that agreed to be called. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_number` | string | yes |  | From Number. A number bought from or imported to Retell. E.164 format, for example +14157774444. |
| `tasks` | array | yes |  | Calls. One entry per person to call, at most 1000. Each item: { `to_number`, `dynamic_variables`?, `metadata`? }. |
| `name` | string | no |  | Batch Name. Optional name for your reference. |
| `agent_id` | string | no |  | Agent ID. Optional voice agent ID for every call. Empty = the outbound agent bound to From Number. |
| `scheduled_time` | string | no |  | Scheduled Time. Optional ISO date or Unix time to start. Empty = start now. |

Output fields:

- `batch_call_id`: Batch Call ID
- `name`: Name
- `from_number`: From Number
- `scheduled_timestamp`: Scheduled Timestamp (ms) (number)
- `scheduled_time`: Scheduled Time (datetime)
- `total_task_count`: Total Calls (number)

### `add_knowledge_base_sources`

**Add Knowledge Base Sources.** Adds text snippets, web page URLs and/or one file to an existing Retell knowledge base. Each run adds the sources again as new entries, so do not retry a run that succeeded. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `knowledge_base_id` | string | yes |  | Knowledge Base ID. Use List Knowledge Bases to find it. |
| `texts` | array | no |  | Texts. Optional text snippets to add, each with a title. Each item: { `title`, `text` }. |
| `urls` | array | no |  | URLs. Optional web pages Retell scrapes and adds. |
| `file` | file | no |  | File. Optional document to add (PDF, DOCX, TXT, MD, CSV and similar, up to 50 MB). Files are not supported; an action that needs one fails. |

Output fields:

- `knowledge_base_id`: Knowledge Base ID
- `knowledge_base_name`: Name
- `status`: Status
- `enable_auto_refresh`: Auto Refresh (boolean)
- `source_count`: Source Count (number)
- `sources`: Sources
- `sources[].source_id`: Source ID
- `sources[].type`: Type
- `sources[].title`: Title or File Name
- `sources[].url`: URL (url)
- `last_refreshed_time`: Last Refreshed (datetime)

### `buy_phone_number`

**Buy Phone Number.** Buys a new Retell phone number by area code or exact number (US/CA) and optionally binds inbound/outbound voice agents. Adds a monthly fee per number; each run buys another number, so never retry blindly. Use Update Phone Number Agents to rebind an existing number. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `area_code` | number | no |  | Area Code. Optional 3-digit US area code. Set this or Phone Number, not both. |
| `phone_number` | string | no |  | Phone Number. Optional exact number to buy. Set this or Area Code, not both. E.164 format, for example +14157774444. |
| `country_code` | string | no |  | Country. One of `"US"`, `"CA"`. |
| `toll_free` | boolean | no |  | Toll Free. Buy a toll-free number (higher cost). |
| `inbound_agent_id` | string | no |  | Inbound Agent ID. Optional voice agent that answers calls. |
| `outbound_agent_id` | string | no |  | Outbound Agent ID. Optional voice agent used for calls from this number. |
| `nickname` | string | no |  | Nickname. Optional name for your reference. |

Output fields:

- `phone_number`: Phone Number
- `phone_number_pretty`: Phone Number (Formatted)
- `phone_number_type`: Phone Number Type
- `nickname`: Nickname
- `area_code`: Area Code (number)
- `inbound_agent_id`: Inbound Agent ID
- `outbound_agent_id`: Outbound Agent ID
- `inbound_agents`: Inbound Agents
- `inbound_agents[].agent_id`: Agent ID
- `inbound_agents[].agent_version`: Agent Version
- `inbound_agents[].weight`: Weight (number)
- `outbound_agents`: Outbound Agents
- `outbound_agents[].agent_id`: Agent ID
- `outbound_agents[].agent_version`: Agent Version
- `outbound_agents[].weight`: Weight (number)
- `inbound_webhook_url`: Inbound Webhook URL (url)
- `last_modified_time`: Last Modified (datetime)

### `create_chat`

**Create Chat.** Starts a new text chat session with a Retell chat agent and returns its chat_id; then use Send Chat Message for each user turn and End Chat when done. Each run opens another session. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Chat Agent ID. Chat agent ID. Use List Chat Agents to find it. |
| `agent_version` | string | no |  | Agent Version. Optional version number (for example 3) or version tag (for example prod). Empty = the agent default. |
| `metadata` | JSON | no |  | Metadata. Optional JSON object stored with the record for your reference, for example {"customer_id": "123"}. |
| `dynamic_variables` | JSON | no |  | Dynamic Variables. Optional JSON object of prompt variables, for example {"customer_name": "Ann"}. Values are sent as text. |

Output fields:

- `chat_id`: Chat ID
- `agent_id`: Agent ID
- `agent_version`: Agent Version
- `chat_status`: Chat Status
- `chat_type`: Chat Type
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `transcript`: Transcript
- `chat_summary`: Chat Summary
- `user_sentiment`: User Sentiment
- `chat_successful`: Chat Successful (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata

### `create_contact`

**Create Contact.** Creates a Retell contact (name, do-not-call flag, memory notes, custom fields) for a phone number. Only one contact can exist per number, so look it up with Get Contact by Phone first and use Update Contact if it exists; a second run for the same number fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phone_number` | string | yes |  | Phone Number. The contact phone number. E.164 format, for example +14157774444. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `do_not_call` | boolean | no |  | Do Not Call. Mark the number as do-not-call. |
| `contact_memory` | string | no |  | Contact Memory. Optional notes agents can read about this person. |
| `custom_fields` | JSON | no |  | Custom Fields. Optional JSON object of custom field values from Retell CRM settings. |

Output fields:

- `contact_id`: Contact ID
- `phone_number`: Phone Number
- `first_name`: First Name
- `last_name`: Last Name
- `do_not_call`: Do Not Call (boolean)
- `contact_memory`: Contact Memory
- `external_id`: External ID
- `tags`: Tags
- `custom_fields`: Custom Fields
- `conversation_count`: Conversation Count (number)
- `last_conversation_time`: Last Conversation (datetime)
- `created_time`: Created (datetime)

### `create_knowledge_base`

**Create Knowledge Base.** Creates a new Retell knowledge base from text snippets, web page URLs and/or one file, which agents can then search during calls. Indexing runs in the background (status in_progress). Each run creates another knowledge base. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Knowledge base name, under 40 characters. |
| `texts` | array | no |  | Texts. Optional text snippets to add, each with a title. Each item: { `title`, `text` }. |
| `urls` | array | no |  | URLs. Optional web pages Retell scrapes and adds. |
| `file` | file | no |  | File. Optional document to add (PDF, DOCX, TXT, MD, CSV and similar, up to 50 MB). Files are not supported; an action that needs one fails. |

Output fields:

- `knowledge_base_id`: Knowledge Base ID
- `knowledge_base_name`: Name
- `status`: Status
- `enable_auto_refresh`: Auto Refresh (boolean)
- `source_count`: Source Count (number)
- `sources`: Sources
- `sources[].source_id`: Source ID
- `sources[].type`: Type
- `sources[].title`: Title or File Name
- `sources[].url`: URL (url)
- `last_refreshed_time`: Last Refreshed (datetime)

### `create_phone_call`

**Create Phone Call.** Places a real outbound phone call from a Retell number to a person, handled by a Retell voice agent. Billed per minute; each run dials again, so never retry blindly. Returns the call ID; use Get Call by ID after it ends to read the outcome and transcript. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_number` | string | yes |  | From Number. A number bought from or imported to Retell. E.164 format, for example +14157774444. |
| `to_number` | string | yes |  | To Number. The number to call. Retell-bought numbers can only call US numbers. E.164 format, for example +14157774444. |
| `agent_id` | string | no |  | Agent ID. Optional voice agent ID (agent_...) for this call. Empty = the outbound agent bound to From Number. |
| `agent_version` | string | no |  | Agent Version. Optional version number (for example 3) or version tag (for example prod). Empty = the agent default. |
| `metadata` | JSON | no |  | Metadata. Optional JSON object stored with the record for your reference, for example {"customer_id": "123"}. |
| `dynamic_variables` | JSON | no |  | Dynamic Variables. Optional JSON object of prompt variables, for example {"customer_name": "Ann"}. Values are sent as text. |

Output fields:

- `call_id`: Call ID
- `call_type`: Call Type
- `call_status`: Call Status
- `direction`: Direction
- `from_number`: From Number
- `to_number`: To Number
- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `agent_version`: Agent Version
- `batch_call_id`: Batch Call ID
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `duration_ms`: Duration (ms) (number)
- `disconnection_reason`: Disconnection Reason
- `call_summary`: Call Summary
- `user_sentiment`: User Sentiment
- `call_successful`: Call Successful (boolean)
- `in_voicemail`: In Voicemail (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata
- `dynamic_variables`: Dynamic Variables
- `collected_dynamic_variables`: Collected Dynamic Variables
- `twilio_call_sid`: Twilio Call SID
- `transcript`: Transcript
- `recording_url`: Recording URL (url)
- `public_log_url`: Public Log URL (url)

### `create_sms_chat`

**Create SMS Chat.** Texts a real phone number from a Retell number: the chat agent writes and sends the first SMS, then replies to the person's answers. Billed per message and subject to SMS consent rules; each run sends another first message, so never retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from_number` | string | yes |  | From Number. An SMS-enabled number bought from or imported to Retell. E.164 format, for example +14157774444. |
| `to_number` | string | yes |  | To Number. The number to text. E.164 format, for example +14157774444. |
| `agent_id` | string | no |  | Chat Agent ID. Optional chat agent ID. Empty = the outbound SMS agent bound to From Number. |
| `agent_version` | string | no |  | Agent Version. Optional version number (for example 3) or version tag (for example prod). Empty = the agent default. |
| `metadata` | JSON | no |  | Metadata. Optional JSON object stored with the record for your reference, for example {"customer_id": "123"}. |
| `dynamic_variables` | JSON | no |  | Dynamic Variables. Optional JSON object of prompt variables, for example {"customer_name": "Ann"}. Values are sent as text. |

Output fields:

- `chat_id`: Chat ID
- `agent_id`: Agent ID
- `agent_version`: Agent Version
- `chat_status`: Chat Status
- `chat_type`: Chat Type
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `transcript`: Transcript
- `chat_summary`: Chat Summary
- `user_sentiment`: User Sentiment
- `chat_successful`: Chat Successful (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata

### `create_web_call`

**Create Web Call.** Registers a browser (web) call with a Retell voice agent and returns the call ID plus a short-lived access token for the Retell web client SDK. Billed per minute once someone joins. Each run creates a new call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice agent ID (agent_...). Use List Agents to find it. |
| `agent_version` | string | no |  | Agent Version. Optional version number (for example 3) or version tag (for example prod). Empty = the agent default. |
| `metadata` | JSON | no |  | Metadata. Optional JSON object stored with the record for your reference, for example {"customer_id": "123"}. |
| `dynamic_variables` | JSON | no |  | Dynamic Variables. Optional JSON object of prompt variables, for example {"customer_name": "Ann"}. Values are sent as text. |

Output fields:

- `call_id`: Call ID
- `access_token`: Access Token
- `expires_at`: Token Expires At

### `delete_agent`

**Delete Agent.** Permanently deletes a voice agent with all its versions; numbers bound to it stop answering with it. Cannot be undone. An agent that is already gone returns already_deleted=true. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice agent ID to delete. |

Output fields:

- `agent_id`: Agent ID
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)

### `delete_call`

**Delete Call.** Permanently deletes one call record with its transcript, recording and analysis. Cannot be undone. A call that is already gone returns already_deleted=true. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_id` | string | yes |  | Call ID. The call to delete. |

Output fields:

- `call_id`: Call ID
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)

### `delete_knowledge_base_source`

**Delete Knowledge Base Source.** Permanently removes one source (text, URL or file) from a Retell knowledge base and returns the updated knowledge base. Cannot be undone. Use Get Knowledge Base to find the source_id. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `knowledge_base_id` | string | yes |  | Knowledge Base ID. The knowledge base that holds the source. |
| `source_id` | string | yes |  | Source ID. The source to remove. |

Output fields:

- `knowledge_base_id`: Knowledge Base ID
- `knowledge_base_name`: Name
- `status`: Status
- `enable_auto_refresh`: Auto Refresh (boolean)
- `source_count`: Source Count (number)
- `sources`: Sources
- `sources[].source_id`: Source ID
- `sources[].type`: Type
- `sources[].title`: Title or File Name
- `sources[].url`: URL (url)
- `last_refreshed_time`: Last Refreshed (datetime)

### `delete_knowledge_base`

**Delete Knowledge Base.** Permanently deletes one Retell knowledge base with all its sources; agents using it lose that knowledge. Cannot be undone. A knowledge base that is already gone returns already_deleted=true. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `knowledge_base_id` | string | yes |  | Knowledge Base ID. The knowledge base to delete. |

Output fields:

- `knowledge_base_id`: Knowledge Base ID
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)

### `delete_phone_number`

**Delete Phone Number.** Releases one Retell phone number; calls to it stop working and a bought number usually cannot be bought back. Cannot be undone. A number that is already gone returns already_deleted=true. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phone_number` | string | yes |  | Phone Number. The Retell number to release. E.164 format, for example +14157774444. |

Output fields:

- `phone_number`: Phone Number
- `deleted`: Deleted (boolean)
- `already_deleted`: Already Deleted (boolean)

### `end_chat`

**End Chat.** Ends one ongoing Retell chat so no more messages can be sent and post-chat analysis starts. A chat cannot be reopened. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chat_id` | string | yes |  | Chat ID. The chat to end. |

Output fields:

- `chat_id`: Chat ID
- `ended`: Ended (boolean)

### `get_agent_by_id`

**Get Agent by ID.** Returns one Retell voice agent: name, voice, language, webhook URL, response engine (LLM or conversation flow ID) and publish state, for the latest or a given version. Use Get Chat Agent for chat agents. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice agent ID. Use List Agents to find it. |
| `version` | number | no |  | Version. Optional version number. Empty = latest. |

Output fields:

- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `voice_id`: Voice ID
- `language`: Language
- `webhook_url`: Webhook URL (url)
- `response_engine_type`: Response Engine Type
- `llm_id`: Retell LLM ID
- `conversation_flow_id`: Conversation Flow ID
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)
- `last_modified_time`: Last Modified (datetime)

### `get_call_by_id`

**Get Call by ID.** Returns one call's status, transcript, recording link, post-call analysis and cost. Transcript appears after the call ends and analysis after it is analyzed. Use List Calls to find call IDs. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_id` | string | yes |  | Call ID. The call ID returned when the call was created or listed. |

Output fields:

- `call_id`: Call ID
- `call_type`: Call Type
- `call_status`: Call Status
- `direction`: Direction
- `from_number`: From Number
- `to_number`: To Number
- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `agent_version`: Agent Version
- `batch_call_id`: Batch Call ID
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `duration_ms`: Duration (ms) (number)
- `disconnection_reason`: Disconnection Reason
- `call_summary`: Call Summary
- `user_sentiment`: User Sentiment
- `call_successful`: Call Successful (boolean)
- `in_voicemail`: In Voicemail (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata
- `dynamic_variables`: Dynamic Variables
- `collected_dynamic_variables`: Collected Dynamic Variables
- `twilio_call_sid`: Twilio Call SID
- `transcript`: Transcript
- `recording_url`: Recording URL (url)
- `public_log_url`: Public Log URL (url)

### `get_chat_agent`

**Get Chat Agent.** Returns one Retell chat agent: name, language, webhook URL, response engine (LLM or conversation flow ID) and publish state, for the latest or a given version. Use Get Agent by ID for voice agents. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Chat agent ID. Use List Chat Agents to find it. |
| `version` | number | no |  | Version. Optional version number. Empty = latest. |

Output fields:

- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `language`: Language
- `webhook_url`: Webhook URL (url)
- `response_engine_type`: Response Engine Type
- `llm_id`: Retell LLM ID
- `conversation_flow_id`: Conversation Flow ID
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)
- `last_modified_time`: Last Modified (datetime)

### `get_chat`

**Get Chat.** Returns one Retell chat (web or SMS) with status, transcript, post-chat analysis and cost. Analysis appears after the chat ends. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chat_id` | string | yes |  | Chat ID. The chat ID. |

Output fields:

- `chat_id`: Chat ID
- `agent_id`: Agent ID
- `agent_version`: Agent Version
- `chat_status`: Chat Status
- `chat_type`: Chat Type
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `transcript`: Transcript
- `chat_summary`: Chat Summary
- `user_sentiment`: User Sentiment
- `chat_successful`: Chat Successful (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata

### `get_concurrency`

**Get Concurrency.** Returns how many calls run right now, the concurrency limit and how many slots are free. Check it before placing many calls, since calls over the limit fail. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `current_concurrency`: Current Concurrency (number)
- `concurrency_limit`: Concurrency Limit (number)
- `available_concurrency`: Available Concurrency (number)
- `base_concurrency`: Base Concurrency (number)
- `purchased_concurrency`: Purchased Concurrency (number)
- `reserved_inbound_concurrency`: Reserved Inbound Concurrency (number)
- `concurrency_burst_enabled`: Burst Enabled (boolean)

### `get_contact_by_phone`

**Get Contact by Phone.** Looks up the Retell contact for a phone number (at most one exists) with name, do-not-call flag, memory notes, custom fields and conversation count. Returns found=false when there is none. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phone_number` | string | yes |  | Phone Number. The phone number to look up. E.164 format, for example +14157774444. |

Output fields:

- `found`: Found (boolean)
- `contact_id`: Contact ID
- `phone_number`: Phone Number
- `first_name`: First Name
- `last_name`: Last Name
- `do_not_call`: Do Not Call (boolean)
- `contact_memory`: Contact Memory
- `external_id`: External ID
- `tags`: Tags
- `custom_fields`: Custom Fields
- `conversation_count`: Conversation Count (number)
- `last_conversation_time`: Last Conversation (datetime)
- `created_time`: Created (datetime)

### `get_knowledge_base`

**Get Knowledge Base.** Returns one Retell knowledge base with indexing status and its sources (source_id, type, title, URL). Use it to check that indexing is complete or to find a source_id to delete. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `knowledge_base_id` | string | yes |  | Knowledge Base ID. Use List Knowledge Bases to find it. |

Output fields:

- `knowledge_base_id`: Knowledge Base ID
- `knowledge_base_name`: Name
- `status`: Status
- `enable_auto_refresh`: Auto Refresh (boolean)
- `source_count`: Source Count (number)
- `sources`: Sources
- `sources[].source_id`: Source ID
- `sources[].type`: Type
- `sources[].title`: Title or File Name
- `sources[].url`: URL (url)
- `last_refreshed_time`: Last Refreshed (datetime)

### `get_retell_llm`

**Get Retell LLM.** Returns one Retell LLM response engine with model, general prompt, begin message and knowledge base IDs. Get an agent's llm_id from Get Agent by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `llm_id` | string | yes |  | Retell LLM ID. The llm_id of the response engine. |
| `version` | number | no |  | Version. Optional version number. Empty = latest. |

Output fields:

- `llm_id`: Retell LLM ID
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `model`: Model
- `start_speaker`: Start Speaker
- `general_prompt`: General Prompt
- `begin_message`: Begin Message
- `knowledge_base_ids`: Knowledge Base IDs
- `last_modified_time`: Last Modified (datetime)

### `get_voice_by_id`

**Get Voice by ID.** Returns one Retell voice by voice_id with provider, gender, accent, age and preview audio link. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `voice_id` | string | yes |  | Voice ID. For example 11labs-Adrian. Use List Voices to find it. |

Output fields:

- `voice_id`: Voice ID
- `voice_name`: Voice Name
- `provider`: Provider
- `accent`: Accent
- `gender`: Gender
- `age`: Age
- `preview_audio_url`: Preview Audio URL (url)

### `list_agent_versions`

**List Agent Versions.** Lists the versions of one voice or chat agent with publish state, title and description, newest first. Use it to pick a version for Publish Agent or to pin a call to a version. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice or chat agent ID. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Versions
- `items[].version`: Version (number)
- `items[].is_published`: Is Published (boolean)
- `items[].version_title`: Version Title
- `items[].version_description`: Version Description
- `items[].base_version`: Base Version (number)
- `items[].last_modified_time`: Last Modified (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_agents`

**List Agents.** Lists Retell agents (one row per agent, not per version), optionally only voice or only chat agents, or those whose name or ID contains a search text. Use it to find an agent_id. Pass pagination_key to read the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channel` | string | no |  | Channel. Optional: only voice or only chat agents. One of `"voice"`, `"chat"`. |
| `search` | string | no |  | Search. Optional text matched against agent name and ID. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Agents
- `items[].agent_id`: Agent ID
- `items[].agent_name`: Agent Name
- `items[].channel`: Channel
- `items[].version`: Version (number)
- `items[].is_published`: Is Published (boolean)
- `items[].last_modified_time`: Last Modified (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_calls`

**List Calls.** Lists Retell calls newest first, one page at a time, filtered by agent, status, direction, call type, numbers or start time. Items have no transcript or recording; use Get Call by ID for those. Pass pagination_key to read the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | no |  | Agent ID. Optional agent ID to only list its calls. |
| `call_status` | string | no |  | Call Statuses. Optional comma-separated statuses: not_connected, ongoing, ended, error. |
| `direction` | string | no |  | Direction. One of `"inbound"`, `"outbound"`. |
| `call_type` | string | no |  | Call Type. One of `"phone_call"`, `"web_call"`. |
| `from_number` | string | no |  | From Number. Optional caller number. E.164 format, for example +14157774444. |
| `to_number` | string | no |  | To Number. Optional called number. E.164 format, for example +14157774444. |
| `started_after` | string | no |  | Started After. Optional ISO date or Unix time; calls that started at or after it. |
| `started_before` | string | no |  | Started Before. Optional ISO date or Unix time; calls that started at or before it. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Calls
- `items[].call_id`: Call ID
- `items[].call_type`: Call Type
- `items[].call_status`: Call Status
- `items[].direction`: Direction
- `items[].from_number`: From Number
- `items[].to_number`: To Number
- `items[].agent_id`: Agent ID
- `items[].agent_name`: Agent Name
- `items[].agent_version`: Agent Version
- `items[].batch_call_id`: Batch Call ID
- `items[].start_timestamp`: Start Timestamp (ms) (number)
- `items[].start_time`: Start Time (datetime)
- `items[].end_timestamp`: End Timestamp (ms) (number)
- `items[].end_time`: End Time (datetime)
- `items[].duration_ms`: Duration (ms) (number)
- `items[].disconnection_reason`: Disconnection Reason
- `items[].call_summary`: Call Summary
- `items[].user_sentiment`: User Sentiment
- `items[].call_successful`: Call Successful (boolean)
- `items[].in_voicemail`: In Voicemail (boolean)
- `items[].custom_analysis_data`: Custom Analysis Data
- `items[].combined_cost_cents`: Combined Cost (cents) (number)
- `items[].metadata`: Metadata
- `items[].dynamic_variables`: Dynamic Variables
- `items[].collected_dynamic_variables`: Collected Dynamic Variables
- `items[].twilio_call_sid`: Twilio Call SID
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_chat_agents`

**List Chat Agents.** Lists Retell chat (text/SMS) agents only, optionally matching a search text. Use it to find the agent_id for Create Chat or Create SMS Chat. Pass pagination_key for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Optional text matched against agent name and ID. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Agents
- `items[].agent_id`: Agent ID
- `items[].agent_name`: Agent Name
- `items[].channel`: Channel
- `items[].version`: Version (number)
- `items[].is_published`: Is Published (boolean)
- `items[].last_modified_time`: Last Modified (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_chats`

**List Chats.** Lists Retell chats newest first, one page at a time, filtered by agent, status or chat type. Items have no transcript; use Get Chat for it. Pass pagination_key for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | no |  | Chat Agent ID. Optional agent ID to only list its chats. |
| `chat_status` | string | no |  | Chat Statuses. Optional comma-separated statuses: ongoing, ended, error. |
| `chat_type` | string | no |  | Chat Type. One of `"api_chat"`, `"sms_chat"`. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Chats
- `items[].chat_id`: Chat ID
- `items[].agent_id`: Agent ID
- `items[].agent_version`: Agent Version
- `items[].chat_status`: Chat Status
- `items[].chat_type`: Chat Type
- `items[].start_timestamp`: Start Timestamp (ms) (number)
- `items[].start_time`: Start Time (datetime)
- `items[].end_timestamp`: End Timestamp (ms) (number)
- `items[].end_time`: End Time (datetime)
- `items[].chat_summary`: Chat Summary
- `items[].user_sentiment`: User Sentiment
- `items[].chat_successful`: Chat Successful (boolean)
- `items[].custom_analysis_data`: Custom Analysis Data
- `items[].combined_cost_cents`: Combined Cost (cents) (number)
- `items[].metadata`: Metadata
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_contacts`

**List Contacts.** Lists Retell contacts newest first, optionally matching a search text against phone number, names, external ID and custom fields, with the total number of matches. Pass pagination_key for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Optional case-insensitive text to match. |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Contacts
- `items[].contact_id`: Contact ID
- `items[].phone_number`: Phone Number
- `items[].first_name`: First Name
- `items[].last_name`: Last Name
- `items[].do_not_call`: Do Not Call (boolean)
- `items[].contact_memory`: Contact Memory
- `items[].external_id`: External ID
- `items[].tags`: Tags
- `items[].custom_fields`: Custom Fields
- `items[].conversation_count`: Conversation Count (number)
- `items[].last_conversation_time`: Last Conversation (datetime)
- `items[].created_time`: Created (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_knowledge_bases`

**List Knowledge Bases.** Lists every Retell knowledge base with status and its sources (texts, URLs, files), optionally only those whose name contains a search text. Use it to find a knowledge_base_id or source_id. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Optional text matched against the name. |

Output fields:

- `items`: Knowledge Bases
- `items[].knowledge_base_id`: Knowledge Base ID
- `items[].knowledge_base_name`: Name
- `items[].status`: Status
- `items[].enable_auto_refresh`: Auto Refresh (boolean)
- `items[].source_count`: Source Count (number)
- `items[].sources`: Sources
- `items[].sources[].source_id`: Source ID
- `items[].sources[].type`: Type
- `items[].sources[].title`: Title or File Name
- `items[].sources[].url`: URL (url)
- `items[].last_refreshed_time`: Last Refreshed (datetime)
- `count`: Count (number)

### `list_phone_numbers`

**List Phone Numbers.** Lists the Retell phone numbers of the workspace with nickname and bound inbound/outbound agents. Use it to pick a From Number for calls or SMS. Pass pagination_key for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Phone Numbers
- `items[].phone_number`: Phone Number
- `items[].phone_number_pretty`: Phone Number (Formatted)
- `items[].phone_number_type`: Phone Number Type
- `items[].nickname`: Nickname
- `items[].area_code`: Area Code (number)
- `items[].inbound_agent_id`: Inbound Agent ID
- `items[].outbound_agent_id`: Outbound Agent ID
- `items[].inbound_agents`: Inbound Agents
- `items[].inbound_agents[].agent_id`: Agent ID
- `items[].inbound_agents[].agent_version`: Agent Version
- `items[].inbound_agents[].weight`: Weight (number)
- `items[].outbound_agents`: Outbound Agents
- `items[].outbound_agents[].agent_id`: Agent ID
- `items[].outbound_agents[].agent_version`: Agent Version
- `items[].outbound_agents[].weight`: Weight (number)
- `items[].inbound_webhook_url`: Inbound Webhook URL (url)
- `items[].last_modified_time`: Last Modified (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_retell_llms`

**List Retell LLMs.** Lists the Retell LLM response engines (prompt + model configs that agents use) with model, prompt and begin message. An agent links to one via llm_id. Pass pagination_key for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Items per page, 1 to 1000. Default 50. |
| `pagination_key` | string | no |  | Pagination Key. pagination_key from the previous page. Empty for the first page. |

Output fields:

- `items`: Retell LLMs
- `items[].llm_id`: Retell LLM ID
- `items[].version`: Version (number)
- `items[].is_published`: Is Published (boolean)
- `items[].model`: Model
- `items[].start_speaker`: Start Speaker
- `items[].general_prompt`: General Prompt
- `items[].begin_message`: Begin Message
- `items[].knowledge_base_ids`: Knowledge Base IDs
- `items[].last_modified_time`: Last Modified (datetime)
- `count`: Items on This Page (number)
- `pagination_key`: Pagination Key
- `has_more`: Has More (boolean)
- `total`: Total Matches (number)

### `list_voices`

**List Voices.** Lists every voice available in the workspace with provider, gender, accent and a preview link, optionally filtered by provider, gender or a name search. Use it to pick a voice_id for Update Agent. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Optional text matched against voice name and ID. |
| `provider` | string | no |  | Provider. Optional provider such as elevenlabs, openai or cartesia. |
| `gender` | string | no |  | Gender. One of `"male"`, `"female"`. |

Output fields:

- `items`: Voices
- `items[].voice_id`: Voice ID
- `items[].voice_name`: Voice Name
- `items[].provider`: Provider
- `items[].accent`: Accent
- `items[].gender`: Gender
- `items[].age`: Age
- `items[].preview_audio_url`: Preview Audio URL (url)
- `count`: Count (number)

### `publish_agent`

**Publish Agent.** Publishes one draft version of a voice agent in place, so phone numbers and calls bound to the published agent start using it. Use List Agent Versions to find the draft version number. Publishing the same version again changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice agent ID. |
| `version` | number | yes |  | Version. The draft version number to publish. |
| `version_title` | string | no |  | Version Title. Optional title for this version. |
| `version_description` | string | no |  | Version Description. Optional note about what changed. |

Output fields:

- `agent_id`: Agent ID
- `version`: Version (number)
- `published`: Published (boolean)

### `send_chat_message`

**Send Chat Message.** Sends one user message to an ongoing Retell chat and returns the agent reply messages generated for it. Billed per message; each run adds another turn to the conversation, so do not retry a turn that succeeded. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `chat_id` | string | yes |  | Chat ID. chat_id returned by Create Chat. |
| `content` | string | yes |  | Message. The user message text. |

Output fields:

- `reply`: Agent Reply
- `message_count`: Message Count (number)
- `messages`: Messages
- `messages[].message_id`: Message ID
- `messages[].role`: Role
- `messages[].content`: Content
- `messages[].created_timestamp`: Created Timestamp (ms) (number)

### `stop_call`

**Stop Call.** Hangs up one ongoing Retell call immediately; the conversation cannot be resumed. If the call is unknown or already over, returns stopped=false with the reason instead of failing. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_id` | string | yes |  | Call ID. The ongoing call to stop. |

Output fields:

- `call_id`: Call ID
- `stopped`: Stopped (boolean)
- `reason`: Reason

### `update_agent`

**Update Agent.** Changes basic settings (name, voice, language, webhook URL) of a voice agent's latest draft version; only the fields you set are sent. Calls keep using the published version until you run Publish Agent. Safe to retry with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `agent_id` | string | yes |  | Agent ID. Voice agent ID. |
| `agent_name` | string | no |  | Agent Name. Optional new name. |
| `voice_id` | string | no |  | Voice ID. Optional voice ID, for example 11labs-Adrian. Use List Voices. |
| `language` | string | no |  | Language. Optional language code such as en-US, es-ES, de-DE or multi. |
| `webhook_url` | string | no |  | Webhook URL. Optional agent webhook URL; overrides the account webhook. |
| `clear_webhook_url` | boolean | no | `false` | Clear Webhook URL. Remove the agent-level webhook so the account webhook is used again. |

Output fields:

- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `voice_id`: Voice ID
- `language`: Language
- `webhook_url`: Webhook URL (url)
- `response_engine_type`: Response Engine Type
- `llm_id`: Retell LLM ID
- `conversation_flow_id`: Conversation Flow ID
- `last_modification_timestamp`: Last Modified Timestamp (ms) (number)
- `last_modified_time`: Last Modified (datetime)

### `update_call_metadata`

**Update Call Metadata.** Sets the metadata object and/or the data storage setting of one existing call (for example to tag it with a CRM ID). Metadata is replaced as a whole. Safe to retry with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_id` | string | yes |  | Call ID. The call to update. |
| `metadata` | JSON | no |  | Metadata. JSON object that replaces the call metadata. |
| `data_storage_setting` | string | no |  | Data Storage Setting. Optional. basic_attributes_only drops transcript and recording. One of `"everything"`, `"everything_except_pii"`, `"basic_attributes_only"`. |

Output fields:

- `call_id`: Call ID
- `call_type`: Call Type
- `call_status`: Call Status
- `direction`: Direction
- `from_number`: From Number
- `to_number`: To Number
- `agent_id`: Agent ID
- `agent_name`: Agent Name
- `agent_version`: Agent Version
- `batch_call_id`: Batch Call ID
- `start_timestamp`: Start Timestamp (ms) (number)
- `start_time`: Start Time (datetime)
- `end_timestamp`: End Timestamp (ms) (number)
- `end_time`: End Time (datetime)
- `duration_ms`: Duration (ms) (number)
- `disconnection_reason`: Disconnection Reason
- `call_summary`: Call Summary
- `user_sentiment`: User Sentiment
- `call_successful`: Call Successful (boolean)
- `in_voicemail`: In Voicemail (boolean)
- `custom_analysis_data`: Custom Analysis Data
- `combined_cost_cents`: Combined Cost (cents) (number)
- `metadata`: Metadata
- `dynamic_variables`: Dynamic Variables
- `collected_dynamic_variables`: Collected Dynamic Variables
- `twilio_call_sid`: Twilio Call SID
- `transcript`: Transcript
- `recording_url`: Recording URL (url)
- `public_log_url`: Public Log URL (url)

### `update_contact`

**Update Contact.** Changes name, do-not-call flag, memory notes or custom fields of one Retell contact; only fields you set are sent and Contact Memory replaces the old notes. Safe to retry with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Use Get Contact by Phone or List Contacts to find it. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `do_not_call` | string | no |  | Do Not Call. Optional: set or clear the do-not-call flag. One of `"true"`, `"false"`. |
| `contact_memory` | string | no |  | Contact Memory. Optional notes; replaces the old notes. |
| `custom_fields` | JSON | no |  | Custom Fields. Optional JSON object of custom field values; null clears a field. |

Output fields:

- `contact_id`: Contact ID
- `phone_number`: Phone Number
- `first_name`: First Name
- `last_name`: Last Name
- `do_not_call`: Do Not Call (boolean)
- `contact_memory`: Contact Memory
- `external_id`: External ID
- `tags`: Tags
- `custom_fields`: Custom Fields
- `conversation_count`: Conversation Count (number)
- `last_conversation_time`: Last Conversation (datetime)
- `created_time`: Created (datetime)

### `update_phone_number_agents`

**Update Phone Number Agents.** Binds a voice agent for inbound and/or outbound calls on one existing Retell number, or renames it; only fields you set change, and an agent you set replaces all agents on that side. Safe to retry with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phone_number` | string | yes |  | Phone Number. The Retell number to change. E.164 format, for example +14157774444. |
| `inbound_agent_id` | string | no |  | Inbound Agent ID. Optional voice agent that answers calls. |
| `inbound_agent_version` | string | no |  | Agent Version. Optional version number (for example 3) or version tag (for example prod). Empty = the agent default. |
| `outbound_agent_id` | string | no |  | Outbound Agent ID. Optional voice agent for outbound calls. |
| `outbound_agent_version` | string | no |  | Outbound Agent Version. Optional version number or tag for the outbound agent. |
| `nickname` | string | no |  | Nickname. Optional new nickname. |

Output fields:

- `phone_number`: Phone Number
- `phone_number_pretty`: Phone Number (Formatted)
- `phone_number_type`: Phone Number Type
- `nickname`: Nickname
- `area_code`: Area Code (number)
- `inbound_agent_id`: Inbound Agent ID
- `outbound_agent_id`: Outbound Agent ID
- `inbound_agents`: Inbound Agents
- `inbound_agents[].agent_id`: Agent ID
- `inbound_agents[].agent_version`: Agent Version
- `inbound_agents[].weight`: Weight (number)
- `outbound_agents`: Outbound Agents
- `outbound_agents[].agent_id`: Agent ID
- `outbound_agents[].agent_version`: Agent Version
- `outbound_agents[].weight`: Weight (number)
- `inbound_webhook_url`: Inbound Webhook URL (url)
- `last_modified_time`: Last Modified (datetime)

### `update_retell_llm_prompt`

**Update Retell LLM Prompt.** Replaces the general prompt, begin message and/or model of one Retell LLM response engine's draft; only fields you set are sent. Agents on a published version keep the old prompt until the agent is published again. Safe to retry with the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `llm_id` | string | yes |  | Retell LLM ID. The llm_id of the response engine. |
| `general_prompt` | string | no |  | General Prompt. Optional new system prompt (replaces the old one). |
| `begin_message` | string | no |  | Begin Message. Optional first sentence the agent says. |
| `clear_begin_message` | boolean | no | `false` | Clear Begin Message. Remove the begin message so the agent generates its own opener. |
| `model` | string | no |  | Model. Optional model name, for example gpt-4.1 or claude-4.5-sonnet. |

Output fields:

- `llm_id`: Retell LLM ID
- `version`: Version (number)
- `is_published`: Is Published (boolean)
- `model`: Model
- `start_speaker`: Start Speaker
- `general_prompt`: General Prompt
- `begin_message`: Begin Message
- `knowledge_base_ids`: Knowledge Base IDs
- `last_modified_time`: Last Modified (datetime)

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
