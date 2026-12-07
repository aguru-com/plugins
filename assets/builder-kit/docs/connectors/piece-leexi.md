# Leexi

AI Notetaker

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-leexi'
```

Categories: ARTIFICIAL_INTELLIGENCE, PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `BASIC_AUTH`: Connection

> You can obtain Key ID and secret from [API Keys Settings](https://app.leexi.ai/en/settings/api_keys).
>
> The key needs the scopes of the actions you use: read_calls for calls, notes, transcripts and the New Call Created trigger, read_users for List Users, read_meeting_events for List Meeting Events and write_meeting_events for Create Meeting Event. The connection check needs read_calls.

## Actions

### `get-call`

**Get Call.** Gets call details. Needs authentication.

Kind: read.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `callId` | string | yes |  | Call ID. The UUID of the Leexi call. |

Output fields:

- `data`: Call
- `data.uuid`: Call UUID
- `data.title`: Title
- `data.created_at`: Created At (datetime)
- `data.performed_at`: Performed At (datetime)
- `data.duration`: Duration (seconds) (number)
- `data.direction`: Direction
- `data.locale`: Locale
- `data.source`: Source
- `data.leexi_url`: Leexi URL (url)
- `data.conversation_type`: Conversation Type
- `data.conversation_type.uuid`: Conversation Type UUID
- `data.conversation_type.slug`: Slug
- `data.conversation_type.active`: Active (boolean)
- `data.owner`: Owner
- `data.owner.uuid`: User UUID
- `data.owner.name`: Name
- `data.owner.email`: Email (email)
- `data.owner.active`: Active (boolean)
- `data.participating_users`: Participating Users
- `data.participating_users[].uuid`: User UUID
- `data.participating_users[].name`: Name
- `data.participating_users[].email`: Email (email)
- `data.participating_users[].active`: Active (boolean)
- `data.customers`: Customers
- `data.customers[].uuid`: Customer UUID
- `data.customers[].name`: Name
- `data.customers[].email`: Email (email)
- `data.customers[].phone_number`: Phone Number
- `data.description`: Description
- `data.updated_at`: Updated At (datetime)
- `data.is_video`: Is Video (boolean)
- `data.source_id`: Source ID
- `data.summary`: Summary
- `data.simple_transcript`: Transcript
- `data.recording_url`: Recording URL (url)
- `data.transcript_url`: Transcript URL (url)
- `data.customer_email_addresses`: Customer Email Addresses
- `data.customer_phone_numbers`: Customer Phone Numbers
- `data.speakers`: Speakers
- `data.speakers[].uuid`: Speaker UUID
- `data.speakers[].index`: Index (number)
- `data.speakers[].name`: Name
- `data.speakers[].email_address`: Email (email)
- `data.speakers[].phone_number`: Phone Number
- `data.speakers[].is_user`: Is Leexi User (boolean)
- `data.tasks`: Tasks
- `data.tasks[].uuid`: Task UUID
- `data.tasks[].subject`: Subject
- `data.tasks[].description`: Description
- `data.tasks[].status`: Status
- `data.tasks[].done`: Done (boolean)
- `data.tasks[].active`: Active (boolean)
- `data.tasks[].created_at`: Created At (datetime)
- `data.tasks[].updated_at`: Updated At (datetime)
- `data.prompts`: AI Notes (Prompts)
- `data.chapters`: Chapters
- `data.scorecards`: Scorecards

### `query_calls`

**Query Calls.** Searches Leexi calls/meetings and returns call metadata (uuid, title, performed_at, duration, direction, owner, participants, customers, leexi_url) without summary or transcript, plus pagination. Filter by period (from/to on created_at, performed_at or updated_at), participating user UUIDs, owner UUIDs (get them from List Users), customer email addresses or phone numbers, conversation type UUID and source. Team, direction and transcript-keyword filters are not supported by the API. Use the returned uuid values with Fetch Call Details, Fetch Call Transcript or List Call Notes. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from` | ISO date-time string | no |  | From. Only calls on or after this time (see Date Filter). |
| `to` | ISO date-time string | no |  | To. Only calls on or before this time (see Date Filter). |
| `date_filter` | string | no |  | Date Filter. Which call date From/To apply to. Defaults to created_at. One of `"created_at"`, `"performed_at"`, `"updated_at"`. |
| `participating_user_uuids` | array | no |  | Participating User UUIDs. Leexi user UUIDs that took part in the call. Get them from List Users. |
| `owner_uuids` | array | no |  | Owner UUIDs. Leexi user UUIDs that own the call. Get them from List Users. |
| `customer_email_addresses` | array | no |  | Customer Email Addresses. Email addresses of external customers on the call. |
| `customer_phone_numbers` | array | no |  | Customer Phone Numbers. Customer phone numbers on the call, in international format. |
| `conversation_type_uuid` | string | no |  | Conversation Type UUID. Only calls of this type (conversation_type.uuid on a call). |
| `source` | string | no |  | Source. Only return calls from this source (e.g. aircall, zoom, google_meet). |
| `order` | string | no |  | Order. Sort order. Defaults to newest created first. One of `"created_at desc"`, `"created_at asc"`, `"performed_at desc"`, `"performed_at asc"`, `"updated_at desc"`, `"updated_at asc"`. |
| `items` | number | no | `20` | Results per Page. Number of calls per page, 1-100. Defaults to 20. |
| `page` | number | no | `1` | Page. Page number, from 1. Stop at pagination.pages. |

Output fields:

- `calls`: Calls
- `calls[].uuid`: Call UUID
- `calls[].title`: Title
- `calls[].created_at`: Created At (datetime)
- `calls[].performed_at`: Performed At (datetime)
- `calls[].duration`: Duration (seconds) (number)
- `calls[].direction`: Direction
- `calls[].locale`: Locale
- `calls[].source`: Source
- `calls[].leexi_url`: Leexi URL (url)
- `calls[].conversation_type`: Conversation Type
- `calls[].conversation_type.uuid`: Conversation Type UUID
- `calls[].conversation_type.slug`: Slug
- `calls[].conversation_type.active`: Active (boolean)
- `calls[].owner`: Owner
- `calls[].owner.uuid`: User UUID
- `calls[].owner.name`: Name
- `calls[].owner.email`: Email (email)
- `calls[].owner.active`: Active (boolean)
- `calls[].participating_users`: Participating Users
- `calls[].participating_users[].uuid`: User UUID
- `calls[].participating_users[].name`: Name
- `calls[].participating_users[].email`: Email (email)
- `calls[].participating_users[].active`: Active (boolean)
- `calls[].customers`: Customers
- `calls[].customers[].uuid`: Customer UUID
- `calls[].customers[].name`: Name
- `calls[].customers[].email`: Email (email)
- `calls[].customers[].phone_number`: Phone Number
- `pagination`: Pagination
- `pagination.page`: Page (number)
- `pagination.items`: Items per Page (number)
- `pagination.count`: Total Count (number)
- `pagination.pages`: Total Pages (number)

### `fetch_call_details`

**Fetch Call Details.** Fetches details for 1-20 Leexi calls by UUID (at most 5 when Include is set): title, performed_at, duration, direction, leexi_url, owner, participating users, customers, AI summary and follow-up tasks. Include can add AI notes (prompts), chapters and scorecards. Returns one entry per UUID with found=true and the call, or found=false with the error when that call does not exist, is outside the API key scope or has an invalid UUID (400/404/422). Any other failure (authentication, permission, rate limit, server error, network) fails the whole step so it can be retried. Get call UUIDs from Query Calls. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_uuids` | array | yes |  | Call UUIDs. Call UUIDs from Query Calls: 1-20, or up to 5 with Include. |
| `include` | array | no |  | Include. Extra sections to return. Limits the request to 5 calls. One of `"prompts"`, `"chapters"`, `"scorecards"`. |

Output fields:

- `results`: Results
- `results[].uuid`: Call UUID
- `results[].found`: Found (boolean)
- `results[].error`: Error
- `results[].call`: Call
- `results[].call.uuid`: Call UUID
- `results[].call.title`: Title
- `results[].call.performed_at`: Performed At (datetime)
- `results[].call.duration`: Duration (seconds) (number)
- `results[].call.direction`: Direction
- `results[].call.leexi_url`: Leexi URL (url)
- `results[].call.owner`: Owner
- `results[].call.owner.uuid`: User UUID
- `results[].call.owner.name`: Name
- `results[].call.owner.email`: Email (email)
- `results[].call.owner.active`: Active (boolean)
- `results[].call.participating_users`: Participating Users
- `results[].call.participating_users[].uuid`: User UUID
- `results[].call.participating_users[].name`: Name
- `results[].call.participating_users[].email`: Email (email)
- `results[].call.participating_users[].active`: Active (boolean)
- `results[].call.customers`: Customers
- `results[].call.customers[].uuid`: Customer UUID
- `results[].call.customers[].name`: Name
- `results[].call.customers[].email`: Email (email)
- `results[].call.customers[].phone_number`: Phone Number
- `results[].call.summary`: Summary
- `results[].call.tasks`: Tasks
- `results[].call.tasks[].uuid`: Task UUID
- `results[].call.tasks[].subject`: Subject
- `results[].call.tasks[].description`: Description
- `results[].call.tasks[].status`: Status
- `results[].call.tasks[].done`: Done (boolean)
- `results[].call.tasks[].active`: Active (boolean)
- `results[].call.tasks[].created_at`: Created At (datetime)
- `results[].call.tasks[].updated_at`: Updated At (datetime)
- `results[].call.prompts`: AI Notes (Prompts)
- `results[].call.chapters`: Chapters
- `results[].call.scorecards`: Scorecards
- `found_count`: Found Count (number)
- `not_found_count`: Not Found Count (number)

### `fetch_call_transcript`

**Fetch Call Transcript.** Returns the timestamped transcript of one Leexi call as text, one paragraph per speaker turn ("Name (mm:ss - mm:ss)" then the text), plus the list of speakers. Use it when you need what was actually said; for the AI summary and tasks use Fetch Call Details instead. Get the call UUID from Query Calls. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_uuid` | string | yes |  | Call UUID. UUID of the call. Get it from Query Calls. |

Output fields:

- `call_uuid`: Call UUID
- `simple_transcript`: Transcript
- `speakers`: Speakers
- `speakers[].uuid`: Speaker UUID
- `speakers[].index`: Index (number)
- `speakers[].name`: Name
- `speakers[].email_address`: Email (email)
- `speakers[].phone_number`: Phone Number
- `speakers[].is_user`: Is Leexi User (boolean)

### `list_call_notes`

**List Call Notes.** Lists the AI-generated notes of one Leexi call (summary and text prompts such as CRM notes), flattened to uuid, prompt title, prompt category, text and locale. Text, original text and locale come from the first locale of each note only; other translations are not returned. Returns one page with pagination; pass page (and items, 1-100) to read further pages. Optionally restrict to one prompt UUID; prompts whose category is not summary or text are rejected by Leexi (422). Get the call UUID from Query Calls. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `call_uuid` | string | yes |  | Call UUID. UUID of the call. Get it from Query Calls. |
| `prompt_uuid` | string | no |  | Prompt UUID. Only return the note of this prompt. |
| `page` | number | no | `1` | Page. Page number, from 1. Stop at pagination.pages. |
| `items` | number | no | `100` | Results per Page. Number of notes per page, 1-100. Defaults to 100. |

Output fields:

- `notes`: Notes
- `notes[].uuid`: Note UUID
- `notes[].prompt_uuid`: Prompt UUID
- `notes[].prompt_title`: Prompt Title
- `notes[].prompt_category`: Prompt Category
- `notes[].text`: Text
- `notes[].original_text`: Original Text
- `notes[].locale`: Locale
- `notes[].updated_at`: Updated At (datetime)
- `pagination`: Pagination
- `pagination.page`: Page
- `pagination.items`: Items per Page
- `pagination.count`: Total Count
- `pagination.pages`: Total Pages

### `list_users`

**List Users.** Lists Leexi workspace users (uuid, name, email, active, license, roles, team) one page at a time. Use it to resolve a person to the user UUID needed by Query Calls (owner / participating user filters) or Create Meeting Event. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | number | no | `100` | Results per Page. Number of users per page, 1-100. Defaults to 100. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |

Output fields:

- `data`: Users
- `data[].uuid`: User UUID
- `data[].name`: Name
- `data[].email`: Email (email)
- `data[].active`: Active (boolean)
- `data[].license`: License
- `data[].roles`: Roles
- `data[].team`: Team
- `data[].team.uuid`: Team UUID
- `data[].team.name`: Team Name
- `data[].team.active`: Team Active (boolean)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `pagination`: Pagination
- `pagination.page`: Page (number)
- `pagination.items`: Items per Page (number)
- `pagination.count`: Total Count (number)
- `pagination.pages`: Total Pages (number)

### `list_meeting_events`

**List Meeting Events.** Lists Leexi meeting events (scheduled meetings the Leexi assistant may record) with title, organizer, attendees, meeting URL, start/end time, origin and recording flags, plus pagination. Filter by a start_time or end_time window and by origin (calendar, manual, api). Requires the read_meeting_events scope on the API key. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from` | ISO date-time string | no |  | From. Only events on or after this time (see Date Filter). |
| `to` | ISO date-time string | no |  | To. Only events on or before this time (see Date Filter). |
| `date_filter` | string | no |  | Date Filter. Which event date From/To apply to. Defaults to start_time. One of `"start_time"`, `"end_time"`. |
| `origin` | string | no |  | Origin. Only return events from this origin. One of `"calendar"`, `"manual"`, `"api"`. |
| `order` | string | no |  | Order. Sort order. Defaults to latest start time first. One of `"start_time desc"`, `"start_time asc"`, `"end_time desc"`, `"end_time asc"`, `"created_at desc"`, `"created_at asc"`. |
| `items` | number | no | `20` | Results per Page. Number of events per page, 1-100. Defaults to 20. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |

Output fields:

- `data`: Meeting Events
- `data[].uuid`: Meeting Event UUID
- `data[].title`: Title
- `data[].organizer`: Organizer
- `data[].attendees`: Attendees
- `data[].meeting_url`: Meeting URL (url)
- `data[].meeting_provider`: Meeting Provider
- `data[].internal`: Internal (boolean)
- `data[].direction`: Direction
- `data[].start_time`: Start Time (datetime)
- `data[].end_time`: End Time (datetime)
- `data[].description`: Description
- `data[].owned`: Owned (boolean)
- `data[].to_record`: To Record (boolean)
- `data[].bot_scheduled`: Bot Scheduled (boolean)
- `data[].bot_running`: Bot Running (boolean)
- `data[].origin`: Origin
- `data[].active`: Active (boolean)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `pagination`: Pagination
- `pagination.page`: Page (number)
- `pagination.items`: Items per Page (number)
- `pagination.count`: Total Count (number)
- `pagination.pages`: Total Pages (number)

### `create_meeting_event`

**Create Meeting Event.** Creates a Leexi meeting event for a Zoom, Teams or Google Meet URL, owned by a Leexi user (user UUID from List Users), with start/end time, organizer email, optional attendees, title, description and direction. Set to_record=yes to have the Leexi assistant join and record it. Requires the write_meeting_events scope and a user with a transcription license. Not idempotent: Leexi rejects a second event with the same meeting URL and start time (409). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `meeting_url` | string | yes |  | Meeting URL. Zoom, Microsoft Teams or Google Meet link. |
| `user_uuid` | string | yes |  | User UUID. Leexi user the meeting belongs to. Get it from List Users. |
| `start_time` | ISO date-time string | yes |  | Start Time. Meeting start (ISO 8601). |
| `end_time` | ISO date-time string | yes |  | End Time. Meeting end (ISO 8601). |
| `organizer` | string | yes |  | Organizer Email. Email address of the meeting organizer. |
| `to_record` | string | yes | `"yes"` | Record Meeting. Whether the Leexi assistant should record this meeting. One of `"yes"`, `"no"`. |
| `internal` | string | yes | `"no"` | Internal Meeting. Whether the meeting is internal (no external customers). One of `"yes"`, `"no"`. |
| `owned` | string | yes | `"yes"` | Owned by User. Whether the user is the owner of the meeting. One of `"yes"`, `"no"`. |
| `attendees` | array | no |  | Attendee Emails. Email addresses of the attendees. |
| `title` | string | no |  | Title. |
| `description` | string | no |  | Description. |
| `direction` | string | no |  | Direction. One of `"inbound"`, `"outbound"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Meeting Event
- `data.uuid`: Meeting Event UUID
- `data.title`: Title
- `data.organizer`: Organizer
- `data.attendees`: Attendees
- `data.meeting_url`: Meeting URL (url)
- `data.meeting_provider`: Meeting Provider
- `data.internal`: Internal (boolean)
- `data.direction`: Direction
- `data.start_time`: Start Time (datetime)
- `data.end_time`: End Time (datetime)
- `data.description`: Description
- `data.owned`: Owned (boolean)
- `data.to_record`: To Record (boolean)
- `data.bot_scheduled`: Bot Scheduled (boolean)
- `data.bot_running`: Bot Running (boolean)
- `data.origin`: Origin
- `data.active`: Active (boolean)
- `data.created_at`: Created At (datetime)
- `data.updated_at`: Updated At (datetime)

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
