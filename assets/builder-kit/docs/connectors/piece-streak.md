# Streak

CRM built into Gmail. Manage pipelines, boxes, tasks, comments, contacts and organizations from your flows.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-streak'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your personal Streak API key.
>
> **How to get your API key:**
> 1. Open Gmail with the Streak Chrome extension installed.
> 2. Click the Streak icon in the right sidebar.
> 3. Click the **Settings** (gear) button, then go to **Integrations**.
> 4. In the **Streak API** section, click **Create New Key** and copy the key.
>
> Your API key gives full access to your Streak account — keep it secret.

## Actions

### `create_box`

**Create Box.** Create a new box (Streak's CRM record, e.g. a deal, lead, or candidate) inside a pipeline. Use when an agent needs to add a new record to a Streak pipeline; requires the target pipeline and a name, with optional starting stage, notes, and assignee emails. Not idempotent: each call creates another box even with identical inputs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Name. The display name for this box (e.g. the deal name or the candidate name). |
| `stageKey` | string | no |  | Stage. The stage that the box should be in. Stages are the columns of a pipeline (e.g. Lead, Negotiating, Closed Won). A value the product loads from the provider, such as an id; write the value itself. |
| `notes` | string | no |  | Notes. Free-form notes attached to the box. |
| `assignedToEmails` | array | no |  | Assigned To (Emails). Email addresses of Streak users to assign to this box. Leave empty for no assignees. |

Output fields:

- `box_key`: Box Key
- `name`: Name
- `pipeline_key`: Pipeline Key
- `stage_key`: Stage Key
- `creator_key`: Creator Key
- `notes`: Notes
- `follower_count`: Follower Count (number)
- `comment_count`: Comment Count (number)
- `task_total`: Task Total (number)
- `file_count`: File Count (number)
- `gmail_thread_count`: Gmail Thread Count (number)
- `creation_timestamp`: Created At (epoch ms) (number)
- `last_updated_timestamp`: Last Updated At (epoch ms) (number)
- `followers`: Follower Keys
- `fields_json`: Custom Fields (JSON)

### `update_box`

**Update Box.** Update the name, notes, stage, assignees, or custom fields on an existing box. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `boxKey` | string | yes |  | Box. The box (record) inside the selected pipeline to operate on. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | New Name. Leave empty to keep the existing name. |
| `stageKey` | string | no |  | Stage. The stage that the box should be in. Stages are the columns of a pipeline (e.g. Lead, Negotiating, Closed Won). A value the product loads from the provider, such as an id; write the value itself. |
| `clearNotes` | boolean | no |  | Clear Notes. Remove the current notes. Ignored when Notes is filled in. |
| `notes` | string | no |  | Notes. Replaces the existing notes. Leave empty to keep them unchanged. |
| `assignedToEmails` | array | no |  | Assigned To (Emails). Replaces the current assignees with these emails. Leave empty to keep assignees unchanged. |
| `fields` | object | no |  | Custom Fields. Map of custom field key to value (e.g. {"1007": "Closed", "1039": 42}). Find the field keys in Streak under Pipeline Settings → Fields. |

Output fields:

- `box_key`: Box Key
- `name`: Name
- `pipeline_key`: Pipeline Key
- `stage_key`: Stage Key
- `creator_key`: Creator Key
- `notes`: Notes
- `follower_count`: Follower Count (number)
- `comment_count`: Comment Count (number)
- `task_total`: Task Total (number)
- `file_count`: File Count (number)
- `gmail_thread_count`: Gmail Thread Count (number)
- `creation_timestamp`: Created At (epoch ms) (number)
- `last_updated_timestamp`: Last Updated At (epoch ms) (number)
- `followers`: Follower Keys
- `fields_json`: Custom Fields (JSON)

### `get_box`

**Get Box.** Retrieve a single box by its box key, including its current stage, custom field values, and counts. Use when an agent already has a specific box key (e.g. from a trigger or a Find Boxes result) and needs its full current details. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `boxKey` | string | yes |  | Box. The box (record) inside the selected pipeline to operate on. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `box_key`: Box Key
- `name`: Name
- `pipeline_key`: Pipeline Key
- `stage_key`: Stage Key
- `creator_key`: Creator Key
- `notes`: Notes
- `follower_count`: Follower Count (number)
- `comment_count`: Comment Count (number)
- `task_total`: Task Total (number)
- `file_count`: File Count (number)
- `gmail_thread_count`: Gmail Thread Count (number)
- `creation_timestamp`: Created At (epoch ms) (number)
- `last_updated_timestamp`: Last Updated At (epoch ms) (number)
- `followers`: Follower Keys
- `fields_json`: Custom Fields (JSON)

### `find_box`

**Find Boxes.** Search for boxes by a text query matched against box name, notes, emails, and text custom fields, returning the matching boxes; by default it spans all pipelines, or it can be restricted to a single pipeline. Use when an agent needs to look up a box by name or content rather than by a known box key. Read-only and idempotent; a search query is required. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Query. The text to search for. Matches against box name, notes, emails, and text custom fields. |
| `pipelineKey` | string | no |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].box_key`: Box Key
- `[].name`: Name
- `[].pipeline_key`: Pipeline Key
- `[].stage_key`: Stage Key
- `[].last_updated_timestamp_epoch_ms`: Last Updated At (epoch ms) (number)

### `create_stage`

**Create Stage.** Add a new stage (a pipeline column representing a step like "Negotiating") to the specified pipeline. Use when an agent needs to extend a pipeline's set of stages before placing boxes in them; requires the target pipeline and a stage name. Not idempotent: each call attempts to add another stage. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Stage Name. The name of the new stage (e.g. "Negotiating"). |

Output fields:

- `stage_key`: Stage Key
- `name`: Name

### `create_task`

**Create Task.** Create a new task (a to-do item) attached to a specific box, with task text and an optional due date and assignee emails. Use when an agent needs to add a follow-up or action item to a Streak record; requires the box key and task text. Not idempotent: each call creates another task on the box. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `boxKey` | string | yes |  | Box. The box (record) inside the selected pipeline to operate on. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Task Text. The task description, shown in Streak (e.g. "Send follow-up email"). |
| `dueDate` | ISO date-time string | no |  | Due Date. When the task is due. Leave empty for no due date. |
| `assignedToEmails` | array | no |  | Assigned To (Emails). Email addresses of Streak users to assign this task to. Leave empty to leave unassigned. |

Output fields:

- `task_key`: Task Key
- `box_key`: Box Key
- `text`: Text
- `status`: Status
- `due_date_epoch_ms`: Due Date (epoch ms) (number)
- `creator_key`: Creator Key
- `creation_date_epoch_ms`: Created At (epoch ms) (number)
- `last_updated_date_epoch_ms`: Last Updated At (epoch ms) (number)
- `assigned_to_emails`: Assigned To (Emails)

### `create_comment`

**Create Comment.** Post a comment with the given message text onto a specific box. Use when an agent needs to record a note or update on a Streak record's activity feed; requires the box key and message. Not idempotent: each call appends another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineKey` | string | yes |  | Pipeline. The pipeline to use. Pipelines are your workflows in Streak (e.g. Sales CRM, Hiring, Project Tracker). A value the product loads from the provider, such as an id; write the value itself. |
| `boxKey` | string | yes |  | Box. The box (record) inside the selected pipeline to operate on. A value the product loads from the provider, such as an id; write the value itself. |
| `message` | string | yes |  | Message. The comment text to post on the box. |

Output fields:

- `comment_key`: Comment Key
- `box_key`: Box Key
- `message`: Message
- `creator_key`: Creator Key
- `creation_date_epoch_ms`: Created At (epoch ms) (number)

### `create_contact`

**Create or Find Contact.** Create a person contact in a team, or return the existing one if a contact with the same email already exists (get-if-existing upsert keyed on email). Use when an agent needs to ensure a contact exists for a given email before linking it elsewhere; requires the team and at least one email address. Idempotent: repeating with the same email returns the same contact rather than duplicating. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamKey` | string | yes |  | Team. The Streak team that owns this contact or organization. Contacts and organizations are shared at the team level. A value the product loads from the provider, such as an id; write the value itself. |
| `emailAddresses` | array | yes |  | Email Addresses. One or more email addresses for this contact. |
| `givenName` | string | no |  | First Name. |
| `familyName` | string | no |  | Last Name. |
| `title` | string | no |  | Title. Job title or role (e.g. "VP of Sales"). |
| `phoneNumbers` | array | no |  | Phone Numbers. |
| `addresses` | array | no |  | Addresses. |
| `twitterHandle` | string | no |  | Twitter Handle. Without the leading @ (e.g. "janedoe"). |
| `linkedinHandle` | string | no |  | LinkedIn Handle. |
| `other` | string | no |  | Notes. |

Output fields:

- `contact_key`: Contact Key
- `given_name`: First Name
- `family_name`: Last Name
- `title`: Title
- `email_addresses`: Email Addresses
- `phone_numbers`: Phone Numbers
- `addresses`: Addresses
- `twitter_handle`: Twitter Handle
- `facebook_handle`: Facebook Handle
- `linkedin_handle`: LinkedIn Handle
- `photo_url`: Photo URL (image)
- `other`: Notes
- `creation_date_epoch_ms`: Created At (epoch ms) (number)
- `last_saved_timestamp_epoch_ms`: Last Saved At (epoch ms) (number)

### `create_organization`

**Create or Find Organization.** Create a company/organization record in a team, or return the existing one if an organization with the same domain already exists (get-if-existing upsert keyed on domain). Use when an agent needs to ensure a company exists before associating contacts or boxes; requires the team plus at least one of name or domains. Idempotent when matched by domain: repeating returns the same organization rather than duplicating. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `teamKey` | string | yes |  | Team. The Streak team that owns this contact or organization. Contacts and organizations are shared at the team level. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Organization Name. The company name. Required unless a domain is provided (at least one of name or domains must be set). |
| `domains` | array | no |  | Domains. Website domains for this organization (e.g. "acme.com"). Used to match existing organizations. |
| `industry` | string | no |  | Industry. |
| `employeeCount` | number | no |  | Employee Count. |
| `phoneNumbers` | array | no |  | Phone Numbers. |
| `addresses` | array | no |  | Addresses. |
| `description` | string | no |  | Description. |

Output fields:

- `organization_key`: Organization Key
- `name`: Name
- `domains`: Domains
- `industry`: Industry
- `employee_count`: Employee Count (number)
- `phone_numbers`: Phone Numbers
- `addresses`: Addresses
- `twitter_handle`: Twitter Handle
- `facebook_handle`: Facebook Handle
- `linkedin_handle`: LinkedIn Handle
- `logo_url`: Logo URL (image)
- `description`: Description
- `creation_date_epoch_ms`: Created At (epoch ms) (number)
- `last_saved_timestamp_epoch_ms`: Last Saved At (epoch ms) (number)

### `get_current_user`

**Get Current User.** Retrieve the Streak user account tied to the connected API key, including its user key, email, and display name. Use when an agent needs the current user's identity or user key (for example to set assignees or attribute actions). Takes no input; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `user_key`: User Key
- `email`: Email (email)
- `lowercase_email`: Lowercase Email (email)
- `display_name`: Display Name
- `is_oauth_complete`: OAuth Complete (boolean)
- `creation_timestamp_epoch_ms`: Created At (epoch ms) (number)
- `last_updated_timestamp_epoch_ms`: Last Updated At (epoch ms) (number)
- `last_seen_timestamp_epoch_ms`: Last Seen At (epoch ms) (number)

### `ai_update_box`

**Update Box.** Update an existing Streak box identified by box_key. Only the inputs you provide change: name, notes (set clear_notes to remove them), stage_key (from List Stages), and field_updates, a list of {field_key, value} pairs where field_key comes from List Pipeline Fields. For DROPDOWN fields pass the option key, for DATE fields an ISO date or epoch milliseconds, for CHECKBOX fields "true" or "false". Returns the box as it is after the update. Idempotent: repeating with the same values leaves the box in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `box_key` | string | yes |  | Box Key. The key of the box to update (from Find Boxes or List Boxes). |
| `name` | string | no |  | Name. New name for the box. Omit to keep the current name. |
| `notes` | string | no |  | Notes. New notes for the box, replacing the current notes. Omit to keep them. |
| `clear_notes` | boolean | no |  | Clear Notes. Set to true to remove the current notes. Ignored when Notes is given. |
| `stage_key` | string | no |  | Stage Key. Key of the stage to move the box to (from List Stages). |
| `field_updates` | array | no |  | Custom Field Updates. Custom field values to set on the box. Each item: { `field_key`, `value` }. |

Output fields:

- `box_key`: Box Key
- `name`: Name
- `pipeline_key`: Pipeline Key
- `stage_key`: Stage Key
- `creator_key`: Creator Key
- `notes`: Notes
- `follower_count`: Follower Count (number)
- `comment_count`: Comment Count (number)
- `task_total`: Task Total (number)
- `file_count`: File Count (number)
- `gmail_thread_count`: Gmail Thread Count (number)
- `creation_timestamp`: Created At (epoch ms) (number)
- `last_updated_timestamp`: Last Updated At (epoch ms) (number)
- `followers`: Follower Keys
- `fields_json`: Custom Fields (JSON)

### `list_pipelines`

**List Pipelines.** List every Streak pipeline the connected user can access, returning each pipeline_key and name with stage and field counts. Use first to find the pipeline_key needed by List Stages, List Boxes, List Pipeline Fields and Create Box. Read-only and idempotent; takes no input. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].pipeline_key`: Pipeline Key
- `[].name`: Name
- `[].description`: Description
- `[].stage_count`: Stage Count (number)
- `[].field_count`: Field Count (number)
- `[].creation_timestamp`: Created At (epoch ms) (number)
- `[].last_updated_timestamp`: Last Updated At (epoch ms) (number)

### `list_stages`

**List Stages.** List the stages (columns such as Lead or Closed Won) of one Streak pipeline, returning each stage_key and name. Use to get the stage_key for Create Box or Update Box; requires a pipeline_key from List Pipelines. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_key` | string | yes |  | Pipeline Key. The pipeline key (from List Pipelines). |

Output fields:

- `[].stage_key`: Stage Key
- `[].name`: Name

### `list_boxes`

**List Boxes.** List boxes (CRM records) in one Streak pipeline, most recently updated first, with stage, notes, counts and custom field values. Use to browse a pipeline or collect box_keys when there is no search text; use Find Boxes to search by text. Requires a pipeline_key from List Pipelines; page through results with limit and page. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_key` | string | yes |  | Pipeline Key. The pipeline key (from List Pipelines). |
| `limit` | number | no |  | Limit. Maximum number of boxes to return (1-200). Defaults to 50. |
| `page` | number | no |  | Page. Zero-based page number. Defaults to 0. |

Output fields:

- `[].box_key`: Box Key
- `[].name`: Name
- `[].pipeline_key`: Pipeline Key
- `[].stage_key`: Stage Key
- `[].creator_key`: Creator Key
- `[].notes`: Notes
- `[].follower_count`: Follower Count (number)
- `[].comment_count`: Comment Count (number)
- `[].task_total`: Task Total (number)
- `[].file_count`: File Count (number)
- `[].gmail_thread_count`: Gmail Thread Count (number)
- `[].creation_timestamp`: Created At (epoch ms) (number)
- `[].last_updated_timestamp`: Last Updated At (epoch ms) (number)
- `[].followers`: Follower Keys
- `[].fields_json`: Custom Fields (JSON)

### `list_teams`

**List Teams.** List the Streak teams the connected user belongs to, returning each team_key and name. Use to get the team_key needed by Create or Find Contact and Create or Find Organization. Read-only and idempotent; takes no input. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].team_key`: Team Key
- `[].name`: Name

### `list_pipeline_fields`

**List Pipeline Fields.** List the custom fields defined on one Streak pipeline, returning each field_key, name, type (TEXT_INPUT, NUMBER, DATE, DROPDOWN, CHECKBOX, ...) and, for DROPDOWN fields, the option keys and names. Use to find the field_key and valid values before calling Update Box with field_updates; requires a pipeline_key from List Pipelines. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_key` | string | yes |  | Pipeline Key. The pipeline key (from List Pipelines). |

Output fields:

- `[].field_key`: Field Key
- `[].name`: Name
- `[].type`: Type
- `[].dropdown_options`: Dropdown Options
- `[].dropdown_options[].key`: Option Key
- `[].dropdown_options[].name`: Option Name

### `list_box_tasks`

**List Box Tasks.** List the tasks (to-do items) attached to one Streak box, with text, status (NOT_DONE or DONE), due date and assignees. Use to check open follow-ups on a record before creating a new task; requires a box_key from Find Boxes or List Boxes. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `box_key` | string | yes |  | Box Key. The box key (from Find Boxes or List Boxes). |

Output fields:

- `[].task_key`: Task Key
- `[].box_key`: Box Key
- `[].text`: Text
- `[].status`: Status
- `[].due_date_epoch_ms`: Due Date (epoch ms) (number)
- `[].creator_key`: Creator Key
- `[].creation_date_epoch_ms`: Created At (epoch ms) (number)
- `[].last_updated_date_epoch_ms`: Last Updated At (epoch ms) (number)
- `[].assigned_to_emails`: Assigned To (Emails)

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
