# Podio

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-podio'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect your Podio account to automate workspace management and item operations.

## Actions

### `create_item`

**Create Item.** Creates a new item (record) in a specified Podio app, populating its fields. Field values can be supplied via the structured app-field inputs or, for complex cases, a raw legacy-fields JSON map keyed by field id. Use when adding a record to a Podio app; requires an app id and at least one field value. Not idempotent — each call creates a separate item. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | no |  | Organization (Optional). Select an organization to filter apps by workspace. Leave empty to see all apps. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | no |  | Space (Optional). Select a workspace to filter apps. Leave empty to see all apps in the organization. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `externalId` | string | no |  | External ID. The external id of the item. This can be used to hold a reference to the item in an external system. |
| `appFields` | object | yes |  | App Fields. Configure values for the fields in the selected app. An object whose fields depend on other inputs; the product shows them. |
| `legacyFields` | object | no |  | Advanced: Custom Fields JSON. Advanced: Use this for complex field configurations. Format: {"field_id": {"value": "content"}}. Only use if the dynamic fields above don't meet your needs. |
| `fileIds` | array | no |  | File IDs. Temporary files that have been uploaded and should be attached to this item. |
| `tags` | array | no |  | Tags. The tags to put on the item. |
| `reminder` | object | no |  | Reminder. Optional reminder on this item. Format: {"remind_delta": minutes_before_due_date}. |
| `recurrence` | object | no |  | Recurrence. The recurrence for the task, if any. Format: {"name": "weekly\|monthly\|yearly", "config": {...}, "step": 1, "until": "date"}. |
| `linkedAccountId` | number | no |  | Linked Account ID. The linked account to use for the meeting. |
| `ref` | object | no |  | Reference. The reference for the new item, if any. Format: {"type": "item", "id": reference_id}. |
| `hook` | boolean | no | `true` | Execute Hooks. If false, webhooks and integrations will not be triggered for this operation. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID (number)
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].read_only`: Read Only (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed_count`: Subscribed Count (number)
- `title`: Title

### `update_item`

**Update Item.** Updates fields on an existing Podio item identified by item id; only the fields you supply are changed (via structured app-field inputs or a raw legacy-fields JSON map). Use when modifying an existing record rather than creating one; requires the app id and item id. Idempotent — repeating with the same values leaves the item in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `itemId` | string | yes |  | Item. Select a Podio item. A value the product loads from the provider, such as an id; write the value itself. |
| `appFields` | object | no |  | App Fields. Configure values for the fields you want to update in the selected app. An object whose fields depend on other inputs; the product shows them. |
| `revision` | number | no |  | Revision. The revision of the item that is being updated. Optional for conflict detection. |
| `externalId` | string | no |  | External ID. The new external_id of the item. |
| `legacyFields` | object | no |  | Legacy Fields (Advanced). Manual field configuration using field_id or external_id as keys. Use this for advanced scenarios or when dynamic fields are not sufficient. |
| `fileIds` | array | no |  | File IDs. The list of attachments. |
| `tags` | array | no |  | Tags. The list of tags. |
| `reminder` | object | no |  | Reminder. Optional reminder on this item. Format: {"remind_delta": minutes_before_due_date}. |
| `recurrence` | object | no |  | Recurrence. The recurrence for the task, if any. Format: {"name": "weekly\|monthly\|yearly", "config": {...}, "step": 1, "until": "date"}. |
| `linkedAccountId` | number | no |  | Linked Account ID. The linked account to use for meetings. |
| `ref` | object | no |  | Reference. The reference of the item. Format: {"type": "reference_type", "id": reference_id}. |
| `hook` | boolean | no | `true` | Execute Hooks. If false, webhooks and integrations will not be triggered for this operation. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |

Output fields:

- `revision`: Revision (number)
- `title`: Title

### `create_task`

**Create Task.** Creates a Podio task, optionally attached to a reference object (item, status, or another task via the reference type/id) or standalone if no reference is given. Supports due date/time, a responsible assignee, file attachments, labels, reminders, and recurrence. Use to add a to-do; requires task text. Not idempotent — each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Task Text. The description or text of the task. |
| `description` | string | no |  | Description. Additional description for the task. |
| `private` | boolean | no | `false` | Private. Whether the task should be private (only creator, assignee and assignor can see it) |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date in local time (date only) |
| `dueTime` | string | no |  | Due Time. Due time in local time (HH:MM:SS format, e.g., "14:30:00") |
| `dueOn` | ISO date-time string | no |  | Due Date & Time (UTC). Complete due date and time in UTC. Alternative to separate date/time fields. |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `refType` | string | no |  | Reference Type. The type of object to reference. A value the product loads from the provider, such as an id; write the value itself. |
| `refId` | string | no |  | Reference Object. Select the specific object to reference. A value the product loads from the provider, such as an id; write the value itself. |
| `responsible` | object | no |  | Responsible Person. Who is responsible for this task. Can be a user ID (number) or contact identifier object with type and id. |
| `fileIds` | array | no |  | File IDs. List of file IDs to attach to this task. |
| `labels` | array | no |  | Labels (Text). List of label names in text form. |
| `labelIds` | array | no |  | Label IDs. List of label IDs (alternative to text labels) |
| `reminder` | object | no |  | Reminder. Reminder settings. Format: {"remind_delta": minutes_before_due_date}. |
| `recurrence` | object | no |  | Recurrence. Recurring task settings. Format: {"name": "weekly\|monthly\|yearly", "config": {...}, "step": 1, "until": "date"}. |
| `externalId` | string | no |  | External ID. External system identifier for this task. |
| `hook` | boolean | no | `true` | Execute Hooks. If false, webhooks and integrations will not be triggered for this operation. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `labels`: Labels
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID
- `started`: Started (boolean)
- `status`: Status
- `task_id`: Task ID (number)
- `text`: Text

### `update_task`

**Update Task.** Updates an existing Podio task identified by task id; only the fields you supply change, and this includes toggling its completed flag, reassigning it, or editing text, due date, labels, and reminders. Use to edit or complete a known task; requires the task id and at least one field to change. Idempotent — repeating with the same values yields the same task state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task. Select a Podio task. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | no |  | Text. The updated text (title) for the task. |
| `description` | string | no |  | Description. The updated description for the task. |
| `dueDate` | ISO date-time string | no |  | Due Date. The new due date for the task (in users timezone) |
| `dueTime` | string | no |  | Due Time. The new due time for the task in local timezone (HH:MM:SS format, e.g., "14:30:00") |
| `private` | boolean | no |  | Private. Whether the task should be private (only creator, assignee and assignor can see it) |
| `completed` | boolean | no |  | Completed. Mark the task as completed or not completed. |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `refType` | string | no |  | Reference Type. The type of object to reference. A value the product loads from the provider, such as an id; write the value itself. |
| `refId` | string | no |  | Reference Object. Select the specific object to reference. A value the product loads from the provider, such as an id; write the value itself. |
| `responsible` | number | no |  | Responsible User ID. The user ID of the person responsible for this task. |
| `labels` | array | no |  | Labels. The labels for the task. Either a list of label ids or label texts. |
| `fileIds` | array | no |  | File IDs. The list of files that should be attached to the task. |
| `reminder` | object | no |  | Reminder. Optional reminder on this task. Format: {"remind_delta": minutes_before_due_date}. If empty, existing reminder is deleted. |
| `hook` | boolean | no | `true` | Execute Hooks. If false, webhooks and integrations will not be triggered for this operation. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `labels`: Labels
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID
- `started`: Started (boolean)
- `status`: Status
- `task_id`: Task ID (number)
- `text`: Text

### `attach_file`

**Attach File.** Attaches an already-uploaded Podio file to a target object — an item, task, status update, comment, or space — selected via the reference type and id. Use when linking an existing file to a Podio object; requires the file id, a space, and the target type/id. Not idempotent — each call adds another attachment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `fileId` | string | yes |  | File. Select a file from the space. A value the product loads from the provider, such as an id; write the value itself. |
| `refType` | string | yes |  | Attach To. What type of object to attach the file to. A value the product loads from the provider, such as an id; write the value itself. |
| `refId` | string | no |  | Reference Object. Select the specific object to reference. A value the product loads from the provider, such as an id; write the value itself. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |

### `create_comment`

**Create Comment.** Posts a text comment on a Podio item or task, chosen via the comment-on type and object id, with optional file or embed attachments. Use to add a note or reply to a record; requires the target type/id and comment text. Not idempotent — each call posts a separate comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `type` | string | yes |  | Comment On. What type of object to comment on. A value the product loads from the provider, such as an id; write the value itself. |
| `id` | string | yes |  | Object. Select the specific object to comment on. A value the product loads from the provider, such as an id; write the value itself. |
| `value` | string | yes |  | Comment Text. The content of your comment. |
| `externalId` | string | no |  | External ID. Optional external identifier for the comment. |
| `fileIds` | array | no |  | Attach Files. Select files from the space to attach to this comment (enter file IDs from the space) |
| `embedId` | number | no |  | Embed ID. ID of a previously created embedded link. |
| `embedUrl` | string | no |  | Embed URL. URL to embed in the comment. |
| `alertInvite` | boolean | no | `false` | Auto-Invite Mentioned Users. Automatically invite mentioned users to the workspace if they lack access. |
| `silent` | boolean | no | `false` | Silent Mode. If true, notifications will not be triggered and the object will not appear in activity streams. |
| `hook` | boolean | no | `true` | Execute Hooks. If false, webhooks and integrations will not be triggered for this operation. |

Output fields:

- `comment_id`: Comment ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `external_id`: External ID
- `files`: Files
- `granted_users`: Granted Users
- `invited_users`: Invited Users
- `is_liked`: Liked (boolean)
- `last_edit_on`: Last Edited (datetime)
- `like_count`: Like Count (number)
- `questions`: Questions
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rich_value`: Rich Text Value
- `rights`: Rights
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `value`: Value

### `create_status`

**Create Status Update.** Posts a status update to a Podio workspace (space) stream, optionally with file/embed attachments or an attached poll. Use to share an announcement or post to a space feed; requires the space id and a status message. Not idempotent — each call posts a new status update. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `value` | string | yes |  | Status Message. What would you like to share? |
| `fileIds` | array | no |  | Attach Files. File IDs to attach to this status update (enter file IDs from the space) |
| `embedId` | number | no |  | Embed ID. ID of a previously created embedded link. |
| `embedUrl` | string | no |  | Embed URL. URL to embed in the status update. |
| `question` | object | no |  | Add Poll. Create a poll with your status. Format: {"text": "Question?", "options": ["Option 1", "Option 2"]}. |
| `alertInvite` | boolean | no | `false` | Auto-Invite Mentioned Users. Automatically invite mentioned users to the workspace if they lack access. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `files`: Files
- `last_edit_on`: Last Edited (datetime)
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `questions`: Questions
- `rich_value`: Rich Text Value
- `rights`: Rights
- `status_id`: Status ID (number)
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `value`: Value

### `find_item`

**Find Item.** Looks up Podio items in one of two modes: fetch a single item directly by its item id, or filter items within an app by field criteria (with limit, offset, and sorting). Use to read a known record or search an app for matching records; the filter mode requires an app id. Idempotent — a read that does not modify data. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchType` | string | yes |  | Search Method. How to find the item. A value the product loads from the provider, such as an id; write the value itself. |
| `itemId` | number | no |  | Item ID. The specific item ID to retrieve. |
| `selectedItem` | string | yes |  | Item. Select a Podio item. A value the product loads from the provider, such as an id; write the value itself. |
| `markAsViewed` | boolean | no | `true` | Mark as Viewed. Mark any new notifications on this item as viewed. |
| `orgId` | string | yes |  | Organization. Select a Podio organization. A value the product loads from the provider, such as an id; write the value itself. |
| `spaceId` | string | yes |  | Space. Select a Podio workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `appId` | string | yes |  | App. Select a Podio app. A value the product loads from the provider, such as an id; write the value itself. |
| `filters` | object | no |  | Search Filters. Filter criteria as JSON object. Use field external_id as keys. |
| `limit` | number | no | `20` | Limit. Maximum number of results to return (1-500, default: 20) |
| `offset` | number | no | `0` | Offset. Number of results to skip for pagination (default: 0) |
| `sortBy` | string | no |  | Sort By. Field to sort results by (e.g., "created_on", "last_edit_on") |
| `sortDesc` | boolean | no | `false` | Sort Descending. Sort results in descending order. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID (number)
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `comments`: Comments
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].read_only`: Read Only (boolean)
- `files`: Files
- `invite`: Invite
- `is_liked`: Liked (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `like_count`: Like Count (number)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `ratings`: Ratings
- `ratings.like`: Like
- `ratings.like.average`: Average
- `ratings.like.counts`: Counts (an object whose keys vary)
- `ratings.like.counts.total`: Total (number)
- `ratings.like.counts.users`: Users
- `recurrence`: Recurrence
- `ref`: Reference
- `refs`: References
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `revisions`: Revisions
- `revisions[].created_by`: Created By
- `revisions[].created_by.avatar`: Avatar
- `revisions[].created_by.avatar_id`: Avatar ID
- `revisions[].created_by.avatar_type`: Avatar Type
- `revisions[].created_by.image`: Image
- `revisions[].created_by.last_seen_on`: Last Seen (datetime)
- `revisions[].created_by.name`: Name
- `revisions[].created_by.id`: ID (number)
- `revisions[].created_by.type`: Type
- `revisions[].created_by.url`: URL (url)
- `revisions[].created_by.user_id`: User ID (number)
- `revisions[].created_on`: Created (datetime)
- `revisions[].created_via`: Created Via
- `revisions[].created_via.auth_client_id`: Auth Client ID (number)
- `revisions[].created_via.display`: Display (boolean)
- `revisions[].created_via.id`: ID (number)
- `revisions[].created_via.name`: Name
- `revisions[].created_via.url`: URL
- `revisions[].item_revision_id`: Item Revision ID (number)
- `revisions[].revision`: Revision (number)
- `revisions[].type`: Type
- `revisions[].user`: User
- `revisions[].user.avatar`: Avatar
- `revisions[].user.avatar_id`: Avatar ID
- `revisions[].user.avatar_type`: Avatar Type
- `revisions[].user.image`: Image
- `revisions[].user.last_seen_on`: Last Seen (datetime)
- `revisions[].user.name`: Name
- `revisions[].user.id`: ID (number)
- `revisions[].user.type`: Type
- `revisions[].user.url`: URL (url)
- `revisions[].user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `tags`: Tags
- `title`: Title
- `user_ratings`: User Ratings
- `user_ratings.like`: Like
- `filtered`: Filtered (number)
- `items`: Items
- `items[].app_item_id`: App Item ID (number)
- `items[].app_item_id_formatted`: App Item ID Formatted
- `items[].comment_count`: Comment Count (number)
- `items[].created_by`: Created By
- `items[].created_by.avatar`: Avatar
- `items[].created_by.avatar_id`: Avatar ID
- `items[].created_by.avatar_type`: Avatar Type
- `items[].created_by.image`: Image
- `items[].created_by.last_seen_on`: Last Seen (datetime)
- `items[].created_by.name`: Name
- `items[].created_by.id`: ID (number)
- `items[].created_by.type`: Type
- `items[].created_by.url`: URL (url)
- `items[].created_by.user_id`: User ID (number)
- `items[].created_on`: Created (datetime)
- `items[].created_via`: Created Via
- `items[].created_via.auth_client_id`: Auth Client ID (number)
- `items[].created_via.display`: Display (boolean)
- `items[].created_via.id`: ID (number)
- `items[].created_via.name`: Name
- `items[].created_via.url`: URL
- `items[].external_id`: External ID
- `items[].fields`: Fields
- `items[].fields[].config`: Configuration
- `items[].fields[].config.label`: Label
- `items[].fields[].config.mapping`: Mapping
- `items[].fields[].config.settings`: Settings
- `items[].fields[].config.settings.options`: Options
- `items[].fields[].config.settings.options[].id`: ID (number)
- `items[].fields[].config.settings.options[].status`: Status
- `items[].fields[].config.settings.options[].text`: Text
- `items[].fields[].config.settings.options[].color`: Color
- `items[].fields[].config.settings.multiple`: Multiple (boolean)
- `items[].fields[].config.settings.display`: Display
- `items[].fields[].config.settings.calendar`: Calendar (boolean)
- `items[].fields[].config.settings.end`: End
- `items[].fields[].config.settings.time`: Time
- `items[].fields[].config.settings.color`: Color
- `items[].fields[].config.settings.decimals`: Decimals
- `items[].fields[].config.settings.size`: Size
- `items[].fields[].config.settings.format`: Format
- `items[].fields[].external_id`: External ID
- `items[].fields[].field_id`: Field ID (number)
- `items[].fields[].label`: Label
- `items[].fields[].revision_from`: Revision From (number)
- `items[].fields[].type`: Type
- `items[].fields[].values`: Values
- `items[].fields[].values[].value`: Value
- `items[].fields[].values[].value.id`: ID (number)
- `items[].fields[].values[].value.status`: Status
- `items[].fields[].values[].value.text`: Text
- `items[].fields[].values[].value.color`: Color
- `items[].fields[].values[].start`: Start (datetime)
- `items[].fields[].values[].start_date`: Start Date (date)
- `items[].fields[].values[].start_time`: Start Time
- `items[].fields[].values[].start_utc`: Start UTC (datetime)
- `items[].fields[].values[].start_date_utc`: Start Date UTC (date)
- `items[].fields[].values[].start_time_utc`: Start Time UTC
- `items[].fields[].values[].end`: End (datetime)
- `items[].fields[].values[].end_date`: End Date (date)
- `items[].fields[].values[].end_time`: End Time
- `items[].fields[].values[].end_utc`: End UTC (datetime)
- `items[].fields[].values[].end_date_utc`: End Date UTC (date)
- `items[].fields[].values[].end_time_utc`: End Time UTC
- `items[].fields[].read_only`: Read Only (boolean)
- `items[].file_count`: File Count (number)
- `items[].item_id`: Item ID (number)
- `items[].last_event_on`: Last Event (datetime)
- `items[].link`: Link (url)
- `items[].priority`: Priority (number)
- `items[].ratings`: Ratings
- `items[].ratings.like`: Like
- `items[].ratings.like.average`: Average
- `items[].ratings.like.counts`: Counts (an object whose keys vary)
- `items[].ratings.like.counts.total`: Total (number)
- `items[].ratings.like.counts.users`: Users
- `items[].revision`: Revision (number)
- `items[].current_revision`: Current Revision
- `items[].current_revision.created_by`: Created By
- `items[].current_revision.created_by.avatar`: Avatar
- `items[].current_revision.created_by.avatar_id`: Avatar ID
- `items[].current_revision.created_by.avatar_type`: Avatar Type
- `items[].current_revision.created_by.image`: Image
- `items[].current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.created_by.name`: Name
- `items[].current_revision.created_by.id`: ID (number)
- `items[].current_revision.created_by.type`: Type
- `items[].current_revision.created_by.url`: URL (url)
- `items[].current_revision.created_by.user_id`: User ID (number)
- `items[].current_revision.created_on`: Created (datetime)
- `items[].current_revision.created_via`: Created Via
- `items[].current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].current_revision.created_via.display`: Display (boolean)
- `items[].current_revision.created_via.id`: ID (number)
- `items[].current_revision.created_via.name`: Name
- `items[].current_revision.created_via.url`: URL
- `items[].current_revision.item_revision_id`: Item Revision ID (number)
- `items[].current_revision.revision`: Revision (number)
- `items[].current_revision.type`: Type
- `items[].current_revision.user`: User
- `items[].current_revision.user.avatar`: Avatar
- `items[].current_revision.user.avatar_id`: Avatar ID
- `items[].current_revision.user.avatar_type`: Avatar Type
- `items[].current_revision.user.image`: Image
- `items[].current_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.user.name`: Name
- `items[].current_revision.user.id`: ID (number)
- `items[].current_revision.user.type`: Type
- `items[].current_revision.user.url`: URL (url)
- `items[].current_revision.user.user_id`: User ID (number)
- `items[].initial_revision`: Initial Revision
- `items[].initial_revision.created_by`: Created By
- `items[].initial_revision.created_by.avatar`: Avatar
- `items[].initial_revision.created_by.avatar_id`: Avatar ID
- `items[].initial_revision.created_by.avatar_type`: Avatar Type
- `items[].initial_revision.created_by.image`: Image
- `items[].initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.created_by.name`: Name
- `items[].initial_revision.created_by.id`: ID (number)
- `items[].initial_revision.created_by.type`: Type
- `items[].initial_revision.created_by.url`: URL (url)
- `items[].initial_revision.created_by.user_id`: User ID (number)
- `items[].initial_revision.created_on`: Created (datetime)
- `items[].initial_revision.created_via`: Created Via
- `items[].initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].initial_revision.created_via.display`: Display (boolean)
- `items[].initial_revision.created_via.id`: ID (number)
- `items[].initial_revision.created_via.name`: Name
- `items[].initial_revision.created_via.url`: URL
- `items[].initial_revision.item_revision_id`: Item Revision ID (number)
- `items[].initial_revision.revision`: Revision (number)
- `items[].initial_revision.type`: Type
- `items[].initial_revision.user`: User
- `items[].initial_revision.user.avatar`: Avatar
- `items[].initial_revision.user.avatar_id`: Avatar ID
- `items[].initial_revision.user.avatar_type`: Avatar Type
- `items[].initial_revision.user.image`: Image
- `items[].initial_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.user.name`: Name
- `items[].initial_revision.user.id`: ID (number)
- `items[].initial_revision.user.type`: Type
- `items[].initial_revision.user.url`: URL (url)
- `items[].initial_revision.user.user_id`: User ID (number)
- `items[].rights`: Rights
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `total`: Total (number)

### `find_task`

**Find Task.** Fetches a single Podio task by its task id. Use to read a task's current details before updating it or to verify it exists; requires the task id. Idempotent — a read that does not modify data. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task. Select a Podio task. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `is_liked`: Liked (boolean)
- `labels`: Labels
- `like_count`: Like Count (number)
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID
- `started`: Started (boolean)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `task_id`: Task ID (number)
- `text`: Text

### `podio_get_action`

**Get Action.** Reads one Podio action: a system event shown in a stream, such as a user installing an app or creating a workspace, with its text, data and comments. The action id comes from the stream actions (Get Global Stream, Get Space Stream and the other stream actions). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `actionId` | string | yes |  | Action ID. The id of the action, from a stream event of type "action". |

Output fields:

- `action_id`: Action ID (number)
- `comments`: Comments
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `data`: Data
- `data.app_id`: App ID (number)
- `data.config`: Configuration
- `data.config.allow_create`: Allow Create (boolean)
- `data.config.allow_edit`: Allow Edit (boolean)
- `data.config.description`: Description
- `data.config.external_id`: External ID
- `data.config.icon`: Icon
- `data.config.icon_id`: Icon ID (number)
- `data.config.item_name`: Item Name
- `data.config.name`: Name
- `data.config.type`: Type
- `data.config.usage`: Usage
- `data.current_revision`: Current Revision (number)
- `data.default_view_id`: Default View ID
- `data.is_default`: Default (boolean)
- `data.item_accounting_info`: Item Usage
- `data.item_accounting_info.org_id`: Organization ID (number)
- `data.item_accounting_info.limit`: Limit (number)
- `data.item_accounting_info.count`: Count (number)
- `data.item_accounting_info.percent`: Percent Used (number)
- `data.link`: Link (url)
- `data.link_add`: Add Link (url)
- `data.sharefile_vault_url`: ShareFile Vault URL
- `data.space_id`: Space ID (number)
- `data.status`: Status
- `data.task_accounting_info`: Task Usage
- `data.task_accounting_info.user_id`: User ID (number)
- `data.task_accounting_info.org_id`: Organization ID (number)
- `data.task_accounting_info.limit`: Limit (number)
- `data.task_accounting_info.count`: Count (number)
- `data.task_accounting_info.percent`: Percent Used (number)
- `data.url_add`: Add URL (url)
- `data.url`: URL (url)
- `data.url_label`: URL Label
- `data.workflow_accounting_info`: Workflow Usage
- `data.workflow_accounting_info.org_id`: Organization ID (number)
- `data.workflow_accounting_info.limit`: Limit (number)
- `data.workflow_accounting_info.count`: Count (number)
- `data.workflow_accounting_info.percent`: Percent Used (number)
- `is_liked`: Liked (boolean)
- `like_count`: Like Count (number)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `rights`: Rights
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `text`: Text
- `type`: Type

### `podio_list_app_market_categories`

**List App Market Categories.** Lists the Podio app market categories grouped by type ("vertical" and "functional"), with the category ids that Get Shares By Category, Share App and Update Share take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `onlyUsed` | string | no |  | Only Used. "true" returns only categories used by shares in the user's language, "false" returns all. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `vertical`: Vertical
- `vertical[].category_id`: Category ID (number)
- `vertical[].name`: Name
- `vertical[].type`: Type
- `functional`: Functional
- `functional[].category_id`: Category ID (number)
- `functional[].name`: Name
- `functional[].type`: Type

### `podio_get_orgs_with_private_shares`

**Get Orgs With Private Shares.** Lists the Podio organizations the user is a member of that have shared private apps or packs in the app market. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `orgs`: Organizations
- `count`: Count (number)

### `podio_get_own_shares`

**Get Own Shares.** Lists the app market shares the user has published, one page at a time with the total, including their review status and the share ids Update Share and Unshare App take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Share Type. The kind of share: "app" or "pack". One of `"app"`, `"pack"`. |
| `limit` | number | no |  | Limit. Maximum number of shares to return. Defaults to 6. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `shares`: Shares
- `total`: Total (number)

### `podio_get_recommended_shares`

**Get Recommended Shares.** Lists the shares the Podio app market recommends for the "web" or "mobile" area, with the share ids Get Share and Install Share take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Share Type. The kind of share: "app" or "pack". One of `"app"`, `"pack"`. |
| `area` | string | yes |  | Area. Where the recommendations show: "web" or "mobile". One of `"web"`, `"mobile"`. |

Output fields:

- `shares`: Shares
- `shares[].abstract`: Abstract
- `shares[].children`: Children
- `shares[].children[].abstract`: Abstract
- `shares[].children[].icon`: Icon
- `shares[].children[].icon_id`: Icon ID (number)
- `shares[].children[].installs`: Installs
- `shares[].children[].link`: Link (url)
- `shares[].children[].name`: Name
- `shares[].children[].share_id`: Share ID (number)
- `shares[].children[].type`: Type
- `shares[].children[].status`: Status
- `shares[].children[].visible`: Visible (boolean)
- `shares[].icon`: Icon
- `shares[].icon_id`: Icon ID (number)
- `shares[].installs`: Installs
- `shares[].integration`: Integration
- `shares[].link`: Link (url)
- `shares[].name`: Name
- `shares[].parents`: Parents
- `shares[].parents[].abstract`: Abstract
- `shares[].parents[].icon`: Icon
- `shares[].parents[].icon_id`: Icon ID (number)
- `shares[].parents[].installs`: Installs
- `shares[].parents[].link`: Link (url)
- `shares[].parents[].name`: Name
- `shares[].parents[].share_id`: Share ID (number)
- `shares[].parents[].type`: Type
- `shares[].parents[].status`: Status
- `shares[].parents[].visible`: Visible (boolean)
- `shares[].rating`: Rating (number)
- `shares[].share_id`: Share ID (number)
- `shares[].type`: Type
- `shares[].status`: Status
- `shares[].visible`: Visible (boolean)
- `total`: Total (number)

### `podio_get_share`

**Get Share.** Reads one Podio app market share (an app or pack): description, categories, author, children, comments and ratings. The share id comes from Get Top Shares, Get Shares By Category, Get Shares By Author, Get Own Shares or Get Share By Reference. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `shareId` | string | yes |  | Share ID. The id of the app market share, from Get Share By Reference, Get Own Shares or another share list. |

Output fields:

- `abstract`: Abstract
- `author`: Author
- `author.image`: Image
- `author.last_seen_on`: Last Seen (datetime)
- `author.link`: Link (url)
- `author.org_id`: Organization ID
- `author.profile_id`: Profile ID (number)
- `author.type`: Type
- `author.space_id`: Space ID
- `author.user_id`: User ID (number)
- `author.avatar`: Avatar
- `author.name`: Name
- `author_apps`: Author Apps (number)
- `author_packs`: Author Packs (number)
- `categories`: Categories
- `categories.functional`: Functional
- `categories.functional[].category_id`: Category ID (number)
- `categories.functional[].name`: Name
- `categories.functional[].type`: Type
- `categories.vertical`: Vertical
- `children`: Children
- `comments`: Comments
- `description`: Description
- `features`: Features
- `icon`: Icon
- `icon_id`: Icon ID (number)
- `installs`: Installs (number)
- `integration`: Integration
- `language`: Language
- `link`: Link (url)
- `name`: Name
- `org`: Organization
- `org.profile`: Profile
- `org.role`: Role
- `org.url_label`: URL Label
- `parents`: Parents
- `ratings`: Ratings
- `ratings.average`: Average
- `ratings.counts`: Counts (an object whose keys vary)
- `ratings.counts.total`: Total (number)
- `ratings.counts.users`: Users
- `scope`: Scope
- `screenshots`: Screenshots
- `share_id`: Share ID (number)
- `type`: Type
- `shared_on`: Shared (datetime)
- `status`: Status
- `user_rating`: User Rating
- `video`: Video
- `visible`: Visible (boolean)

### `podio_get_share_by_reference`

**Get Share By Reference.** Lists the Podio app market shares made from one app or space, the user's own first, then newest first. The app id comes from List Apps, the space id from Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. What was shared: "app" or "space". One of `"app"`, `"space"`. |
| `refId` | string | yes |  | Reference ID. The id of the app or space, from List Apps or Get Space. |

Output fields:

- `shares`: Shares
- `shares[].abstract`: Abstract
- `shares[].author`: Author
- `shares[].author.image`: Image
- `shares[].author.last_seen_on`: Last Seen (datetime)
- `shares[].author.link`: Link (url)
- `shares[].author.org_id`: Organization ID
- `shares[].author.profile_id`: Profile ID (number)
- `shares[].author.type`: Type
- `shares[].author.space_id`: Space ID
- `shares[].author.user_id`: User ID (number)
- `shares[].author.avatar`: Avatar
- `shares[].author.name`: Name
- `shares[].categories`: Categories
- `shares[].categories.functional`: Functional
- `shares[].categories.functional[].category_id`: Category ID (number)
- `shares[].categories.functional[].name`: Name
- `shares[].categories.functional[].type`: Type
- `shares[].categories.vertical`: Vertical
- `shares[].children`: Children
- `shares[].description`: Description
- `shares[].icon`: Icon
- `shares[].icon_id`: Icon ID (number)
- `shares[].installs`: Installs (number)
- `shares[].integration`: Integration
- `shares[].language`: Language
- `shares[].link`: Link (url)
- `shares[].name`: Name
- `shares[].parents`: Parents
- `shares[].scope`: Scope
- `shares[].screenshots`: Screenshots
- `shares[].share_id`: Share ID (number)
- `shares[].type`: Type
- `shares[].shared_on`: Shared (datetime)
- `shares[].status`: Status
- `shares[].video`: Video
- `shares[].visible`: Visible (boolean)
- `count`: Count (number)

### `podio_get_shares_by_author`

**Get Shares By Author.** Lists the Podio app market shares a user published, one page at a time with the total. The user id comes from the author of Get Share or from Get User. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Share Type. The kind of share: "app" or "pack". One of `"app"`, `"pack"`. |
| `userId` | string | yes |  | User ID. The id of the author, from Get Share or Get User. |
| `limit` | number | no |  | Limit. Maximum number of shares to return. Defaults to 6. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `sort` | string | no |  | Sort. How to sort the shares. Defaults to "install". One of `"install"`, `"rating"`, `"popularity"`, `"recommended"`, `"shared_on"`, `"name"`. |

Output fields:

- `shares`: Shares
- `total`: Total (number)

### `podio_get_shares_by_category`

**Get Shares By Category.** Lists the Podio app market shares in one category, one page at a time with the total. The category id comes from List App Market Categories. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Share Type. The kind of share: "app" or "pack". One of `"app"`, `"pack"`. |
| `categoryId` | string | yes |  | Category ID. The id of the category, from List App Market Categories. |
| `limit` | number | no |  | Limit. Maximum number of shares to return. Defaults to 6. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `sort` | string | no |  | Sort. How to sort the shares. Defaults to "install". One of `"install"`, `"rating"`, `"popularity"`, `"recommended"`, `"shared_on"`, `"name"`. |

Output fields:

- `shares`: Shares
- `shares[].abstract`: Abstract
- `shares[].children`: Children
- `shares[].children[].abstract`: Abstract
- `shares[].children[].icon`: Icon
- `shares[].children[].icon_id`: Icon ID (number)
- `shares[].children[].installs`: Installs
- `shares[].children[].link`: Link (url)
- `shares[].children[].name`: Name
- `shares[].children[].share_id`: Share ID (number)
- `shares[].children[].type`: Type
- `shares[].children[].status`: Status
- `shares[].children[].visible`: Visible (boolean)
- `shares[].icon`: Icon
- `shares[].icon_id`: Icon ID (number)
- `shares[].installs`: Installs
- `shares[].integration`: Integration
- `shares[].link`: Link (url)
- `shares[].name`: Name
- `shares[].parents`: Parents
- `shares[].parents[].abstract`: Abstract
- `shares[].parents[].icon`: Icon
- `shares[].parents[].icon_id`: Icon ID (number)
- `shares[].parents[].installs`: Installs
- `shares[].parents[].link`: Link (url)
- `shares[].parents[].name`: Name
- `shares[].parents[].share_id`: Share ID (number)
- `shares[].parents[].type`: Type
- `shares[].parents[].status`: Status
- `shares[].parents[].visible`: Visible (boolean)
- `shares[].rating`: Rating
- `shares[].share_id`: Share ID (number)
- `shares[].type`: Type
- `shares[].status`: Status
- `shares[].visible`: Visible (boolean)
- `total`: Total (number)

### `podio_get_top_shares`

**Get Top Shares.** Lists the top Podio app market shares in the user's language, one page at a time with the total, with the share ids Get Share and Install Share take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Share Type. The kind of share: "app" or "pack". One of `"app"`, `"pack"`. |
| `limit` | number | no |  | Limit. Maximum number of shares to return. Defaults to 6. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `shares`: Shares
- `shares[].abstract`: Abstract
- `shares[].children`: Children
- `shares[].children[].abstract`: Abstract
- `shares[].children[].icon`: Icon
- `shares[].children[].icon_id`: Icon ID (number)
- `shares[].children[].installs`: Installs
- `shares[].children[].link`: Link (url)
- `shares[].children[].name`: Name
- `shares[].children[].share_id`: Share ID (number)
- `shares[].children[].type`: Type
- `shares[].children[].status`: Status
- `shares[].children[].visible`: Visible (boolean)
- `shares[].icon`: Icon
- `shares[].icon_id`: Icon ID (number)
- `shares[].installs`: Installs
- `shares[].integration`: Integration
- `shares[].link`: Link (url)
- `shares[].name`: Name
- `shares[].parents`: Parents
- `shares[].parents[].abstract`: Abstract
- `shares[].parents[].icon`: Icon
- `shares[].parents[].icon_id`: Icon ID (number)
- `shares[].parents[].installs`: Installs
- `shares[].parents[].link`: Link (url)
- `shares[].parents[].name`: Name
- `shares[].parents[].share_id`: Share ID (number)
- `shares[].parents[].type`: Type
- `shares[].parents[].status`: Status
- `shares[].parents[].visible`: Visible (boolean)
- `shares[].rating`: Rating (number)
- `shares[].share_id`: Share ID (number)
- `shares[].type`: Type
- `shares[].status`: Status
- `shares[].visible`: Visible (boolean)
- `total`: Total (number)

### `podio_install_share`

**Install Share.** Installs a Podio app market share into a space as new apps and returns their app ids; each call installs another copy. Leave Dependencies empty to install all dependent shares. The share id comes from Get Top Shares or another share list, the space id from Get Space. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `shareId` | string | yes |  | Share ID. The id of the app market share, from Get Share By Reference, Get Own Shares or another share list. |
| `spaceId` | string | yes |  | Space ID. The id of the space to install into, from Get Space. |
| `dependencies` | array | no |  | Dependencies. The ids of the dependent shares to install too, from Get Share. Leave empty to install all of them. |

Output fields:

- `child_app_ids`: Child App IDs
- `app_id`: App ID (number)

### `podio_share_app`

**Share App.** Publishes a Podio app or space to the app market, publicly or privately to the organization, and returns the new share id; each call creates another share. The app id comes from List Apps, the space id from Get Space, category ids from List App Market Categories, file ids from Upload File. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. What to share: "app" or "space" (a pack). One of `"app"`, `"space"`. |
| `refId` | string | yes |  | Reference ID. The id of the app or space, from List Apps or Get Space. |
| `scope` | string | no |  | Scope. Who can see the share: "public" or "private". Defaults to "public". One of `"public"`, `"private"`. |
| `name` | string | no |  | Name. The name of the share; only used when sharing a space. |
| `abstract` | string | no |  | Abstract. A short summary of the share. |
| `description` | string | no |  | Description. The full description of the share. |
| `language` | string | no |  | Language. The language the share is written in, such as "en". |
| `categoryIds` | array | no |  | Category IDs. The ids of the categories to list it in, from List App Market Categories. |
| `fileIds` | array | no |  | Screenshot File IDs. The ids of image files to show as screenshots, from Upload File. |
| `video` | string | no |  | Video. The YouTube id of an introduction video. |
| `features` | array | no |  | Features. The features to enable: "widgets", "tasks" and/or "filters". |
| `children` | array | no |  | Child Share IDs. The ids of existing shares this share should include, from Get Own Shares. |

Output fields:

- `share_id`: Share ID (number)

### `podio_unshare_app`

**Unshare App.** Removes a Podio app market share so it can no longer be installed; apps already installed from it stay. It cannot be restored, only shared again with Share App. The share id comes from Get Own Shares. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `shareId` | string | yes |  | Share ID. The id of the share, from Get Own Shares. |

### `podio_update_share`

**Update Share.** Updates the listing of a Podio app market share (name, abstract, description, language, categories, screenshots, video); only the props given are sent. The share id comes from Get Own Shares, category ids from List App Market Categories, file ids from Upload File. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `shareId` | string | yes |  | Share ID. The id of the share, from Get Own Shares. |
| `name` | string | no |  | Name. The name of the share; only used when the share is a space. |
| `abstract` | string | no |  | Abstract. A short summary of the share. |
| `description` | string | no |  | Description. The full description of the share. |
| `language` | string | no |  | Language. The language the share is written in, such as "en". |
| `categoryIds` | array | no |  | Category IDs. The ids of the categories to list it in, from List App Market Categories. |
| `fileIds` | array | no |  | Screenshot File IDs. The ids of image files to show as screenshots, from Upload File. |
| `video` | string | no |  | Video. The YouTube id of an introduction video. |

### `podio_activate_app`

**Activate App.** Reactivates a Podio app that Deactivate App turned off, putting it back in the app navigator and allowing new items. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to activate. |

### `podio_create_app`

**Create App.** Creates a Podio app in a workspace and returns its app_id; fields can be passed here or added later with Create App Field. The space id comes from List Organizations or Get Space, an icon from Get Icon Suggestions. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace to create the app in. |
| `name` | string | yes |  | Name. The name of the app, such as "Projects". |
| `itemName` | string | yes |  | Item Name. The name of one item in the app, such as "Project". |
| `type` | string | no |  | Type. The app type: "standard", "meeting" or "contact". Defaults to "standard". One of `"standard"`, `"meeting"`, `"contact"`. |
| `description` | string | no |  | Description. The description of the app. |
| `usage` | string | no |  | Usage. Instructions on how the app should be used. |
| `icon` | string | yes |  | Icon. The icon of the app, such as "141.png", from Get Icon Suggestions. Podio requires one. |
| `externalId` | string | no |  | External ID. An id from an external system to store on the app. |
| `config` | JSON | no |  | Additional Config. Other app config keys as a JSON object, such as {"allow_edit": true, "allow_comments": true, "fivestar": true, "tasks": [{"text": "Review", "responsible": ["123"]}]}. The fields above override the same keys here. |
| `fields` | JSON | no |  | Fields. The fields as a JSON array, each {"type": "text", "config": {"label": "Title", "required": true, "settings": {}}}. Types include text, number, date, category, app, contact, money, progress, location, duration, email, phone, link, image and calculation. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `app_id`: App ID (number)
- `config`: Configuration
- `config.allow_attachments`: Allow Attachments (boolean)
- `config.allow_comments`: Allow Comments (boolean)
- `config.allow_create`: Allow Create (boolean)
- `config.allow_edit`: Allow Edit (boolean)
- `config.allow_tags`: Allow Tags (boolean)
- `config.app_item_id_padding`: App Item ID Padding (number)
- `config.app_item_id_prefix`: App Item ID Prefix
- `config.approved`: Approved (boolean)
- `config.calendar_color_category_field_id`: Calendar Color Category Field ID
- `config.default_view`: Default View
- `config.description`: Description
- `config.disable_notifications`: Disable Notifications (boolean)
- `config.external_id`: External ID
- `config.fivestar`: Five-Star Rating (boolean)
- `config.fivestar_label`: Five-Star Label
- `config.icon`: Icon
- `config.icon_id`: Icon ID (number)
- `config.item_name`: Item Name
- `config.name`: Name
- `config.rsvp`: RSVP (boolean)
- `config.rsvp_label`: RSVP Label
- `config.show_app_item_id`: Show App Item ID (boolean)
- `config.silent_creates`: Silent Creates (boolean)
- `config.silent_edits`: Silent Edits (boolean)
- `config.tasks`: Tasks
- `config.thumbs`: Thumbs Voting (boolean)
- `config.thumbs_label`: Thumbs Label
- `config.type`: Type
- `config.usage`: Usage
- `config.yesno`: Yes/No Voting (boolean)
- `config.yesno_label`: Yes/No Label
- `current_revision`: Current Revision (number)
- `default_view_id`: Default View ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `integration`: Integration
- `is_default`: Default (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `layouts`: Layouts
- `layouts.badge_v2`: Badge V2
- `layouts.badge_v2.default`: Default (boolean)
- `layouts.badge_v2.fields`: Fields
- `layouts.badge_v2.fields.header`: Header
- `layouts.badge_v2.fields.header.id`: ID (number)
- `layouts.badge_v2.fields.header.type`: Type
- `layouts.badge_v2.fields.content`: Content
- `layouts.badge_v2.fields.content.id`: ID (number)
- `layouts.badge_v2.fields.content.type`: Type
- `layouts.badge_v2.fields.details_1`: Details 1
- `layouts.badge_v2.fields.details_1.id`: ID (number)
- `layouts.badge_v2.fields.details_1.type`: Type
- `layouts.badge_v2.fields.details_2`: Details 2
- `layouts.badge_v2.fields.details_2.id`: ID (number)
- `layouts.badge_v2.fields.details_2.type`: Type
- `layouts.badge_v2.fields.details_3`: Details 3
- `layouts.badge_v2.fields.details_3.id`: ID
- `layouts.badge_v2.fields.details_3.type`: Type
- `layouts.badge_v2.fields.footer_1`: Footer 1
- `layouts.badge_v2.fields.footer_1.id`: ID
- `layouts.badge_v2.fields.footer_1.type`: Type
- `layouts.badge_v2.fields.footer_2`: Footer 2
- `layouts.badge_v2.fields.footer_2.id`: ID
- `layouts.badge_v2.fields.footer_2.type`: Type
- `layouts.badge_v2.fields.footer_3`: Footer 3
- `layouts.badge_v2.fields.footer_3.id`: ID
- `layouts.badge_v2.fields.footer_3.type`: Type
- `layouts.badge`: Badge
- `layouts.badge.default`: Default (boolean)
- `layouts.badge.fields`: Fields
- `layouts.badge.fields.header`: Header
- `layouts.badge.fields.header.id`: ID (number)
- `layouts.badge.fields.header.type`: Type
- `layouts.badge.fields.content`: Content
- `layouts.badge.fields.content.id`: ID (number)
- `layouts.badge.fields.content.type`: Type
- `layouts.badge.fields.details_1`: Details 1
- `layouts.badge.fields.details_1.id`: ID (number)
- `layouts.badge.fields.details_1.type`: Type
- `layouts.badge.fields.details_2`: Details 2
- `layouts.badge.fields.details_2.id`: ID (number)
- `layouts.badge.fields.details_2.type`: Type
- `layouts.badge.fields.details_3`: Details 3
- `layouts.badge.fields.details_3.id`: ID
- `layouts.badge.fields.details_3.type`: Type
- `layouts.badge.fields.footer_1`: Footer 1
- `layouts.badge.fields.footer_1.id`: ID
- `layouts.badge.fields.footer_1.type`: Type
- `layouts.badge.fields.footer_2`: Footer 2
- `layouts.badge.fields.footer_2.id`: ID
- `layouts.badge.fields.footer_2.type`: Type
- `layouts.badge.fields.footer_3`: Footer 3
- `layouts.badge.fields.footer_3.id`: ID
- `layouts.badge.fields.footer_3.type`: Type
- `layouts.relationship`: Relationship
- `layouts.relationship.default`: Default (boolean)
- `layouts.relationship.fields`: Fields
- `layouts.relationship.fields.header`: Header
- `layouts.relationship.fields.header.id`: ID (number)
- `layouts.relationship.fields.header.type`: Type
- `layouts.relationship.fields.details_1`: Details 1
- `layouts.relationship.fields.details_1.id`: ID (number)
- `layouts.relationship.fields.details_1.type`: Type
- `layouts.relationship.fields.details_2`: Details 2
- `layouts.relationship.fields.details_2.id`: ID (number)
- `layouts.relationship.fields.details_2.type`: Type
- `layouts.relationship.fields.details_3`: Details 3
- `layouts.relationship.fields.details_4`: Details 4
- `layouts.card`: Card
- `layouts.card.default`: Default (boolean)
- `layouts.card.fields`: Fields
- `layouts.card.fields.header`: Header
- `layouts.card.fields.header.id`: ID (number)
- `layouts.card.fields.header.type`: Type
- `layouts.card.fields.content`: Content
- `layouts.card.fields.content.id`: ID (number)
- `layouts.card.fields.content.type`: Type
- `layouts.card.fields.details_1`: Details 1
- `layouts.card.fields.details_1.id`: ID (number)
- `layouts.card.fields.details_1.type`: Type
- `layouts.card.fields.details_2`: Details 2
- `layouts.card.fields.details_2.id`: ID (number)
- `layouts.card.fields.details_2.type`: Type
- `layouts.card.fields.details_3`: Details 3
- `layouts.card.fields.details_3.id`: ID
- `layouts.card.fields.details_3.type`: Type
- `link`: Link (url)
- `link_add`: Add Link (url)
- `original`: Original
- `original_revision`: Original Revision
- `owner`: Owner
- `owner.image`: Image
- `owner.last_seen_on`: Last Seen (datetime)
- `owner.link`: Link (url)
- `owner.org_id`: Organization ID
- `owner.profile_id`: Profile ID (number)
- `owner.type`: Type
- `owner.space_id`: Space ID
- `owner.user_id`: User ID (number)
- `owner.avatar`: Avatar
- `owner.name`: Name
- `rights`: Rights
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `url_add`: Add URL (url)
- `url`: URL (url)
- `url_label`: URL Label
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)
- `mailbox`: Mailbox

### `podio_create_app_field`

**Create App Field.** Adds one field to a Podio app and returns its field_id; the type cannot be changed later, only the configuration through Update App Field. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to add the field to. |
| `type` | string | yes |  | Type. The field type, such as text, number, date, category, app, contact, money, progress, location, duration, email, phone, link, image or calculation. |
| `label` | string | yes |  | Label. The label users see for the field. |
| `description` | string | no |  | Description. Help text shown when creating and editing items. |
| `delta` | number | no |  | Position. The order of the field among the other fields, lowest first. |
| `settings` | JSON | no |  | Settings. Type-specific settings as a JSON object, such as {"options": [{"text": "Open", "color": "DCEBD8"}], "multiple": false} for a category field or {"referenced_apps": [{"app_id": 123}]} for an app field. |
| `mapping` | string | no |  | Mapping. For meeting apps, the meeting role of the field: "meeting_time", "meeting_participants", "meeting_agenda" or "meeting_location". |
| `required` | string | no |  | Required. "true" makes the field required when creating and editing items. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `field_id`: Field ID (number)

### `podio_deactivate_app`

**Deactivate App.** Deactivates a Podio app without deleting it: the app leaves the app navigator and stops accepting new items, and existing items are kept. Reverse it with Activate App. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to deactivate. |

### `podio_delete_app_field`

**Delete App Field.** Deletes a field from a Podio app so new items and edits no longer have it; existing items still show their old value unless Delete Values is "true", which removes those values for good. Returns the new app revision. The app id comes from List Apps or Get App, the field id from the fields of Get App. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app that has the field. |
| `fieldId` | string | yes |  | Field ID. The id of the field to delete, from the fields of Get App. |
| `deleteValues` | string | no |  | Delete Values. "true" also deletes the values existing items hold in this field. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `revision`: Revision (number)

### `podio_list_apps`

**List Apps.** Lists the Podio apps the connected user can access across all workspaces, optionally matching a search text against app, item and workspace names. Returns app ids for every other app action. For the apps of one workspace use List Apps in Space. Podio returns 4 apps unless Limit is set. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | no |  | Search Text. Matches the app name, the item name of the app or the workspace name. |
| `limit` | number | no |  | Limit. Maximum number of apps to return. Podio defaults to 4. |
| `order` | string | no |  | Order. "score" orders by how much the user uses the app, "name" by app name. Defaults to "score". One of `"score"`, `"name"`. |
| `targetSpaceId` | string | no |  | Preferred Space ID. A workspace whose apps are preferred in the results. |
| `excludeAppIds` | array | no |  | Exclude App IDs. App ids to leave out of the results. |
| `excludeDemo` | string | no |  | Exclude Demo. "true" leaves out apps from the demo workspace. Defaults to "false". One of `"true"`, `"false"`. |
| `referenceableInOrg` | string | no |  | Referenceable in Organization ID. Only returns apps the user can reference in this organization, from List Organizations. |
| `right` | string | no |  | Right. A right the user must have on the returned apps, such as "view" or "update". |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.allow_create`: Allow Create (boolean)
- `apps[].config.allow_edit`: Allow Edit (boolean)
- `apps[].config.description`: Description
- `apps[].config.external_id`: External ID
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].config.usage`: Usage
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_app`

**Get App.** Reads the latest definition of one Podio app: its configuration, owner, rights and fields, including each field id and external id needed to create or filter items. The app id comes from List Apps, List Apps in Space or Get App by Labels. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |

Output fields:

- `app_id`: App ID (number)
- `config`: Configuration
- `config.allow_attachments`: Allow Attachments (boolean)
- `config.allow_comments`: Allow Comments (boolean)
- `config.allow_create`: Allow Create (boolean)
- `config.allow_edit`: Allow Edit (boolean)
- `config.allow_tags`: Allow Tags (boolean)
- `config.app_item_id_padding`: App Item ID Padding (number)
- `config.app_item_id_prefix`: App Item ID Prefix
- `config.approved`: Approved (boolean)
- `config.calendar_color_category_field_id`: Calendar Color Category Field ID
- `config.default_view`: Default View
- `config.description`: Description
- `config.disable_notifications`: Disable Notifications (boolean)
- `config.external_id`: External ID
- `config.fivestar`: Five-Star Rating (boolean)
- `config.fivestar_label`: Five-Star Label
- `config.icon`: Icon
- `config.icon_id`: Icon ID (number)
- `config.item_name`: Item Name
- `config.name`: Name
- `config.rsvp`: RSVP (boolean)
- `config.rsvp_label`: RSVP Label
- `config.show_app_item_id`: Show App Item ID (boolean)
- `config.silent_creates`: Silent Creates (boolean)
- `config.silent_edits`: Silent Edits (boolean)
- `config.tasks`: Tasks
- `config.thumbs`: Thumbs Voting (boolean)
- `config.thumbs_label`: Thumbs Label
- `config.type`: Type
- `config.usage`: Usage
- `config.yesno`: Yes/No Voting (boolean)
- `config.yesno_label`: Yes/No Label
- `current_revision`: Current Revision (number)
- `default_view_id`: Default View ID (number)
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `integration`: Integration
- `is_default`: Default (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `layouts`: Layouts
- `layouts.badge_v2`: Badge V2
- `layouts.badge_v2.default`: Default (boolean)
- `layouts.badge_v2.fields`: Fields
- `layouts.badge_v2.fields.header`: Header
- `layouts.badge_v2.fields.header.id`: ID (number)
- `layouts.badge_v2.fields.header.type`: Type
- `layouts.badge_v2.fields.content`: Content
- `layouts.badge_v2.fields.content.id`: ID (number)
- `layouts.badge_v2.fields.content.type`: Type
- `layouts.badge_v2.fields.details_1`: Details 1
- `layouts.badge_v2.fields.details_1.id`: ID (number)
- `layouts.badge_v2.fields.details_1.type`: Type
- `layouts.badge_v2.fields.details_2`: Details 2
- `layouts.badge_v2.fields.details_2.id`: ID (number)
- `layouts.badge_v2.fields.details_2.type`: Type
- `layouts.badge_v2.fields.details_3`: Details 3
- `layouts.badge_v2.fields.details_3.id`: ID
- `layouts.badge_v2.fields.details_3.type`: Type
- `layouts.badge_v2.fields.footer_1`: Footer 1
- `layouts.badge_v2.fields.footer_1.id`: ID
- `layouts.badge_v2.fields.footer_1.type`: Type
- `layouts.badge_v2.fields.footer_2`: Footer 2
- `layouts.badge_v2.fields.footer_2.id`: ID
- `layouts.badge_v2.fields.footer_2.type`: Type
- `layouts.badge_v2.fields.footer_3`: Footer 3
- `layouts.badge_v2.fields.footer_3.id`: ID
- `layouts.badge_v2.fields.footer_3.type`: Type
- `layouts.badge`: Badge
- `layouts.badge.default`: Default (boolean)
- `layouts.badge.fields`: Fields
- `layouts.badge.fields.header`: Header
- `layouts.badge.fields.header.id`: ID (number)
- `layouts.badge.fields.header.type`: Type
- `layouts.badge.fields.content`: Content
- `layouts.badge.fields.content.id`: ID (number)
- `layouts.badge.fields.content.type`: Type
- `layouts.badge.fields.details_1`: Details 1
- `layouts.badge.fields.details_1.id`: ID (number)
- `layouts.badge.fields.details_1.type`: Type
- `layouts.badge.fields.details_2`: Details 2
- `layouts.badge.fields.details_2.id`: ID (number)
- `layouts.badge.fields.details_2.type`: Type
- `layouts.badge.fields.details_3`: Details 3
- `layouts.badge.fields.details_3.id`: ID
- `layouts.badge.fields.details_3.type`: Type
- `layouts.badge.fields.footer_1`: Footer 1
- `layouts.badge.fields.footer_1.id`: ID
- `layouts.badge.fields.footer_1.type`: Type
- `layouts.badge.fields.footer_2`: Footer 2
- `layouts.badge.fields.footer_2.id`: ID
- `layouts.badge.fields.footer_2.type`: Type
- `layouts.badge.fields.footer_3`: Footer 3
- `layouts.badge.fields.footer_3.id`: ID
- `layouts.badge.fields.footer_3.type`: Type
- `layouts.relationship`: Relationship
- `layouts.relationship.default`: Default (boolean)
- `layouts.relationship.fields`: Fields
- `layouts.relationship.fields.header`: Header
- `layouts.relationship.fields.header.id`: ID (number)
- `layouts.relationship.fields.header.type`: Type
- `layouts.relationship.fields.details_1`: Details 1
- `layouts.relationship.fields.details_1.id`: ID (number)
- `layouts.relationship.fields.details_1.type`: Type
- `layouts.relationship.fields.details_2`: Details 2
- `layouts.relationship.fields.details_2.id`: ID (number)
- `layouts.relationship.fields.details_2.type`: Type
- `layouts.relationship.fields.details_3`: Details 3
- `layouts.relationship.fields.details_4`: Details 4
- `layouts.card`: Card
- `layouts.card.default`: Default (boolean)
- `layouts.card.fields`: Fields
- `layouts.card.fields.header`: Header
- `layouts.card.fields.header.id`: ID (number)
- `layouts.card.fields.header.type`: Type
- `layouts.card.fields.content`: Content
- `layouts.card.fields.content.id`: ID (number)
- `layouts.card.fields.content.type`: Type
- `layouts.card.fields.details_1`: Details 1
- `layouts.card.fields.details_1.id`: ID (number)
- `layouts.card.fields.details_1.type`: Type
- `layouts.card.fields.details_2`: Details 2
- `layouts.card.fields.details_2.id`: ID (number)
- `layouts.card.fields.details_2.type`: Type
- `layouts.card.fields.details_3`: Details 3
- `layouts.card.fields.details_3.id`: ID
- `layouts.card.fields.details_3.type`: Type
- `link`: Link (url)
- `link_add`: Add Link (url)
- `original`: Original
- `original_revision`: Original Revision
- `owner`: Owner
- `owner.image`: Image
- `owner.last_seen_on`: Last Seen (datetime)
- `owner.link`: Link (url)
- `owner.org_id`: Organization ID
- `owner.profile_id`: Profile ID (number)
- `owner.type`: Type
- `owner.space_id`: Space ID
- `owner.user_id`: User ID (number)
- `owner.avatar`: Avatar
- `owner.name`: Name
- `rights`: Rights
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `url_add`: Add URL (url)
- `url`: URL (url)
- `url_label`: URL Label
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)
- `mailbox`: Mailbox

### `podio_get_app_by_labels`

**Get App by Labels.** Reads one Podio app from the three URL labels in its web address (podio.com/<org label>/<space label>/apps/<app label>), returning the same definition as Get App. Use it when you have a Podio link rather than an app id; with a space id use Get App on Space by URL Label instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgLabel` | string | yes |  | Organization Label. The URL label of the organization, the first path segment of a Podio link. |
| `spaceLabel` | string | yes |  | Workspace Label. The URL label of the workspace, the second path segment of a Podio link. |
| `appLabel` | string | yes |  | App Label. The URL label of the app, the segment after "apps/" in a Podio link. |

Output fields:

- `app_id`: App ID (number)
- `config`: Configuration
- `config.allow_attachments`: Allow Attachments (boolean)
- `config.allow_comments`: Allow Comments (boolean)
- `config.allow_create`: Allow Create (boolean)
- `config.allow_edit`: Allow Edit (boolean)
- `config.allow_tags`: Allow Tags (boolean)
- `config.app_item_id_padding`: App Item ID Padding (number)
- `config.app_item_id_prefix`: App Item ID Prefix
- `config.approved`: Approved (boolean)
- `config.calendar_color_category_field_id`: Calendar Color Category Field ID
- `config.default_view`: Default View
- `config.description`: Description
- `config.disable_notifications`: Disable Notifications (boolean)
- `config.external_id`: External ID
- `config.fivestar`: Five-Star Rating (boolean)
- `config.fivestar_label`: Five-Star Label
- `config.icon`: Icon
- `config.icon_id`: Icon ID (number)
- `config.item_name`: Item Name
- `config.name`: Name
- `config.rsvp`: RSVP (boolean)
- `config.rsvp_label`: RSVP Label
- `config.show_app_item_id`: Show App Item ID (boolean)
- `config.silent_creates`: Silent Creates (boolean)
- `config.silent_edits`: Silent Edits (boolean)
- `config.tasks`: Tasks
- `config.thumbs`: Thumbs Voting (boolean)
- `config.thumbs_label`: Thumbs Label
- `config.type`: Type
- `config.usage`: Usage
- `config.yesno`: Yes/No Voting (boolean)
- `config.yesno_label`: Yes/No Label
- `current_revision`: Current Revision (number)
- `default_view_id`: Default View ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `integration`: Integration
- `is_default`: Default (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `layouts`: Layouts
- `layouts.badge_v2`: Badge V2
- `layouts.badge_v2.default`: Default (boolean)
- `layouts.badge_v2.fields`: Fields
- `layouts.badge_v2.fields.header`: Header
- `layouts.badge_v2.fields.header.id`: ID (number)
- `layouts.badge_v2.fields.header.type`: Type
- `layouts.badge_v2.fields.content`: Content
- `layouts.badge_v2.fields.content.id`: ID (number)
- `layouts.badge_v2.fields.content.type`: Type
- `layouts.badge_v2.fields.details_1`: Details 1
- `layouts.badge_v2.fields.details_1.id`: ID (number)
- `layouts.badge_v2.fields.details_1.type`: Type
- `layouts.badge_v2.fields.details_2`: Details 2
- `layouts.badge_v2.fields.details_2.id`: ID (number)
- `layouts.badge_v2.fields.details_2.type`: Type
- `layouts.badge_v2.fields.details_3`: Details 3
- `layouts.badge_v2.fields.details_3.id`: ID
- `layouts.badge_v2.fields.details_3.type`: Type
- `layouts.badge_v2.fields.footer_1`: Footer 1
- `layouts.badge_v2.fields.footer_1.id`: ID
- `layouts.badge_v2.fields.footer_1.type`: Type
- `layouts.badge_v2.fields.footer_2`: Footer 2
- `layouts.badge_v2.fields.footer_2.id`: ID
- `layouts.badge_v2.fields.footer_2.type`: Type
- `layouts.badge_v2.fields.footer_3`: Footer 3
- `layouts.badge_v2.fields.footer_3.id`: ID
- `layouts.badge_v2.fields.footer_3.type`: Type
- `layouts.badge`: Badge
- `layouts.badge.default`: Default (boolean)
- `layouts.badge.fields`: Fields
- `layouts.badge.fields.header`: Header
- `layouts.badge.fields.header.id`: ID (number)
- `layouts.badge.fields.header.type`: Type
- `layouts.badge.fields.content`: Content
- `layouts.badge.fields.content.id`: ID (number)
- `layouts.badge.fields.content.type`: Type
- `layouts.badge.fields.details_1`: Details 1
- `layouts.badge.fields.details_1.id`: ID (number)
- `layouts.badge.fields.details_1.type`: Type
- `layouts.badge.fields.details_2`: Details 2
- `layouts.badge.fields.details_2.id`: ID (number)
- `layouts.badge.fields.details_2.type`: Type
- `layouts.badge.fields.details_3`: Details 3
- `layouts.badge.fields.details_3.id`: ID
- `layouts.badge.fields.details_3.type`: Type
- `layouts.badge.fields.footer_1`: Footer 1
- `layouts.badge.fields.footer_1.id`: ID
- `layouts.badge.fields.footer_1.type`: Type
- `layouts.badge.fields.footer_2`: Footer 2
- `layouts.badge.fields.footer_2.id`: ID
- `layouts.badge.fields.footer_2.type`: Type
- `layouts.badge.fields.footer_3`: Footer 3
- `layouts.badge.fields.footer_3.id`: ID
- `layouts.badge.fields.footer_3.type`: Type
- `layouts.relationship`: Relationship
- `layouts.relationship.default`: Default (boolean)
- `layouts.relationship.fields`: Fields
- `layouts.relationship.fields.header`: Header
- `layouts.relationship.fields.header.id`: ID (number)
- `layouts.relationship.fields.header.type`: Type
- `layouts.relationship.fields.details_1`: Details 1
- `layouts.relationship.fields.details_1.id`: ID (number)
- `layouts.relationship.fields.details_1.type`: Type
- `layouts.relationship.fields.details_2`: Details 2
- `layouts.relationship.fields.details_2.id`: ID (number)
- `layouts.relationship.fields.details_2.type`: Type
- `layouts.relationship.fields.details_3`: Details 3
- `layouts.relationship.fields.details_4`: Details 4
- `layouts.card`: Card
- `layouts.card.default`: Default (boolean)
- `layouts.card.fields`: Fields
- `layouts.card.fields.header`: Header
- `layouts.card.fields.header.id`: ID (number)
- `layouts.card.fields.header.type`: Type
- `layouts.card.fields.content`: Content
- `layouts.card.fields.content.id`: ID (number)
- `layouts.card.fields.content.type`: Type
- `layouts.card.fields.details_1`: Details 1
- `layouts.card.fields.details_1.id`: ID (number)
- `layouts.card.fields.details_1.type`: Type
- `layouts.card.fields.details_2`: Details 2
- `layouts.card.fields.details_2.id`: ID (number)
- `layouts.card.fields.details_2.type`: Type
- `layouts.card.fields.details_3`: Details 3
- `layouts.card.fields.details_3.id`: ID
- `layouts.card.fields.details_3.type`: Type
- `link`: Link (url)
- `link_add`: Add Link (url)
- `original`: Original
- `original_revision`: Original Revision
- `owner`: Owner
- `owner.image`: Image
- `owner.last_seen_on`: Last Seen (datetime)
- `owner.link`: Link (url)
- `owner.org_id`: Organization ID
- `owner.profile_id`: Profile ID (number)
- `owner.type`: Type
- `owner.space_id`: Space ID
- `owner.user_id`: User ID (number)
- `owner.avatar`: Avatar
- `owner.name`: Name
- `rights`: Rights
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `url_add`: Add URL (url)
- `url`: URL (url)
- `url_label`: URL Label
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)
- `mailbox`: Mailbox

### `podio_get_app_dependencies`

**Get App Dependencies.** Lists the apps a Podio app depends on, directly or indirectly, through its relationship fields, with the dependency graph between them. For the apps that reference this app, use Get App Inverse Dependencies. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].icon`: Icon
- `apps[].icon_id`: Icon ID (number)
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].item_name`: Item Name
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].name`: Name
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `dependencies`: Dependencies (an object whose keys vary)

### `podio_get_app_field`

**Get App Field.** Reads one field of a Podio app, with its type, external id and configuration (label, settings such as category options, required flag). Get App returns all fields at once; use this for a single field. The app id comes from List Apps or Get App, the field id or external id from the fields of Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app that has the field. |
| `fieldOrExternalId` | string | yes |  | Field ID or External ID. The numeric field id or the external id (such as "title") of the field, from the fields of Get App. |

Output fields:

- `config`: Configuration
- `config.default_value`: Default Value
- `config.delta`: Delta (number)
- `config.description`: Description
- `config.hidden`: Hidden (boolean)
- `config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `config.label`: Label
- `config.mapping`: Mapping
- `config.read_only`: Read Only (boolean)
- `config.required`: Required (boolean)
- `config.settings`: Settings
- `config.settings.size`: Size
- `config.settings.format`: Format
- `config.unique`: Unique (boolean)
- `config.visible`: Visible (boolean)
- `external_id`: External ID
- `field_id`: Field ID (number)
- `label`: Label
- `revision_from`: Revision From (number)
- `status`: Status
- `type`: Type

### `podio_get_app_inverse_dependencies`

**Get App Inverse Dependencies.** Lists every app, in all workspaces, with a relationship field that references the given Podio app, with the id of that field. Check it before deleting or changing an app; for the apps this app itself references, use Get App Dependencies. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the referenced app. |

Output fields:

- `dependent_apps`: Dependent Apps
- `dependent_apps[].app_id`: App ID (number)
- `dependent_apps[].field_id`: Field ID (number)

### `podio_get_app_on_space_by_url_label`

**Get App on Space by URL Label.** Reads one Podio app by its URL label (the segment after "apps/" in its link) within a known workspace, returning its configuration and fields. Without a space id use Get App by Labels. The space id comes from List Organizations or Get Space. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace that holds the app. |
| `urlLabel` | string | yes |  | URL Label. The URL label of the app, the segment after "apps/" in its Podio link. |

Output fields:

- `app_id`: App ID (number)
- `config`: Configuration
- `config.allow_attachments`: Allow Attachments (boolean)
- `config.allow_comments`: Allow Comments (boolean)
- `config.allow_create`: Allow Create (boolean)
- `config.allow_edit`: Allow Edit (boolean)
- `config.allow_tags`: Allow Tags (boolean)
- `config.app_item_id_padding`: App Item ID Padding (number)
- `config.app_item_id_prefix`: App Item ID Prefix
- `config.approved`: Approved (boolean)
- `config.calendar_color_category_field_id`: Calendar Color Category Field ID
- `config.default_view`: Default View
- `config.description`: Description
- `config.disable_notifications`: Disable Notifications (boolean)
- `config.external_id`: External ID
- `config.fivestar`: Five-Star Rating (boolean)
- `config.fivestar_label`: Five-Star Label
- `config.icon`: Icon
- `config.icon_id`: Icon ID (number)
- `config.item_name`: Item Name
- `config.name`: Name
- `config.rsvp`: RSVP (boolean)
- `config.rsvp_label`: RSVP Label
- `config.show_app_item_id`: Show App Item ID (boolean)
- `config.silent_creates`: Silent Creates (boolean)
- `config.silent_edits`: Silent Edits (boolean)
- `config.tasks`: Tasks
- `config.thumbs`: Thumbs Voting (boolean)
- `config.thumbs_label`: Thumbs Label
- `config.type`: Type
- `config.usage`: Usage
- `config.yesno`: Yes/No Voting (boolean)
- `config.yesno_label`: Yes/No Label
- `current_revision`: Current Revision (number)
- `default_view_id`: Default View ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `integration`: Integration
- `is_default`: Default (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `layouts`: Layouts
- `layouts.badge_v2`: Badge V2
- `layouts.badge_v2.default`: Default (boolean)
- `layouts.badge_v2.fields`: Fields
- `layouts.badge_v2.fields.header`: Header
- `layouts.badge_v2.fields.header.id`: ID (number)
- `layouts.badge_v2.fields.header.type`: Type
- `layouts.badge_v2.fields.content`: Content
- `layouts.badge_v2.fields.content.id`: ID (number)
- `layouts.badge_v2.fields.content.type`: Type
- `layouts.badge_v2.fields.details_1`: Details 1
- `layouts.badge_v2.fields.details_1.id`: ID (number)
- `layouts.badge_v2.fields.details_1.type`: Type
- `layouts.badge_v2.fields.details_2`: Details 2
- `layouts.badge_v2.fields.details_2.id`: ID (number)
- `layouts.badge_v2.fields.details_2.type`: Type
- `layouts.badge_v2.fields.details_3`: Details 3
- `layouts.badge_v2.fields.details_3.id`: ID
- `layouts.badge_v2.fields.details_3.type`: Type
- `layouts.badge_v2.fields.footer_1`: Footer 1
- `layouts.badge_v2.fields.footer_1.id`: ID
- `layouts.badge_v2.fields.footer_1.type`: Type
- `layouts.badge_v2.fields.footer_2`: Footer 2
- `layouts.badge_v2.fields.footer_2.id`: ID
- `layouts.badge_v2.fields.footer_2.type`: Type
- `layouts.badge_v2.fields.footer_3`: Footer 3
- `layouts.badge_v2.fields.footer_3.id`: ID
- `layouts.badge_v2.fields.footer_3.type`: Type
- `layouts.badge`: Badge
- `layouts.badge.default`: Default (boolean)
- `layouts.badge.fields`: Fields
- `layouts.badge.fields.header`: Header
- `layouts.badge.fields.header.id`: ID (number)
- `layouts.badge.fields.header.type`: Type
- `layouts.badge.fields.content`: Content
- `layouts.badge.fields.content.id`: ID (number)
- `layouts.badge.fields.content.type`: Type
- `layouts.badge.fields.details_1`: Details 1
- `layouts.badge.fields.details_1.id`: ID (number)
- `layouts.badge.fields.details_1.type`: Type
- `layouts.badge.fields.details_2`: Details 2
- `layouts.badge.fields.details_2.id`: ID (number)
- `layouts.badge.fields.details_2.type`: Type
- `layouts.badge.fields.details_3`: Details 3
- `layouts.badge.fields.details_3.id`: ID
- `layouts.badge.fields.details_3.type`: Type
- `layouts.badge.fields.footer_1`: Footer 1
- `layouts.badge.fields.footer_1.id`: ID
- `layouts.badge.fields.footer_1.type`: Type
- `layouts.badge.fields.footer_2`: Footer 2
- `layouts.badge.fields.footer_2.id`: ID
- `layouts.badge.fields.footer_2.type`: Type
- `layouts.badge.fields.footer_3`: Footer 3
- `layouts.badge.fields.footer_3.id`: ID
- `layouts.badge.fields.footer_3.type`: Type
- `layouts.relationship`: Relationship
- `layouts.relationship.default`: Default (boolean)
- `layouts.relationship.fields`: Fields
- `layouts.relationship.fields.header`: Header
- `layouts.relationship.fields.header.id`: ID (number)
- `layouts.relationship.fields.header.type`: Type
- `layouts.relationship.fields.details_1`: Details 1
- `layouts.relationship.fields.details_1.id`: ID (number)
- `layouts.relationship.fields.details_1.type`: Type
- `layouts.relationship.fields.details_2`: Details 2
- `layouts.relationship.fields.details_2.id`: ID (number)
- `layouts.relationship.fields.details_2.type`: Type
- `layouts.relationship.fields.details_3`: Details 3
- `layouts.relationship.fields.details_4`: Details 4
- `layouts.card`: Card
- `layouts.card.default`: Default (boolean)
- `layouts.card.fields`: Fields
- `layouts.card.fields.header`: Header
- `layouts.card.fields.header.id`: ID (number)
- `layouts.card.fields.header.type`: Type
- `layouts.card.fields.content`: Content
- `layouts.card.fields.content.id`: ID (number)
- `layouts.card.fields.content.type`: Type
- `layouts.card.fields.details_1`: Details 1
- `layouts.card.fields.details_1.id`: ID (number)
- `layouts.card.fields.details_1.type`: Type
- `layouts.card.fields.details_2`: Details 2
- `layouts.card.fields.details_2.id`: ID (number)
- `layouts.card.fields.details_2.type`: Type
- `layouts.card.fields.details_3`: Details 3
- `layouts.card.fields.details_3.id`: ID
- `layouts.card.fields.details_3.type`: Type
- `link`: Link (url)
- `link_add`: Add Link (url)
- `original`: Original
- `original_revision`: Original Revision
- `owner`: Owner
- `owner.image`: Image
- `owner.last_seen_on`: Last Seen (datetime)
- `owner.link`: Link (url)
- `owner.org_id`: Organization ID
- `owner.profile_id`: Profile ID (number)
- `owner.type`: Type
- `owner.space_id`: Space ID
- `owner.user_id`: User ID (number)
- `owner.avatar`: Avatar
- `owner.name`: Name
- `rights`: Rights
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `url_add`: Add URL (url)
- `url`: URL (url)
- `url_label`: URL Label
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)
- `mailbox`: Mailbox

### `podio_list_apps_in_space`

**List Apps in Space.** Lists all visible apps in one Podio workspace, in the custom navigator order or else by name, with their ids, status and basic configuration. Inactive apps are left out unless Include Inactive is "true". The space id comes from List Organizations or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace. |
| `includeInactive` | string | no |  | Include Inactive. "true" also returns deactivated apps. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.allow_create`: Allow Create (boolean)
- `apps[].config.allow_edit`: Allow Edit (boolean)
- `apps[].config.description`: Description
- `apps[].config.external_id`: External ID
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].config.usage`: Usage
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].original`: Original (number)
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_app_features`

**Get App Features.** Returns which features the given Podio apps include, out of widgets, tasks, filters, forms, integration and items, optionally adding those of their workspace. Use it to pick the features for Install App. The app ids come from List Apps or List Apps in Space. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appIds` | array | yes |  | App IDs. The ids of the apps to read the features of. |
| `includeSpace` | string | no |  | Include Space. "true" also includes the features of the workspace that holds the apps. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `features`: Features
- `count`: Count (number)

### `podio_get_icon_suggestions`

**Get Icon Suggestions.** Returns the ids of Podio app icons that match a search term, to pick an icon for Create App or Update App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Term. A word describing the icon, such as "calendar" or "money". |

Output fields:

- `icons`: Icons
- `count`: Count (number)

### `podio_get_space_app_dependencies`

**Get Space App Dependencies.** Lists the active apps in a Podio workspace and, for each, the apps it references one level deep. For the full dependency chain of one app, use Get App Dependencies. The space id comes from List Organizations or Get Space. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace. |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].icon`: Icon
- `apps[].icon_id`: Icon ID (number)
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].item_name`: Item Name
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].name`: Name
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `dependencies`: Dependencies (an object whose keys vary)

### `podio_get_top_apps`

**Get Top Apps.** Lists the Podio apps the connected user has interacted with the most, across all workspaces. To search apps by name use List Apps; within one organization use Get Top Apps for Organization. Podio returns 4 apps unless Limit is set. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of apps to return. Podio defaults to 4. |
| `excludeDemo` | string | no |  | Exclude Demo. "true" leaves out apps from the demo workspace. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.allow_create`: Allow Create (boolean)
- `apps[].config.allow_edit`: Allow Edit (boolean)
- `apps[].config.description`: Description
- `apps[].config.external_id`: External ID
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].config.usage`: Usage
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].rights`: Rights
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_top_apps_for_organization`

**Get Top Apps for Organization.** Lists the Podio apps the connected user has interacted with the most inside one organization. Across all organizations use Get Top Apps. The org id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization. |

Output fields:

- `apps`: Apps
- `apps[].app_id`: App ID (number)
- `apps[].config`: Configuration
- `apps[].config.allow_create`: Allow Create (boolean)
- `apps[].config.allow_edit`: Allow Edit (boolean)
- `apps[].config.description`: Description
- `apps[].config.external_id`: External ID
- `apps[].config.icon`: Icon
- `apps[].config.icon_id`: Icon ID (number)
- `apps[].config.item_name`: Item Name
- `apps[].config.name`: Name
- `apps[].config.type`: Type
- `apps[].config.usage`: Usage
- `apps[].current_revision`: Current Revision (number)
- `apps[].default_view_id`: Default View ID
- `apps[].is_default`: Default (boolean)
- `apps[].item_accounting_info`: Item Usage
- `apps[].item_accounting_info.org_id`: Organization ID (number)
- `apps[].item_accounting_info.limit`: Limit (number)
- `apps[].item_accounting_info.count`: Count (number)
- `apps[].item_accounting_info.percent`: Percent Used (number)
- `apps[].link`: Link (url)
- `apps[].link_add`: Add Link (url)
- `apps[].rights`: Rights
- `apps[].sharefile_vault_url`: ShareFile Vault URL
- `apps[].space_id`: Space ID (number)
- `apps[].status`: Status
- `apps[].task_accounting_info`: Task Usage
- `apps[].task_accounting_info.user_id`: User ID (number)
- `apps[].task_accounting_info.org_id`: Organization ID (number)
- `apps[].task_accounting_info.limit`: Limit (number)
- `apps[].task_accounting_info.count`: Count (number)
- `apps[].task_accounting_info.percent`: Percent Used (number)
- `apps[].url_add`: Add URL (url)
- `apps[].url`: URL (url)
- `apps[].url_label`: URL Label
- `apps[].workflow_accounting_info`: Workflow Usage
- `apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `apps[].workflow_accounting_info.limit`: Limit (number)
- `apps[].workflow_accounting_info.count`: Count (number)
- `apps[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_install_app`

**Install App.** Installs a copy of an existing Podio app into a workspace and returns the new app_id; each call creates another copy. Without Features, everything except the items is copied. The app id comes from List Apps or Get App, the space id from List Organizations or Get Space. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to copy. |
| `spaceId` | string | yes |  | Space ID. The id of the workspace to install the copy in. |
| `features` | array | no |  | Features. The features to copy, out of filters, widgets, integration, forms, items, flows and votings. Defaults to all except items. |

Output fields:

- `app_id`: App ID (number)

### `podio_update_app_field`

**Update App Field.** Changes the configuration of one field of a Podio app (label, description, position, settings, required); props left empty keep their current value, and the field type cannot change. Settings replace the whole settings object, so for a category field send every option, with the ids from Get App Field. The app id comes from List Apps or Get App, the field id from the fields of Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app that has the field. |
| `fieldId` | string | yes |  | Field ID. The id of the field, from the fields of Get App. |
| `label` | string | no |  | Label. The new label users see for the field. |
| `description` | string | no |  | Description. The new help text shown when creating and editing items. |
| `delta` | number | no |  | Position. The order of the field among the other fields, lowest first. |
| `settings` | JSON | no |  | Settings. The full type-specific settings as a JSON object, such as {"options": [{"id": 1, "text": "Open", "color": "DCEBD8"}], "multiple": false} for a category field. |
| `mapping` | string | no |  | Mapping. For meeting apps: "meeting_time", "meeting_participants", "meeting_agenda" or "meeting_location". |
| `required` | string | no |  | Required. "true" makes the field required when creating and editing items. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. "true" hides the field in create, view and edit mode. One of `"true"`, `"false"`. |

Output fields:

- `revision`: Revision (number)

### `podio_update_app_description`

**Update App Description.** Replaces the description of a Podio app and changes nothing else; to change several settings at once use Update App. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `description` | string | yes |  | Description. The new description of the app. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_update_app_order`

**Update App Order.** Sets the navigator order of the apps in a Podio workspace. Pass every app id of the workspace, in the new order; read them first with List Apps in Space. The space id comes from List Organizations or Get Space. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace. |
| `appIds` | array | yes |  | App IDs. All app ids of the workspace, in the order they should appear. |

### `podio_update_app_usage_instructions`

**Update App Usage Instructions.** Replaces the usage instructions of a Podio app (how members should use it) and changes nothing else; to change several settings at once use Update App. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `usage` | string | yes |  | Usage Instructions. The new usage instructions of the app. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_update_app`

**Update App.** Updates a Podio app in one call: config keys you set are merged into the current configuration, Fields adds new fields or changes existing ones, and Fields to Delete removes fields (with their values when delete_values is true). Fields not listed are kept. For one field use Create App Field, Update App Field or Delete App Field. The app id comes from List Apps, List Apps in Space or Get App. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to update. |
| `name` | string | no |  | Name. The new name of the app. |
| `itemName` | string | no |  | Item Name. The new name of one item in the app. |
| `description` | string | no |  | Description. The new description of the app. |
| `usage` | string | no |  | Usage. The new usage instructions of the app. |
| `icon` | string | no |  | Icon. The new icon, such as "141.png", from Get Icon Suggestions. |
| `externalId` | string | no |  | External ID. An id from an external system to store on the app. |
| `config` | JSON | no |  | Additional Config. Other app config keys to change as a JSON object, such as {"allow_edit": false, "fivestar": true, "fivestar_label": "Rating"}. The fields above override the same keys here. |
| `fields` | JSON | no |  | Fields. Fields to add or change as a JSON array. A new field is {"type": "text", "config": {"label": "Title"}}; an existing one is {"field_id": 123, "config": {"label": "New label"}} with the field id from Get App. |
| `fieldsToDelete` | JSON | no |  | Fields to Delete. Fields to delete as a JSON array, such as [{"field_id": 123, "delete_values": false}]. delete_values true also deletes the stored values for good. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `app_id`: App ID (number)
- `config`: Configuration
- `config.allow_attachments`: Allow Attachments (boolean)
- `config.allow_comments`: Allow Comments (boolean)
- `config.allow_create`: Allow Create (boolean)
- `config.allow_edit`: Allow Edit (boolean)
- `config.allow_tags`: Allow Tags (boolean)
- `config.app_item_id_padding`: App Item ID Padding (number)
- `config.app_item_id_prefix`: App Item ID Prefix
- `config.approved`: Approved (boolean)
- `config.calendar_color_category_field_id`: Calendar Color Category Field ID
- `config.default_view`: Default View
- `config.description`: Description
- `config.disable_notifications`: Disable Notifications (boolean)
- `config.external_id`: External ID
- `config.fivestar`: Five-Star Rating (boolean)
- `config.fivestar_label`: Five-Star Label
- `config.icon`: Icon
- `config.icon_id`: Icon ID (number)
- `config.item_name`: Item Name
- `config.name`: Name
- `config.rsvp`: RSVP (boolean)
- `config.rsvp_label`: RSVP Label
- `config.show_app_item_id`: Show App Item ID (boolean)
- `config.silent_creates`: Silent Creates (boolean)
- `config.silent_edits`: Silent Edits (boolean)
- `config.tasks`: Tasks
- `config.thumbs`: Thumbs Voting (boolean)
- `config.thumbs_label`: Thumbs Label
- `config.type`: Type
- `config.usage`: Usage
- `config.yesno`: Yes/No Voting (boolean)
- `config.yesno_label`: Yes/No Label
- `current_revision`: Current Revision (number)
- `default_view_id`: Default View ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.apps`: Apps
- `fields[].config.settings.apps[].app_id`: App ID (number)
- `fields[].config.settings.apps[].config`: Configuration
- `fields[].config.settings.apps[].config.icon`: Icon
- `fields[].config.settings.apps[].config.icon_id`: Icon ID (number)
- `fields[].config.settings.apps[].config.item_name`: Item Name
- `fields[].config.settings.apps[].config.name`: Name
- `fields[].config.settings.apps[].config.type`: Type
- `fields[].config.settings.apps[].current_revision`: Current Revision (number)
- `fields[].config.settings.apps[].default_view_id`: Default View ID
- `fields[].config.settings.apps[].icon`: Icon
- `fields[].config.settings.apps[].icon_id`: Icon ID (number)
- `fields[].config.settings.apps[].is_default`: Default (boolean)
- `fields[].config.settings.apps[].item_accounting_info`: Item Usage
- `fields[].config.settings.apps[].item_accounting_info.org_id`: Organization ID (number)
- `fields[].config.settings.apps[].item_accounting_info.limit`: Limit (number)
- `fields[].config.settings.apps[].item_accounting_info.count`: Count (number)
- `fields[].config.settings.apps[].item_accounting_info.percent`: Percent Used (number)
- `fields[].config.settings.apps[].item_name`: Item Name
- `fields[].config.settings.apps[].link`: Link (url)
- `fields[].config.settings.apps[].link_add`: Add Link (url)
- `fields[].config.settings.apps[].name`: Name
- `fields[].config.settings.apps[].rights`: Rights
- `fields[].config.settings.apps[].sharefile_vault_url`: ShareFile Vault URL
- `fields[].config.settings.apps[].space`: Space
- `fields[].config.settings.apps[].space.item_accounting_info`: Item Usage
- `fields[].config.settings.apps[].space.name`: Name
- `fields[].config.settings.apps[].space.org_id`: Organization ID (number)
- `fields[].config.settings.apps[].space.sharefile_vault_url`: ShareFile Vault URL
- `fields[].config.settings.apps[].space.space_id`: Space ID (number)
- `fields[].config.settings.apps[].space.task_accounting_info`: Task Usage
- `fields[].config.settings.apps[].space.type`: Type
- `fields[].config.settings.apps[].space.url`: URL (url)
- `fields[].config.settings.apps[].space.url_label`: URL Label
- `fields[].config.settings.apps[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `fields[].config.settings.apps[].space.workflow_accounting_info`: Workflow Usage
- `fields[].config.settings.apps[].space_id`: Space ID (number)
- `fields[].config.settings.apps[].status`: Status
- `fields[].config.settings.apps[].task_accounting_info`: Task Usage
- `fields[].config.settings.apps[].task_accounting_info.user_id`: User ID (number)
- `fields[].config.settings.apps[].task_accounting_info.org_id`: Organization ID (number)
- `fields[].config.settings.apps[].task_accounting_info.limit`: Limit (number)
- `fields[].config.settings.apps[].task_accounting_info.count`: Count (number)
- `fields[].config.settings.apps[].task_accounting_info.percent`: Percent Used (number)
- `fields[].config.settings.apps[].url_add`: Add URL (url)
- `fields[].config.settings.apps[].url`: URL (url)
- `fields[].config.settings.apps[].url_label`: URL Label
- `fields[].config.settings.apps[].workflow_accounting_info`: Workflow Usage
- `fields[].config.settings.apps[].workflow_accounting_info.org_id`: Organization ID (number)
- `fields[].config.settings.apps[].workflow_accounting_info.limit`: Limit (number)
- `fields[].config.settings.apps[].workflow_accounting_info.count`: Count (number)
- `fields[].config.settings.apps[].workflow_accounting_info.percent`: Percent Used (number)
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.referenceable_types`: Referenceable Types
- `fields[].config.settings.referenced_apps`: Referenced Apps
- `fields[].config.settings.referenced_apps[].app`: App
- `fields[].config.settings.referenced_apps[].app.app_id`: App ID (number)
- `fields[].config.settings.referenced_apps[].app.config`: Configuration
- `fields[].config.settings.referenced_apps[].app.current_revision`: Current Revision (number)
- `fields[].config.settings.referenced_apps[].app.default_view_id`: Default View ID
- `fields[].config.settings.referenced_apps[].app.icon`: Icon
- `fields[].config.settings.referenced_apps[].app.icon_id`: Icon ID (number)
- `fields[].config.settings.referenced_apps[].app.is_default`: Default (boolean)
- `fields[].config.settings.referenced_apps[].app.item_accounting_info`: Item Usage
- `fields[].config.settings.referenced_apps[].app.item_name`: Item Name
- `fields[].config.settings.referenced_apps[].app.link`: Link (url)
- `fields[].config.settings.referenced_apps[].app.link_add`: Add Link (url)
- `fields[].config.settings.referenced_apps[].app.name`: Name
- `fields[].config.settings.referenced_apps[].app.rights`: Rights
- `fields[].config.settings.referenced_apps[].app.sharefile_vault_url`: ShareFile Vault URL
- `fields[].config.settings.referenced_apps[].app.space`: Space
- `fields[].config.settings.referenced_apps[].app.space_id`: Space ID (number)
- `fields[].config.settings.referenced_apps[].app.status`: Status
- `fields[].config.settings.referenced_apps[].app.task_accounting_info`: Task Usage
- `fields[].config.settings.referenced_apps[].app.url_add`: Add URL (url)
- `fields[].config.settings.referenced_apps[].app.url`: URL (url)
- `fields[].config.settings.referenced_apps[].app.url_label`: URL Label
- `fields[].config.settings.referenced_apps[].app.workflow_accounting_info`: Workflow Usage
- `fields[].config.settings.referenced_apps[].app_id`: App ID (number)
- `fields[].config.settings.referenced_apps[].view`: View
- `fields[].config.settings.referenced_apps[].view_id`: View ID
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `integration`: Integration
- `is_default`: Default (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `layouts`: Layouts
- `layouts.badge_v2`: Badge V2
- `layouts.badge_v2.default`: Default (boolean)
- `layouts.badge_v2.fields`: Fields
- `layouts.badge_v2.fields.header`: Header
- `layouts.badge_v2.fields.header.id`: ID (number)
- `layouts.badge_v2.fields.header.type`: Type
- `layouts.badge_v2.fields.content`: Content
- `layouts.badge_v2.fields.content.id`: ID (number)
- `layouts.badge_v2.fields.content.type`: Type
- `layouts.badge_v2.fields.details_1`: Details 1
- `layouts.badge_v2.fields.details_1.id`: ID
- `layouts.badge_v2.fields.details_1.type`: Type
- `layouts.badge_v2.fields.details_2`: Details 2
- `layouts.badge_v2.fields.details_2.id`: ID
- `layouts.badge_v2.fields.details_2.type`: Type
- `layouts.badge_v2.fields.details_3`: Details 3
- `layouts.badge_v2.fields.details_3.id`: ID
- `layouts.badge_v2.fields.details_3.type`: Type
- `layouts.badge_v2.fields.footer_1`: Footer 1
- `layouts.badge_v2.fields.footer_1.id`: ID
- `layouts.badge_v2.fields.footer_1.type`: Type
- `layouts.badge_v2.fields.footer_2`: Footer 2
- `layouts.badge_v2.fields.footer_2.id`: ID
- `layouts.badge_v2.fields.footer_2.type`: Type
- `layouts.badge_v2.fields.footer_3`: Footer 3
- `layouts.badge_v2.fields.footer_3.id`: ID
- `layouts.badge_v2.fields.footer_3.type`: Type
- `layouts.badge`: Badge
- `layouts.badge.default`: Default (boolean)
- `layouts.badge.fields`: Fields
- `layouts.badge.fields.header`: Header
- `layouts.badge.fields.header.id`: ID (number)
- `layouts.badge.fields.header.type`: Type
- `layouts.badge.fields.content`: Content
- `layouts.badge.fields.content.id`: ID (number)
- `layouts.badge.fields.content.type`: Type
- `layouts.badge.fields.details_1`: Details 1
- `layouts.badge.fields.details_1.id`: ID
- `layouts.badge.fields.details_1.type`: Type
- `layouts.badge.fields.details_2`: Details 2
- `layouts.badge.fields.details_2.id`: ID
- `layouts.badge.fields.details_2.type`: Type
- `layouts.badge.fields.details_3`: Details 3
- `layouts.badge.fields.details_3.id`: ID
- `layouts.badge.fields.details_3.type`: Type
- `layouts.badge.fields.footer_1`: Footer 1
- `layouts.badge.fields.footer_1.id`: ID
- `layouts.badge.fields.footer_1.type`: Type
- `layouts.badge.fields.footer_2`: Footer 2
- `layouts.badge.fields.footer_2.id`: ID
- `layouts.badge.fields.footer_2.type`: Type
- `layouts.badge.fields.footer_3`: Footer 3
- `layouts.badge.fields.footer_3.id`: ID
- `layouts.badge.fields.footer_3.type`: Type
- `layouts.relationship`: Relationship
- `layouts.relationship.default`: Default (boolean)
- `layouts.relationship.fields`: Fields
- `layouts.relationship.fields.header`: Header
- `layouts.relationship.fields.header.id`: ID (number)
- `layouts.relationship.fields.header.type`: Type
- `layouts.relationship.fields.details_1`: Details 1
- `layouts.relationship.fields.details_1.id`: ID (number)
- `layouts.relationship.fields.details_1.type`: Type
- `layouts.relationship.fields.details_2`: Details 2
- `layouts.relationship.fields.details_2.id`: ID
- `layouts.relationship.fields.details_2.type`: Type
- `layouts.relationship.fields.details_3`: Details 3
- `layouts.relationship.fields.details_4`: Details 4
- `layouts.card`: Card
- `layouts.card.default`: Default (boolean)
- `layouts.card.fields`: Fields
- `layouts.card.fields.header`: Header
- `layouts.card.fields.header.id`: ID (number)
- `layouts.card.fields.header.type`: Type
- `layouts.card.fields.content`: Content
- `layouts.card.fields.content.id`: ID (number)
- `layouts.card.fields.content.type`: Type
- `layouts.card.fields.details_1`: Details 1
- `layouts.card.fields.details_1.id`: ID
- `layouts.card.fields.details_1.type`: Type
- `layouts.card.fields.details_2`: Details 2
- `layouts.card.fields.details_2.id`: ID
- `layouts.card.fields.details_2.type`: Type
- `layouts.card.fields.details_3`: Details 3
- `layouts.card.fields.details_3.id`: ID
- `layouts.card.fields.details_3.type`: Type
- `link`: Link (url)
- `link_add`: Add Link (url)
- `original`: Original
- `original_revision`: Original Revision
- `owner`: Owner
- `owner.image`: Image
- `owner.last_seen_on`: Last Seen (datetime)
- `owner.link`: Link (url)
- `owner.org_id`: Organization ID
- `owner.profile_id`: Profile ID (number)
- `owner.type`: Type
- `owner.space_id`: Space ID
- `owner.user_id`: User ID (number)
- `owner.avatar`: Avatar
- `owner.name`: Name
- `rights`: Rights
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `url_add`: Add URL (url)
- `url`: URL (url)
- `url_label`: URL Label
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)
- `mailbox`: Mailbox

### `podio_get_batch`

**Get Batch.** Reads one Podio batch (a background import or export job): its status ("created", "processing", "failed" or "completed") and the counts of completed, skipped and failed rows. Reads once and does not wait. The batch id comes from Import App Items, Get Batches or Get Running Batches. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `batchId` | string | yes |  | Batch ID. The id of the batch, from Import App Items or Get Batches. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.allow_create`: Allow Create (boolean)
- `app.config.allow_edit`: Allow Edit (boolean)
- `app.config.description`: Description
- `app.config.external_id`: External ID
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.config.usage`: Usage
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `batch_id`: Batch ID (number)
- `completed`: Completed (number)
- `created_on`: Created (datetime)
- `ended_on`: Ended (datetime)
- `failed`: Failed (number)
- `file`: File
- `name`: Name
- `plugin`: Plugin
- `ref`: Reference
- `ref.created_by`: Created By
- `ref.created_by.avatar`: Avatar
- `ref.created_by.avatar_id`: Avatar ID
- `ref.created_by.avatar_type`: Avatar Type
- `ref.created_by.image`: Image
- `ref.created_by.last_seen_on`: Last Seen (datetime)
- `ref.created_by.name`: Name
- `ref.created_by.id`: ID (number)
- `ref.created_by.type`: Type
- `ref.created_by.url`: URL (url)
- `ref.created_by.user_id`: User ID (number)
- `ref.created_on`: Created (datetime)
- `ref.created_via`: Created Via
- `ref.data`: Data
- `ref.data.app_id`: App ID (number)
- `ref.data.config`: Configuration
- `ref.data.config.icon`: Icon
- `ref.data.config.icon_id`: Icon ID (number)
- `ref.data.config.item_name`: Item Name
- `ref.data.config.name`: Name
- `ref.data.config.type`: Type
- `ref.data.current_revision`: Current Revision (number)
- `ref.data.default_view_id`: Default View ID
- `ref.data.icon`: Icon
- `ref.data.icon_id`: Icon ID (number)
- `ref.data.is_default`: Default (boolean)
- `ref.data.item_accounting_info`: Item Usage
- `ref.data.item_accounting_info.org_id`: Organization ID (number)
- `ref.data.item_accounting_info.limit`: Limit (number)
- `ref.data.item_accounting_info.count`: Count (number)
- `ref.data.item_accounting_info.percent`: Percent Used (number)
- `ref.data.item_name`: Item Name
- `ref.data.link`: Link (url)
- `ref.data.link_add`: Add Link (url)
- `ref.data.name`: Name
- `ref.data.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.space`: Space
- `ref.data.space.item_accounting_info`: Item Usage
- `ref.data.space.item_accounting_info.org_id`: Organization ID (number)
- `ref.data.space.item_accounting_info.limit`: Limit (number)
- `ref.data.space.item_accounting_info.count`: Count (number)
- `ref.data.space.item_accounting_info.percent`: Percent Used (number)
- `ref.data.space.name`: Name
- `ref.data.space.org_id`: Organization ID (number)
- `ref.data.space.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.space.space_id`: Space ID (number)
- `ref.data.space.task_accounting_info`: Task Usage
- `ref.data.space.task_accounting_info.user_id`: User ID (number)
- `ref.data.space.task_accounting_info.org_id`: Organization ID (number)
- `ref.data.space.task_accounting_info.limit`: Limit (number)
- `ref.data.space.task_accounting_info.count`: Count (number)
- `ref.data.space.task_accounting_info.percent`: Percent Used (number)
- `ref.data.space.type`: Type
- `ref.data.space.url`: URL (url)
- `ref.data.space.url_label`: URL Label
- `ref.data.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `ref.data.space.workflow_accounting_info`: Workflow Usage
- `ref.data.space.workflow_accounting_info.org_id`: Organization ID (number)
- `ref.data.space.workflow_accounting_info.limit`: Limit (number)
- `ref.data.space.workflow_accounting_info.count`: Count (number)
- `ref.data.space.workflow_accounting_info.percent`: Percent Used (number)
- `ref.data.space_id`: Space ID (number)
- `ref.data.status`: Status
- `ref.data.task_accounting_info`: Task Usage
- `ref.data.task_accounting_info.user_id`: User ID (number)
- `ref.data.task_accounting_info.org_id`: Organization ID (number)
- `ref.data.task_accounting_info.limit`: Limit (number)
- `ref.data.task_accounting_info.count`: Count (number)
- `ref.data.task_accounting_info.percent`: Percent Used (number)
- `ref.data.url_add`: Add URL (url)
- `ref.data.url`: URL (url)
- `ref.data.url_label`: URL Label
- `ref.data.workflow_accounting_info`: Workflow Usage
- `ref.data.workflow_accounting_info.org_id`: Organization ID (number)
- `ref.data.workflow_accounting_info.limit`: Limit (number)
- `ref.data.workflow_accounting_info.count`: Count (number)
- `ref.data.workflow_accounting_info.percent`: Percent Used (number)
- `ref.id`: ID (number)
- `ref.link`: Link (url)
- `ref.title`: Title
- `ref.type`: Type
- `ref.type_name`: Type Name
- `skipped`: Skipped (number)
- `space`: Space
- `space.item_accounting_info`: Item Usage
- `space.item_accounting_info.org_id`: Organization ID (number)
- `space.item_accounting_info.limit`: Limit (number)
- `space.item_accounting_info.count`: Count (number)
- `space.item_accounting_info.percent`: Percent Used (number)
- `space.name`: Name
- `space.org_id`: Organization ID (number)
- `space.sharefile_vault_url`: ShareFile Vault URL
- `space.space_id`: Space ID (number)
- `space.task_accounting_info`: Task Usage
- `space.task_accounting_info.user_id`: User ID (number)
- `space.task_accounting_info.org_id`: Organization ID (number)
- `space.task_accounting_info.limit`: Limit (number)
- `space.task_accounting_info.count`: Count (number)
- `space.task_accounting_info.percent`: Percent Used (number)
- `space.type`: Type
- `space.url`: URL (url)
- `space.url_label`: URL Label
- `space.v8_engine_updated`: V8 Engine Updated (boolean)
- `space.workflow_accounting_info`: Workflow Usage
- `space.workflow_accounting_info.org_id`: Organization ID (number)
- `space.workflow_accounting_info.limit`: Limit (number)
- `space.workflow_accounting_info.count`: Count (number)
- `space.workflow_accounting_info.percent`: Percent Used (number)
- `started_on`: Started (datetime)
- `status`: Status

### `podio_get_batches`

**Get Batches.** Lists the Podio batches (background import and export jobs) the connected user created, newest first, with status and progress. Use Get Running Batches for the jobs still running on one app or workspace. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `batches`: Batches
- `batches[].app`: App
- `batches[].app.app_id`: App ID (number)
- `batches[].app.config`: Configuration
- `batches[].app.config.allow_create`: Allow Create (boolean)
- `batches[].app.config.allow_edit`: Allow Edit (boolean)
- `batches[].app.config.description`: Description
- `batches[].app.config.external_id`: External ID
- `batches[].app.config.icon`: Icon
- `batches[].app.config.icon_id`: Icon ID (number)
- `batches[].app.config.item_name`: Item Name
- `batches[].app.config.name`: Name
- `batches[].app.config.type`: Type
- `batches[].app.config.usage`: Usage
- `batches[].app.current_revision`: Current Revision (number)
- `batches[].app.default_view_id`: Default View ID
- `batches[].app.is_default`: Default (boolean)
- `batches[].app.item_accounting_info`: Item Usage
- `batches[].app.item_accounting_info.org_id`: Organization ID (number)
- `batches[].app.item_accounting_info.limit`: Limit (number)
- `batches[].app.item_accounting_info.count`: Count (number)
- `batches[].app.item_accounting_info.percent`: Percent Used (number)
- `batches[].app.link`: Link (url)
- `batches[].app.link_add`: Add Link (url)
- `batches[].app.sharefile_vault_url`: ShareFile Vault URL
- `batches[].app.space_id`: Space ID (number)
- `batches[].app.status`: Status
- `batches[].app.task_accounting_info`: Task Usage
- `batches[].app.task_accounting_info.user_id`: User ID (number)
- `batches[].app.task_accounting_info.org_id`: Organization ID (number)
- `batches[].app.task_accounting_info.limit`: Limit (number)
- `batches[].app.task_accounting_info.count`: Count (number)
- `batches[].app.task_accounting_info.percent`: Percent Used (number)
- `batches[].app.url_add`: Add URL (url)
- `batches[].app.url`: URL (url)
- `batches[].app.url_label`: URL Label
- `batches[].app.workflow_accounting_info`: Workflow Usage
- `batches[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `batches[].app.workflow_accounting_info.limit`: Limit (number)
- `batches[].app.workflow_accounting_info.count`: Count (number)
- `batches[].app.workflow_accounting_info.percent`: Percent Used (number)
- `batches[].batch_id`: Batch ID (number)
- `batches[].completed`: Completed (number)
- `batches[].created_on`: Created (datetime)
- `batches[].ended_on`: Ended (datetime)
- `batches[].failed`: Failed (number)
- `batches[].file`: File
- `batches[].file.description`: Description
- `batches[].file.external_file_id`: External File ID
- `batches[].file.file_id`: File ID (number)
- `batches[].file.hosted_by`: Hosted By
- `batches[].file.hosted_by_humanized_name`: Hosted By Name
- `batches[].file.link`: Link (url)
- `batches[].file.link_target`: Link Target
- `batches[].file.mimetype`: MIME Type
- `batches[].file.name`: Name
- `batches[].file.perma_link`: Permalink
- `batches[].file.size`: Size (filesize)
- `batches[].file.thumbnail_link`: Thumbnail Link
- `batches[].file.uuid_link`: UUID Link
- `batches[].name`: Name
- `batches[].plugin`: Plugin
- `batches[].ref`: Reference
- `batches[].ref.created_by`: Created By
- `batches[].ref.created_by.avatar`: Avatar
- `batches[].ref.created_by.avatar_id`: Avatar ID
- `batches[].ref.created_by.avatar_type`: Avatar Type
- `batches[].ref.created_by.image`: Image
- `batches[].ref.created_by.last_seen_on`: Last Seen (datetime)
- `batches[].ref.created_by.name`: Name
- `batches[].ref.created_by.id`: ID (number)
- `batches[].ref.created_by.type`: Type
- `batches[].ref.created_by.url`: URL (url)
- `batches[].ref.created_by.user_id`: User ID (number)
- `batches[].ref.created_on`: Created (datetime)
- `batches[].ref.created_via`: Created Via
- `batches[].ref.data`: Data
- `batches[].ref.data.app_id`: App ID (number)
- `batches[].ref.data.config`: Configuration
- `batches[].ref.data.config.icon`: Icon
- `batches[].ref.data.config.icon_id`: Icon ID (number)
- `batches[].ref.data.config.item_name`: Item Name
- `batches[].ref.data.config.name`: Name
- `batches[].ref.data.config.type`: Type
- `batches[].ref.data.current_revision`: Current Revision (number)
- `batches[].ref.data.default_view_id`: Default View ID
- `batches[].ref.data.icon`: Icon
- `batches[].ref.data.icon_id`: Icon ID (number)
- `batches[].ref.data.is_default`: Default (boolean)
- `batches[].ref.data.item_accounting_info`: Item Usage
- `batches[].ref.data.item_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.item_accounting_info.limit`: Limit (number)
- `batches[].ref.data.item_accounting_info.count`: Count (number)
- `batches[].ref.data.item_accounting_info.percent`: Percent Used (number)
- `batches[].ref.data.item_name`: Item Name
- `batches[].ref.data.link`: Link (url)
- `batches[].ref.data.link_add`: Add Link (url)
- `batches[].ref.data.name`: Name
- `batches[].ref.data.sharefile_vault_url`: ShareFile Vault URL
- `batches[].ref.data.space`: Space
- `batches[].ref.data.space.item_accounting_info`: Item Usage
- `batches[].ref.data.space.item_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.space.item_accounting_info.limit`: Limit (number)
- `batches[].ref.data.space.item_accounting_info.count`: Count (number)
- `batches[].ref.data.space.item_accounting_info.percent`: Percent Used (number)
- `batches[].ref.data.space.name`: Name
- `batches[].ref.data.space.org_id`: Organization ID (number)
- `batches[].ref.data.space.sharefile_vault_url`: ShareFile Vault URL
- `batches[].ref.data.space.space_id`: Space ID (number)
- `batches[].ref.data.space.task_accounting_info`: Task Usage
- `batches[].ref.data.space.task_accounting_info.user_id`: User ID (number)
- `batches[].ref.data.space.task_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.space.task_accounting_info.limit`: Limit (number)
- `batches[].ref.data.space.task_accounting_info.count`: Count (number)
- `batches[].ref.data.space.task_accounting_info.percent`: Percent Used (number)
- `batches[].ref.data.space.type`: Type
- `batches[].ref.data.space.url`: URL (url)
- `batches[].ref.data.space.url_label`: URL Label
- `batches[].ref.data.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `batches[].ref.data.space.workflow_accounting_info`: Workflow Usage
- `batches[].ref.data.space.workflow_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.space.workflow_accounting_info.limit`: Limit (number)
- `batches[].ref.data.space.workflow_accounting_info.count`: Count (number)
- `batches[].ref.data.space.workflow_accounting_info.percent`: Percent Used (number)
- `batches[].ref.data.space_id`: Space ID (number)
- `batches[].ref.data.status`: Status
- `batches[].ref.data.task_accounting_info`: Task Usage
- `batches[].ref.data.task_accounting_info.user_id`: User ID (number)
- `batches[].ref.data.task_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.task_accounting_info.limit`: Limit (number)
- `batches[].ref.data.task_accounting_info.count`: Count (number)
- `batches[].ref.data.task_accounting_info.percent`: Percent Used (number)
- `batches[].ref.data.url_add`: Add URL (url)
- `batches[].ref.data.url`: URL (url)
- `batches[].ref.data.url_label`: URL Label
- `batches[].ref.data.workflow_accounting_info`: Workflow Usage
- `batches[].ref.data.workflow_accounting_info.org_id`: Organization ID (number)
- `batches[].ref.data.workflow_accounting_info.limit`: Limit (number)
- `batches[].ref.data.workflow_accounting_info.count`: Count (number)
- `batches[].ref.data.workflow_accounting_info.percent`: Percent Used (number)
- `batches[].ref.id`: ID (number)
- `batches[].ref.link`: Link (url)
- `batches[].ref.title`: Title
- `batches[].ref.type`: Type
- `batches[].ref.type_name`: Type Name
- `batches[].skipped`: Skipped (number)
- `batches[].space`: Space
- `batches[].space.item_accounting_info`: Item Usage
- `batches[].space.item_accounting_info.org_id`: Organization ID (number)
- `batches[].space.item_accounting_info.limit`: Limit (number)
- `batches[].space.item_accounting_info.count`: Count (number)
- `batches[].space.item_accounting_info.percent`: Percent Used (number)
- `batches[].space.name`: Name
- `batches[].space.org_id`: Organization ID (number)
- `batches[].space.sharefile_vault_url`: ShareFile Vault URL
- `batches[].space.space_id`: Space ID (number)
- `batches[].space.task_accounting_info`: Task Usage
- `batches[].space.task_accounting_info.user_id`: User ID (number)
- `batches[].space.task_accounting_info.org_id`: Organization ID (number)
- `batches[].space.task_accounting_info.limit`: Limit (number)
- `batches[].space.task_accounting_info.count`: Count (number)
- `batches[].space.task_accounting_info.percent`: Percent Used (number)
- `batches[].space.type`: Type
- `batches[].space.url`: URL (url)
- `batches[].space.url_label`: URL Label
- `batches[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `batches[].space.workflow_accounting_info`: Workflow Usage
- `batches[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `batches[].space.workflow_accounting_info.limit`: Limit (number)
- `batches[].space.workflow_accounting_info.count`: Count (number)
- `batches[].space.workflow_accounting_info.percent`: Percent Used (number)
- `batches[].started_on`: Started (datetime)
- `batches[].status`: Status
- `count`: Count (number)

### `podio_get_running_batches`

**Get Running Batches.** Lists the Podio batches of one kind still running on one app or workspace, for example an item import started by Import App Items. The app id comes from List Apps, the space id from List Org Spaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. "app" or "space". One of `"app"`, `"space"`. |
| `refId` | string | yes |  | Reference ID. The id of the app or workspace, from List Apps or List Org Spaces. |
| `plugin` | string | yes |  | Batch Kind. "app_import", "app_export", "app_content" (on an app) or "space_contact_import" (on a workspace). One of `"app_import"`, `"app_export"`, `"space_contact_import"`, `"app_content"`. |

Output fields:

- `batches`: Batches
- `count`: Count (number)

### `podio_filter_app_calendar`

**Filter App Calendar.** Lists the calendar entries (items with a date field, and optionally tasks) of one Podio app, keeping only the items that match a view or the given item filters. Use Get App Calendar when no item filter is needed. The app id comes from Get App or List Apps in Space; a view id comes from List Views. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app whose calendar to read. |
| `dateFrom` | string | no |  | Date From. First date to include, as YYYY-MM-DD. |
| `dateTo` | string | no |  | Date To. Last date to include, as YYYY-MM-DD. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |
| `tasks` | string | no |  | Include Tasks. "true" includes tasks, "false" leaves them out. Defaults to "true". One of `"true"`, `"false"`. |
| `viewId` | string | no |  | View ID. The id of a view whose filters to apply, "default" for the default view, or "0" for the last used view. |
| `filters` | JSON | no |  | Filters. Item filters, keyed by field id or filter key, in the same format as Filter Items, e.g. {"created_on": {"from": "2026-01-01"}}. |

Output fields:

- `events`: Events
- `events.events`: Events
- `events.events[].app`: App
- `events.events[].app.app_id`: App ID (number)
- `events.events[].app.config`: Configuration
- `events.events[].app.config.icon`: Icon
- `events.events[].app.config.icon_id`: Icon ID (number)
- `events.events[].app.config.item_name`: Item Name
- `events.events[].app.config.name`: Name
- `events.events[].app.config.type`: Type
- `events.events[].app.current_revision`: Current Revision (number)
- `events.events[].app.default_view_id`: Default View ID
- `events.events[].app.icon`: Icon
- `events.events[].app.icon_id`: Icon ID (number)
- `events.events[].app.is_default`: Default (boolean)
- `events.events[].app.item_accounting_info`: Item Usage
- `events.events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events.events[].app.item_accounting_info.limit`: Limit (number)
- `events.events[].app.item_accounting_info.count`: Count (number)
- `events.events[].app.item_accounting_info.percent`: Percent Used (number)
- `events.events[].app.item_name`: Item Name
- `events.events[].app.link`: Link (url)
- `events.events[].app.link_add`: Add Link (url)
- `events.events[].app.name`: Name
- `events.events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events.events[].app.space_id`: Space ID (number)
- `events.events[].app.status`: Status
- `events.events[].app.task_accounting_info`: Task Usage
- `events.events[].app.task_accounting_info.user_id`: User ID (number)
- `events.events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events.events[].app.task_accounting_info.limit`: Limit (number)
- `events.events[].app.task_accounting_info.count`: Count (number)
- `events.events[].app.task_accounting_info.percent`: Percent Used (number)
- `events.events[].app.url_add`: Add URL (url)
- `events.events[].app.url`: URL (url)
- `events.events[].app.url_label`: URL Label
- `events.events[].app.workflow_accounting_info`: Workflow Usage
- `events.events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events.events[].app.workflow_accounting_info.limit`: Limit (number)
- `events.events[].app.workflow_accounting_info.count`: Count (number)
- `events.events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events.events[].busy`: Busy (boolean)
- `events.events[].category_text`: Category Text
- `events.events[].color`: Color
- `events.events[].description`: Description
- `events.events[].forged`: Forged (boolean)
- `events.events[].link`: Link (url)
- `events.events[].location`: Location
- `events.events[].ref_id`: Reference ID (number)
- `events.events[].ref_type`: Reference Type
- `events.events[].source`: Source
- `events.events[].status`: Status
- `events.events[].title`: Title
- `events.events[].uid`: UID
- `events.events[].version`: Version (number)
- `events.events[].start`: Start (datetime)
- `events.events[].start_utc`: Start UTC (datetime)
- `events.events[].start_date`: Start Date (date)
- `events.events[].start_time`: Start Time
- `events.events[].end`: End (datetime)
- `events.events[].end_utc`: End UTC (datetime)
- `events.events[].end_date`: End Date (date)
- `events.events[].end_time`: End Time
- `events.filtered`: Filtered (number)
- `events.total`: Total (number)

### `podio_get_app_calendar`

**Get App Calendar.** Lists the calendar entries of one Podio app: its items that have a date field and, unless turned off, tasks related to the app. Use Filter App Calendar to keep only items matching a view or filters. The app id comes from Get App or List Apps in Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app whose calendar to read. |
| `dateFrom` | string | no |  | Date From. First date to include, as YYYY-MM-DD. |
| `dateTo` | string | no |  | Date To. Last date to include, as YYYY-MM-DD. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |
| `tasks` | string | no |  | Include Tasks. "true" includes tasks, "false" leaves them out. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `events`: Events
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].busy`: Busy (boolean)
- `events[].category_text`: Category Text
- `events[].color`: Color
- `events[].description`: Description
- `events[].forged`: Forged (boolean)
- `events[].link`: Link (url)
- `events[].location`: Location
- `events[].ref_id`: Reference ID (number)
- `events[].ref_type`: Reference Type
- `events[].source`: Source
- `events[].status`: Status
- `events[].title`: Title
- `events[].uid`: UID
- `events[].version`: Version (number)
- `events[].start`: Start (datetime)
- `events[].start_utc`: Start UTC (datetime)
- `events[].start_date`: Start Date (date)
- `events[].start_time`: Start Time
- `events[].end`: End (datetime)
- `events[].end_utc`: End UTC (datetime)
- `events[].end_date`: End Date (date)
- `events[].end_time`: End Time
- `count`: Count (number)

### `podio_get_calendar_summary`

**Get Calendar Summary.** Returns a short calendar overview for the connected user across all workspaces: the events of today and of the next six days, each group with its total and its first events. Use Get Global Calendar for a full list over a chosen date range. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of events to return in each group (today, upcoming). Defaults to 5. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |

Output fields:

- `today`: Today
- `today.events`: Events
- `today.total`: Total (number)
- `upcoming`: Upcoming
- `upcoming.events`: Events
- `upcoming.total`: Total (number)

### `podio_get_personal_calendar_summary`

**Get Personal Calendar Summary.** Returns a short calendar overview limited to personal tasks and personal workspaces of the connected user: the events of today and of the next six days, each group with its total and its first events. Use Get Calendar Summary for all workspaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of events to return in each group (today, upcoming). Defaults to 5. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |

Output fields:

- `today`: Today
- `today.events`: Events
- `today.total`: Total (number)
- `upcoming`: Upcoming
- `upcoming.events`: Events
- `upcoming.total`: Total (number)

### `podio_get_calendar_summary_for_space`

**Get Calendar Summary for Space.** Returns a short calendar overview of one Podio workspace for the connected user: the events of today and of the next six days, each group with its total and its first events. Use Get Space Calendar for a full list over a chosen date range. The space id comes from Get Space or List Org Spaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace. |
| `limit` | number | no |  | Limit. Maximum number of events to return in each group (today, upcoming). Defaults to 5. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |

Output fields:

- `today`: Today
- `today.events`: Events
- `today.total`: Total (number)
- `upcoming`: Upcoming
- `upcoming.events`: Events
- `upcoming.total`: Total (number)

### `podio_get_linked_account_calendar_export_by_reference`

**Get Linked Account Calendar Export by Reference.** Reads the export of one app or workspace calendar to a linked external calendar account: the target calendar, minimum priority and whether tasks are exported. Needs a calendar account linked to the connected Podio user; its id comes from Get Linked Accounts. Use Get Calendar Exports by Reference to see every export of the object. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked external calendar account, from Get Linked Accounts. |
| `refType` | string | yes |  | Reference Type. The type of the object: "app" or "space". One of `"app"`, `"space"`. |
| `refId` | string | yes |  | Reference ID. The id of the app or workspace. |

### `podio_get_calendar_exports_by_reference`

**Get Calendar Exports by Reference.** Lists every export of one app or workspace calendar to linked external calendar accounts, with the target calendar, minimum priority and whether tasks are exported. The app id comes from Get App, the space id from Get Space or List Org Spaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. The type of the object: "app" or "space". One of `"app"`, `"space"`. |
| `refId` | string | yes |  | Reference ID. The id of the app or workspace. |

Output fields:

- `exports`: Exports
- `count`: Count (number)

### `podio_get_global_calendar`

**Get Global Calendar.** Lists every dated item the connected user can access and every task assigned to them, across all workspaces, in a date range. Each event carries a uid, which Update Calendar Event takes. Use Get Space Calendar or Get App Calendar to limit it to one workspace or app. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dateFrom` | string | no |  | Date From. First date to include, as YYYY-MM-DD. |
| `dateTo` | string | no |  | Date To. Last date to include, as YYYY-MM-DD. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |
| `tasks` | string | no |  | Include Tasks. "true" includes tasks, "false" leaves them out. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `events`: Events
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].busy`: Busy (boolean)
- `events[].category_text`: Category Text
- `events[].color`: Color
- `events[].description`: Description
- `events[].forged`: Forged (boolean)
- `events[].link`: Link (url)
- `events[].location`: Location
- `events[].ref_id`: Reference ID (number)
- `events[].ref_type`: Reference Type
- `events[].source`: Source
- `events[].status`: Status
- `events[].title`: Title
- `events[].uid`: UID
- `events[].version`: Version (number)
- `events[].start`: Start (datetime)
- `events[].start_utc`: Start UTC (datetime)
- `events[].start_date`: Start Date (date)
- `events[].start_time`: Start Time
- `events[].end`: End (datetime)
- `events[].end_utc`: End UTC (datetime)
- `events[].end_date`: End Date (date)
- `events[].end_time`: End Time
- `count`: Count (number)

### `podio_get_linked_account_calendar_export`

**Get Linked Account Calendar Export.** Reads the export of the global Podio calendar of the connected user to one linked external calendar account: the target calendar, minimum priority and whether tasks are exported. Needs a calendar account linked to the connected Podio user; its id comes from Get Linked Accounts. Use Get Calendar Exports to list every global export. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked external calendar account, from Get Linked Accounts. |

### `podio_get_calendar_exports`

**Get Calendar Exports.** Lists every export of the global Podio calendar of the connected user to linked external calendar accounts, with the target calendar, minimum priority and whether tasks are exported. Use Get Calendar Exports by Reference for the exports of one app or workspace. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `exports`: Exports
- `count`: Count (number)

### `podio_get_item_field_calendar_as_ical`

**Get Item Field Calendar as iCal.** Returns the date in one date field of one Podio item as iCal (text/calendar) text, for adding it to another calendar tool. The item id comes from Filter Items or Get Item, and the date field id from Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item. |
| `fieldId` | string | yes |  | Field ID. The id of a date field of the item. |

Output fields:

- `ical`: iCalendar

### `podio_get_space_calendar`

**Get Space Calendar.** Lists the dated items and tasks the connected user can access in one Podio workspace, in a date range; tasks that belong to other workspaces or to no workspace are left out. The space id comes from Get Space or List Org Spaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace whose calendar to read. |
| `dateFrom` | string | no |  | Date From. First date to include, as YYYY-MM-DD. |
| `dateTo` | string | no |  | Date To. Last date to include, as YYYY-MM-DD. |
| `priority` | number | no |  | Minimum Priority. The minimum priority of the events to include. Defaults to 1. |
| `tasks` | string | no |  | Include Tasks. "true" includes tasks, "false" leaves them out. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `events`: Events
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].busy`: Busy (boolean)
- `events[].category_text`: Category Text
- `events[].color`: Color
- `events[].description`: Description
- `events[].forged`: Forged (boolean)
- `events[].link`: Link (url)
- `events[].location`: Location
- `events[].ref_id`: Reference ID (number)
- `events[].ref_type`: Reference Type
- `events[].source`: Source
- `events[].status`: Status
- `events[].title`: Title
- `events[].uid`: UID
- `events[].version`: Version (number)
- `events[].start`: Start (datetime)
- `events[].start_utc`: Start UTC (datetime)
- `events[].start_date`: Start Date (date)
- `events[].start_time`: Start Time
- `events[].end`: End (datetime)
- `events[].end_utc`: End UTC (datetime)
- `events[].end_date`: End Date (date)
- `events[].end_time`: End Time
- `count`: Count (number)

### `podio_get_task_calendar_as_ical`

**Get Task Calendar as iCal.** Returns the due date of one Podio task as iCal (text/calendar) text, for adding it to another calendar tool. The task id comes from List Tasks or Get Task. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |

Output fields:

- `ical`: iCalendar

### `podio_update_calendar_event`

**Update Calendar Event.** Reschedules one Podio calendar event (a dated item or a task) to a new start and, optionally, end. Dates and times are in the timezone of the connected user; leave the times empty for an all-day event. The event uid comes from Get Global Calendar. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `uid` | string | yes |  | Event UID. The uid of the event, from Get Global Calendar. |
| `startDate` | string | yes |  | Start Date. The new start date, as YYYY-MM-DD. |
| `startTime` | string | no |  | Start Time. The new start time, as HH:MM:SS. Leave empty for an all-day event. |
| `endDate` | string | no |  | End Date. The new end date, as YYYY-MM-DD. |
| `endTime` | string | no |  | End Time. The new end time, as HH:MM:SS. Leave empty for an all-day event. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `busy`: Busy (boolean)
- `category_text`: Category Text
- `color`: Color
- `description`: Description
- `forged`: Forged (boolean)
- `link`: Link (url)
- `location`: Location
- `ref_id`: Reference ID (number)
- `ref_type`: Reference Type
- `source`: Source
- `status`: Status
- `title`: Title
- `uid`: UID
- `version`: Version (number)
- `start`: Start (datetime)
- `start_utc`: Start UTC (datetime)
- `start_date`: Start Date (date)
- `start_time`: Start Time
- `end`: End (datetime)
- `end_utc`: End UTC (datetime)
- `end_date`: End Date (date)
- `end_time`: End Time

### `podio_create_comment`

**Create Comment.** Posts a comment on one Podio object, chosen by Object Type and Object ID (an item id from the item actions, a task id from List Tasks or Create Task, a status id from Create Status). Each call posts a new comment; use Update Comment to correct one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Object Type. The type of object to comment on, such as "item", "task" or "status". |
| `id` | string | yes |  | Object ID. The id of the object to comment on. |
| `value` | string | yes |  | Comment. The text of the comment. |
| `externalId` | string | no |  | External ID. An id for the comment from another system. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach as a link. |
| `alertInvite` | string | no |  | Invite Mentioned Users. "true" invites mentioned users who cannot see the object to the workspace. Defaults to "false". One of `"true"`, `"false"`. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `comment_id`: Comment ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `external_id`: External ID
- `files`: Files
- `granted_users`: Granted Users
- `invited_users`: Invited Users
- `is_liked`: Liked (boolean)
- `last_edit_on`: Last Edited (datetime)
- `like_count`: Like Count (number)
- `questions`: Questions
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rich_value`: Rich Text Value
- `rights`: Rights
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `value`: Value

### `podio_delete_comment`

**Delete Comment.** Permanently deletes one Podio comment; it cannot be restored. The comment id comes from List Comments or Create Comment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. The id of the comment to delete. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |

### `podio_get_comment`

**Get Comment.** Reads one Podio comment with its text, author, files, embed and the object it is on. The comment id comes from List Comments or Create Comment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. The id of the comment. |

Output fields:

- `comment_id`: Comment ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `external_id`: External ID
- `files`: Files
- `is_liked`: Liked (boolean)
- `last_edit_on`: Last Edited (datetime)
- `like_count`: Like Count (number)
- `questions`: Questions
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rich_value`: Rich Text Value
- `rights`: Rights
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `value`: Value

### `podio_get_comment_revisions`

**Get Comment Revisions.** Lists all revisions of one Podio comment, oldest first and including the current one, to see how it was edited. The comment id comes from List Comments or Create Comment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. The id of the comment. |

Output fields:

- `revisions`: Revisions
- `revisions[].created_on`: Created (datetime)
- `revisions[].embed`: Embed
- `revisions[].embed_file`: Embed File
- `revisions[].rich_value`: Rich Text Value
- `revisions[].value`: Value
- `count`: Count (number)

### `podio_list_comments`

**List Comments.** Lists the comments on one Podio object, oldest first, one page at a time with Limit and Offset. The object is chosen by Object Type and Object ID (an item id from the item actions, a task id from List Tasks, a status id from Create Status). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Object Type. The type of object, such as "item", "task" or "status". |
| `id` | string | yes |  | Object ID. The id of the object. |
| `limit` | number | no |  | Limit. Maximum number of comments to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `comments`: Comments
- `comments[].comment_id`: Comment ID (number)
- `comments[].created_by`: Created By
- `comments[].created_by.avatar`: Avatar
- `comments[].created_by.avatar_id`: Avatar ID
- `comments[].created_by.avatar_type`: Avatar Type
- `comments[].created_by.image`: Image
- `comments[].created_by.last_seen_on`: Last Seen (datetime)
- `comments[].created_by.name`: Name
- `comments[].created_by.id`: ID (number)
- `comments[].created_by.type`: Type
- `comments[].created_by.url`: URL (url)
- `comments[].created_by.user_id`: User ID (number)
- `comments[].created_on`: Created (datetime)
- `comments[].created_via`: Created Via
- `comments[].created_via.auth_client_id`: Auth Client ID (number)
- `comments[].created_via.display`: Display (boolean)
- `comments[].created_via.id`: ID (number)
- `comments[].created_via.name`: Name
- `comments[].created_via.url`: URL
- `comments[].embed`: Embed
- `comments[].embed_file`: Embed File
- `comments[].external_id`: External ID
- `comments[].files`: Files
- `comments[].is_liked`: Liked (boolean)
- `comments[].last_edit_on`: Last Edited (datetime)
- `comments[].like_count`: Like Count (number)
- `comments[].questions`: Questions
- `comments[].ref`: Reference
- `comments[].ref.type`: Type
- `comments[].ref.id`: ID (number)
- `comments[].rich_value`: Rich Text Value
- `comments[].rights`: Rights
- `comments[].user`: User
- `comments[].user.avatar`: Avatar
- `comments[].user.avatar_id`: Avatar ID
- `comments[].user.avatar_type`: Avatar Type
- `comments[].user.image`: Image
- `comments[].user.last_seen_on`: Last Seen (datetime)
- `comments[].user.name`: Name
- `comments[].user.id`: ID (number)
- `comments[].user.type`: Type
- `comments[].user.url`: URL (url)
- `comments[].user.user_id`: User ID (number)
- `comments[].value`: Value
- `count`: Count (number)

### `podio_update_comment`

**Update Comment.** Edits one Podio comment, meant for correcting its text; fields left unset keep their current value, including the attached files and link. Set at least one field. The comment id comes from List Comments or Create Comment. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. The id of the comment to edit. |
| `value` | string | no |  | Comment. The new text of the comment. |
| `externalId` | string | no |  | External ID. A new id for the comment from another system. |
| `fileIds` | array | no |  | File IDs. Ids of the files the comment should have, replacing the current ones, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach instead of the current one, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach as a link instead of the current one. |

### `podio_get_contacts_by_id`

**Get Contacts By ID.** Reads the full details of one or more Podio contacts (user or space) by profile id. Profile ids come from List Contacts, Get Space Contacts, or Get Organization Contacts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `profileIds` | array | yes |  | Profile IDs. The profile ids of the contacts, from List Contacts or Get Space Contacts. |
| `spaceId` | string | no |  | Space ID. When set, the role and removable flags are given in the context of this workspace. |

Output fields:

- `contacts`: Contacts
- `contacts[].external_id`: External ID
- `contacts[].image`: Image
- `contacts[].last_seen_on`: Last Seen (datetime)
- `contacts[].link`: Link (url)
- `contacts[].org_id`: Organization ID
- `contacts[].profile_id`: Profile ID (number)
- `contacts[].type`: Type
- `contacts[].rights`: Rights
- `contacts[].space_id`: Space ID
- `contacts[].user_id`: User ID (number)
- `contacts[].country`: Country
- `contacts[].mail`: Email
- `contacts[].name`: Name
- `count`: Count (number)

### `podio_get_contact_totals`

**Get Contact Totals.** Counts the Podio contacts of the connected user: the total of user contacts and the count per organization and per workspace. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `excludeSelf` | string | no |  | Exclude Self. "true" leaves the connected user out of the counts. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `user`: User
- `user.count`: Count (number)
- `user.orgs`: Organizations
- `user.orgs[].count`: Count (number)
- `user.orgs[].org`: Organization
- `user.orgs[].org.name`: Name
- `user.orgs[].org.org_id`: Organization ID (number)
- `user.orgs[].org.url`: URL (url)
- `user.orgs[].org.url_label`: URL Label
- `user.orgs[].spaces`: Spaces
- `user.orgs[].spaces[].count`: Count (number)
- `user.orgs[].spaces[].space`: Space
- `user.orgs[].spaces[].space.item_accounting_info`: Item Usage
- `user.orgs[].spaces[].space.item_accounting_info.org_id`: Organization ID (number)
- `user.orgs[].spaces[].space.item_accounting_info.limit`: Limit (number)
- `user.orgs[].spaces[].space.item_accounting_info.count`: Count (number)
- `user.orgs[].spaces[].space.item_accounting_info.percent`: Percent Used (number)
- `user.orgs[].spaces[].space.name`: Name
- `user.orgs[].spaces[].space.org_id`: Organization ID (number)
- `user.orgs[].spaces[].space.sharefile_vault_url`: ShareFile Vault URL
- `user.orgs[].spaces[].space.space_id`: Space ID (number)
- `user.orgs[].spaces[].space.task_accounting_info`: Task Usage
- `user.orgs[].spaces[].space.task_accounting_info.user_id`: User ID (number)
- `user.orgs[].spaces[].space.task_accounting_info.org_id`: Organization ID (number)
- `user.orgs[].spaces[].space.task_accounting_info.limit`: Limit (number)
- `user.orgs[].spaces[].space.task_accounting_info.count`: Count (number)
- `user.orgs[].spaces[].space.task_accounting_info.percent`: Percent Used (number)
- `user.orgs[].spaces[].space.type`: Type
- `user.orgs[].spaces[].space.url`: URL (url)
- `user.orgs[].spaces[].space.url_label`: URL Label
- `user.orgs[].spaces[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `user.orgs[].spaces[].space.workflow_accounting_info`: Workflow Usage
- `user.orgs[].spaces[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `user.orgs[].spaces[].space.workflow_accounting_info.limit`: Limit (number)
- `user.orgs[].spaces[].space.workflow_accounting_info.count`: Count (number)
- `user.orgs[].spaces[].space.workflow_accounting_info.percent`: Percent Used (number)

### `podio_list_contacts`

**List Contacts.** Lists or searches the Podio contacts of the connected user across all organizations, filtered by field values, type or external id. Use Get Space Contacts or Get Organization Contacts to scope the search to one workspace or organization. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldFilters` | JSON | no |  | Field Filters. Contact field values to match, keyed by field name, e.g. {"name": "ann"} or {"mail": "ann@example.com"}. Text fields match partially. |
| `contactType` | string | no |  | Contact Type. "user" for Podio users, "space" for space contacts, "user,space" for both. Defaults to "user". One of `"user"`, `"space"`, `"user,space"`. |
| `excludeSelf` | string | no |  | Exclude Self. "true" leaves the connected user out. Defaults to "true". One of `"true"`, `"false"`. |
| `externalId` | string | no |  | External ID. Only the contact with this external id. |
| `limit` | number | no |  | Limit. Maximum number of contacts to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `order` | string | no |  | Order. Sort order: "name" (default), an interaction order ("assign", "message", "reference", "alert", "overall") or a field name used in Field Filters. |
| `requiredFields` | string | no |  | Required Fields. Comma-separated field names the contacts must have, e.g. "mail" or "mail,phone". |
| `type` | string | no |  | Detail Level. "mini" (default) or "full" contact details. One of `"mini"`, `"full"`. |

Output fields:

- `contacts`: Contacts
- `contacts[].external_id`: External ID
- `contacts[].image`: Image
- `contacts[].last_seen_on`: Last Seen (datetime)
- `contacts[].link`: Link (url)
- `contacts[].org_id`: Organization ID
- `contacts[].profile_id`: Profile ID (number)
- `contacts[].type`: Type
- `contacts[].rights`: Rights
- `contacts[].space_id`: Space ID
- `contacts[].user_id`: User ID (number)
- `contacts[].app_store_about`: App Store About
- `contacts[].app_store_organization`: App Store Organization
- `contacts[].app_store_title`: App Store Title
- `contacts[].app_store_url`: App Store URL (url)
- `contacts[].mail`: Email
- `contacts[].name`: Name
- `contacts[].phone`: Phone
- `count`: Count (number)

### `podio_get_linked_account_contact`

**Get Linked Account Contact.** Reads one contact from an external account linked to Podio (such as Google), by the provider's contact id. Needs a linked account with the "contacts" capability; its id comes from Get Linked Accounts, and the external contact id from Get Linked Account Contacts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account, from Get Linked Accounts. |
| `externalContactId` | string | yes |  | External Contact ID. The provider's id of the contact, the external_id from Get Linked Account Contacts. |

Output fields:

- `external_id`: External ID
- `external_picture`: External Picture
- `name`: Name
- `mail`: Email

### `podio_get_linked_account_contacts`

**Get Linked Account Contacts.** Lists or searches by name the contacts of an external account linked to Podio (such as Google). Needs a linked account with the "contacts" capability; its id comes from Get Linked Accounts. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account, from Get Linked Accounts. |
| `name` | string | no |  | Name. Part of a name to search for. |
| `contactable` | string | no |  | Contactable Only. "true" returns only contacts that can be invited or assigned tasks. Defaults to "true". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of contacts to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `contacts`: Contacts
- `contacts[].external_id`: External ID
- `contacts[].external_picture`: External Picture
- `contacts[].name`: Name
- `contacts[].mail`: Email
- `count`: Count (number)

### `podio_get_organization_contacts`

**Get Organization Contacts.** Lists or searches the Podio contacts the connected user has in one organization, filtered by field values or type. The org id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `fieldFilters` | JSON | no |  | Field Filters. Contact field values to match, keyed by field name, e.g. {"name": "ann"} or {"mail": "ann@example.com"}. Text fields match partially. |
| `contactType` | string | no |  | Contact Type. "user" for Podio users, "space" for space contacts, "user,space" for both. Defaults to "user". One of `"user"`, `"space"`, `"user,space"`. |
| `excludeSelf` | string | no |  | Exclude Self. "true" leaves the connected user out. Defaults to "true". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of contacts to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `order` | string | no |  | Order. Sort order: "name" (default), an interaction order ("assign", "message", "reference", "alert", "overall") or a field name used in Field Filters. |
| `requiredFields` | string | no |  | Required Fields. Comma-separated field names the contacts must have, e.g. "mail" or "mail,phone". |
| `type` | string | no |  | Detail Level. "mini" (default) or "full" contact details. One of `"mini"`, `"full"`. |

Output fields:

- `contacts`: Contacts
- `contacts[].external_id`: External ID
- `contacts[].image`: Image
- `contacts[].last_seen_on`: Last Seen (datetime)
- `contacts[].link`: Link (url)
- `contacts[].org_id`: Organization ID
- `contacts[].profile_id`: Profile ID (number)
- `contacts[].type`: Type
- `contacts[].rights`: Rights
- `contacts[].space_id`: Space ID
- `contacts[].user_id`: User ID (number)
- `contacts[].app_store_about`: App Store About
- `contacts[].app_store_organization`: App Store Organization
- `contacts[].app_store_title`: App Store Title
- `contacts[].app_store_url`: App Store URL (url)
- `contacts[].mail`: Email
- `contacts[].name`: Name
- `contacts[].phone`: Phone
- `count`: Count (number)

### `podio_list_contact_skills`

**List Contact Skills.** Lists the skills set on the profiles of the connected user's contacts, most frequently used first, optionally matching a search text. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | no |  | Search Text. Only skills containing this text. |
| `limit` | number | no |  | Limit. Maximum number of skills to return. Defaults to 12. |

Output fields:

- `skills`: Skills
- `count`: Count (number)

### `podio_get_space_contacts`

**Get Space Contacts.** Lists or searches the Podio contacts on one workspace: its members (type "user") and its space contacts (type "space"), filtered by field values or type. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace, from List Org Spaces or Get Space. |
| `fieldFilters` | JSON | no |  | Field Filters. Contact field values to match, keyed by field name, e.g. {"name": "ann"} or {"mail": "ann@example.com"}. Text fields match partially. |
| `contactType` | string | no |  | Contact Type. "user" for Podio users, "space" for space contacts, "user,space" for both. Defaults to "user". One of `"user"`, `"space"`, `"user,space"`. |
| `excludeSelf` | string | no |  | Exclude Self. "true" leaves the connected user out. Defaults to "true". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of contacts to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `order` | string | no |  | Order. Sort order: "name" (default), an interaction order ("assign", "message", "reference", "alert", "overall") or a field name used in Field Filters. |
| `requiredFields` | string | no |  | Required Fields. Comma-separated field names the contacts must have, e.g. "mail" or "mail,phone". |
| `type` | string | no |  | Detail Level. "mini" (default) or "full" contact details. One of `"mini"`, `"full"`. |

Output fields:

- `contacts`: Contacts
- `count`: Count (number)

### `podio_get_user_contact`

**Get User Contact.** Reads the contact profile (name, mail, phone, title and the other profile fields) of one Podio user by user id, not profile id. The user id comes from List Space Memberships, Get Organization Members or Get User Status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user id (not the profile id), from List Space Memberships or Get User Status. |

Output fields:

- `external_id`: External ID
- `image`: Image
- `last_seen_on`: Last Seen (datetime)
- `link`: Link (url)
- `org_id`: Organization ID
- `profile_id`: Profile ID (number)
- `type`: Type
- `rights`: Rights
- `space_id`: Space ID
- `user_id`: User ID (number)
- `country`: Country
- `mail`: Email
- `name`: Name

### `podio_get_user_contact_field`

**Get User Contact Field.** Reads the values of one profile field (for example every mail address) of one Podio user. Use Get User Contact to read the whole profile. The user id comes from List Space Memberships or Get User Status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user id (not the profile id), from List Space Memberships or Get User Status. |
| `key` | string | yes |  | Field. The profile field to read. One of `"name"`, `"avatar"`, `"birthdate"`, `"organization"`, `"department"`, `"skype"`, `"about"`, `"address"`, `"zip"`, `"city"`, `"state"`, `"country"`, `"location"`, `"mail"`, `"phone"`, `"title"`, `"linkedin"`, `"twitter"`, `"url"`, `"skill"`. |

Output fields:

- `values`: Values
- `count`: Count (number)

### `podio_get_vcard`

**Get vCard.** Reads one Podio contact as vCard text, for import into an address book. Use Get Contacts By ID for the contact as structured data. The profile id comes from List Contacts or Get Space Contacts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `profileId` | string | yes |  | Profile ID. The profile id of the contact, from List Contacts or Get Space Contacts. |

Output fields:

- `vcard`: vCard

### `podio_add_conversation_participants`

**Add Conversation Participants.** Adds users to an existing Podio conversation so they can read and reply to it. The conversation id comes from Get Conversations, Search Conversations or Create Conversation; user ids come from List Space Members or Get Organization Members. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |
| `participants` | array | yes |  | Participant User IDs. The user ids of the people to add. |

Output fields:

- `[].action`: Action
- `[].created_by`: Created By
- `[].created_by.avatar`: Avatar
- `[].created_by.avatar_id`: Avatar ID
- `[].created_by.avatar_type`: Avatar Type
- `[].created_by.image`: Image
- `[].created_by.last_seen_on`: Last Seen (datetime)
- `[].created_by.name`: Name
- `[].created_by.id`: ID (number)
- `[].created_by.type`: Type
- `[].created_by.url`: URL (url)
- `[].created_by.user_id`: User ID (number)
- `[].created_on`: Created (datetime)
- `[].created_via`: Created Via
- `[].created_via.auth_client_id`: Auth Client ID (number)
- `[].created_via.display`: Display (boolean)
- `[].created_via.id`: ID (number)
- `[].created_via.name`: Name
- `[].created_via.url`: URL
- `[].data`: Data
- `[].data.image`: Image
- `[].data.last_seen_on`: Last Seen (datetime)
- `[].data.link`: Link (url)
- `[].data.org_id`: Organization ID
- `[].data.profile_id`: Profile ID (number)
- `[].data.type`: Type
- `[].data.space_id`: Space ID
- `[].data.user_id`: User ID (number)
- `[].data.avatar`: Avatar
- `[].data.name`: Name
- `[].event_id`: Event ID (number)

### `podio_create_conversation_on_object`

**Create Conversation On Object.** Starts a new private Podio conversation attached to an object, such as an item, task or status, with the given users. For a conversation not tied to an object use Create Conversation. User ids come from List Space Members or Get Organization Members, file ids from Upload File, embed ids from Create Embed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object to attach the conversation to, such as "item", "task" or "status". |
| `refId` | string | yes |  | Object ID. The id of the object, from Get Item, Get Task or Get Status. |
| `subject` | string | yes |  | Subject. The subject of the conversation. |
| `text` | string | yes |  | Message. The text of the first message. |
| `participants` | array | yes |  | Participant User IDs. The user ids of the people in the conversation, not including yourself. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach to the first message, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach to the first message. |

Output fields:

- `conversation_id`: Conversation ID (number)
- `message_id`: Message ID (number)
- `embed_id`: Embed ID
- `embed_file_id`: Embed File ID

### `podio_create_conversation`

**Create Conversation.** Starts a new private Podio conversation (a direct message thread) with the given users and posts its first message. To start a conversation attached to an item, task or status use Create Conversation On Object; to post in an existing one use Reply To Conversation. User ids come from List Space Members or Get Organization Members, file ids from Upload File, embed ids from Create Embed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. The subject of the conversation. |
| `text` | string | yes |  | Message. The text of the first message. |
| `participants` | array | yes |  | Participant User IDs. The user ids of the people in the conversation, not including yourself. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach to the first message, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach to the first message. |

Output fields:

- `conversation_id`: Conversation ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `excerpt`: Excerpt
- `last_event_on`: Last Event (datetime)
- `participants`: Participants
- `participants[].image`: Image
- `participants[].last_seen_on`: Last Seen (datetime)
- `participants[].link`: Link (url)
- `participants[].org_id`: Organization ID
- `participants[].profile_id`: Profile ID (number)
- `participants[].type`: Type
- `participants[].space_id`: Space ID
- `participants[].user_id`: User ID (number)
- `participants[].avatar`: Avatar
- `participants[].name`: Name
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `starred`: Starred (boolean)
- `subject`: Subject
- `type`: Type
- `unread`: Unread (boolean)
- `unread_count`: Unread Count (number)

### `podio_get_conversation`

**Get Conversation.** Reads one Podio conversation: its subject, the object it is attached to and its participants, without the messages (use Get Conversation Events for those). Only participants can read a conversation. The conversation id comes from Get Conversations, Search Conversations or Create Conversation. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

Output fields:

- `conversation_id`: Conversation ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `excerpt`: Excerpt
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `live`: Live
- `messages`: Messages
- `participants_full`: Participants Full
- `participants`: Participants
- `participants[].image`: Image
- `participants[].last_seen_on`: Last Seen (datetime)
- `participants[].link`: Link (url)
- `participants[].org_id`: Organization ID
- `participants[].profile_id`: Profile ID (number)
- `participants[].type`: Type
- `participants[].space_id`: Space ID
- `participants[].user_id`: User ID (number)
- `participants[].avatar`: Avatar
- `participants[].name`: Name
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `ref`: Reference
- `starred`: Starred (boolean)
- `subject`: Subject
- `type`: Type
- `unread`: Unread (boolean)
- `unread_count`: Unread Count (number)

### `podio_get_conversation_event`

**Get Conversation Event.** Reads one event of a Podio conversation, such as a message or a participant being added. The event id comes from Get Conversation Events or Reply To Conversation. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Event ID. The id of the conversation event, from Get Conversation Events or Reply To Conversation. |

Output fields:

- `action`: Action
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `data`: Data
- `data.image`: Image
- `data.last_seen_on`: Last Seen (datetime)
- `data.link`: Link (url)
- `data.org_id`: Organization ID
- `data.profile_id`: Profile ID (number)
- `data.type`: Type
- `data.space_id`: Space ID
- `data.user_id`: User ID (number)
- `data.avatar`: Avatar
- `data.name`: Name
- `event_id`: Event ID (number)

### `podio_get_conversation_events`

**Get Conversation Events.** Lists the events of one Podio conversation, newest first: its messages and changes such as participants being added. Use it to read what was said. The conversation id comes from Get Conversations, Search Conversations or Create Conversation. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |
| `limit` | number | no |  | Limit. Maximum number of events to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].action`: Action
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].created_via`: Created Via
- `events[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].created_via.display`: Display (boolean)
- `events[].created_via.id`: ID (number)
- `events[].created_via.name`: Name
- `events[].created_via.url`: URL
- `events[].data`: Data
- `events[].event_id`: Event ID (number)
- `count`: Count (number)

### `podio_get_conversations`

**Get Conversations.** Lists the connected user's Podio conversations, ordered by their latest event. To find conversations by text use Search Conversations; for only unread or starred ones use Get Flagged Conversations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of conversations to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `conversations`: Conversations
- `count`: Count (number)

### `podio_get_conversations_on_object`

**Get Conversations On Object.** Lists the Podio conversations attached to one object, such as an item, task or status, that the connected user takes part in. The object id comes from Get Item, Get Task or Get Status. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task" or "status". |
| `refId` | string | yes |  | Object ID. The id of the object, from Get Item, Get Task or Get Status. |

Output fields:

- `conversations`: Conversations
- `conversations[].conversation_id`: Conversation ID (number)
- `conversations[].created_by`: Created By
- `conversations[].created_by.avatar`: Avatar
- `conversations[].created_by.avatar_id`: Avatar ID
- `conversations[].created_by.avatar_type`: Avatar Type
- `conversations[].created_by.image`: Image
- `conversations[].created_by.last_seen_on`: Last Seen (datetime)
- `conversations[].created_by.name`: Name
- `conversations[].created_by.id`: ID (number)
- `conversations[].created_by.type`: Type
- `conversations[].created_by.url`: URL (url)
- `conversations[].created_by.user_id`: User ID (number)
- `conversations[].created_on`: Created (datetime)
- `conversations[].excerpt`: Excerpt
- `conversations[].last_event_on`: Last Event (datetime)
- `conversations[].link`: Link (url)
- `conversations[].live`: Live
- `conversations[].messages`: Messages
- `conversations[].participants_full`: Participants Full
- `conversations[].participants`: Participants
- `conversations[].participants[].image`: Image
- `conversations[].participants[].last_seen_on`: Last Seen (datetime)
- `conversations[].participants[].link`: Link (url)
- `conversations[].participants[].org_id`: Organization ID
- `conversations[].participants[].profile_id`: Profile ID (number)
- `conversations[].participants[].type`: Type
- `conversations[].participants[].space_id`: Space ID
- `conversations[].participants[].user_id`: User ID (number)
- `conversations[].participants[].avatar`: Avatar
- `conversations[].participants[].name`: Name
- `conversations[].presence`: Presence
- `conversations[].presence.user_id`: User ID (number)
- `conversations[].presence.signature`: Signature
- `conversations[].presence.ref_type`: Reference Type
- `conversations[].presence.ref_id`: Reference ID (number)
- `conversations[].push`: Push
- `conversations[].push.channel`: Channel
- `conversations[].push.timestamp`: Timestamp (number)
- `conversations[].push.signature`: Signature
- `conversations[].push.expires_in`: Expires In (Seconds) (duration)
- `conversations[].ref`: Reference
- `conversations[].subject`: Subject
- `conversations[].type`: Type
- `count`: Count (number)

### `podio_get_existing_direct_conversation`

**Get Existing Direct Conversation.** Reads the existing one-to-one Podio conversation between the connected user and another user, and fails with Not found when there is none (start one with Create Conversation). The user id comes from List Space Members or Get Organization Members. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user id of the other person, from List Space Members or Get Organization Members. |

Output fields:

- `conversation_id`: Conversation ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `excerpt`: Excerpt
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `live`: Live
- `messages`: Messages
- `participants_full`: Participants Full
- `participants`: Participants
- `participants[].image`: Image
- `participants[].last_seen_on`: Last Seen (datetime)
- `participants[].link`: Link (url)
- `participants[].org_id`: Organization ID
- `participants[].profile_id`: Profile ID (number)
- `participants[].type`: Type
- `participants[].space_id`: Space ID
- `participants[].user_id`: User ID (number)
- `participants[].avatar`: Avatar
- `participants[].name`: Name
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `ref`: Reference
- `starred`: Starred (boolean)
- `subject`: Subject
- `type`: Type
- `unread`: Unread (boolean)
- `unread_count`: Unread Count (number)

### `podio_get_flagged_conversation_counts`

**Get Flagged Conversation Counts.** Returns how many of the connected user's Podio conversations carry a flag: "unread" or "starred". To list those conversations use Get Flagged Conversations. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flag` | string | yes |  | Flag. "unread" or "starred". One of `"unread"`, `"starred"`. |

Output fields:

- `value`: Value (number)

### `podio_get_flagged_conversations`

**Get Flagged Conversations.** Lists the connected user's Podio conversations that carry a flag: "unread" or "starred", most recently active first. For all conversations use Get Conversations; for only the number use Get Flagged Conversation Counts. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flag` | string | yes |  | Flag. "unread" or "starred". One of `"unread"`, `"starred"`. |
| `limit` | number | no |  | Limit. Maximum number of conversations to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `conversations`: Conversations
- `count`: Count (number)

### `podio_leave_conversation`

**Leave Conversation.** Removes the connected user from a Podio conversation. Only another participant can add the user back, with Add Conversation Participants. The conversation id comes from Get Conversations, Search Conversations or Create Conversation. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

### `podio_mark_all_conversations_as_read`

**Mark All Conversations As Read.** Marks every Podio conversation of the connected user as read. To mark a single one use Mark Conversation As Read. Needs authentication.

Kind: write, safe to repeat.

No inputs.

### `podio_mark_conversation_as_read`

**Mark Conversation As Read.** Marks one Podio conversation as read for the connected user; Mark Conversation As Unread reverses it. The conversation id comes from Get Conversations, Get Flagged Conversations or Search Conversations. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

### `podio_mark_conversation_as_unread`

**Mark Conversation As Unread.** Marks one Podio conversation as unread for the connected user; Mark Conversation As Read reverses it. The conversation id comes from Get Conversations, Get Flagged Conversations or Search Conversations. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

### `podio_reply_to_conversation`

**Reply To Conversation.** Posts a message in an existing Podio conversation and returns the event it creates. The conversation id comes from Get Conversations, Search Conversations or Create Conversation; file ids come from Upload File and embed ids from Create Embed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |
| `text` | string | yes |  | Message. The text of the reply. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach to the reply, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach to the reply. |

Output fields:

- `action`: Action
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `data`: Data
- `data.created_on`: Created (datetime)
- `data.embed`: Embed
- `data.embed_file`: Embed File
- `data.files`: Files
- `data.message_id`: Message ID (number)
- `data.text`: Text
- `event_id`: Event ID (number)

### `podio_search_conversations`

**Search Conversations.** Finds the connected user's Podio conversations whose subject or messages match a text, most recently active first; with Search Participants set to "true" it matches participant names and emails instead. To list all conversations use Get Conversations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Search Text. The text to search for. |
| `searchParticipants` | string | no |  | Search Participants. "true" matches the text against participant names and emails instead of subjects and messages. Defaults to "false". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of conversations to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `conversations`: Conversations
- `count`: Count (number)

### `podio_star_conversation`

**Star Conversation.** Stars a Podio conversation for the connected user; starring an already starred conversation changes nothing. Unstar Conversation reverses it. The conversation id comes from Get Conversations or Search Conversations. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

### `podio_unstar_conversation`

**Unstar Conversation.** Removes the star from a Podio conversation for the connected user. Starred conversations are listed by Get Flagged Conversations with the flag "starred". Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | yes |  | Conversation ID. The id of the conversation, from Get Conversations, Search Conversations or Create Conversation. |

### `podio_export_object_email_contact`

**Export Object Email Contact.** Adds the Podio email-in address of a workspace, app, organization or item (the address that creates tasks, statuses, items or comments by email) as a contact in a linked external address book. Needs a linked account with the "addressbook" capability, from Get Linked Accounts. The id comes from List Org Spaces, List Apps, List Organizations or Filter Items, depending on the name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Contact Name. Which email address: "task" or "status" (Reference ID is a workspace), "item_user" or "item_app" (an app), "space" (an organization), "item_comment_user" or "item_comment_app" (an item). One of `"task"`, `"status"`, `"item_user"`, `"item_app"`, `"space"`, `"item_comment_user"`, `"item_comment_app"`. |
| `refId` | string | yes |  | Reference ID. The id of the workspace, app, organization or item the Contact Name belongs to. |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account to export to, from Get Linked Accounts; it must support the "addressbook" capability. |

### `podio_export_global_email_contact_to_linked_account`

**Export Global Email Contact to Linked Account.** Adds the connected user's personal Podio task email-in address (the address that creates tasks by email) as a contact in a linked external address book. Needs a linked account with the "addressbook" capability, from Get Linked Accounts. Use Export Object Email Contact for the address of a workspace, app or item. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account to export to, from Get Linked Accounts; it must support the "addressbook" capability. |

### `podio_get_app_email_configuration`

**Get App Email Configuration.** Reads the email-to-item configuration of one Podio app: whether attachments are kept and which app field receives the subject, body, contact or sender of an incoming email. The app id comes from List Apps or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |

Output fields:

- `attachments`: Attachments (boolean)
- `field_options`: Field Options (an object whose keys vary)
- `mappings`: Mappings (an object whose keys vary)

### `podio_get_email_contact_for_reference`

**Get Email Contact for Reference.** Reads the Podio email-in address (name and mail) of a workspace, app, organization or item: sending an email there creates a task, status, item or comment. Use Get Email Contact for Reference as vCard for vCard text. The id comes from List Org Spaces, List Apps, List Organizations or Filter Items, depending on the name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Contact Name. Which email address: "task" or "status" (Reference ID is a workspace), "item_user" or "item_app" (an app), "space" (an organization), "item_comment_user" or "item_comment_app" (an item). One of `"task"`, `"status"`, `"item_user"`, `"item_app"`, `"space"`, `"item_comment_user"`, `"item_comment_app"`. |
| `refId` | string | yes |  | Reference ID. The id of the workspace, app, organization or item the Contact Name belongs to. |

Output fields:

- `name`: Name
- `mail`: Email (email)

### `podio_get_email_contact_for_reference_as_vcard`

**Get Email Contact for Reference as vCard.** Reads the Podio email-in address of a workspace, app, organization or item as vCard text, for import into an address book. Use Get Email Contact for Reference for structured data. The id comes from List Org Spaces, List Apps, List Organizations or Filter Items, depending on the name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Contact Name. Which email address: "task" or "status" (Reference ID is a workspace), "item_user" or "item_app" (an app), "space" (an organization), "item_comment_user" or "item_comment_app" (an item). One of `"task"`, `"status"`, `"item_user"`, `"item_app"`, `"space"`, `"item_comment_user"`, `"item_comment_app"`. |
| `refId` | string | yes |  | Reference ID. The id of the workspace, app, organization or item the Contact Name belongs to. |

Output fields:

- `vcard`: vCard

### `podio_get_global_email_contact`

**Get Global Email Contact.** Reads the connected user's personal Podio task email-in address (name and mail): sending an email there creates a task. Use Get Email Contact for Reference for the address of a workspace, app or item. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `name`: Name
- `mail`: Email (email)

### `podio_get_global_email_contact_as_vcard`

**Get Global Email Contact as vCard.** Reads the connected user's personal Podio task email-in address as vCard text, for import into an address book. Use Get Global Email Contact for structured data. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `vcard`: vCard

### `podio_get_email_groups`

**Get Email Groups.** Reads the connected user's email subscription settings: whether each group of Podio emails (digest, bulletin, reference, message, space, subscription) is on. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `bulletin`: Bulletin (boolean)
- `digest`: Digest (boolean)
- `meeting_update`: Meeting Update (boolean)
- `meeting_update_as_organizer`: Meeting Update As Organizer (boolean)
- `message`: Message (boolean)
- `push_notification`: Push Notification (boolean)
- `push_notification_browser`: Push Notification Browser (boolean)
- `push_notification_sound`: Push Notification Sound (boolean)
- `reference`: Reference (boolean)
- `reminder`: Reminder (boolean)
- `space`: Space (boolean)
- `subscription`: Subscription (boolean)
- `user`: User (boolean)

### `podio_update_app_email_configuration`

**Update App Email Configuration.** Changes the email-to-item configuration of one Podio app: whether attachments are kept and which app field receives the subject, body, contact or sender. A setting left unset keeps its current value; Field Mappings, when set, replaces all mappings. The app id comes from List Apps, the field ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |
| `attachments` | string | no |  | Keep Attachments. "true" adds email attachments to the item. One of `"true"`, `"false"`. |
| `mappings` | JSON | no |  | Field Mappings. The full mapping of app field id to email part, each "subject", "body", "contact" or "sender", e.g. {"123456": "subject", "123457": "body"}. Replaces all current mappings. |

### `podio_update_email_groups`

**Update Email Groups.** Turns groups of Podio emails on or off for the connected user; a group left unset keeps its current setting. Get Email Groups reads the current settings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `digest` | string | no |  | Digest. "true" turns the digest email on, "false" off. One of `"true"`, `"false"`. |
| `bulletin` | string | no |  | Bulletin. "true" turns the bulletin email on, "false" off. One of `"true"`, `"false"`. |
| `reference` | string | no |  | Reference. "true" turns reference emails on, "false" off. One of `"true"`, `"false"`. |
| `message` | string | no |  | Message. "true" turns message emails on, "false" off. One of `"true"`, `"false"`. |
| `space` | string | no |  | Space. "true" turns workspace emails on, "false" off. One of `"true"`, `"false"`. |
| `subscription` | string | no |  | Subscription. "true" turns subscription emails on, "false" off. One of `"true"`, `"false"`. |

### `podio_create_embed`

**Create Embed.** Creates a Podio embed from a URL: Podio fetches the page title, description, provider and thumbnail files and returns a new embed id. Use it before adding a link to a comment, status or an item's link field, which take the embed id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The absolute URL to fetch metadata for, including the protocol (https://). |
| `mode` | string | no |  | Mode. "immediate" fetches the metadata before returning; "delayed" lets Podio fetch it later. Defaults to "immediate". One of `"immediate"`, `"delayed"`. |

Output fields:

- `description`: Description
- `embed_height`: Embed Height
- `embed_html`: Embed HTML
- `embed_id`: Embed ID (number)
- `embed_width`: Embed Width
- `files`: Files
- `files[].description`: Description
- `files[].external_file_id`: External File ID
- `files[].file_id`: File ID (number)
- `files[].hosted_by`: Hosted By
- `files[].hosted_by_humanized_name`: Hosted By Name
- `files[].link`: Link (url)
- `files[].link_target`: Link Target
- `files[].mimetype`: MIME Type
- `files[].name`: Name
- `files[].perma_link`: Permalink
- `files[].size`: Size (filesize)
- `files[].thumbnail_link`: Thumbnail Link (image)
- `files[].uuid_link`: UUID Link
- `hostname`: Hostname
- `original_url`: Original URL (url)
- `resolved_url`: Resolved URL (url)
- `title`: Title
- `type`: Type
- `url`: URL (url)

### `podio_attach_file`

**Attach File.** Attaches an already uploaded Podio file to an item, task, status, comment or space. Upload the file first with Upload File (or Copy File to reuse one that is attached elsewhere); the file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Each call adds another attachment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the file to attach, from Upload File, Get Files, Get Files On App or Get Files On Space. |
| `refType` | string | yes |  | Attach To Type. The type of object to attach the file to. One of `"item"`, `"task"`, `"status"`, `"comment"`, `"space"`. |
| `refId` | string | yes |  | Attach To ID. The id of the item, task, status, comment or space to attach the file to. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_copy_file`

**Copy File.** Copies a Podio file and returns the new file id, ready to attach to another object with Attach File; the original stays where it is. The file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the file to copy, from Upload File, Get Files, Get Files On App or Get Files On Space. |

Output fields:

- `file_id`: File ID (number)

### `podio_delete_file`

**Delete File.** Permanently deletes a Podio file and removes it from every object it is attached to; this cannot be undone. The file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the file to delete, from Upload File, Get Files, Get Files On App or Get Files On Space. |

### `podio_get_file`

**Get File.** Reads one Podio file: its name, description, mimetype, size, download link and the file it replaces. The file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the file, from Upload File, Get Files, Get Files On App or Get Files On Space. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `external_file_id`: External File ID
- `file_id`: File ID (number)
- `hosted_by`: Hosted By
- `hosted_by_humanized_name`: Hosted By Name
- `is_liked`: Liked
- `like_count`: Like Count
- `link`: Link (url)
- `link_target`: Link Target
- `mimetype`: MIME Type
- `name`: Name
- `perma_link`: Permalink
- `presence`: Presence
- `push`: Push
- `replaces`: Replaces
- `rights`: Rights
- `size`: Size (filesize)
- `subscribed`: Subscribed
- `subscribed_count`: Subscribed Count
- `thumbnail_link`: Thumbnail Link
- `uuid_link`: UUID Link

### `podio_get_files`

**Get Files.** Lists Podio files across every workspace the user can see, filtered by attachment type, creator, date, file type or host. Use Get Files On App or Get Files On Space to stay inside one app or workspace. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachedTo` | string | no |  | Attached To. Only files attached to this type of object. One of `"item"`, `"status"`, `"task"`, `"space"`. |
| `createdBy` | string | no |  | Created By. Only files created by these entities, written as Podio auth references such as "user:123". |
| `createdOn` | string | no |  | Created On. Only files created in this date range, written as "from-to" dates such as "2024-01-01-2024-01-31". |
| `filetype` | string | no |  | File Type. Only files of this type. One of `"image"`, `"application"`, `"video"`, `"text"`, `"audio"`. |
| `hostedBy` | string | no |  | Hosted By. Only files hosted by this provider. One of `"podio"`, `"google"`, `"boxnet"`, `"dropbox"`, `"evernote"`, `"live"`, `"sharefile"`, `"sugarsync"`, `"yousendit"`. |
| `limit` | number | no |  | Limit. Maximum number of files to return. Defaults to 20. |
| `sortBy` | string | no |  | Sort By. The attribute to sort by. Defaults to "name". One of `"name"`, `"created_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `count`: Count (number)

### `podio_get_files_on_app`

**Get Files On App.** Lists the Podio files on the items of an app, including files on their comments, filtered by attachment type, creator, date, file type or host, paged with limit and offset. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `attachedTo` | string | no |  | Attached To. Only files attached to this type of object. One of `"item"`, `"status"`, `"task"`, `"space"`. |
| `createdBy` | string | no |  | Created By. Only files created by these entities, written as Podio auth references such as "user:123". |
| `createdOn` | string | no |  | Created On. Only files created in this date range, written as "from-to" dates such as "2024-01-01-2024-01-31". |
| `filetype` | string | no |  | File Type. Only files of this type. One of `"image"`, `"application"`, `"video"`, `"text"`, `"audio"`. |
| `hostedBy` | string | no |  | Hosted By. Only files hosted by this provider. One of `"podio"`, `"google"`, `"boxnet"`, `"dropbox"`, `"evernote"`, `"live"`, `"sharefile"`, `"sugarsync"`, `"yousendit"`. |
| `limit` | number | no |  | Limit. Maximum number of files to return. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `sortBy` | string | no |  | Sort By. The attribute to sort by. Defaults to "name". One of `"name"`, `"created_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `count`: Count (number)

### `podio_get_files_on_space`

**Get Files On Space.** Lists the Podio files on a workspace, filtered by attachment type, creator, date, file type or host, paged with limit and offset. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `attachedTo` | string | no |  | Attached To. Only files attached to this type of object. One of `"item"`, `"status"`, `"task"`, `"space"`. |
| `createdBy` | string | no |  | Created By. Only files created by these entities, written as Podio auth references such as "user:123". |
| `createdOn` | string | no |  | Created On. Only files created in this date range, written as "from-to" dates such as "2024-01-01-2024-01-31". |
| `filetype` | string | no |  | File Type. Only files of this type. One of `"image"`, `"application"`, `"video"`, `"text"`, `"audio"`. |
| `hostedBy` | string | no |  | Hosted By. Only files hosted by this provider. One of `"podio"`, `"google"`, `"boxnet"`, `"dropbox"`, `"evernote"`, `"live"`, `"sharefile"`, `"sugarsync"`, `"yousendit"`. |
| `limit` | number | no |  | Limit. Maximum number of files to return. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `sortBy` | string | no |  | Sort By. The attribute to sort by. Defaults to "name". One of `"name"`, `"created_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `count`: Count (number)

### `podio_get_latest_files_on_space`

**Get Latest Files On Space.** Lists the files on a Podio workspace, newest upload first, at most 50 per call. Use Get Files On Space to filter or sort differently. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `limit` | number | no |  | Limit. Maximum number of files to return, up to 50. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `files`: Files
- `count`: Count (number)

### `podio_get_linked_account_files`

**Get Linked Account Files.** Lists the files and folders in an external storage account (such as Dropbox or Google Drive) linked to Podio. Needs a linked account; its id comes from Get Linked Accounts. Pass an external file id to Upload Linked Account File to bring the file into Podio. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account, from Get Linked Accounts. |
| `externalFolderId` | string | no |  | External Folder ID. Only files under this folder, using the external_file_id of a folder from an earlier call. |
| `filetype` | string | no |  | File Type. Only files of this type. One of `"image"`, `"application"`, `"video"`, `"text"`, `"audio"`. |
| `name` | string | no |  | Name. Only files and folders matching this name. |
| `limit` | number | no |  | Limit. Maximum number of files to return. Defaults to 100. |
| `sortBy` | string | no |  | Sort By. The attribute to sort by. One of `"name"`, `"mimetype"`, `"created_on"`, `"updated_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `files`: Files
- `files[].created_on`: Created (datetime)
- `files[].edit_link`: Edit Link
- `files[].external_file_id`: External File ID
- `files[].link`: Link
- `files[].mimetype`: MIME Type
- `files[].name`: Name
- `files[].preview_link`: Preview Link
- `files[].shareable`: Shareable (boolean)
- `files[].updated_on`: Updated (datetime)
- `count`: Count (number)

### `podio_replace_file`

**Replace File.** Marks a newly uploaded Podio file as the new version of an older file, which it then replaces wherever the old one was attached. Upload the new file first with Upload File; only attachment files can be replaced. The old file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | New File ID. The id of the new file, from Upload File. |
| `oldFileId` | string | yes |  | Old File ID. The id of the file to replace, from Upload File, Get Files, Get Files On App or Get Files On Space. |

### `podio_update_file`

**Update File.** Sets the description of a Podio file; the description is the only thing this can change. The file id comes from Upload File, Get Files, Get Files On App or Get Files On Space. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the file, from Upload File, Get Files, Get Files On App or Get Files On Space. |
| `description` | string | yes |  | Description. The new description of the file. |

### `podio_upload_file`

**Upload File.** Uploads a file to Podio and returns its file id. The file is not attached to anything yet: pass the id to Attach File, to Replace File, or as a file id when creating an item, task, status or comment. Each call uploads another file. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The file to upload. Files are not supported; an action that needs one fails. |
| `fileName` | string | no |  | File Name. The name to store the file under, with its extension. Defaults to the name of the uploaded file. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `external_file_id`: External File ID
- `file_id`: File ID (number)
- `hosted_by`: Hosted By
- `hosted_by_humanized_name`: Hosted By Name
- `link`: Link (url)
- `link_target`: Link Target
- `mimetype`: MIME Type
- `name`: Name
- `perma_link`: Permalink
- `presence`: Presence
- `push`: Push
- `replaces`: Replaces
- `rights`: Rights
- `size`: Size (filesize)
- `thumbnail_link`: Thumbnail Link
- `uuid_link`: UUID Link

### `podio_upload_linked_account_file`

**Upload Linked Account File.** Creates a Podio file from a file in an external storage account (such as Dropbox or Google Drive) linked to Podio and returns its file id, ready for Attach File or Replace File. Needs a linked account; its id comes from Get Linked Accounts and the external file id from Get Linked Account Files. Each call creates another file. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `linkedAccountId` | string | yes |  | Linked Account ID. The id of the linked account, from Get Linked Accounts. |
| `externalFileId` | string | yes |  | External File ID. The external_file_id of the file, from Get Linked Account Files. |
| `preservePermissions` | string | no |  | Preserve Permissions. "true" keeps the current sharing permissions of the file in the external account. One of `"true"`, `"false"`. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `external_file_id`: External File ID
- `file_id`: File ID (number)
- `hosted_by`: Hosted By
- `hosted_by_humanized_name`: Hosted By Name
- `link`: Link (url)
- `link_target`: Link Target
- `mimetype`: MIME Type
- `name`: Name
- `perma_link`: Permalink
- `presence`: Presence
- `push`: Push
- `replaces`: Replaces
- `rights`: Rights
- `size`: Size
- `thumbnail_link`: Thumbnail Link
- `uuid_link`: UUID Link

### `podio_create_flow`

**Create Flow.** Creates a Podio flow on an app: when an item is created ("item.create") or one of the given fields is updated ("item.update"), Podio runs the listed effects. Field IDs are required for "item.update" and not allowed for "item.create". Find effect attribute ids with Get Flow Effect Attributes and usable variables with Get Flow Attributes; the app id comes from List Apps or Get App. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app the flow runs on, from List Apps or Get App. |
| `name` | string | yes |  | Name. The name of the flow. |
| `type` | string | yes |  | Type. What starts the flow: "item.create" when an item is created, "item.update" when one of the Field IDs is updated. One of `"item.create"`, `"item.update"`. |
| `fieldIds` | array | no |  | Field IDs. Only for Type "item.update": the ids of the app fields whose update starts the flow, from Get App. |
| `effects` | array | yes |  | Effects. The effects to run, each an object {"type": "<effect type>", "attributes": [{"attribute_id": "<attribute id>", "value": "<text or expression>"}]}. Attribute ids come from Get Flow Effect Attributes. |

Output fields:

- `config`: Configuration
- `config.field_ids`: Field IDs
- `effects`: Effects
- `effects[].attributes`: Attributes
- `effects[].attributes[].attribute_id`: Attribute ID
- `effects[].attributes[].label`: Label
- `effects[].attributes[].nullable`: Nullable (boolean)
- `effects[].attributes[].required`: Required (boolean)
- `effects[].attributes[].type`: Type
- `effects[].attributes[].value`: Value
- `effects[].attributes[].substitutions`: Substitutions
- `effects[].config`: Configuration
- `effects[].effect_id`: Effect ID (number)
- `effects[].type`: Type
- `execution_count`: Execution Count (number)
- `flow_id`: Flow ID (number)
- `name`: Name
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `type`: Type

### `podio_delete_flow`

**Delete Flow.** Permanently deletes a Podio flow and its effects; it cannot be restored. The flow id comes from List Flows. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flowId` | string | yes |  | Flow ID. The id of the flow, from List Flows. |

### `podio_get_flow_effect_attributes`

**Get Flow Effect Attributes.** Lists the attributes (id, type, label) that an effect type takes in a flow on an app, so Create Flow and Update Flow can fill them. Use Get Flow Attributes for the variables an attribute can use. The app id comes from List Apps or Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app the flow is on, from List Apps or Get App. |
| `effectType` | string | yes |  | Effect Type. The type of the effect, as used in a flow effect. |
| `effectConfig` | JSON | no |  | Effect Config. The configuration of the effect, if the effect type has one. |

Output fields:

- `attributes`: Attributes
- `attributes[].attribute_id`: Attribute ID
- `attributes[].label`: Label
- `attributes[].nullable`: Nullable (boolean)
- `attributes[].required`: Required (boolean)
- `attributes[].type`: Type
- `count`: Count (number)

### `podio_get_flow`

**Get Flow.** Reads one Podio flow: its name, type, cause config and effects with their effect ids, as needed by Update Flow. The flow id comes from List Flows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flowId` | string | yes |  | Flow ID. The id of the flow, from List Flows. |

Output fields:

- `config`: Configuration
- `config.field_ids`: Field IDs
- `effects`: Effects
- `effects[].attributes`: Attributes
- `effects[].attributes[].attribute_id`: Attribute ID
- `effects[].attributes[].label`: Label
- `effects[].attributes[].nullable`: Nullable (boolean)
- `effects[].attributes[].required`: Required (boolean)
- `effects[].attributes[].type`: Type
- `effects[].attributes[].value`: Value
- `effects[].attributes[].substitutions`: Substitutions
- `effects[].config`: Configuration
- `effects[].effect_id`: Effect ID (number)
- `effects[].type`: Type
- `execution_count`: Execution Count (number)
- `flow_id`: Flow ID (number)
- `name`: Name
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `type`: Type

### `podio_get_flow_context`

**Get Flow Context.** Reads the attributes (type and label, keyed by attribute id) that an existing Podio flow can use as variables in its effects. The flow id comes from List Flows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flowId` | string | yes |  | Flow ID. The id of the flow, from List Flows. |

Output fields:

- `attribute_id`: Attribute ID
- `field_id`: Field ID (number)
- `label`: Label
- `type`: Type

### `podio_list_flows`

**List Flows.** Lists every Podio flow on an app, with the flow ids that Get Flow, Update Flow and Delete Flow take. The app id comes from List Apps or Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |

Output fields:

- `flows`: Flows
- `flows[].config`: Configuration
- `flows[].config.field_ids`: Field IDs
- `flows[].effects`: Effects
- `flows[].effects[].attributes`: Attributes
- `flows[].effects[].attributes[].attribute_id`: Attribute ID
- `flows[].effects[].attributes[].label`: Label
- `flows[].effects[].attributes[].nullable`: Nullable (boolean)
- `flows[].effects[].attributes[].required`: Required (boolean)
- `flows[].effects[].attributes[].type`: Type
- `flows[].effects[].attributes[].value`: Value
- `flows[].effects[].attributes[].substitutions`: Substitutions
- `flows[].effects[].config`: Configuration
- `flows[].effects[].effect_id`: Effect ID (number)
- `flows[].effects[].type`: Type
- `flows[].execution_count`: Execution Count (number)
- `flows[].flow_id`: Flow ID (number)
- `flows[].name`: Name
- `flows[].ref`: Reference
- `flows[].ref.type`: Type
- `flows[].ref.id`: ID (number)
- `flows[].type`: Type
- `count`: Count (number)

### `podio_get_flow_attributes`

**Get Flow Attributes.** Lists the attributes (id, type, label, required, nullable) a flow on an app can use as variables for one effect attribute, given the cause and the effect, before Create Flow or Update Flow. Effect attribute ids come from Get Flow Effect Attributes; the app id from List Apps or Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app the flow is on, from List Apps or Get App. |
| `causeType` | string | yes |  | Cause Type. What starts the flow: "item.create" or "item.update". One of `"item.create"`, `"item.update"`. |
| `causeConfig` | JSON | no |  | Cause Config. The configuration of the cause, such as {"field_ids": [123]} for "item.update". |
| `effectType` | string | yes |  | Effect Type. The type of the effect. |
| `effectConfig` | JSON | no |  | Effect Config. The configuration of the effect, if the effect type has one. |
| `attributeId` | string | yes |  | Attribute ID. The id of the effect attribute to get variables for, from Get Flow Effect Attributes. |

Output fields:

- `attributes`: Attributes
- `attributes[].attribute_id`: Attribute ID
- `attributes[].label`: Label
- `attributes[].type`: Type
- `attributes[].field_id`: Field ID (number)
- `count`: Count (number)

### `podio_update_flow`

**Update Flow.** Updates a Podio flow: its name, the fields that start an "item.update" flow, and its effects; the flow type cannot change. Pass every effect the flow should keep, existing ones with their effect_id from Get Flow. The flow id comes from List Flows. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `flowId` | string | yes |  | Flow ID. The id of the flow, from List Flows. |
| `name` | string | yes |  | Name. The name of the flow. |
| `fieldIds` | array | no |  | Field IDs. Only for an "item.update" flow: the ids of the app fields whose update starts the flow, from Get App. Leave empty to keep them. |
| `effects` | array | yes |  | Effects. The effects, each an object {"effect_id": <id of an existing effect, omit for a new one>, "type": "<effect type>", "attributes": [{"attribute_id": "<attribute id>", "value": "<text or expression>"}]}. Attribute ids come from Get Flow Effect Attributes. |

Output fields:

- `config`: Configuration
- `config.field_ids`: Field IDs
- `effects`: Effects
- `effects[].attributes`: Attributes
- `effects[].attributes[].attribute_id`: Attribute ID
- `effects[].attributes[].label`: Label
- `effects[].attributes[].nullable`: Nullable (boolean)
- `effects[].attributes[].required`: Required (boolean)
- `effects[].attributes[].type`: Type
- `effects[].attributes[].value`: Value
- `effects[].attributes[].substitutions`: Substitutions
- `effects[].config`: Configuration
- `effects[].effect_id`: Effect ID (number)
- `effects[].type`: Type
- `execution_count`: Execution Count (number)
- `flow_id`: Flow ID (number)
- `name`: Name
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `type`: Type

### `podio_activate_form`

**Activate Form.** Enables a disabled Podio web form so people can create items in its app through it again. Only disabled forms can be activated; Deactivate Form is the reverse. The form id comes from List Forms or Create Form. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The id of the form, from List Forms or Create Form. |

### `podio_create_form`

**Create Form.** Creates a Podio web form on an app; each submission creates an item in that app. Returns the new form id for Get Form, Update Form and the other form actions. The app id comes from List Apps and the field ids from Get App. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app the form adds items to, from List Apps or Get App. |
| `fieldIds` | array | yes |  | Field IDs. The ids of the app fields to show on the form, in order, from Get App. |
| `submitText` | string | no |  | Submit Button Text. The text of the submit button. Defaults to "Submit". |
| `successText` | string | no |  | Success Text. The text shown after a successful submission. Defaults to "Thank you". |
| `heading` | string | no |  | Heading. A heading shown when the form is not embedded. |
| `formDescription` | string | no |  | Description. An explanatory text shown when the form is not embedded. |
| `theme` | string | no |  | Theme. The name of a Podio form theme. Defaults to "default". |
| `css` | string | no |  | CSS. Inline CSS to include in the form. |
| `captcha` | string | no |  | Captcha. "true" requires a captcha on submission. Defaults to "false". One of `"true"`, `"false"`. |
| `attachments` | string | no |  | Allow Attachments. "true" lets people attach files to their submission. One of `"true"`, `"false"`. |
| `domains` | array | no |  | Domains. The domains the form may be embedded on, such as "example.com". Defaults to none. |

Output fields:

- `app_id`: App ID (number)
- `attachments`: Attachments (boolean)
- `domains`: Domains
- `field_ids`: Field IDs
- `fields`: Fields
- `fields[].field_id`: Field ID (number)
- `fields[].settings`: Settings
- `form_id`: Form ID (number)
- `settings`: Settings
- `settings.css`: CSS
- `settings.success_page`: Success Page
- `settings.theme`: Theme
- `settings.captcha`: Captcha (boolean)
- `settings.text`: Text
- `settings.text.heading`: Heading
- `settings.text.description`: Description
- `settings.text.success`: Success
- `settings.text.submit`: Submit
- `space_id`: Space ID (number)
- `status`: Status

### `podio_deactivate_form`

**Deactivate Form.** Disables a Podio web form: it stops creating items and shows a "form disabled" message instead. Reversible with Activate Form, so prefer it over Delete Form. The form id comes from List Forms or Create Form. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The id of the form, from List Forms or Create Form. |

### `podio_delete_form`

**Delete Form.** Permanently deletes a Podio web form; items it already created stay in the app. To only stop the form from accepting entries, use Deactivate Form, which can be undone. The form id comes from List Forms or Create Form. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The id of the form, from List Forms or Create Form. |

### `podio_get_form`

**Get Form.** Reads one Podio web form: its status (active or disabled), texts, theme, captcha, allowed domains, fields and whether attachments are allowed. The form id comes from List Forms or Create Form. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The id of the form, from List Forms or Create Form. |

Output fields:

- `app_id`: App ID (number)
- `attachments`: Attachments (boolean)
- `domains`: Domains
- `field_ids`: Field IDs
- `fields`: Fields
- `fields[].field_id`: Field ID (number)
- `fields[].settings`: Settings
- `form_id`: Form ID (number)
- `settings`: Settings
- `settings.css`: CSS
- `settings.success_page`: Success Page
- `settings.theme`: Theme
- `settings.captcha`: Captcha (boolean)
- `settings.text`: Text
- `settings.text.heading`: Heading
- `settings.text.description`: Description
- `settings.text.success`: Success
- `settings.text.submit`: Submit
- `space_id`: Space ID (number)
- `status`: Status

### `podio_list_forms`

**List Forms.** Lists the web forms of one Podio app with their settings, domains and fields; this is where form ids come from. The app id comes from List Apps or Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |

Output fields:

- `forms`: Forms
- `forms[].app_id`: App ID (number)
- `forms[].attachments`: Attachments (boolean)
- `forms[].domains`: Domains
- `forms[].field_ids`: Field IDs
- `forms[].fields`: Fields
- `forms[].fields[].field_id`: Field ID (number)
- `forms[].fields[].settings`: Settings
- `forms[].form_id`: Form ID (number)
- `forms[].settings`: Settings
- `forms[].settings.css`: CSS
- `forms[].settings.success_page`: Success Page
- `forms[].settings.theme`: Theme
- `forms[].settings.captcha`: Captcha (boolean)
- `forms[].settings.text`: Text
- `forms[].settings.text.heading`: Heading
- `forms[].settings.text.description`: Description
- `forms[].settings.text.success`: Success
- `forms[].settings.text.submit`: Submit
- `forms[].space_id`: Space ID (number)
- `forms[].status`: Status
- `count`: Count (number)

### `podio_update_form`

**Update Form.** Updates a Podio web form: only the inputs you set change, the rest is kept from the current form. A Field IDs list replaces the form fields, keeping the settings of fields already on it. The form id comes from List Forms or Create Form and field ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. The id of the form, from List Forms or Create Form. |
| `fieldIds` | array | no |  | Field IDs. The ids of the app fields to show on the form, in order, from Get App. Replaces the current fields. |
| `submitText` | string | no |  | Submit Button Text. The text of the submit button. |
| `successText` | string | no |  | Success Text. The text shown after a successful submission. |
| `heading` | string | no |  | Heading. A heading shown when the form is not embedded. |
| `formDescription` | string | no |  | Description. An explanatory text shown when the form is not embedded. |
| `theme` | string | no |  | Theme. The name of a Podio form theme. |
| `css` | string | no |  | CSS. Inline CSS to include in the form. |
| `captcha` | string | no |  | Captcha. "true" requires a captcha on submission. One of `"true"`, `"false"`. |
| `attachments` | string | no |  | Allow Attachments. "true" lets people attach files to their submission. One of `"true"`, `"false"`. |
| `domains` | array | no |  | Domains. The domains the form may be embedded on, such as "example.com". Replaces the current domains. |

### `podio_get_import_file_info`

**Get Import File Info.** Reads the row count and the columns (id and name) of an uploaded CSV or Excel file, the column ids that Import App Items, Import Space Contacts and Preview Import Row map to fields. The file id comes from Upload File. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the uploaded CSV or Excel file, from Upload File. |

Output fields:

- `row_count`: Row Count (number)
- `columns`: Columns
- `columns[].id`: ID
- `columns[].name`: Name

### `podio_preview_import_row`

**Preview Import Row.** Shows the field values and tags one row of an uploaded file would get when imported into a Podio app with the given mappings, without creating anything; use it to check mappings before Import App Items. The file id comes from Upload File, column ids and the row count from Get Import File Info. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the uploaded CSV or Excel file, from Upload File. |
| `row` | number | yes |  | Row. The row of the file to preview, below the row_count from Get Import File Info. |
| `appId` | string | yes |  | App ID. The id of the app to import into, from List Apps or Get App. |
| `mappings` | array | yes |  | Mappings. One object per app field: {"field_id": <app field id from Get App>, "unique": <true if the value identifies the item>, "value": <mapping>}. For most fields the mapping is {"column_id": <column id from Get Import File Info>}; date: {"start_column_id", "stop_column_id", "day_first"}; money: {"value_c… |
| `tagsColumnId` | string | no |  | Tags Column ID. The id of the column to read tags from, from Get Import File Info. |

Output fields:

- `tags`: Tags
- `app_item_id`: App Item ID
- `fields`: Fields
- `fields[].field_id`: Field ID (number)
- `fields[].type`: Type
- `fields[].external_id`: External ID
- `fields[].label`: Label
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].values`: Values
- `fields[].values[].value`: Value

### `podio_import_app_items`

**Import App Items.** Starts importing every row of an uploaded CSV or Excel file as items of one Podio app and returns the batch_id; poll Get Batch with it until the status is "completed" or "failed". Repeating it imports the rows again. Check the mappings first with Preview Import Row. The file id comes from Upload File, column ids from Get Import File Info. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fileId` | string | yes |  | File ID. The id of the uploaded CSV or Excel file, from Upload File. |
| `appId` | string | yes |  | App ID. The id of the app to import into, from List Apps or Get App. |
| `mappings` | array | yes |  | Mappings. One object per app field: {"field_id": <app field id from Get App>, "unique": <true if the value identifies the item>, "value": <mapping>}. For most fields the mapping is {"column_id": <column id from Get Import File Info>}; date: {"start_column_id", "stop_column_id", "day_first"}; money: {"value_c… |
| `tagsColumnId` | string | no |  | Tags Column ID. The id of the column to read tags from, from Get Import File Info. |
| `appItemIdColumnId` | string | no |  | App Item ID Column ID. The id of the column holding the app item id of each row, from Get Import File Info. |

Output fields:

- `batch_id`: Batch ID (number)

### `podio_create_item`

**Create Item.** Creates an item in a Podio app from a fields map keyed by field id or field external id. The app id comes from List Apps in Space and the field ids and external ids from Get App; file ids come from Upload File. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to add the item to, from List Apps in Space or Get App. |
| `fields` | JSON | yes |  | Fields. The field values keyed by field id or field external id, e.g. {"title": "Acme", "status": 2, "due-date": {"start": "2026-11-04"}}. A field takes a single value, a sub-value object or a list of either. |
| `externalId` | string | no |  | External ID. An id of the item in an external system, usable later with Get Item by External ID. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach, from Upload File. |
| `tags` | array | no |  | Tags. Tag texts to put on the item. |
| `remindDelta` | number | no |  | Reminder (Minutes Before). For meeting items: minutes before the due date to send a reminder. |
| `recurrence` | JSON | no |  | Recurrence. For meeting items: {"name": "weekly" \| "monthly" \| "yearly", "config": {"days": ["monday"]} or {"repeat_on": "day_of_week" \| "day_of_month"}, "step": 1, "until": "2026-12-31"}. |
| `linkedAccountId` | string | no |  | Linked Account ID. For meeting items: the linked account to host the meeting, from Get Linked Accounts. |
| `refItemId` | string | no |  | Reference Item ID. The id of an item the new item refers to. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID (number)
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].values[].value.id`: ID (number)
- `fields[].values[].value.status`: Status
- `fields[].values[].value.text`: Text
- `fields[].values[].value.color`: Color
- `fields[].values[].start`: Start (datetime)
- `fields[].values[].start_date`: Start Date (date)
- `fields[].values[].start_time`: Start Time
- `fields[].values[].start_utc`: Start UTC (datetime)
- `fields[].values[].start_date_utc`: Start Date UTC (date)
- `fields[].values[].start_time_utc`: Start Time UTC
- `fields[].values[].end`: End (datetime)
- `fields[].values[].end_date`: End Date (date)
- `fields[].values[].end_time`: End Time
- `fields[].values[].end_utc`: End UTC (datetime)
- `fields[].values[].end_date_utc`: End Date UTC (date)
- `fields[].values[].end_time_utc`: End Time UTC
- `fields[].read_only`: Read Only (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed_count`: Subscribed Count (number)
- `title`: Title

### `podio_bulk_delete_items`

**Bulk Delete Items.** Permanently deletes items of one app, chosen by item ids, or else by a saved view and/or filters; deleted items cannot be restored. Returns the ids deleted so far and those still pending. Item ids come from Filter Items, view ids from List Views; the app id from List Apps in Space. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `itemIds` | array | no |  | Item IDs. Ids of the items to delete, from Filter Items. When set, View ID and Filters are ignored. |
| `viewId` | string | no |  | View ID. Deletes the items matching this saved view, from List Views. |
| `filters` | JSON | no |  | Filters. Deletes the items matching these filters, in the Filter Items format, e.g. {"status": [3]}. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `deleted`: Deleted
- `pending`: Pending

### `podio_calculate_items`

**Calculate Items.** Aggregates an app's items (sum, average, count, minimum or maximum) over a formula of number, money, duration, progress or calculation fields, optionally grouped by a field or a revision property and narrowed by filters. Every aggregation but count needs a formula. Field ids come from Get App; the app id from List Apps in Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `aggregation` | string | yes |  | Aggregation. How to aggregate the items. One of `"sum"`, `"average"`, `"count"`, `"minimum"`, `"maximum"`. |
| `formula` | JSON | no |  | Formula. Alternating variables and operators, starting and ending with a variable, e.g. [{"type": "field", "value": 123}, {"type": "operator", "value": "multiply"}, {"type": "number", "value": 2}]. Operators: plus, minus, multiply, divide. Required unless Aggregation is "count". |
| `groupings` | JSON | no |  | Groupings. e.g. [{"type": "field", "value": 456}] for an app, member, contact, date, state or question field, or [{"type": "revision", "value": "created_on", "sub_value": "month"}]; revision values: created_on, created_by, last_edit_on, last_edit_by, tags; date sub values: date, weekday, week, month, year. |
| `filters` | JSON | no |  | Filters. A list of filters, e.g. [{"key": "created_on", "values": {"from": "2026-01-01", "to": "2026-06-30"}}, {"key": 789, "values": [1, 2]}]. |
| `limit` | number | no |  | Limit. Maximum number of groups to return. Defaults to 15. |

Output fields:

- `total`: Total (number)

### `podio_clone_item`

**Clone Item.** Creates a new item in the same app with the same field values as the given item and returns its item id. To change values on the copy, read them with Get Item Clone and pass them to Create Item instead. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item to copy, from Filter Items or Get Item. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `item_id`: Item ID (number)

### `podio_delete_item`

**Delete Item.** Permanently deletes one item and removes it from all views; it cannot be restored. Use Bulk Delete Items for many items of one app. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item to delete, from Filter Items or Get Item. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_delete_item_reference`

**Delete Item Reference.** Removes the item's own reference (the "ref" set with Create Item's Reference Item ID), leaving the item and its field values in place. It does not touch app-reference field values; change those with Update Item. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |

### `podio_export_items`

**Export Items.** Starts a background export of an app's items, optionally narrowed by a saved view or filters, to an xlsx or xls file and returns a batch id; poll it with Get Batch until the file is ready. Use Get Items as Xlsx for up to 1000 items at once. The app id comes from List Apps in Space, view ids from List Views. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `exporter` | string | yes |  | Format. The file format. One of `"xlsx"`, `"xls"`. |
| `viewId` | string | no |  | View ID. The id of a saved view to apply, from List Views; "0" applies the last used view. |
| `filters` | JSON | no |  | Filters. Filters in the Filter Items format, e.g. {"status": [1, 2]}. |
| `sortBy` | string | no |  | Sort By. What to sort by when no view is given: a field id, or created_on, last_edit_on, title and the other Podio sort keys. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. One of `"true"`, `"false"`. |
| `splitEmailByType` | string | no |  | Split Emails by Type. "false" puts all email addresses of a field in one column. Defaults to "true". One of `"true"`, `"false"`. |
| `splitPhoneByType` | string | no |  | Split Phones by Type. "false" puts all phone numbers of a field in one column. Defaults to "true". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of items to export. Exports all matching items when unset. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `batch_id`: Batch ID (number)

### `podio_filter_items`

**Filter Items.** Lists one page of an app's items matching the filters, with total and filtered counts; page with offset. Filter keys are field ids or external ids and keys like created_on, created_by or tags. Use Filter Items by View for a saved view. The app id comes from List Apps in Space or Get App, field ids from Get App, and the optional space id from Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `filters` | JSON | no |  | Filters. Filters keyed by field id, field external id or a built-in key, e.g. {"status": [1, 2], "created_on": {"from": "2026-01-01", "to": "2026-06-30"}, "title": "acme"}. |
| `sortBy` | string | no |  | Sort By. What to sort by: a field id, or created_on, last_edit_on, title and the other sort keys of the Podio filter area. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 30, at most 500. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `remember` | string | no |  | Remember. "true" saves these filters as the connected user's last used view of the app. One of `"true"`, `"false"`. |
| `spaceId` | string | no |  | Space ID. The id of the workspace the app is in, from Get Space; filters the items from that space and app. |

Output fields:

- `filtered`: Filtered (number)
- `items`: Items
- `items[].app_item_id`: App Item ID (number)
- `items[].app_item_id_formatted`: App Item ID Formatted
- `items[].comment_count`: Comment Count (number)
- `items[].created_by`: Created By
- `items[].created_by.avatar`: Avatar
- `items[].created_by.avatar_id`: Avatar ID
- `items[].created_by.avatar_type`: Avatar Type
- `items[].created_by.image`: Image
- `items[].created_by.last_seen_on`: Last Seen (datetime)
- `items[].created_by.name`: Name
- `items[].created_by.id`: ID (number)
- `items[].created_by.type`: Type
- `items[].created_by.url`: URL (url)
- `items[].created_by.user_id`: User ID (number)
- `items[].created_on`: Created (datetime)
- `items[].created_via`: Created Via
- `items[].created_via.auth_client_id`: Auth Client ID (number)
- `items[].created_via.display`: Display (boolean)
- `items[].created_via.id`: ID (number)
- `items[].created_via.name`: Name
- `items[].created_via.url`: URL
- `items[].external_id`: External ID
- `items[].fields`: Fields
- `items[].fields[].config`: Configuration
- `items[].fields[].config.label`: Label
- `items[].fields[].config.mapping`: Mapping
- `items[].fields[].config.settings`: Settings
- `items[].fields[].config.settings.options`: Options
- `items[].fields[].config.settings.options[].id`: ID (number)
- `items[].fields[].config.settings.options[].status`: Status
- `items[].fields[].config.settings.options[].text`: Text
- `items[].fields[].config.settings.options[].color`: Color
- `items[].fields[].config.settings.multiple`: Multiple (boolean)
- `items[].fields[].config.settings.display`: Display
- `items[].fields[].config.settings.calendar`: Calendar (boolean)
- `items[].fields[].config.settings.end`: End
- `items[].fields[].config.settings.time`: Time
- `items[].fields[].config.settings.color`: Color
- `items[].fields[].config.settings.decimals`: Decimals
- `items[].fields[].config.settings.size`: Size
- `items[].fields[].config.settings.format`: Format
- `items[].fields[].external_id`: External ID
- `items[].fields[].field_id`: Field ID (number)
- `items[].fields[].label`: Label
- `items[].fields[].revision_from`: Revision From (number)
- `items[].fields[].type`: Type
- `items[].fields[].values`: Values
- `items[].fields[].values[].value`: Value
- `items[].fields[].values[].value.id`: ID (number)
- `items[].fields[].values[].value.status`: Status
- `items[].fields[].values[].value.text`: Text
- `items[].fields[].values[].value.color`: Color
- `items[].fields[].values[].start`: Start (datetime)
- `items[].fields[].values[].start_date`: Start Date (date)
- `items[].fields[].values[].start_time`: Start Time
- `items[].fields[].values[].start_utc`: Start UTC (datetime)
- `items[].fields[].values[].start_date_utc`: Start Date UTC (date)
- `items[].fields[].values[].start_time_utc`: Start Time UTC
- `items[].fields[].values[].end`: End (datetime)
- `items[].fields[].values[].end_date`: End Date (date)
- `items[].fields[].values[].end_time`: End Time
- `items[].fields[].values[].end_utc`: End UTC (datetime)
- `items[].fields[].values[].end_date_utc`: End Date UTC (date)
- `items[].fields[].values[].end_time_utc`: End Time UTC
- `items[].fields[].read_only`: Read Only (boolean)
- `items[].file_count`: File Count (number)
- `items[].item_id`: Item ID (number)
- `items[].last_event_on`: Last Event (datetime)
- `items[].link`: Link (url)
- `items[].priority`: Priority (number)
- `items[].ratings`: Ratings
- `items[].ratings.like`: Like
- `items[].ratings.like.average`: Average
- `items[].ratings.like.counts`: Counts (an object whose keys vary)
- `items[].ratings.like.counts.total`: Total (number)
- `items[].ratings.like.counts.users`: Users
- `items[].revision`: Revision (number)
- `items[].current_revision`: Current Revision
- `items[].current_revision.created_by`: Created By
- `items[].current_revision.created_by.avatar`: Avatar
- `items[].current_revision.created_by.avatar_id`: Avatar ID
- `items[].current_revision.created_by.avatar_type`: Avatar Type
- `items[].current_revision.created_by.image`: Image
- `items[].current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.created_by.name`: Name
- `items[].current_revision.created_by.id`: ID (number)
- `items[].current_revision.created_by.type`: Type
- `items[].current_revision.created_by.url`: URL (url)
- `items[].current_revision.created_by.user_id`: User ID (number)
- `items[].current_revision.created_on`: Created (datetime)
- `items[].current_revision.created_via`: Created Via
- `items[].current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].current_revision.created_via.display`: Display (boolean)
- `items[].current_revision.created_via.id`: ID (number)
- `items[].current_revision.created_via.name`: Name
- `items[].current_revision.created_via.url`: URL
- `items[].current_revision.item_revision_id`: Item Revision ID (number)
- `items[].current_revision.revision`: Revision (number)
- `items[].current_revision.type`: Type
- `items[].current_revision.user`: User
- `items[].current_revision.user.avatar`: Avatar
- `items[].current_revision.user.avatar_id`: Avatar ID
- `items[].current_revision.user.avatar_type`: Avatar Type
- `items[].current_revision.user.image`: Image
- `items[].current_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.user.name`: Name
- `items[].current_revision.user.id`: ID (number)
- `items[].current_revision.user.type`: Type
- `items[].current_revision.user.url`: URL (url)
- `items[].current_revision.user.user_id`: User ID (number)
- `items[].initial_revision`: Initial Revision
- `items[].initial_revision.created_by`: Created By
- `items[].initial_revision.created_by.avatar`: Avatar
- `items[].initial_revision.created_by.avatar_id`: Avatar ID
- `items[].initial_revision.created_by.avatar_type`: Avatar Type
- `items[].initial_revision.created_by.image`: Image
- `items[].initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.created_by.name`: Name
- `items[].initial_revision.created_by.id`: ID (number)
- `items[].initial_revision.created_by.type`: Type
- `items[].initial_revision.created_by.url`: URL (url)
- `items[].initial_revision.created_by.user_id`: User ID (number)
- `items[].initial_revision.created_on`: Created (datetime)
- `items[].initial_revision.created_via`: Created Via
- `items[].initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].initial_revision.created_via.display`: Display (boolean)
- `items[].initial_revision.created_via.id`: ID (number)
- `items[].initial_revision.created_via.name`: Name
- `items[].initial_revision.created_via.url`: URL
- `items[].initial_revision.item_revision_id`: Item Revision ID (number)
- `items[].initial_revision.revision`: Revision (number)
- `items[].initial_revision.type`: Type
- `items[].initial_revision.user`: User
- `items[].initial_revision.user.avatar`: Avatar
- `items[].initial_revision.user.avatar_id`: Avatar ID
- `items[].initial_revision.user.avatar_type`: Avatar Type
- `items[].initial_revision.user.image`: Image
- `items[].initial_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.user.name`: Name
- `items[].initial_revision.user.id`: ID (number)
- `items[].initial_revision.user.type`: Type
- `items[].initial_revision.user.url`: URL (url)
- `items[].initial_revision.user.user_id`: User ID (number)
- `items[].rights`: Rights
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `total`: Total (number)

### `podio_filter_items_by_view`

**Filter Items by View.** Lists one page of an app's items using the filters and sorting of a saved view, with total and filtered counts; page with offset. Use Filter Items for ad-hoc filters. The app id comes from List Apps in Space and the view id from List Views. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `viewId` | string | yes |  | View ID. The id of the saved view, from List Views or Get View. |
| `sortBy` | string | no |  | Sort By. Overrides the view's sort: a field id, or created_on, last_edit_on, title and the other Podio sort keys. |
| `sortDesc` | string | no |  | Sort Descending. Overrides the view's sort direction: "true" descending, "false" ascending. One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 30, at most 500. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `remember` | string | no |  | Remember. "true" saves this view as the connected user's last used view of the app. One of `"true"`, `"false"`. |

Output fields:

- `filtered`: Filtered (number)
- `items`: Items
- `items[].app_item_id`: App Item ID (number)
- `items[].app_item_id_formatted`: App Item ID Formatted
- `items[].comment_count`: Comment Count (number)
- `items[].created_by`: Created By
- `items[].created_by.avatar`: Avatar
- `items[].created_by.avatar_id`: Avatar ID
- `items[].created_by.avatar_type`: Avatar Type
- `items[].created_by.image`: Image
- `items[].created_by.last_seen_on`: Last Seen (datetime)
- `items[].created_by.name`: Name
- `items[].created_by.id`: ID (number)
- `items[].created_by.type`: Type
- `items[].created_by.url`: URL (url)
- `items[].created_by.user_id`: User ID (number)
- `items[].created_on`: Created (datetime)
- `items[].created_via`: Created Via
- `items[].created_via.auth_client_id`: Auth Client ID (number)
- `items[].created_via.display`: Display (boolean)
- `items[].created_via.id`: ID (number)
- `items[].created_via.name`: Name
- `items[].created_via.url`: URL
- `items[].external_id`: External ID
- `items[].fields`: Fields
- `items[].fields[].config`: Configuration
- `items[].fields[].config.label`: Label
- `items[].fields[].config.mapping`: Mapping
- `items[].fields[].config.settings`: Settings
- `items[].fields[].config.settings.options`: Options
- `items[].fields[].config.settings.options[].id`: ID (number)
- `items[].fields[].config.settings.options[].status`: Status
- `items[].fields[].config.settings.options[].text`: Text
- `items[].fields[].config.settings.options[].color`: Color
- `items[].fields[].config.settings.multiple`: Multiple (boolean)
- `items[].fields[].config.settings.display`: Display
- `items[].fields[].config.settings.calendar`: Calendar (boolean)
- `items[].fields[].config.settings.end`: End
- `items[].fields[].config.settings.time`: Time
- `items[].fields[].config.settings.color`: Color
- `items[].fields[].config.settings.decimals`: Decimals
- `items[].fields[].config.settings.size`: Size
- `items[].fields[].config.settings.format`: Format
- `items[].fields[].external_id`: External ID
- `items[].fields[].field_id`: Field ID (number)
- `items[].fields[].label`: Label
- `items[].fields[].revision_from`: Revision From (number)
- `items[].fields[].type`: Type
- `items[].fields[].values`: Values
- `items[].fields[].values[].value`: Value
- `items[].fields[].values[].value.id`: ID (number)
- `items[].fields[].values[].value.status`: Status
- `items[].fields[].values[].value.text`: Text
- `items[].fields[].values[].value.color`: Color
- `items[].fields[].values[].start`: Start (datetime)
- `items[].fields[].values[].start_date`: Start Date (date)
- `items[].fields[].values[].start_time`: Start Time
- `items[].fields[].values[].start_utc`: Start UTC (datetime)
- `items[].fields[].values[].start_date_utc`: Start Date UTC (date)
- `items[].fields[].values[].start_time_utc`: Start Time UTC
- `items[].fields[].values[].end`: End (datetime)
- `items[].fields[].values[].end_date`: End Date (date)
- `items[].fields[].values[].end_time`: End Time
- `items[].fields[].values[].end_utc`: End UTC (datetime)
- `items[].fields[].values[].end_date_utc`: End Date UTC (date)
- `items[].fields[].values[].end_time_utc`: End Time UTC
- `items[].fields[].read_only`: Read Only (boolean)
- `items[].file_count`: File Count (number)
- `items[].item_id`: Item ID (number)
- `items[].last_event_on`: Last Event (datetime)
- `items[].link`: Link (url)
- `items[].priority`: Priority (number)
- `items[].ratings`: Ratings
- `items[].ratings.like`: Like
- `items[].ratings.like.average`: Average
- `items[].ratings.like.counts`: Counts (an object whose keys vary)
- `items[].ratings.like.counts.total`: Total (number)
- `items[].ratings.like.counts.users`: Users
- `items[].revision`: Revision (number)
- `items[].current_revision`: Current Revision
- `items[].current_revision.created_by`: Created By
- `items[].current_revision.created_by.avatar`: Avatar
- `items[].current_revision.created_by.avatar_id`: Avatar ID
- `items[].current_revision.created_by.avatar_type`: Avatar Type
- `items[].current_revision.created_by.image`: Image
- `items[].current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.created_by.name`: Name
- `items[].current_revision.created_by.id`: ID (number)
- `items[].current_revision.created_by.type`: Type
- `items[].current_revision.created_by.url`: URL (url)
- `items[].current_revision.created_by.user_id`: User ID (number)
- `items[].current_revision.created_on`: Created (datetime)
- `items[].current_revision.created_via`: Created Via
- `items[].current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].current_revision.created_via.display`: Display (boolean)
- `items[].current_revision.created_via.id`: ID (number)
- `items[].current_revision.created_via.name`: Name
- `items[].current_revision.created_via.url`: URL
- `items[].current_revision.item_revision_id`: Item Revision ID (number)
- `items[].current_revision.revision`: Revision (number)
- `items[].current_revision.type`: Type
- `items[].current_revision.user`: User
- `items[].current_revision.user.avatar`: Avatar
- `items[].current_revision.user.avatar_id`: Avatar ID
- `items[].current_revision.user.avatar_type`: Avatar Type
- `items[].current_revision.user.image`: Image
- `items[].current_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].current_revision.user.name`: Name
- `items[].current_revision.user.id`: ID (number)
- `items[].current_revision.user.type`: Type
- `items[].current_revision.user.url`: URL (url)
- `items[].current_revision.user.user_id`: User ID (number)
- `items[].initial_revision`: Initial Revision
- `items[].initial_revision.created_by`: Created By
- `items[].initial_revision.created_by.avatar`: Avatar
- `items[].initial_revision.created_by.avatar_id`: Avatar ID
- `items[].initial_revision.created_by.avatar_type`: Avatar Type
- `items[].initial_revision.created_by.image`: Image
- `items[].initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.created_by.name`: Name
- `items[].initial_revision.created_by.id`: ID (number)
- `items[].initial_revision.created_by.type`: Type
- `items[].initial_revision.created_by.url`: URL (url)
- `items[].initial_revision.created_by.user_id`: User ID (number)
- `items[].initial_revision.created_on`: Created (datetime)
- `items[].initial_revision.created_via`: Created Via
- `items[].initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].initial_revision.created_via.display`: Display (boolean)
- `items[].initial_revision.created_via.id`: ID (number)
- `items[].initial_revision.created_via.name`: Name
- `items[].initial_revision.created_via.url`: URL
- `items[].initial_revision.item_revision_id`: Item Revision ID (number)
- `items[].initial_revision.revision`: Revision (number)
- `items[].initial_revision.type`: Type
- `items[].initial_revision.user`: User
- `items[].initial_revision.user.avatar`: Avatar
- `items[].initial_revision.user.avatar_id`: Avatar ID
- `items[].initial_revision.user.avatar_type`: Avatar Type
- `items[].initial_revision.user.image`: Image
- `items[].initial_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.user.name`: Name
- `items[].initial_revision.user.id`: ID (number)
- `items[].initial_revision.user.type`: Type
- `items[].initial_revision.user.url`: URL (url)
- `items[].initial_revision.user.user_id`: User ID (number)
- `items[].rights`: Rights
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `total`: Total (number)

### `podio_find_referenceable_items`

**Find Referenceable Items.** Searches the apps an app-reference field points to for items whose title contains the text (case-insensitive), returning item ids to set in that field with Create Item or Update Item. Use Get Top Values for Field for suggestions without text. The field id comes from Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. The id of the app-reference field, from Get App. |
| `text` | string | no |  | Text. Text to search item titles for; matched anywhere in the title, case-insensitive. |
| `notItemId` | string | no |  | Exclude Item IDs. Item ids to leave out of the results, comma-separated, e.g. the item being edited. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 13. |

Output fields:

- `items`: Items
- `items[].app`: App
- `items[].app.app_id`: App ID (number)
- `items[].app.config`: Configuration
- `items[].app.config.icon`: Icon
- `items[].app.config.icon_id`: Icon ID (number)
- `items[].app.config.item_name`: Item Name
- `items[].app.config.name`: Name
- `items[].app.config.type`: Type
- `items[].app.current_revision`: Current Revision (number)
- `items[].app.default_view_id`: Default View ID
- `items[].app.icon`: Icon
- `items[].app.icon_id`: Icon ID (number)
- `items[].app.is_default`: Default (boolean)
- `items[].app.item_accounting_info`: Item Usage
- `items[].app.item_accounting_info.org_id`: Organization ID (number)
- `items[].app.item_accounting_info.limit`: Limit (number)
- `items[].app.item_accounting_info.count`: Count (number)
- `items[].app.item_accounting_info.percent`: Percent Used (number)
- `items[].app.item_name`: Item Name
- `items[].app.link`: Link (url)
- `items[].app.link_add`: Add Link (url)
- `items[].app.name`: Name
- `items[].app.sharefile_vault_url`: ShareFile Vault URL
- `items[].app.space_id`: Space ID (number)
- `items[].app.status`: Status
- `items[].app.task_accounting_info`: Task Usage
- `items[].app.task_accounting_info.user_id`: User ID (number)
- `items[].app.task_accounting_info.org_id`: Organization ID (number)
- `items[].app.task_accounting_info.limit`: Limit (number)
- `items[].app.task_accounting_info.count`: Count (number)
- `items[].app.task_accounting_info.percent`: Percent Used (number)
- `items[].app.url_add`: Add URL (url)
- `items[].app.url`: URL (url)
- `items[].app.url_label`: URL Label
- `items[].app.workflow_accounting_info`: Workflow Usage
- `items[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `items[].app.workflow_accounting_info.limit`: Limit (number)
- `items[].app.workflow_accounting_info.count`: Count (number)
- `items[].app.workflow_accounting_info.percent`: Percent Used (number)
- `items[].app_item_id`: App Item ID (number)
- `items[].created_by`: Created By
- `items[].created_by.avatar`: Avatar
- `items[].created_by.avatar_id`: Avatar ID
- `items[].created_by.avatar_type`: Avatar Type
- `items[].created_by.image`: Image
- `items[].created_by.last_seen_on`: Last Seen (datetime)
- `items[].created_by.name`: Name
- `items[].created_by.id`: ID (number)
- `items[].created_by.type`: Type
- `items[].created_by.url`: URL (url)
- `items[].created_by.user_id`: User ID (number)
- `items[].created_on`: Created (datetime)
- `items[].created_via`: Created Via
- `items[].created_via.auth_client_id`: Auth Client ID (number)
- `items[].created_via.display`: Display (boolean)
- `items[].created_via.id`: ID (number)
- `items[].created_via.name`: Name
- `items[].created_via.url`: URL
- `items[].item_id`: Item ID (number)
- `items[].link`: Link (url)
- `items[].revision`: Revision (number)
- `items[].initial_revision`: Initial Revision
- `items[].initial_revision.created_by`: Created By
- `items[].initial_revision.created_by.avatar`: Avatar
- `items[].initial_revision.created_by.avatar_id`: Avatar ID
- `items[].initial_revision.created_by.avatar_type`: Avatar Type
- `items[].initial_revision.created_by.image`: Image
- `items[].initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.created_by.name`: Name
- `items[].initial_revision.created_by.id`: ID (number)
- `items[].initial_revision.created_by.type`: Type
- `items[].initial_revision.created_by.url`: URL (url)
- `items[].initial_revision.created_by.user_id`: User ID (number)
- `items[].initial_revision.created_on`: Created (datetime)
- `items[].initial_revision.created_via`: Created Via
- `items[].initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].initial_revision.created_via.display`: Display (boolean)
- `items[].initial_revision.created_via.id`: ID (number)
- `items[].initial_revision.created_via.name`: Name
- `items[].initial_revision.created_via.url`: URL
- `items[].initial_revision.item_revision_id`: Item Revision ID (number)
- `items[].initial_revision.revision`: Revision (number)
- `items[].initial_revision.type`: Type
- `items[].initial_revision.user`: User
- `items[].initial_revision.user.avatar`: Avatar
- `items[].initial_revision.user.avatar_id`: Avatar ID
- `items[].initial_revision.user.avatar_type`: Avatar Type
- `items[].initial_revision.user.image`: Image
- `items[].initial_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.user.name`: Name
- `items[].initial_revision.user.id`: ID (number)
- `items[].initial_revision.user.type`: Type
- `items[].initial_revision.user.url`: URL (url)
- `items[].initial_revision.user.user_id`: User ID (number)
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `count`: Count (number)

### `podio_get_app_values`

**Get App Values.** Lists the distinct values used across an app's items: creators, creation clients, tags, and the options or min/max of its state, member, app, contact, number, progress, calculation and question fields. Podio marks this endpoint deprecated. The app id comes from List Apps in Space or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |

Output fields:

- `fields`: Fields
- `fields[].field_id`: Field ID (number)
- `fields[].type`: Type
- `fields[].label`: Label
- `fields[].values`: Values
- `fields[].values.min`: Min (number)
- `fields[].values.max`: Max (number)
- `created_bys`: Created Bys
- `created_bys[].avatar`: Avatar
- `created_bys[].avatar_id`: Avatar ID
- `created_bys[].avatar_type`: Avatar Type
- `created_bys[].image`: Image
- `created_bys[].last_seen_on`: Last Seen (datetime)
- `created_bys[].name`: Name
- `created_bys[].id`: ID (number)
- `created_bys[].type`: Type
- `created_bys[].url`: URL (url)
- `created_bys[].user_id`: User ID (number)
- `created_vias`: Created Vias
- `created_vias[].auth_client_id`: Auth Client ID (number)
- `created_vias[].display`: Display (boolean)
- `created_vias[].id`: ID (number)
- `created_vias[].name`: Name
- `created_vias[].url`: URL
- `tags`: Tags

### `podio_get_field_ranges`

**Get Field Ranges.** Returns the minimum and maximum value of a number, calculation or money field across the app's items. The field id comes from Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. The id of a number, calculation or money field, from Get App. |

Output fields:

- `min`: Min (number)
- `max`: Max (number)

### `podio_get_item`

**Get Item.** Reads one Podio item by item id: its field values, title, app, revisions, comments, files, tags and link. The item id comes from Filter Items, Find Referenceable Items or Create Item; use Get Item by App Item ID or Get Item by External ID when only those ids are known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `markAsViewed` | string | no |  | Mark as Viewed. "false" leaves new notifications on the item unread. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `comments`: Comments
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].values[].value.id`: ID (number)
- `fields[].values[].value.status`: Status
- `fields[].values[].value.text`: Text
- `fields[].values[].value.color`: Color
- `fields[].values[].start`: Start (datetime)
- `fields[].values[].start_date`: Start Date (date)
- `fields[].values[].start_time`: Start Time
- `fields[].values[].start_utc`: Start UTC (datetime)
- `fields[].values[].start_date_utc`: Start Date UTC (date)
- `fields[].values[].start_time_utc`: Start Time UTC
- `fields[].values[].end`: End (datetime)
- `fields[].values[].end_date`: End Date (date)
- `fields[].values[].end_time`: End Time
- `fields[].values[].end_utc`: End UTC (datetime)
- `fields[].values[].end_date_utc`: End Date UTC (date)
- `fields[].values[].end_time_utc`: End Time UTC
- `fields[].read_only`: Read Only (boolean)
- `files`: Files
- `files[].created_by`: Created By
- `files[].created_by.avatar`: Avatar
- `files[].created_by.avatar_id`: Avatar ID
- `files[].created_by.avatar_type`: Avatar Type
- `files[].created_by.image`: Image
- `files[].created_by.last_seen_on`: Last Seen (datetime)
- `files[].created_by.name`: Name
- `files[].created_by.id`: ID (number)
- `files[].created_by.type`: Type
- `files[].created_by.url`: URL (url)
- `files[].created_by.user_id`: User ID (number)
- `files[].created_on`: Created (datetime)
- `files[].created_via`: Created Via
- `files[].created_via.auth_client_id`: Auth Client ID (number)
- `files[].created_via.display`: Display (boolean)
- `files[].created_via.id`: ID (number)
- `files[].created_via.name`: Name
- `files[].created_via.url`: URL
- `files[].description`: Description
- `files[].external_file_id`: External File ID
- `files[].file_id`: File ID (number)
- `files[].hosted_by`: Hosted By
- `files[].hosted_by_humanized_name`: Hosted By Name
- `files[].link`: Link (url)
- `files[].link_target`: Link Target
- `files[].mimetype`: MIME Type
- `files[].name`: Name
- `files[].perma_link`: Permalink
- `files[].presence`: Presence
- `files[].push`: Push
- `files[].replaces`: Replaces
- `files[].rights`: Rights
- `files[].size`: Size (filesize)
- `files[].thumbnail_link`: Thumbnail Link
- `files[].uuid_link`: UUID Link
- `invite`: Invite
- `is_liked`: Liked (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `like_count`: Like Count (number)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `ratings`: Ratings
- `ratings.like`: Like
- `ratings.like.average`: Average
- `ratings.like.counts`: Counts (an object whose keys vary)
- `ratings.like.counts.total`: Total (number)
- `ratings.like.counts.users`: Users
- `recurrence`: Recurrence
- `ref`: Reference
- `refs`: References
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `revisions`: Revisions
- `revisions[].created_by`: Created By
- `revisions[].created_by.avatar`: Avatar
- `revisions[].created_by.avatar_id`: Avatar ID
- `revisions[].created_by.avatar_type`: Avatar Type
- `revisions[].created_by.image`: Image
- `revisions[].created_by.last_seen_on`: Last Seen (datetime)
- `revisions[].created_by.name`: Name
- `revisions[].created_by.id`: ID (number)
- `revisions[].created_by.type`: Type
- `revisions[].created_by.url`: URL (url)
- `revisions[].created_by.user_id`: User ID (number)
- `revisions[].created_on`: Created (datetime)
- `revisions[].created_via`: Created Via
- `revisions[].created_via.auth_client_id`: Auth Client ID (number)
- `revisions[].created_via.display`: Display (boolean)
- `revisions[].created_via.id`: ID (number)
- `revisions[].created_via.name`: Name
- `revisions[].created_via.url`: URL
- `revisions[].item_revision_id`: Item Revision ID (number)
- `revisions[].revision`: Revision (number)
- `revisions[].type`: Type
- `revisions[].user`: User
- `revisions[].user.avatar`: Avatar
- `revisions[].user.avatar_id`: Avatar ID
- `revisions[].user.avatar_type`: Avatar Type
- `revisions[].user.image`: Image
- `revisions[].user.last_seen_on`: Last Seen (datetime)
- `revisions[].user.name`: Name
- `revisions[].user.id`: ID (number)
- `revisions[].user.type`: Type
- `revisions[].user.url`: URL (url)
- `revisions[].user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `tags`: Tags
- `title`: Title
- `user_ratings`: User Ratings
- `user_ratings.like`: Like

### `podio_get_item_by_app_item_id`

**Get Item by App Item ID.** Reads one Podio item by its app item id, the per-app sequence number shown in the item URL, and returns the same body as Get Item. The app id comes from List Apps in Space or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `appItemId` | string | yes |  | App Item ID. The app_item_id of the item: its number within the app, as shown in the item URL. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `comments`: Comments
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].values[].value.id`: ID (number)
- `fields[].values[].value.status`: Status
- `fields[].values[].value.text`: Text
- `fields[].values[].value.color`: Color
- `fields[].values[].start`: Start (datetime)
- `fields[].values[].start_date`: Start Date (date)
- `fields[].values[].start_time`: Start Time
- `fields[].values[].start_utc`: Start UTC (datetime)
- `fields[].values[].start_date_utc`: Start Date UTC (date)
- `fields[].values[].start_time_utc`: Start Time UTC
- `fields[].values[].end`: End (datetime)
- `fields[].values[].end_date`: End Date (date)
- `fields[].values[].end_time`: End Time
- `fields[].values[].end_utc`: End UTC (datetime)
- `fields[].values[].end_date_utc`: End Date UTC (date)
- `fields[].values[].end_time_utc`: End Time UTC
- `fields[].read_only`: Read Only (boolean)
- `files`: Files
- `invite`: Invite
- `is_liked`: Liked (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `like_count`: Like Count (number)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `ratings`: Ratings
- `ratings.like`: Like
- `ratings.like.average`: Average
- `ratings.like.counts`: Counts (an object whose keys vary)
- `ratings.like.counts.total`: Total (number)
- `ratings.like.counts.users`: Users
- `recurrence`: Recurrence
- `ref`: Reference
- `refs`: References
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `revisions`: Revisions
- `revisions[].created_by`: Created By
- `revisions[].created_by.avatar`: Avatar
- `revisions[].created_by.avatar_id`: Avatar ID
- `revisions[].created_by.avatar_type`: Avatar Type
- `revisions[].created_by.image`: Image
- `revisions[].created_by.last_seen_on`: Last Seen (datetime)
- `revisions[].created_by.name`: Name
- `revisions[].created_by.id`: ID (number)
- `revisions[].created_by.type`: Type
- `revisions[].created_by.url`: URL (url)
- `revisions[].created_by.user_id`: User ID (number)
- `revisions[].created_on`: Created (datetime)
- `revisions[].created_via`: Created Via
- `revisions[].created_via.auth_client_id`: Auth Client ID (number)
- `revisions[].created_via.display`: Display (boolean)
- `revisions[].created_via.id`: ID (number)
- `revisions[].created_via.name`: Name
- `revisions[].created_via.url`: URL
- `revisions[].item_revision_id`: Item Revision ID (number)
- `revisions[].revision`: Revision (number)
- `revisions[].type`: Type
- `revisions[].user`: User
- `revisions[].user.avatar`: Avatar
- `revisions[].user.avatar_id`: Avatar ID
- `revisions[].user.avatar_type`: Avatar Type
- `revisions[].user.image`: Image
- `revisions[].user.last_seen_on`: Last Seen (datetime)
- `revisions[].user.name`: Name
- `revisions[].user.id`: ID (number)
- `revisions[].user.type`: Type
- `revisions[].user.url`: URL (url)
- `revisions[].user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `tags`: Tags
- `title`: Title
- `user_ratings`: User Ratings
- `user_ratings.like`: Like

### `podio_get_item_by_external_id`

**Get Item by External ID.** Reads a Podio item by the external id set with Create Item or Update Item. If several items in the app share the external id, Podio returns just one of them. The app id comes from List Apps in Space or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `externalId` | string | yes |  | External ID. The external id of the item. |

Output fields:

- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `comment_count`: Comment Count (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].values[].value.id`: ID (number)
- `fields[].values[].value.status`: Status
- `fields[].values[].value.text`: Text
- `fields[].values[].value.color`: Color
- `fields[].values[].start`: Start (datetime)
- `fields[].values[].start_date`: Start Date (date)
- `fields[].values[].start_time`: Start Time
- `fields[].values[].start_utc`: Start UTC (datetime)
- `fields[].values[].start_date_utc`: Start Date UTC (date)
- `fields[].values[].start_time_utc`: Start Time UTC
- `fields[].values[].end`: End (datetime)
- `fields[].values[].end_date`: End Date (date)
- `fields[].values[].end_time`: End Time
- `fields[].values[].end_utc`: End UTC (datetime)
- `fields[].values[].end_date_utc`: End Date UTC (date)
- `fields[].values[].end_time_utc`: End Time UTC
- `fields[].read_only`: Read Only (boolean)
- `file_count`: File Count (number)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `priority`: Priority (number)
- `ratings`: Ratings
- `ratings.like`: Like
- `ratings.like.average`: Average
- `ratings.like.counts`: Counts (an object whose keys vary)
- `ratings.like.counts.total`: Total (number)
- `ratings.like.counts.users`: Users
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `title`: Title

### `podio_get_item_clone`

**Get Item Clone.** Returns the field values a clone of the item would get, without saving anything; pass them to Create Item to make an edited copy, or use Clone Item to copy as-is. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |

Output fields:

- `files`: Files
- `tags`: Tags
- `values`: Values (an object whose keys vary)

### `podio_get_item_count`

**Get Item Count.** Counts an app's items matching a saved view and/or filters without returning them. Filter values are strings: "1;2" for lists, "20-100" or "2026-01-01-2026-06-30" for ranges, "user:1" for created_by. The app id comes from List Apps in Space, view ids from List Views and field ids from Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `viewId` | string | no |  | View ID. The id of a saved view to apply, from List Views; "0" applies the last used view. |
| `filters` | JSON | no |  | Filters. Filters keyed by field id or a built-in key, as strings, e.g. {"876": "null;active", "created_on": "2026-01-01-2026-06-30", "created_by": "user:1"}. |

Output fields:

- `count`: Count (number)

### `podio_get_item_field_values`

**Get Item Field Values.** Reads the values of one field on one item; values is null when the field is empty. Use Get Item Values for every field at once. The item id comes from Filter Items or Get Item; the field id or external id from Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fieldOrExternalId` | string | yes |  | Field ID or External ID. The field id or the field external id, from Get App. |

Output fields:

- `values`: Values

### `podio_get_item_preview_for_field_reference`

**Get Item Preview for Field Reference.** Returns the basic preview of an item (title, app, link, key values) as it appears when referenced from the given app-reference field. The item id comes from Find Referenceable Items or Get Item; the field id from Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fieldId` | string | yes |  | Field ID. The id of the app-reference field the item would be referenced from, from Get App. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `item_id`: Item ID (number)
- `link`: Link (url)
- `revision`: Revision (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `title`: Title

### `podio_get_item_references`

**Get Item References.** Lists the items that link to the given item through an app-reference field, grouped by app and field and sorted by title. Use Get References to Item by Field to page through one field. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the referenced item, from Filter Items, Get Item or Create Item. |
| `limit` | number | no |  | Limit. Maximum number of referencing items to return. Defaults to 100, at most 1000. |

Output fields:

- `references`: References
- `count`: Count (number)

### `podio_get_item_revision`

**Get Item Revision.** Reads one revision of an item: its number, who made it, when and through which client. Revision numbers come from Get Item Revisions; use Get Item Revision Difference for what changed. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `revision` | string | yes |  | Revision. The revision number, from Get Item Revisions. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `item_revision_id`: Item Revision ID (number)
- `revision`: Revision (number)
- `type`: Type
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)

### `podio_get_item_revision_difference`

**Get Item Revision Difference.** Lists each field whose values differ between two revisions of an item, with its values at both revisions. Revision numbers come from Get Item Revisions; the item id from Filter Items or Get Item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `revisionFrom` | string | yes |  | From Revision. The earlier revision number, from Get Item Revisions. |
| `revisionTo` | string | yes |  | To Revision. The later revision number, from Get Item Revisions. |

Output fields:

- `changes`: Changes
- `changes[].field_id`: Field ID (number)
- `changes[].external_id`: External ID
- `changes[].type`: Type
- `changes[].label`: Label
- `changes[].config`: Configuration
- `changes[].from`: From
- `changes[].to`: To
- `count`: Count (number)

### `podio_get_item_revisions`

**Get Item Revisions.** Lists the revisions of an item (Podio keeps at most the last 30): each with its number, who made it, when and through which client. Feed the numbers to Get Item Revision Difference, Undo Item Revision or Revert Item to Revision. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |

Output fields:

- `revisions`: Revisions
- `revisions[].created_by`: Created By
- `revisions[].created_by.avatar`: Avatar
- `revisions[].created_by.avatar_id`: Avatar ID
- `revisions[].created_by.avatar_type`: Avatar Type
- `revisions[].created_by.image`: Image
- `revisions[].created_by.last_seen_on`: Last Seen (datetime)
- `revisions[].created_by.name`: Name
- `revisions[].created_by.id`: ID (number)
- `revisions[].created_by.type`: Type
- `revisions[].created_by.url`: URL (url)
- `revisions[].created_by.user_id`: User ID (number)
- `revisions[].created_on`: Created (datetime)
- `revisions[].created_via`: Created Via
- `revisions[].created_via.auth_client_id`: Auth Client ID (number)
- `revisions[].created_via.display`: Display (boolean)
- `revisions[].created_via.id`: ID (number)
- `revisions[].created_via.name`: Name
- `revisions[].created_via.url`: URL
- `revisions[].item_revision_id`: Item Revision ID (number)
- `revisions[].revision`: Revision (number)
- `revisions[].type`: Type
- `revisions[].user`: User
- `revisions[].user.avatar`: Avatar
- `revisions[].user.avatar_id`: Avatar ID
- `revisions[].user.avatar_type`: Avatar Type
- `revisions[].user.image`: Image
- `revisions[].user.last_seen_on`: Last Seen (datetime)
- `revisions[].user.name`: Name
- `revisions[].user.id`: ID (number)
- `revisions[].user.type`: Type
- `revisions[].user.url`: URL (url)
- `revisions[].user.user_id`: User ID (number)
- `count`: Count (number)

### `podio_get_item_values`

**Get Item Values.** Reads the values of every non-empty field on an item, each with its field id, type and label, without the comments, files and other data Get Item returns. Use Get Item Field Values for a single field. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |

Output fields:

- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.options`: Options
- `fields[].config.settings.options[].id`: ID (number)
- `fields[].config.settings.options[].status`: Status
- `fields[].config.settings.options[].text`: Text
- `fields[].config.settings.options[].color`: Color
- `fields[].config.settings.multiple`: Multiple (boolean)
- `fields[].config.settings.display`: Display
- `fields[].config.settings.calendar`: Calendar (boolean)
- `fields[].config.settings.end`: End
- `fields[].config.settings.time`: Time
- `fields[].config.settings.color`: Color
- `fields[].config.settings.decimals`: Decimals
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].values[].value.id`: ID (number)
- `fields[].values[].value.status`: Status
- `fields[].values[].value.text`: Text
- `fields[].values[].value.color`: Color
- `fields[].values[].start`: Start (datetime)
- `fields[].values[].start_date`: Start Date (date)
- `fields[].values[].start_time`: Start Time
- `fields[].values[].start_utc`: Start UTC (datetime)
- `fields[].values[].start_date_utc`: Start Date UTC (date)
- `fields[].values[].start_time_utc`: Start Time UTC
- `fields[].values[].end`: End (datetime)
- `fields[].values[].end_date`: End Date (date)
- `fields[].values[].end_time`: End Time
- `fields[].values[].end_utc`: End UTC (datetime)
- `fields[].values[].end_date_utc`: End Date UTC (date)
- `fields[].values[].end_time_utc`: End Time UTC
- `fields[].read_only`: Read Only (boolean)
- `count`: Count (number)

### `podio_get_items_as_xlsx`

**Get Items as Xlsx.** Returns up to 1000 of an app's items, matching a saved view and/or filters, as an Excel xlsx file. Filter values are strings: "1;2" for lists, "20-100" for ranges, "user:1" for created_by. Use Export Items for larger exports. The app id comes from List Apps in Space, view ids from List Views and field ids from Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps in Space or Get App. |
| `viewId` | string | no |  | View ID. The id of a saved view to apply, from List Views; "0" applies the last used view. |
| `filters` | JSON | no |  | Filters. Filters keyed by field id or a built-in key, as strings, e.g. {"876": "null;active", "created_on": "2026-01-01-2026-06-30"}. |
| `sortBy` | string | no |  | Sort By. What to sort by: a field id, or created_on, last_edit_on, title and the other Podio sort keys. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending, "false" ascending. Defaults to "true". One of `"true"`, `"false"`. |
| `deletedColumns` | string | no |  | Include Deleted Columns. "true" includes columns of deleted fields. Defaults to "false". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of items to include. Defaults to 20, at most 1000. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `remember` | string | no |  | Remember. "true" saves the view as the connected user's last used view. Defaults to "true". One of `"true"`, `"false"`. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size_bytes`: Size (filesize)

### `podio_get_meeting_url`

**Get Meeting URL.** Returns the URL to join the online meeting on a meeting item. When the connected user is the organizer, Podio also starts the meeting. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |

Output fields:

- `url`: URL

### `podio_get_recalc_status_for_field`

**Get Recalc Status for Field.** Reads the recalculation status of a calculation field on an item: "Queued" with a null timestamp while pending, or how long ago it finished. The item id comes from Filter Items or Get Item; the field id from Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fieldId` | string | yes |  | Field ID. The id of the calculation field, from Get App. |

### `podio_get_references_to_item_by_field`

**Get References to Item by Field.** Lists, one page at a time, the items that link to the given item through one app-reference field, each with its item id, title and link. Use Get Item References for every field at once. The item id comes from Filter Items or Get Item; the field id (a field of the referencing app) from Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the referenced item, from Filter Items, Get Item or Create Item. |
| `fieldId` | string | yes |  | Field ID. The id of the app-reference field in the referencing app, from Get App or Get Item References. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `items`: Items
- `items[].app_item_id`: App Item ID (number)
- `items[].item_id`: Item ID (number)
- `items[].link`: Link (url)
- `items[].revision`: Revision (number)
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `count`: Count (number)

### `podio_get_top_values_for_field`

**Get Top Values for Field.** Lists the top suggested items for an app-reference field (only "app" fields are supported), with their item ids, titles and apps. Use Find Referenceable Items to search by text. The field id comes from Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. The id of the app-reference field, from Get App. |
| `notItemId` | string | no |  | Exclude Item IDs. Item ids to leave out of the results, comma-separated, e.g. the item being edited. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 13. |

Output fields:

- `items`: Items
- `items[].app`: App
- `items[].app.app_id`: App ID (number)
- `items[].app.config`: Configuration
- `items[].app.config.icon`: Icon
- `items[].app.config.icon_id`: Icon ID (number)
- `items[].app.config.item_name`: Item Name
- `items[].app.config.name`: Name
- `items[].app.config.type`: Type
- `items[].app.current_revision`: Current Revision (number)
- `items[].app.default_view_id`: Default View ID
- `items[].app.icon`: Icon
- `items[].app.icon_id`: Icon ID (number)
- `items[].app.is_default`: Default (boolean)
- `items[].app.item_accounting_info`: Item Usage
- `items[].app.item_accounting_info.org_id`: Organization ID (number)
- `items[].app.item_accounting_info.limit`: Limit (number)
- `items[].app.item_accounting_info.count`: Count (number)
- `items[].app.item_accounting_info.percent`: Percent Used (number)
- `items[].app.item_name`: Item Name
- `items[].app.link`: Link (url)
- `items[].app.link_add`: Add Link (url)
- `items[].app.name`: Name
- `items[].app.sharefile_vault_url`: ShareFile Vault URL
- `items[].app.space_id`: Space ID (number)
- `items[].app.status`: Status
- `items[].app.task_accounting_info`: Task Usage
- `items[].app.task_accounting_info.user_id`: User ID (number)
- `items[].app.task_accounting_info.org_id`: Organization ID (number)
- `items[].app.task_accounting_info.limit`: Limit (number)
- `items[].app.task_accounting_info.count`: Count (number)
- `items[].app.task_accounting_info.percent`: Percent Used (number)
- `items[].app.url_add`: Add URL (url)
- `items[].app.url`: URL (url)
- `items[].app.url_label`: URL Label
- `items[].app.workflow_accounting_info`: Workflow Usage
- `items[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `items[].app.workflow_accounting_info.limit`: Limit (number)
- `items[].app.workflow_accounting_info.count`: Count (number)
- `items[].app.workflow_accounting_info.percent`: Percent Used (number)
- `items[].app_item_id`: App Item ID (number)
- `items[].created_by`: Created By
- `items[].created_by.avatar`: Avatar
- `items[].created_by.avatar_id`: Avatar ID
- `items[].created_by.avatar_type`: Avatar Type
- `items[].created_by.image`: Image
- `items[].created_by.last_seen_on`: Last Seen (datetime)
- `items[].created_by.name`: Name
- `items[].created_by.id`: ID (number)
- `items[].created_by.type`: Type
- `items[].created_by.url`: URL (url)
- `items[].created_by.user_id`: User ID (number)
- `items[].created_on`: Created (datetime)
- `items[].created_via`: Created Via
- `items[].created_via.auth_client_id`: Auth Client ID (number)
- `items[].created_via.display`: Display (boolean)
- `items[].created_via.id`: ID (number)
- `items[].created_via.name`: Name
- `items[].created_via.url`: URL
- `items[].item_id`: Item ID (number)
- `items[].link`: Link (url)
- `items[].revision`: Revision (number)
- `items[].initial_revision`: Initial Revision
- `items[].initial_revision.created_by`: Created By
- `items[].initial_revision.created_by.avatar`: Avatar
- `items[].initial_revision.created_by.avatar_id`: Avatar ID
- `items[].initial_revision.created_by.avatar_type`: Avatar Type
- `items[].initial_revision.created_by.image`: Image
- `items[].initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.created_by.name`: Name
- `items[].initial_revision.created_by.id`: ID (number)
- `items[].initial_revision.created_by.type`: Type
- `items[].initial_revision.created_by.url`: URL (url)
- `items[].initial_revision.created_by.user_id`: User ID (number)
- `items[].initial_revision.created_on`: Created (datetime)
- `items[].initial_revision.created_via`: Created Via
- `items[].initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `items[].initial_revision.created_via.display`: Display (boolean)
- `items[].initial_revision.created_via.id`: ID (number)
- `items[].initial_revision.created_via.name`: Name
- `items[].initial_revision.created_via.url`: URL
- `items[].initial_revision.item_revision_id`: Item Revision ID (number)
- `items[].initial_revision.revision`: Revision (number)
- `items[].initial_revision.type`: Type
- `items[].initial_revision.user`: User
- `items[].initial_revision.user.avatar`: Avatar
- `items[].initial_revision.user.avatar_id`: Avatar ID
- `items[].initial_revision.user.avatar_type`: Avatar Type
- `items[].initial_revision.user.image`: Image
- `items[].initial_revision.user.last_seen_on`: Last Seen (datetime)
- `items[].initial_revision.user.name`: Name
- `items[].initial_revision.user.id`: ID (number)
- `items[].initial_revision.user.type`: Type
- `items[].initial_revision.user.url`: URL (url)
- `items[].initial_revision.user.user_id`: User ID (number)
- `items[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `items[].sharefile_vault_url`: ShareFile Vault URL
- `items[].title`: Title
- `count`: Count (number)

### `podio_rearrange_item`

**Rearrange Item.** Moves an item like dragging its card in Podio's card view: changes the grouping field values (from/to) and/or places it above or below another item. Set Values, Above Item ID or Below Item ID. For other field changes use Update Item. Item ids come from Filter Items; field ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item to move, from Filter Items or Get Item. |
| `values` | JSON | no |  | Values. The field changes keyed by field id, e.g. {"456": {"from": 1, "to": 2}} to move the card from category option 1 to option 2. |
| `belowItemId` | string | no |  | Below Item ID. The id of the item that should end up below this item, from Filter Items. |
| `aboveItemId` | string | no |  | Above Item ID. The id of the item that should end up above this item, from Filter Items. |

Output fields:

- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `app_item_id`: App Item ID (number)
- `app_item_id_formatted`: App Item ID Formatted
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `external_id`: External ID
- `fields`: Fields
- `fields[].config`: Configuration
- `fields[].config.default_value`: Default Value
- `fields[].config.delta`: Delta (number)
- `fields[].config.description`: Description
- `fields[].config.hidden`: Hidden (boolean)
- `fields[].config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `fields[].config.label`: Label
- `fields[].config.mapping`: Mapping
- `fields[].config.read_only`: Read Only (boolean)
- `fields[].config.required`: Required (boolean)
- `fields[].config.settings`: Settings
- `fields[].config.settings.size`: Size
- `fields[].config.settings.format`: Format
- `fields[].config.unique`: Unique (boolean)
- `fields[].config.visible`: Visible (boolean)
- `fields[].external_id`: External ID
- `fields[].field_id`: Field ID (number)
- `fields[].label`: Label
- `fields[].revision_from`: Revision From (number)
- `fields[].status`: Status
- `fields[].type`: Type
- `fields[].values`: Values
- `fields[].values[].value`: Value
- `fields[].read_only`: Read Only (boolean)
- `item_id`: Item ID (number)
- `last_event_on`: Last Event (datetime)
- `link`: Link (url)
- `linked_account_data`: Linked Account Data
- `linked_account_id`: Linked Account ID
- `participants`: Participants
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `priority`: Priority (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `reminder`: Reminder
- `revision`: Revision (number)
- `current_revision`: Current Revision
- `current_revision.created_by`: Created By
- `current_revision.created_by.avatar`: Avatar
- `current_revision.created_by.avatar_id`: Avatar ID
- `current_revision.created_by.avatar_type`: Avatar Type
- `current_revision.created_by.image`: Image
- `current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `current_revision.created_by.name`: Name
- `current_revision.created_by.id`: ID (number)
- `current_revision.created_by.type`: Type
- `current_revision.created_by.url`: URL (url)
- `current_revision.created_by.user_id`: User ID (number)
- `current_revision.created_on`: Created (datetime)
- `current_revision.created_via`: Created Via
- `current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `current_revision.created_via.display`: Display (boolean)
- `current_revision.created_via.id`: ID (number)
- `current_revision.created_via.name`: Name
- `current_revision.created_via.url`: URL
- `current_revision.item_revision_id`: Item Revision ID (number)
- `current_revision.revision`: Revision (number)
- `current_revision.type`: Type
- `current_revision.user`: User
- `current_revision.user.avatar`: Avatar
- `current_revision.user.avatar_id`: Avatar ID
- `current_revision.user.avatar_type`: Avatar Type
- `current_revision.user.image`: Image
- `current_revision.user.last_seen_on`: Last Seen (datetime)
- `current_revision.user.name`: Name
- `current_revision.user.id`: ID (number)
- `current_revision.user.type`: Type
- `current_revision.user.url`: URL (url)
- `current_revision.user.user_id`: User ID (number)
- `initial_revision`: Initial Revision
- `initial_revision.created_by`: Created By
- `initial_revision.created_by.avatar`: Avatar
- `initial_revision.created_by.avatar_id`: Avatar ID
- `initial_revision.created_by.avatar_type`: Avatar Type
- `initial_revision.created_by.image`: Image
- `initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `initial_revision.created_by.name`: Name
- `initial_revision.created_by.id`: ID (number)
- `initial_revision.created_by.type`: Type
- `initial_revision.created_by.url`: URL (url)
- `initial_revision.created_by.user_id`: User ID (number)
- `initial_revision.created_on`: Created (datetime)
- `initial_revision.created_via`: Created Via
- `initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `initial_revision.created_via.display`: Display (boolean)
- `initial_revision.created_via.id`: ID (number)
- `initial_revision.created_via.name`: Name
- `initial_revision.created_via.url`: URL
- `initial_revision.item_revision_id`: Item Revision ID (number)
- `initial_revision.revision`: Revision (number)
- `initial_revision.type`: Type
- `initial_revision.user`: User
- `initial_revision.user.avatar`: Avatar
- `initial_revision.user.avatar_id`: Avatar ID
- `initial_revision.user.avatar_type`: Avatar Type
- `initial_revision.user.image`: Image
- `initial_revision.user.last_seen_on`: Last Seen (datetime)
- `initial_revision.user.name`: Name
- `initial_revision.user.id`: ID (number)
- `initial_revision.user.type`: Type
- `initial_revision.user.url`: URL (url)
- `initial_revision.user.user_id`: User ID (number)
- `rights`: Rights
- `sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `sharefile_vault_url`: ShareFile Vault URL
- `subscribed_count`: Subscribed Count (number)
- `title`: Title

### `podio_undo_item_revision`

**Undo Item Revision.** Undoes only the changes made in one revision, restoring the values from just before it and overwriting later changes to the same fields; Podio records this as a new revision. Use Revert Item to Revision to undo everything after a revision. The revision number comes from Get Item Revisions. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `revision` | string | yes |  | Revision. The number of the revision to undo, from Get Item Revisions. |

Output fields:

- `revision`: Revision (number)

### `podio_revert_item_to_revision`

**Revert Item to Revision.** Restores all of an item's values to how they were at the given revision, undoing every change made after it; Podio records this as a new revision. Use Undo Item Revision to undo a single revision. The revision number comes from Get Item Revisions. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `revision` | string | yes |  | Revision. The number of the revision to go back to, from Get Item Revisions. |

Output fields:

- `revision`: Revision (number)

### `podio_set_participation`

**Set Participation.** Sets the connected user's participation status on a meeting item to invited, accepted, declined or tentative. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the meeting item, from Filter Items or Get Item. |
| `status` | string | yes |  | Status. The connected user's new participation status. One of `"invited"`, `"accepted"`, `"declined"`, `"tentative"`. |

### `podio_update_item`

**Update Item.** Updates a Podio item: only the fields in the fields map change, and a field set to [] is cleared. Pass the revision from Get Item to fail with a conflict instead of overwriting someone else's newer change. The item id comes from Filter Items or Get Item; field ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fields` | JSON | no |  | Fields. The field values to set, keyed by field id or field external id, e.g. {"title": "Acme", "status": 2}. Use [] as a value to clear a field. |
| `revision` | number | no |  | Revision. The current_revision.revision from Get Item; the update fails with a conflict if the item changed since. |
| `externalId` | string | no |  | External ID. A new external id for the item. |
| `fileIds` | array | no |  | File IDs. The full list of file ids attached to the item, from Upload File; replaces the current attachments. An empty list leaves them unchanged. |
| `tags` | array | no |  | Tags. The full list of tag texts on the item; replaces the current tags. An empty list leaves them unchanged. |
| `remindDelta` | number | no |  | Reminder (Minutes Before). For meeting items: minutes before the due date to send a reminder. |
| `recurrence` | JSON | no |  | Recurrence. For meeting items: {"name": "weekly" \| "monthly" \| "yearly", "config": {...}, "step": 1, "until": "2026-12-31"}. |
| `linkedAccountId` | string | no |  | Linked Account ID. For meeting items: the linked account to host the meeting, from Get Linked Accounts. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `revision`: Revision (number)
- `title`: Title

### `podio_update_item_field_values`

**Update Item Field Values.** Replaces the values of one field on an item; [] clears the field. Use Update Item Values or Update Item to change several fields at once. The item id comes from Filter Items or Get Item; the field id or external id and option ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fieldOrExternalId` | string | yes |  | Field ID or External ID. The field id or the field external id, from Get App. |
| `values` | JSON | yes |  | Values. The new values in the Create Item field format: a value, a sub-value object or a list, e.g. [1, 3] for category options 1 and 3, {"start": "2026-11-04"} for a date, or [] to clear. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `revision`: Revision (number)
- `title`: Title

### `podio_update_item_values`

**Update Item Values.** Sets the values of the fields in the map on an item, keyed by field id or external id; [] clears a field. Use Update Item to also change tags, files or the external id, or to guard against conflicting edits with a revision. The item id comes from Filter Items or Get Item; field ids from Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items, Get Item or Create Item. |
| `fields` | JSON | yes |  | Fields. The field values keyed by field id or field external id, in the Create Item format, e.g. {"category": [1, 3], "title": "Acme"}. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `revision`: Revision (number)
- `title`: Title

### `podio_delete_custom_layout`

**Delete Custom Layout.** Deletes the custom badge or relationship layout of a Podio app and returns the regenerated default layout; the custom one cannot be recovered. The app id comes from List Apps or Get App. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `layoutType` | string | yes |  | Layout Type. "badge" for the item card layout, "relationship" for how items look when referenced from other apps. One of `"badge"`, `"relationship"`. |

Output fields:

- `app_id`: App ID (number)
- `default`: Default (boolean)
- `fields`: Fields
- `fields.header`: Header
- `fields.header.id`: ID (number)
- `fields.header.type`: Type
- `fields.content`: Content
- `fields.content.id`: ID (number)
- `fields.content.type`: Type
- `fields.details_1`: Details 1
- `fields.details_1.id`: ID (number)
- `fields.details_1.type`: Type
- `fields.details_2`: Details 2
- `fields.details_2.id`: ID (number)
- `fields.details_2.type`: Type
- `fields.details_3`: Details 3
- `fields.details_3.id`: ID
- `fields.details_3.type`: Type
- `fields.footer_1`: Footer 1
- `fields.footer_1.id`: ID
- `fields.footer_1.type`: Type
- `fields.footer_2`: Footer 2
- `fields.footer_2.id`: ID
- `fields.footer_2.type`: Type
- `fields.footer_3`: Footer 3
- `fields.footer_3.id`: ID
- `fields.footer_3.type`: Type
- `type`: Type

### `podio_get_badge_of_item`

**Get Badge of Item.** Reads one Podio item as shown in its app's badge or relationship layout: the compact summary with header, content, details and footer values. For all of the item's values use Get Item. The item id comes from Filter Items or Get Item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item. |
| `layoutType` | string | yes |  | Layout Type. "badge" for the item card, "relationship" for how the item looks when referenced from other apps. One of `"badge"`, `"relationship"`. |

Output fields:

- `guest`: Guest (boolean)
- `item`: Item
- `item.app`: App
- `item.app.app_id`: App ID (number)
- `item.app.config`: Configuration
- `item.app.config.icon`: Icon
- `item.app.config.icon_id`: Icon ID (number)
- `item.app.config.item_name`: Item Name
- `item.app.config.name`: Name
- `item.app.config.type`: Type
- `item.app.current_revision`: Current Revision (number)
- `item.app.default_view_id`: Default View ID
- `item.app.icon`: Icon
- `item.app.icon_id`: Icon ID (number)
- `item.app.is_default`: Default (boolean)
- `item.app.item_accounting_info`: Item Usage
- `item.app.item_accounting_info.org_id`: Organization ID (number)
- `item.app.item_accounting_info.limit`: Limit (number)
- `item.app.item_accounting_info.count`: Count (number)
- `item.app.item_accounting_info.percent`: Percent Used (number)
- `item.app.item_name`: Item Name
- `item.app.link`: Link (url)
- `item.app.link_add`: Add Link (url)
- `item.app.name`: Name
- `item.app.rights`: Rights
- `item.app.sharefile_vault_url`: ShareFile Vault URL
- `item.app.space_id`: Space ID (number)
- `item.app.status`: Status
- `item.app.task_accounting_info`: Task Usage
- `item.app.task_accounting_info.user_id`: User ID (number)
- `item.app.task_accounting_info.org_id`: Organization ID (number)
- `item.app.task_accounting_info.limit`: Limit (number)
- `item.app.task_accounting_info.count`: Count (number)
- `item.app.task_accounting_info.percent`: Percent Used (number)
- `item.app.url_add`: Add URL (url)
- `item.app.url`: URL (url)
- `item.app.url_label`: URL Label
- `item.app.workflow_accounting_info`: Workflow Usage
- `item.app.workflow_accounting_info.org_id`: Organization ID (number)
- `item.app.workflow_accounting_info.limit`: Limit (number)
- `item.app.workflow_accounting_info.count`: Count (number)
- `item.app.workflow_accounting_info.percent`: Percent Used (number)
- `item.app_item_id`: App Item ID (number)
- `item.app_item_id_formatted`: App Item ID Formatted
- `item.created_by`: Created By
- `item.created_by.avatar`: Avatar
- `item.created_by.avatar_id`: Avatar ID
- `item.created_by.avatar_type`: Avatar Type
- `item.created_by.image`: Image
- `item.created_by.last_seen_on`: Last Seen (datetime)
- `item.created_by.name`: Name
- `item.created_by.id`: ID (number)
- `item.created_by.type`: Type
- `item.created_by.url`: URL (url)
- `item.created_by.user_id`: User ID (number)
- `item.created_on`: Created (datetime)
- `item.created_via`: Created Via
- `item.created_via.auth_client_id`: Auth Client ID (number)
- `item.created_via.display`: Display (boolean)
- `item.created_via.id`: ID (number)
- `item.created_via.name`: Name
- `item.created_via.url`: URL
- `item.email_item_comment_app`: Email Item Comment App
- `item.email_item_comment_app.name`: Name
- `item.email_item_comment_app.mail`: Email (email)
- `item.email_item_comment_user`: Email Item Comment User
- `item.email_item_comment_user.name`: Name
- `item.email_item_comment_user.mail`: Email (email)
- `item.file_count`: File Count (number)
- `item.item_id`: Item ID (number)
- `item.link`: Link (url)
- `item.participants`: Participants
- `item.revision`: Revision (number)
- `item.current_revision`: Current Revision
- `item.current_revision.created_by`: Created By
- `item.current_revision.created_by.avatar`: Avatar
- `item.current_revision.created_by.avatar_id`: Avatar ID
- `item.current_revision.created_by.avatar_type`: Avatar Type
- `item.current_revision.created_by.image`: Image
- `item.current_revision.created_by.last_seen_on`: Last Seen (datetime)
- `item.current_revision.created_by.name`: Name
- `item.current_revision.created_by.id`: ID (number)
- `item.current_revision.created_by.type`: Type
- `item.current_revision.created_by.url`: URL (url)
- `item.current_revision.created_by.user_id`: User ID (number)
- `item.current_revision.created_on`: Created (datetime)
- `item.current_revision.created_via`: Created Via
- `item.current_revision.created_via.auth_client_id`: Auth Client ID (number)
- `item.current_revision.created_via.display`: Display (boolean)
- `item.current_revision.created_via.id`: ID (number)
- `item.current_revision.created_via.name`: Name
- `item.current_revision.created_via.url`: URL
- `item.current_revision.item_revision_id`: Item Revision ID (number)
- `item.current_revision.revision`: Revision (number)
- `item.current_revision.type`: Type
- `item.current_revision.user`: User
- `item.current_revision.user.avatar`: Avatar
- `item.current_revision.user.avatar_id`: Avatar ID
- `item.current_revision.user.avatar_type`: Avatar Type
- `item.current_revision.user.image`: Image
- `item.current_revision.user.last_seen_on`: Last Seen (datetime)
- `item.current_revision.user.name`: Name
- `item.current_revision.user.id`: ID (number)
- `item.current_revision.user.type`: Type
- `item.current_revision.user.url`: URL (url)
- `item.current_revision.user.user_id`: User ID (number)
- `item.initial_revision`: Initial Revision
- `item.initial_revision.created_by`: Created By
- `item.initial_revision.created_by.avatar`: Avatar
- `item.initial_revision.created_by.avatar_id`: Avatar ID
- `item.initial_revision.created_by.avatar_type`: Avatar Type
- `item.initial_revision.created_by.image`: Image
- `item.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `item.initial_revision.created_by.name`: Name
- `item.initial_revision.created_by.id`: ID (number)
- `item.initial_revision.created_by.type`: Type
- `item.initial_revision.created_by.url`: URL (url)
- `item.initial_revision.created_by.user_id`: User ID (number)
- `item.initial_revision.created_on`: Created (datetime)
- `item.initial_revision.created_via`: Created Via
- `item.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `item.initial_revision.created_via.display`: Display (boolean)
- `item.initial_revision.created_via.id`: ID (number)
- `item.initial_revision.created_via.name`: Name
- `item.initial_revision.created_via.url`: URL
- `item.initial_revision.item_revision_id`: Item Revision ID (number)
- `item.initial_revision.revision`: Revision (number)
- `item.initial_revision.type`: Type
- `item.initial_revision.user`: User
- `item.initial_revision.user.avatar`: Avatar
- `item.initial_revision.user.avatar_id`: Avatar ID
- `item.initial_revision.user.avatar_type`: Avatar Type
- `item.initial_revision.user.image`: Image
- `item.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `item.initial_revision.user.name`: Name
- `item.initial_revision.user.id`: ID (number)
- `item.initial_revision.user.type`: Type
- `item.initial_revision.user.url`: URL (url)
- `item.initial_revision.user.user_id`: User ID (number)
- `item.rights`: Rights
- `item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `item.sharefile_vault_url`: ShareFile Vault URL
- `item.space`: Space
- `item.space.item_accounting_info`: Item Usage
- `item.space.item_accounting_info.org_id`: Organization ID (number)
- `item.space.item_accounting_info.limit`: Limit (number)
- `item.space.item_accounting_info.count`: Count (number)
- `item.space.item_accounting_info.percent`: Percent Used (number)
- `item.space.name`: Name
- `item.space.org_id`: Organization ID (number)
- `item.space.sharefile_vault_url`: ShareFile Vault URL
- `item.space.space_id`: Space ID (number)
- `item.space.task_accounting_info`: Task Usage
- `item.space.task_accounting_info.user_id`: User ID (number)
- `item.space.task_accounting_info.org_id`: Organization ID (number)
- `item.space.task_accounting_info.limit`: Limit (number)
- `item.space.task_accounting_info.count`: Count (number)
- `item.space.task_accounting_info.percent`: Percent Used (number)
- `item.space.type`: Type
- `item.space.url`: URL (url)
- `item.space.url_label`: URL Label
- `item.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `item.space.workflow_accounting_info`: Workflow Usage
- `item.space.workflow_accounting_info.org_id`: Organization ID (number)
- `item.space.workflow_accounting_info.limit`: Limit (number)
- `item.space.workflow_accounting_info.count`: Count (number)
- `item.space.workflow_accounting_info.percent`: Percent Used (number)
- `item.tags`: Tags
- `item.title`: Title
- `item.votes`: Votes
- `layout`: Layout
- `layout.app_id`: App ID (number)
- `layout.default`: Default (boolean)
- `layout.fields`: Fields
- `layout.fields.header`: Header
- `layout.fields.header.id`: ID (number)
- `layout.fields.header.type`: Type
- `layout.fields.content`: Content
- `layout.fields.content.id`: ID (number)
- `layout.fields.content.type`: Type
- `layout.fields.details_1`: Details 1
- `layout.fields.details_1.id`: ID (number)
- `layout.fields.details_1.type`: Type
- `layout.fields.details_2`: Details 2
- `layout.fields.details_2.id`: ID (number)
- `layout.fields.details_2.type`: Type
- `layout.fields.details_3`: Details 3
- `layout.fields.details_3.id`: ID
- `layout.fields.details_3.type`: Type
- `layout.fields.footer_1`: Footer 1
- `layout.fields.footer_1.id`: ID
- `layout.fields.footer_1.type`: Type
- `layout.fields.footer_2`: Footer 2
- `layout.fields.footer_2.id`: ID
- `layout.fields.footer_2.type`: Type
- `layout.fields.footer_3`: Footer 3
- `layout.fields.footer_3.id`: ID
- `layout.fields.footer_3.type`: Type
- `layout.type`: Type
- `layout_item_field_values`: Layout Item Field Values
- `layout_item_field_values.header`: Header
- `layout_item_field_values.header.config`: Configuration
- `layout_item_field_values.header.config.default_value`: Default Value
- `layout_item_field_values.header.config.delta`: Delta (number)
- `layout_item_field_values.header.config.description`: Description
- `layout_item_field_values.header.config.hidden`: Hidden (boolean)
- `layout_item_field_values.header.config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `layout_item_field_values.header.config.label`: Label
- `layout_item_field_values.header.config.mapping`: Mapping
- `layout_item_field_values.header.config.read_only`: Read Only (boolean)
- `layout_item_field_values.header.config.required`: Required (boolean)
- `layout_item_field_values.header.config.settings`: Settings
- `layout_item_field_values.header.config.settings.calendar`: Calendar (boolean)
- `layout_item_field_values.header.config.settings.end`: End
- `layout_item_field_values.header.config.settings.time`: Time
- `layout_item_field_values.header.config.settings.color`: Color
- `layout_item_field_values.header.config.unique`: Unique (boolean)
- `layout_item_field_values.header.config.visible`: Visible (boolean)
- `layout_item_field_values.header.external_id`: External ID
- `layout_item_field_values.header.field_id`: Field ID (number)
- `layout_item_field_values.header.label`: Label
- `layout_item_field_values.header.revision_from`: Revision From (number)
- `layout_item_field_values.header.status`: Status
- `layout_item_field_values.header.type`: Type
- `layout_item_field_values.header.values`: Values
- `layout_item_field_values.header.values[].start`: Start (datetime)
- `layout_item_field_values.header.values[].start_date`: Start Date (date)
- `layout_item_field_values.header.values[].start_time`: Start Time
- `layout_item_field_values.header.values[].start_utc`: Start UTC (datetime)
- `layout_item_field_values.header.values[].start_date_utc`: Start Date UTC (date)
- `layout_item_field_values.header.values[].start_time_utc`: Start Time UTC
- `layout_item_field_values.header.values[].end`: End (datetime)
- `layout_item_field_values.header.values[].end_date`: End Date (date)
- `layout_item_field_values.header.values[].end_time`: End Time
- `layout_item_field_values.header.values[].end_utc`: End UTC (datetime)
- `layout_item_field_values.header.values[].end_date_utc`: End Date UTC (date)
- `layout_item_field_values.header.values[].end_time_utc`: End Time UTC
- `layout_item_field_values.header.read_only`: Read Only (boolean)
- `layout_item_field_values.content`: Content
- `layout_item_field_values.content.config`: Configuration
- `layout_item_field_values.content.config.default_value`: Default Value
- `layout_item_field_values.content.config.delta`: Delta (number)
- `layout_item_field_values.content.config.description`: Description
- `layout_item_field_values.content.config.hidden`: Hidden (boolean)
- `layout_item_field_values.content.config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `layout_item_field_values.content.config.label`: Label
- `layout_item_field_values.content.config.mapping`: Mapping
- `layout_item_field_values.content.config.read_only`: Read Only (boolean)
- `layout_item_field_values.content.config.required`: Required (boolean)
- `layout_item_field_values.content.config.settings`: Settings
- `layout_item_field_values.content.config.settings.size`: Size
- `layout_item_field_values.content.config.settings.format`: Format
- `layout_item_field_values.content.config.unique`: Unique (boolean)
- `layout_item_field_values.content.config.visible`: Visible (boolean)
- `layout_item_field_values.content.external_id`: External ID
- `layout_item_field_values.content.field_id`: Field ID (number)
- `layout_item_field_values.content.label`: Label
- `layout_item_field_values.content.revision_from`: Revision From (number)
- `layout_item_field_values.content.status`: Status
- `layout_item_field_values.content.type`: Type
- `layout_item_field_values.content.values`: Values
- `layout_item_field_values.content.values[].value`: Value
- `layout_item_field_values.content.read_only`: Read Only (boolean)
- `layout_item_field_values.details_1`: Details 1
- `layout_item_field_values.details_1.config`: Configuration
- `layout_item_field_values.details_1.config.default_value`: Default Value
- `layout_item_field_values.details_1.config.delta`: Delta (number)
- `layout_item_field_values.details_1.config.description`: Description
- `layout_item_field_values.details_1.config.hidden`: Hidden (boolean)
- `layout_item_field_values.details_1.config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `layout_item_field_values.details_1.config.label`: Label
- `layout_item_field_values.details_1.config.mapping`: Mapping
- `layout_item_field_values.details_1.config.read_only`: Read Only (boolean)
- `layout_item_field_values.details_1.config.required`: Required (boolean)
- `layout_item_field_values.details_1.config.settings`: Settings
- `layout_item_field_values.details_1.config.settings.options`: Options
- `layout_item_field_values.details_1.config.settings.options[].id`: ID (number)
- `layout_item_field_values.details_1.config.settings.options[].status`: Status
- `layout_item_field_values.details_1.config.settings.options[].text`: Text
- `layout_item_field_values.details_1.config.settings.options[].color`: Color
- `layout_item_field_values.details_1.config.settings.multiple`: Multiple (boolean)
- `layout_item_field_values.details_1.config.settings.display`: Display
- `layout_item_field_values.details_1.config.unique`: Unique (boolean)
- `layout_item_field_values.details_1.config.visible`: Visible (boolean)
- `layout_item_field_values.details_1.external_id`: External ID
- `layout_item_field_values.details_1.field_id`: Field ID (number)
- `layout_item_field_values.details_1.label`: Label
- `layout_item_field_values.details_1.revision_from`: Revision From (number)
- `layout_item_field_values.details_1.status`: Status
- `layout_item_field_values.details_1.type`: Type
- `layout_item_field_values.details_1.values`: Values
- `layout_item_field_values.details_1.values[].value`: Value
- `layout_item_field_values.details_1.values[].value.id`: ID (number)
- `layout_item_field_values.details_1.values[].value.status`: Status
- `layout_item_field_values.details_1.values[].value.text`: Text
- `layout_item_field_values.details_1.values[].value.color`: Color
- `layout_item_field_values.details_1.read_only`: Read Only (boolean)
- `layout_item_field_values.details_2`: Details 2
- `layout_item_field_values.details_2.config`: Configuration
- `layout_item_field_values.details_2.config.default_value`: Default Value
- `layout_item_field_values.details_2.config.delta`: Delta (number)
- `layout_item_field_values.details_2.config.description`: Description
- `layout_item_field_values.details_2.config.hidden`: Hidden (boolean)
- `layout_item_field_values.details_2.config.hidden_create_view_edit`: Hidden In Create And Edit (boolean)
- `layout_item_field_values.details_2.config.label`: Label
- `layout_item_field_values.details_2.config.mapping`: Mapping
- `layout_item_field_values.details_2.config.read_only`: Read Only (boolean)
- `layout_item_field_values.details_2.config.required`: Required (boolean)
- `layout_item_field_values.details_2.config.settings`: Settings
- `layout_item_field_values.details_2.config.settings.decimals`: Decimals
- `layout_item_field_values.details_2.config.unique`: Unique (boolean)
- `layout_item_field_values.details_2.config.visible`: Visible (boolean)
- `layout_item_field_values.details_2.external_id`: External ID
- `layout_item_field_values.details_2.field_id`: Field ID (number)
- `layout_item_field_values.details_2.label`: Label
- `layout_item_field_values.details_2.revision_from`: Revision From (number)
- `layout_item_field_values.details_2.status`: Status
- `layout_item_field_values.details_2.type`: Type
- `layout_item_field_values.details_2.values`: Values
- `layout_item_field_values.details_2.values[].value`: Value
- `layout_item_field_values.details_2.read_only`: Read Only (boolean)

### `podio_get_default_layout`

**Get Default Layout.** Reads the default badge or relationship layout Podio generates for an app, ignoring any customization; Get Layout returns the layout in use. The app id comes from List Apps or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `layoutType` | string | yes |  | Layout Type. "badge" for the item card layout, "relationship" for how items look when referenced from other apps. One of `"badge"`, `"relationship"`. |

Output fields:

- `app_id`: App ID (number)
- `default`: Default (boolean)
- `fields`: Fields
- `fields.header`: Header
- `fields.header.id`: ID (number)
- `fields.header.type`: Type
- `fields.content`: Content
- `fields.content.id`: ID (number)
- `fields.content.type`: Type
- `fields.details_1`: Details 1
- `fields.details_1.id`: ID (number)
- `fields.details_1.type`: Type
- `fields.details_2`: Details 2
- `fields.details_2.id`: ID (number)
- `fields.details_2.type`: Type
- `fields.details_3`: Details 3
- `fields.details_3.id`: ID
- `fields.details_3.type`: Type
- `fields.footer_1`: Footer 1
- `fields.footer_1.id`: ID
- `fields.footer_1.type`: Type
- `fields.footer_2`: Footer 2
- `fields.footer_2.id`: ID
- `fields.footer_2.type`: Type
- `fields.footer_3`: Footer 3
- `fields.footer_3.id`: ID
- `fields.footer_3.type`: Type
- `type`: Type

### `podio_get_layout`

**Get Layout.** Reads the badge or relationship layout a Podio app currently uses: which field, rating or virtual value fills the header, content, details and footer slots, and whether it is the default. Read it before Update Layout. The app id comes from List Apps or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `layoutType` | string | yes |  | Layout Type. "badge" for the item card layout, "relationship" for how items look when referenced from other apps. One of `"badge"`, `"relationship"`. |

Output fields:

- `app_id`: App ID (number)
- `default`: Default (boolean)
- `fields`: Fields
- `fields.header`: Header
- `fields.header.id`: ID (number)
- `fields.header.type`: Type
- `fields.content`: Content
- `fields.content.id`: ID (number)
- `fields.content.type`: Type
- `fields.details_1`: Details 1
- `fields.details_1.id`: ID (number)
- `fields.details_1.type`: Type
- `fields.details_2`: Details 2
- `fields.details_2.id`: ID (number)
- `fields.details_2.type`: Type
- `fields.details_3`: Details 3
- `fields.details_3.id`: ID (number)
- `fields.details_3.type`: Type
- `fields.footer_1`: Footer 1
- `fields.footer_1.id`: ID
- `fields.footer_1.type`: Type
- `fields.footer_2`: Footer 2
- `fields.footer_2.id`: ID
- `fields.footer_2.type`: Type
- `fields.footer_3`: Footer 3
- `fields.footer_3.id`: ID
- `fields.footer_3.type`: Type
- `type`: Type

### `podio_update_layout`

**Update Layout.** Sets which values fill the slots of a Podio app's badge or relationship layout and returns the updated layout; the slots you send replace the layout, so start from Get Layout. Undo it with Delete Custom Layout. The app id comes from List Apps or Get App, field ids from the fields of Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `layoutType` | string | yes |  | Layout Type. "badge" for the item card layout, "relationship" for how items look when referenced from other apps. One of `"badge"`, `"relationship"`. |
| `fields` | JSON | yes |  | Slots. The layout slots as a JSON object with keys header, content, details_1 to details_4; each is null or {"type": "field", "id": <field id>}, {"type": "fivestar", "id": <voting id>} or {"type": "virtual", "id": "created_on"} (also created_by, last_edit_by, comment_count, file_count, app_item_id, tags). |

Output fields:

- `app_id`: App ID (number)
- `default`: Default (boolean)
- `fields`: Fields
- `fields.header`: Header
- `fields.header.id`: ID (number)
- `fields.header.type`: Type
- `fields.content`: Content
- `fields.content.id`: ID (number)
- `fields.content.type`: Type
- `fields.details_1`: Details 1
- `fields.details_1.id`: ID (number)
- `fields.details_1.type`: Type
- `fields.details_2`: Details 2
- `fields.details_2.id`: ID (number)
- `fields.details_2.type`: Type
- `fields.details_3`: Details 3
- `fields.details_3.id`: ID
- `fields.details_3.type`: Type
- `fields.footer_1`: Footer 1
- `fields.footer_1.id`: ID
- `fields.footer_1.type`: Type
- `fields.footer_2`: Footer 2
- `fields.footer_2.id`: ID
- `fields.footer_2.type`: Type
- `fields.footer_3`: Footer 3
- `fields.footer_3.id`: ID
- `fields.footer_3.type`: Type
- `type`: Type

### `podio_get_linked_accounts`

**Get Linked Accounts.** Lists the external accounts linked to the connected user, such as Google or Microsoft, with their status, provider and capabilities, optionally only those with one capability or from one provider. Use it to find the linked account id that the linked account contact, file and calendar actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `capability` | string | no |  | Capability. Only return accounts that support this capability. One of `"contacts"`, `"files"`, `"meetings"`, `"calendar"`, `"profile"`, `"message"`, `"social"`, `"addressbook"`. |
| `provider` | string | no |  | Provider. Only return accounts from this provider, such as "google", "google_apps" or "live". |

Output fields:

- `linkedAccounts`: Linked Accounts
- `linkedAccounts[].capability_names`: Capability Names
- `linkedAccounts[].capability_names.contacts`: Contacts
- `linkedAccounts[].capability_names.addressbook`: Addressbook
- `linkedAccounts[].capability_names.files`: Files
- `linkedAccounts[].capability_names.calendar`: Calendar
- `linkedAccounts[].label`: Label (email)
- `linkedAccounts[].linked_account_id`: Linked Account ID (number)
- `linkedAccounts[].options`: Options
- `linkedAccounts[].options.action_install`: Action Install (boolean)
- `linkedAccounts[].options.action_share`: Action Share (boolean)
- `linkedAccounts[].provider`: Provider
- `linkedAccounts[].provider_humanized_name`: Provider Humanized Name
- `linkedAccounts[].status`: Status
- `count`: Count (number)

### `podio_get_inbox_new_count`

**Get Inbox New Count.** Returns how many unviewed notifications are in the connected user's Podio inbox. To list them use Get Notifications with Viewed set to "false". Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `new`: New (number)

### `podio_get_notification`

**Get Notification.** Reads one Podio notification, grouped with its context (the item, task, status or conversation it is about) the same way Get Notifications groups them. The notification id comes from Get Notifications. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notificationId` | string | yes |  | Notification ID. The id of the notification, from Get Notifications. |

Output fields:

- `context`: Context
- `context.comment_count`: Comment Count
- `context.data`: Data
- `context.data.app`: App
- `context.data.app.app_id`: App ID (number)
- `context.data.app.config`: Configuration
- `context.data.app.config.allow_create`: Allow Create (boolean)
- `context.data.app.config.allow_edit`: Allow Edit (boolean)
- `context.data.app.config.description`: Description
- `context.data.app.config.external_id`: External ID
- `context.data.app.config.icon`: Icon
- `context.data.app.config.icon_id`: Icon ID (number)
- `context.data.app.config.item_name`: Item Name
- `context.data.app.config.name`: Name
- `context.data.app.config.type`: Type
- `context.data.app.config.usage`: Usage
- `context.data.app.current_revision`: Current Revision (number)
- `context.data.app.default_view_id`: Default View ID (number)
- `context.data.app.is_default`: Default (boolean)
- `context.data.app.item_accounting_info`: Item Usage
- `context.data.app.item_accounting_info.org_id`: Organization ID (number)
- `context.data.app.item_accounting_info.limit`: Limit (number)
- `context.data.app.item_accounting_info.count`: Count (number)
- `context.data.app.item_accounting_info.percent`: Percent Used (number)
- `context.data.app.link`: Link (url)
- `context.data.app.link_add`: Add Link (url)
- `context.data.app.sharefile_vault_url`: ShareFile Vault URL
- `context.data.app.space_id`: Space ID (number)
- `context.data.app.status`: Status
- `context.data.app.task_accounting_info`: Task Usage
- `context.data.app.task_accounting_info.user_id`: User ID (number)
- `context.data.app.task_accounting_info.org_id`: Organization ID (number)
- `context.data.app.task_accounting_info.limit`: Limit (number)
- `context.data.app.task_accounting_info.count`: Count (number)
- `context.data.app.task_accounting_info.percent`: Percent Used (number)
- `context.data.app.url_add`: Add URL (url)
- `context.data.app.url`: URL (url)
- `context.data.app.url_label`: URL Label
- `context.data.app.workflow_accounting_info`: Workflow Usage
- `context.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `context.data.app.workflow_accounting_info.limit`: Limit (number)
- `context.data.app.workflow_accounting_info.count`: Count (number)
- `context.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `context.data.batch_id`: Batch ID (number)
- `context.data.completed`: Completed (number)
- `context.data.created_on`: Created (datetime)
- `context.data.ended_on`: Ended (datetime)
- `context.data.failed`: Failed (number)
- `context.data.file`: File
- `context.data.file.description`: Description
- `context.data.file.external_file_id`: External File ID
- `context.data.file.file_id`: File ID (number)
- `context.data.file.hosted_by`: Hosted By
- `context.data.file.hosted_by_humanized_name`: Hosted By Name
- `context.data.file.link`: Link (url)
- `context.data.file.link_target`: Link Target
- `context.data.file.mimetype`: MIME Type
- `context.data.file.name`: Name
- `context.data.file.perma_link`: Permalink
- `context.data.file.size`: Size (filesize)
- `context.data.file.thumbnail_link`: Thumbnail Link
- `context.data.file.uuid_link`: UUID Link
- `context.data.name`: Name
- `context.data.plugin`: Plugin
- `context.data.skipped`: Skipped (number)
- `context.data.started_on`: Started (datetime)
- `context.data.status`: Status
- `context.link`: Link (url)
- `context.org`: Organization
- `context.org.name`: Name
- `context.org.org_id`: Organization ID (number)
- `context.org.url`: URL (url)
- `context.org.url_label`: URL Label
- `context.ref`: Reference
- `context.ref.type`: Type
- `context.ref.id`: ID (number)
- `context.rights`: Rights
- `context.space`: Space
- `context.space.item_accounting_info`: Item Usage
- `context.space.item_accounting_info.org_id`: Organization ID (number)
- `context.space.item_accounting_info.limit`: Limit (number)
- `context.space.item_accounting_info.count`: Count (number)
- `context.space.item_accounting_info.percent`: Percent Used (number)
- `context.space.name`: Name
- `context.space.org_id`: Organization ID (number)
- `context.space.sharefile_vault_url`: ShareFile Vault URL
- `context.space.space_id`: Space ID (number)
- `context.space.task_accounting_info`: Task Usage
- `context.space.task_accounting_info.user_id`: User ID (number)
- `context.space.task_accounting_info.org_id`: Organization ID (number)
- `context.space.task_accounting_info.limit`: Limit (number)
- `context.space.task_accounting_info.count`: Count (number)
- `context.space.task_accounting_info.percent`: Percent Used (number)
- `context.space.type`: Type
- `context.space.url`: URL (url)
- `context.space.url_label`: URL Label
- `context.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `context.space.workflow_accounting_info`: Workflow Usage
- `context.space.workflow_accounting_info.org_id`: Organization ID (number)
- `context.space.workflow_accounting_info.limit`: Limit (number)
- `context.space.workflow_accounting_info.count`: Count (number)
- `context.space.workflow_accounting_info.percent`: Percent Used (number)
- `context.title`: Title
- `notifications`: Notifications
- `notifications[].notification_id`: Notification ID (number)
- `notifications[].user`: User
- `notifications[].user.image`: Image
- `notifications[].user.last_seen_on`: Last Seen (datetime)
- `notifications[].user.link`: Link (url)
- `notifications[].user.org_id`: Organization ID
- `notifications[].user.profile_id`: Profile ID (number)
- `notifications[].user.type`: Type
- `notifications[].user.space_id`: Space ID
- `notifications[].user.user_id`: User ID (number)
- `notifications[].user.avatar`: Avatar
- `notifications[].user.name`: Name
- `notifications[].type`: Type
- `notifications[].starred`: Starred (boolean)
- `notifications[].viewed_on`: Viewed (datetime)
- `notifications[].subscription_id`: Subscription ID
- `notifications[].created_on`: Created (datetime)
- `notifications[].created_by`: Created By
- `notifications[].created_by.avatar`: Avatar (number)
- `notifications[].created_by.avatar_id`: Avatar ID
- `notifications[].created_by.avatar_type`: Avatar Type
- `notifications[].created_by.image`: Image
- `notifications[].created_by.last_seen_on`: Last Seen (datetime)
- `notifications[].created_by.name`: Name
- `notifications[].created_by.id`: ID (number)
- `notifications[].created_by.type`: Type
- `notifications[].created_by.url`: URL (url)
- `notifications[].created_by.user_id`: User ID (number)
- `notifications[].created_via`: Created Via
- `notifications[].created_via.auth_client_id`: Auth Client ID (number)
- `notifications[].created_via.display`: Display (boolean)
- `notifications[].created_via.id`: ID (number)
- `notifications[].created_via.name`: Name
- `notifications[].created_via.url`: URL
- `notifications[].data`: Data
- `notifications[].icon`: Icon
- `notifications[].text`: Text
- `notifications[].text_short`: Short Text

### `podio_get_notifications`

**Get Notifications.** Lists the connected user's Podio notifications, grouped by their context (the item, task, status or conversation they are about), filtered by type, date, viewed or starred state. Limit is capped at 100. Use it to find notification ids and object refs for the other notification actions. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `viewed` | string | no |  | Viewed. "false" returns only unviewed notifications (the inbox), "true" only viewed ones. Leave empty for both. One of `"true"`, `"false"`. |
| `starred` | string | no |  | Starred. "true" returns only starred notifications, "false" only unstarred ones. Leave empty for both. One of `"true"`, `"false"`. |
| `direction` | string | no |  | Direction. "incoming" for notifications sent to you, "outgoing" for ones your actions caused. Defaults to "incoming". One of `"incoming"`, `"outgoing"`. |
| `contextType` | string | no |  | Context Type. Only notifications about this type of object, such as "conversation", "item" or "task". |
| `type` | string | no |  | Notification Type. Only notifications of this type, such as "comment", "creation", "update" or "message". |
| `userId` | string | no |  | Other User ID. Only notifications involving this user, from List Space Members or Get Organization Members. |
| `createdFrom` | string | no |  | Created From. Earliest creation time, as "YYYY-MM-DD HH:MM:SS" in UTC. |
| `createdTo` | string | no |  | Created To. Latest creation time, as "YYYY-MM-DD HH:MM:SS" in UTC. |
| `viewedFrom` | string | no |  | Viewed From. With Viewed set to "false", also returns notifications viewed after this time, as "YYYY-MM-DD HH:MM:SS" in UTC, so paging stays stable. |
| `limit` | number | no |  | Limit. Maximum number of notification groups to return, up to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `notifications`: Notifications
- `notifications[].context`: Context
- `notifications[].context.comment_count`: Comment Count
- `notifications[].context.data`: Data
- `notifications[].context.data.app`: App
- `notifications[].context.data.app.app_id`: App ID (number)
- `notifications[].context.data.app.config`: Configuration
- `notifications[].context.data.app.config.allow_create`: Allow Create (boolean)
- `notifications[].context.data.app.config.allow_edit`: Allow Edit (boolean)
- `notifications[].context.data.app.config.description`: Description
- `notifications[].context.data.app.config.external_id`: External ID
- `notifications[].context.data.app.config.icon`: Icon
- `notifications[].context.data.app.config.icon_id`: Icon ID (number)
- `notifications[].context.data.app.config.item_name`: Item Name
- `notifications[].context.data.app.config.name`: Name
- `notifications[].context.data.app.config.type`: Type
- `notifications[].context.data.app.config.usage`: Usage
- `notifications[].context.data.app.current_revision`: Current Revision (number)
- `notifications[].context.data.app.default_view_id`: Default View ID
- `notifications[].context.data.app.is_default`: Default (boolean)
- `notifications[].context.data.app.item_accounting_info`: Item Usage
- `notifications[].context.data.app.item_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.data.app.item_accounting_info.limit`: Limit (number)
- `notifications[].context.data.app.item_accounting_info.count`: Count (number)
- `notifications[].context.data.app.item_accounting_info.percent`: Percent Used (number)
- `notifications[].context.data.app.link`: Link (url)
- `notifications[].context.data.app.link_add`: Add Link (url)
- `notifications[].context.data.app.sharefile_vault_url`: ShareFile Vault URL
- `notifications[].context.data.app.space_id`: Space ID (number)
- `notifications[].context.data.app.status`: Status
- `notifications[].context.data.app.task_accounting_info`: Task Usage
- `notifications[].context.data.app.task_accounting_info.user_id`: User ID (number)
- `notifications[].context.data.app.task_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.data.app.task_accounting_info.limit`: Limit (number)
- `notifications[].context.data.app.task_accounting_info.count`: Count (number)
- `notifications[].context.data.app.task_accounting_info.percent`: Percent Used (number)
- `notifications[].context.data.app.url_add`: Add URL (url)
- `notifications[].context.data.app.url`: URL (url)
- `notifications[].context.data.app.url_label`: URL Label
- `notifications[].context.data.app.workflow_accounting_info`: Workflow Usage
- `notifications[].context.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.data.app.workflow_accounting_info.limit`: Limit (number)
- `notifications[].context.data.app.workflow_accounting_info.count`: Count (number)
- `notifications[].context.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `notifications[].context.data.batch_id`: Batch ID (number)
- `notifications[].context.data.completed`: Completed (number)
- `notifications[].context.data.created_on`: Created (datetime)
- `notifications[].context.data.ended_on`: Ended (datetime)
- `notifications[].context.data.failed`: Failed (number)
- `notifications[].context.data.file`: File
- `notifications[].context.data.file.description`: Description
- `notifications[].context.data.file.external_file_id`: External File ID
- `notifications[].context.data.file.file_id`: File ID (number)
- `notifications[].context.data.file.hosted_by`: Hosted By
- `notifications[].context.data.file.hosted_by_humanized_name`: Hosted By Name
- `notifications[].context.data.file.link`: Link (url)
- `notifications[].context.data.file.link_target`: Link Target
- `notifications[].context.data.file.mimetype`: MIME Type
- `notifications[].context.data.file.name`: Name
- `notifications[].context.data.file.perma_link`: Permalink
- `notifications[].context.data.file.size`: Size (filesize)
- `notifications[].context.data.file.thumbnail_link`: Thumbnail Link
- `notifications[].context.data.file.uuid_link`: UUID Link
- `notifications[].context.data.name`: Name
- `notifications[].context.data.plugin`: Plugin
- `notifications[].context.data.skipped`: Skipped (number)
- `notifications[].context.data.started_on`: Started (datetime)
- `notifications[].context.data.status`: Status
- `notifications[].context.link`: Link (url)
- `notifications[].context.org`: Organization
- `notifications[].context.org.name`: Name
- `notifications[].context.org.org_id`: Organization ID (number)
- `notifications[].context.org.url`: URL (url)
- `notifications[].context.org.url_label`: URL Label
- `notifications[].context.ref`: Reference
- `notifications[].context.ref.type`: Type
- `notifications[].context.ref.id`: ID (number)
- `notifications[].context.rights`: Rights
- `notifications[].context.space`: Space
- `notifications[].context.space.item_accounting_info`: Item Usage
- `notifications[].context.space.item_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.space.item_accounting_info.limit`: Limit (number)
- `notifications[].context.space.item_accounting_info.count`: Count (number)
- `notifications[].context.space.item_accounting_info.percent`: Percent Used (number)
- `notifications[].context.space.name`: Name
- `notifications[].context.space.org_id`: Organization ID (number)
- `notifications[].context.space.sharefile_vault_url`: ShareFile Vault URL
- `notifications[].context.space.space_id`: Space ID (number)
- `notifications[].context.space.task_accounting_info`: Task Usage
- `notifications[].context.space.task_accounting_info.user_id`: User ID (number)
- `notifications[].context.space.task_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.space.task_accounting_info.limit`: Limit (number)
- `notifications[].context.space.task_accounting_info.count`: Count (number)
- `notifications[].context.space.task_accounting_info.percent`: Percent Used (number)
- `notifications[].context.space.type`: Type
- `notifications[].context.space.url`: URL (url)
- `notifications[].context.space.url_label`: URL Label
- `notifications[].context.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `notifications[].context.space.workflow_accounting_info`: Workflow Usage
- `notifications[].context.space.workflow_accounting_info.org_id`: Organization ID (number)
- `notifications[].context.space.workflow_accounting_info.limit`: Limit (number)
- `notifications[].context.space.workflow_accounting_info.count`: Count (number)
- `notifications[].context.space.workflow_accounting_info.percent`: Percent Used (number)
- `notifications[].context.title`: Title
- `notifications[].notifications`: Notifications
- `notifications[].notifications[].notification_id`: Notification ID (number)
- `notifications[].notifications[].user`: User
- `notifications[].notifications[].user.image`: Image
- `notifications[].notifications[].user.last_seen_on`: Last Seen (datetime)
- `notifications[].notifications[].user.link`: Link (url)
- `notifications[].notifications[].user.org_id`: Organization ID
- `notifications[].notifications[].user.profile_id`: Profile ID (number)
- `notifications[].notifications[].user.type`: Type
- `notifications[].notifications[].user.space_id`: Space ID
- `notifications[].notifications[].user.user_id`: User ID (number)
- `notifications[].notifications[].user.avatar`: Avatar
- `notifications[].notifications[].user.name`: Name
- `notifications[].notifications[].type`: Type
- `notifications[].notifications[].starred`: Starred (boolean)
- `notifications[].notifications[].viewed_on`: Viewed (datetime)
- `notifications[].notifications[].subscription_id`: Subscription ID
- `notifications[].notifications[].created_on`: Created (datetime)
- `notifications[].notifications[].created_by`: Created By
- `notifications[].notifications[].created_by.avatar`: Avatar (number)
- `notifications[].notifications[].created_by.avatar_id`: Avatar ID
- `notifications[].notifications[].created_by.avatar_type`: Avatar Type
- `notifications[].notifications[].created_by.image`: Image
- `notifications[].notifications[].created_by.last_seen_on`: Last Seen (datetime)
- `notifications[].notifications[].created_by.name`: Name
- `notifications[].notifications[].created_by.id`: ID (number)
- `notifications[].notifications[].created_by.type`: Type
- `notifications[].notifications[].created_by.url`: URL (url)
- `notifications[].notifications[].created_by.user_id`: User ID (number)
- `notifications[].notifications[].created_via`: Created Via
- `notifications[].notifications[].created_via.auth_client_id`: Auth Client ID (number)
- `notifications[].notifications[].created_via.display`: Display (boolean)
- `notifications[].notifications[].created_via.id`: ID (number)
- `notifications[].notifications[].created_via.name`: Name
- `notifications[].notifications[].created_via.url`: URL
- `notifications[].notifications[].data`: Data
- `notifications[].notifications[].icon`: Icon
- `notifications[].notifications[].text`: Text
- `notifications[].notifications[].text_short`: Short Text
- `count`: Count (number)

### `podio_mark_all_notifications_as_viewed`

**Mark All Notifications As Viewed.** Marks every notification in the connected user's Podio inbox as viewed, moving them to the viewed archive. To mark one use Mark Notification As Viewed; for one object use Mark Notifications As Viewed By Ref. Needs authentication.

Kind: write, safe to repeat.

No inputs.

### `podio_mark_notification_as_unviewed`

**Mark Notification As Unviewed.** Marks one Podio notification as unviewed, moving it from the viewed archive back to the inbox; Mark Notification As Viewed reverses it. The notification id comes from Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notificationId` | string | yes |  | Notification ID. The id of the notification, from Get Notifications. |

### `podio_mark_notification_as_viewed`

**Mark Notification As Viewed.** Marks one Podio notification as viewed, moving it from the inbox to the viewed archive; Mark Notification As Unviewed reverses it. The notification id comes from Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notificationId` | string | yes |  | Notification ID. The id of the notification, from Get Notifications. |

### `podio_mark_notifications_as_unviewed_by_ref`

**Mark Notifications As Unviewed By Ref.** Marks every Podio notification about one object, such as an item, task or status, as unviewed, moving them back to the inbox; Mark Notifications As Viewed By Ref reverses it. The object type and id come from the context ref of a notification in Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status" or "conversation". |
| `refId` | string | yes |  | Object ID. The id of the object, from the context ref of a notification in Get Notifications. |

### `podio_mark_notifications_as_viewed_by_ref`

**Mark Notifications As Viewed By Ref.** Marks every Podio notification about one object, such as an item, task or status, as viewed, moving them to the viewed archive; Mark Notifications As Unviewed By Ref reverses it. The object type and id come from the context ref of a notification in Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status" or "conversation". |
| `refId` | string | yes |  | Object ID. The id of the object, from the context ref of a notification in Get Notifications. |

### `podio_star_notification`

**Star Notification.** Stars one Podio notification so it shows in the starred list (Get Notifications with Starred set to "true"); Unstar Notification reverses it. The notification id comes from Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notificationId` | string | yes |  | Notification ID. The id of the notification, from Get Notifications. |

### `podio_unstar_notification`

**Unstar Notification.** Removes the star from one Podio notification; Star Notification reverses it. The notification id comes from Get Notifications. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notificationId` | string | yes |  | Notification ID. The id of the notification, from Get Notifications. |

### `podio_create_organization`

**Create Organization.** Creates a whole new Podio organization with the connected user in it; use Create Space to add a workspace to an existing organization instead. There is no action to delete an organization, so it stays once created. The logo file id comes from Upload File. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. The name of the new organization. |
| `logo` | string | no |  | Logo File ID. The file id of an image to use as the logo, from Upload File. |

Output fields:

- `org_id`: Organization ID (number)
- `url`: URL (url)
- `url_label`: URL Label

### `podio_create_organization_app_store_profile`

**Create Organization App Store Profile.** Creates the app market profile of an organization, only if it has none yet; use Update Organization App Store Profile to change an existing one. The organization id comes from List Organizations. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `fields` | JSON | yes |  | Profile Fields. The profile as an object of contact fields to values, such as {"name": "Acme", "mail": ["info@acme.com"], "url": ["https://acme.com"], "about": "..."}. |

Output fields:

- `profile_id`: Profile ID (number)

### `podio_delete_organization_app_store_profile`

**Delete Organization App Store Profile.** Permanently deletes the app market profile of an organization. The organization id comes from List Organizations. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

### `podio_list_all_org_spaces_admin`

**List All Organization Spaces.** Lists every workspace in an organization with its member count and last activity, including workspaces the user is not in (their name and url are then left out); use List Organization Spaces for only the workspaces the user can see. Requires organization admin rights. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `spaces`: Spaces
- `spaces[].created_on`: Created (datetime)
- `spaces[].item_accounting_info`: Item Usage
- `spaces[].item_accounting_info.org_id`: Organization ID (number)
- `spaces[].item_accounting_info.limit`: Limit (number)
- `spaces[].item_accounting_info.count`: Count (number)
- `spaces[].item_accounting_info.percent`: Percent Used (number)
- `spaces[].last_activity_on`: Last Activity (datetime)
- `spaces[].member_count`: Member Count (number)
- `spaces[].name`: Name
- `spaces[].org_id`: Organization ID (number)
- `spaces[].sharefile_vault_url`: ShareFile Vault URL
- `spaces[].space_id`: Space ID (number)
- `spaces[].task_accounting_info`: Task Usage
- `spaces[].task_accounting_info.user_id`: User ID (number)
- `spaces[].task_accounting_info.org_id`: Organization ID (number)
- `spaces[].task_accounting_info.limit`: Limit (number)
- `spaces[].task_accounting_info.count`: Count (number)
- `spaces[].task_accounting_info.percent`: Percent Used (number)
- `spaces[].type`: Type
- `spaces[].url`: URL (url)
- `spaces[].url_label`: URL Label
- `spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `spaces[].workflow_accounting_info`: Workflow Usage
- `spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `spaces[].workflow_accounting_info.limit`: Limit (number)
- `spaces[].workflow_accounting_info.count`: Count (number)
- `spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_organization`

**Get Organization.** Reads one organization: name, url, status, type, user limit, domains and the user's role in it. The organization id comes from List Organizations; use Get Organization by URL when only its url is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `contract_status`: Contract Status
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `domains`: Domains
- `from_sharefile`: From ShareFile (boolean)
- `grants_count`: Grants Count (number)
- `image`: Image
- `logo`: Logo
- `name`: Name
- `org_id`: Organization ID (number)
- `premium`: Premium (boolean)
- `rights`: Rights
- `role`: Role
- `sales_agent_id`: Sales Agent ID (number)
- `segment`: Segment
- `segment_size`: Segment Size (number)
- `sharefile`: ShareFile
- `sharefile_vault_enabled`: ShareFile Vault Enabled (boolean)
- `status`: Status
- `tier`: Tier
- `trial_expired_on`: Trial Expired (datetime)
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `user_limit`: User Limit (number)

### `podio_get_organization_admins`

**Get Organization Admins.** Lists the administrators of an organization with their user and profile ids. Requires organization admin rights. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `admins`: Admins
- `count`: Count (number)

### `podio_get_organization_app_store_profile`

**Get Organization App Store Profile.** Reads the app market profile of an organization, if it has one. The organization id comes from List Organizations. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `external_id`: External ID
- `image`: Image
- `last_seen_on`: Last Seen (datetime)
- `link`: Link
- `org_id`: Organization ID (number)
- `profile_id`: Profile ID (number)
- `type`: Type
- `rights`: Rights
- `space_id`: Space ID
- `user_id`: User ID
- `about`: About
- `name`: Name

### `podio_get_organization_by_url`

**Get Organization by URL.** Reads the organization that a Podio URL belongs to, such as https://company.podio.com or any page under it; use Get Organization when the id is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. A full Podio URL in the organization, such as https://company.podio.com/intranet. |

Output fields:

- `contract_status`: Contract Status
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `domains`: Domains
- `from_sharefile`: From ShareFile (boolean)
- `grants_count`: Grants Count (number)
- `image`: Image
- `logo`: Logo
- `name`: Name
- `org_id`: Organization ID (number)
- `premium`: Premium (boolean)
- `rights`: Rights
- `role`: Role
- `sales_agent_id`: Sales Agent ID (number)
- `segment`: Segment
- `segment_size`: Segment Size (number)
- `sharefile`: ShareFile
- `sharefile_vault_enabled`: ShareFile Vault Enabled (boolean)
- `status`: Status
- `tier`: Tier
- `trial_expired_on`: Trial Expired (datetime)
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `user_limit`: User Limit (number)

### `podio_get_organization_login_report`

**Get Organization Login Report.** Lists, per week counting back from last week, the total number of users in an organization and how many logged in. Requires organization admin rights. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `limit` | number | no |  | Limit. Number of weeks to return, at most 16. Defaults to 4. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `weeks`: Weeks
- `weeks[].active`: Active (number)
- `weeks[].date`: Date (date)
- `weeks[].total`: Total (number)
- `count`: Count (number)

### `podio_get_organization_member`

**Get Organization Member.** Reads one member of an organization: account email, profile, employee flag, organization role and how many workspaces they are in. The organization id comes from List Organizations and the user id from Get Organization Members or Search Organization Members. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `userId` | string | yes |  | User ID. The id of the user, from Get Organization Members or Search Organization Members. |

Output fields:

- `admin`: Admin (boolean)
- `employee`: Employee (boolean)
- `profile`: Profile
- `profile.external_id`: External ID
- `profile.image`: Image
- `profile.last_seen_on`: Last Seen (datetime)
- `profile.link`: Link (url)
- `profile.org_id`: Organization ID
- `profile.profile_id`: Profile ID (number)
- `profile.type`: Type
- `profile.space_id`: Space ID
- `profile.user_id`: User ID (number)
- `profile.country`: Country
- `profile.mail`: Email
- `profile.name`: Name
- `role`: Role
- `role_type`: Role Type
- `space_memberships`: Space Memberships (number)
- `tier`: Tier
- `user`: User
- `user.domain`: Domain
- `user.is_partner`: Partner (boolean)
- `user.mail`: Email (email)
- `user.sf_mail`: ShareFile Email
- `user.user_id`: User ID (number)

### `podio_get_organization_members`

**Get Organization Members.** Lists the active and invited members of an organization, filtered by member type or a search term and sorted by name or last seen. Requires organization admin rights; use Search Organization Members otherwise. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `memberType` | string | no |  | Member Type. Only return members of this type. One of `"employee"`, `"external"`, `"admin"`, `"regular"`, `"guest"`, `"premium"`. |
| `query` | string | no |  | Search Term. Only return members matching this term. |
| `sortBy` | string | no |  | Sort By. Sort order of the results. Defaults to "name". One of `"name"`, `"last_seen_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending. Defaults to "false". One of `"true"`, `"false"`. |
| `limit` | number | no |  | Limit. Maximum number of results to return. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `members`: Members
- `members[].admin`: Admin (boolean)
- `members[].employee`: Employee (boolean)
- `members[].profile`: Profile
- `members[].profile.external_id`: External ID
- `members[].profile.image`: Image
- `members[].profile.last_seen_on`: Last Seen (datetime)
- `members[].profile.link`: Link (url)
- `members[].profile.org_id`: Organization ID
- `members[].profile.profile_id`: Profile ID (number)
- `members[].profile.type`: Type
- `members[].profile.space_id`: Space ID
- `members[].profile.user_id`: User ID (number)
- `members[].profile.app_store_about`: App Store About
- `members[].profile.app_store_organization`: App Store Organization
- `members[].profile.app_store_title`: App Store Title
- `members[].profile.app_store_url`: App Store URL (url)
- `members[].profile.mail`: Email
- `members[].profile.name`: Name
- `members[].profile.phone`: Phone
- `members[].profile.country`: Country
- `members[].role`: Role
- `members[].role_type`: Role Type
- `members[].space_memberships`: Space Memberships (number)
- `members[].tier`: Tier
- `members[].user`: User
- `members[].user.domain`: Domain
- `members[].user.is_partner`: Partner (boolean)
- `members[].user.mail`: Email (email)
- `members[].user.sf_mail`: ShareFile Email
- `members[].user.user_id`: User ID (number)
- `count`: Count (number)

### `podio_list_organizations`

**List Organizations.** Lists every organization the connected user is a member of, each with the user's role and rights and the workspaces in it the user belongs to. This is the source of organization ids and a source of space ids. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `organizations`: Organizations
- `organizations[].contract_status`: Contract Status
- `organizations[].domains`: Domains
- `organizations[].grants_count`: Grants Count (number)
- `organizations[].image`: Image
- `organizations[].logo`: Logo
- `organizations[].name`: Name
- `organizations[].org_id`: Organization ID (number)
- `organizations[].premium`: Premium (boolean)
- `organizations[].rights`: Rights
- `organizations[].role`: Role
- `organizations[].sales_agent_id`: Sales Agent ID (number)
- `organizations[].segment`: Segment
- `organizations[].segment_size`: Segment Size (number)
- `organizations[].status`: Status
- `organizations[].tier`: Tier
- `organizations[].trial_expired_on`: Trial Expired (datetime)
- `organizations[].type`: Type
- `organizations[].url`: URL (url)
- `organizations[].url_label`: URL Label
- `organizations[].user_limit`: User Limit (number)
- `organizations[].rank`: Rank (number)
- `organizations[].spaces`: Spaces
- `organizations[].spaces[].archived`: Archived (boolean)
- `organizations[].spaces[].item_accounting_info`: Item Usage
- `organizations[].spaces[].item_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].item_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].item_accounting_info.count`: Count (number)
- `organizations[].spaces[].item_accounting_info.percent`: Percent Used (number)
- `organizations[].spaces[].name`: Name
- `organizations[].spaces[].org_id`: Organization ID (number)
- `organizations[].spaces[].premium`: Premium (boolean)
- `organizations[].spaces[].push`: Push
- `organizations[].spaces[].push.channel`: Channel
- `organizations[].spaces[].push.timestamp`: Timestamp (number)
- `organizations[].spaces[].push.signature`: Signature
- `organizations[].spaces[].push.expires_in`: Expires In (Seconds) (duration)
- `organizations[].spaces[].rights`: Rights
- `organizations[].spaces[].role`: Role
- `organizations[].spaces[].sharefile_vault_url`: ShareFile Vault URL
- `organizations[].spaces[].space_id`: Space ID (number)
- `organizations[].spaces[].task_accounting_info`: Task Usage
- `organizations[].spaces[].task_accounting_info.user_id`: User ID (number)
- `organizations[].spaces[].task_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].task_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].task_accounting_info.count`: Count (number)
- `organizations[].spaces[].task_accounting_info.percent`: Percent Used (number)
- `organizations[].spaces[].tier`: Tier
- `organizations[].spaces[].type`: Type
- `organizations[].spaces[].url`: URL (url)
- `organizations[].spaces[].url_label`: URL Label
- `organizations[].spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `organizations[].spaces[].workflow_accounting_info`: Workflow Usage
- `organizations[].spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].workflow_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].workflow_accounting_info.count`: Count (number)
- `organizations[].spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `organizations[].spaces[].rank`: Rank (number)
- `organizations[].spaces[].top`: Top (boolean)
- `count`: Count (number)

### `podio_get_shared_organizations`

**Get Shared Organizations.** Lists the organizations and workspaces the connected user shares with another user, sorted by name. The user id comes from Get Organization Members or Search Organization Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The id of the other user, from Get Organization Members or Search Organization Members. |

Output fields:

- `organizations`: Organizations
- `organizations[].contract_status`: Contract Status
- `organizations[].domains`: Domains
- `organizations[].image`: Image
- `organizations[].logo`: Logo
- `organizations[].name`: Name
- `organizations[].org_id`: Organization ID (number)
- `organizations[].premium`: Premium (boolean)
- `organizations[].segment`: Segment
- `organizations[].segment_size`: Segment Size (number)
- `organizations[].status`: Status
- `organizations[].tier`: Tier
- `organizations[].type`: Type
- `organizations[].url`: URL (url)
- `organizations[].url_label`: URL Label
- `organizations[].spaces`: Spaces
- `organizations[].spaces[].item_accounting_info`: Item Usage
- `organizations[].spaces[].item_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].item_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].item_accounting_info.count`: Count (number)
- `organizations[].spaces[].item_accounting_info.percent`: Percent Used (number)
- `organizations[].spaces[].name`: Name
- `organizations[].spaces[].org_id`: Organization ID (number)
- `organizations[].spaces[].sharefile_vault_url`: ShareFile Vault URL
- `organizations[].spaces[].space_id`: Space ID (number)
- `organizations[].spaces[].task_accounting_info`: Task Usage
- `organizations[].spaces[].task_accounting_info.user_id`: User ID (number)
- `organizations[].spaces[].task_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].task_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].task_accounting_info.count`: Count (number)
- `organizations[].spaces[].task_accounting_info.percent`: Percent Used (number)
- `organizations[].spaces[].type`: Type
- `organizations[].spaces[].url`: URL (url)
- `organizations[].spaces[].url_label`: URL Label
- `organizations[].spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `organizations[].spaces[].workflow_accounting_info`: Workflow Usage
- `organizations[].spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `organizations[].spaces[].workflow_accounting_info.limit`: Limit (number)
- `organizations[].spaces[].workflow_accounting_info.count`: Count (number)
- `organizations[].spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_space_by_org_url`

**Get Space by Organization URL.** Reads the workspace in an organization whose URL label matches, such as "intranet" for https://company.podio.com/intranet. The organization id comes from List Organizations or Get Organization by URL; use Get Space when the space id is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `url` | string | yes |  | Space URL Label. The URL label of the workspace, such as "intranet". |

Output fields:

- `auto_join`: Auto Join (boolean)
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `description`: Description
- `is_overdue`: Overdue (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `name`: Name
- `org_id`: Organization ID (number)
- `owner`: Owner
- `owner.type`: Type
- `owner.id`: ID (number)
- `post_on_new_app`: Post On New App (boolean)
- `post_on_new_member`: Post On New Member (boolean)
- `premium`: Premium (boolean)
- `privacy`: Privacy
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `rights`: Rights
- `role`: Role
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `tier`: Tier
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `v8_engine_updated`: V8 Engine Updated (boolean)
- `video`: Video
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)

### `podio_get_space_memberships_for_org_member`

**Get Space Memberships for Organization Member.** Lists every workspace membership a member has in an organization, with their role and grant count; names and urls are left out for workspaces the caller is not in. Requires organization admin rights. The organization id comes from List Organizations and the user id from Get Organization Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `userId` | string | yes |  | User ID. The id of the user, from Get Organization Members or Search Organization Members. |

Output fields:

- `memberships`: Memberships
- `memberships[].grants`: Grants (number)
- `memberships[].role`: Role
- `memberships[].space`: Space
- `memberships[].space.item_accounting_info`: Item Usage
- `memberships[].space.item_accounting_info.org_id`: Organization ID (number)
- `memberships[].space.item_accounting_info.limit`: Limit (number)
- `memberships[].space.item_accounting_info.count`: Count (number)
- `memberships[].space.item_accounting_info.percent`: Percent Used (number)
- `memberships[].space.name`: Name
- `memberships[].space.org_id`: Organization ID (number)
- `memberships[].space.sharefile_vault_url`: ShareFile Vault URL
- `memberships[].space.space_id`: Space ID (number)
- `memberships[].space.task_accounting_info`: Task Usage
- `memberships[].space.task_accounting_info.user_id`: User ID (number)
- `memberships[].space.task_accounting_info.org_id`: Organization ID (number)
- `memberships[].space.task_accounting_info.limit`: Limit (number)
- `memberships[].space.task_accounting_info.count`: Count (number)
- `memberships[].space.task_accounting_info.percent`: Percent Used (number)
- `memberships[].space.type`: Type
- `memberships[].space.url`: URL (url)
- `memberships[].space.url_label`: URL Label
- `memberships[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `memberships[].space.workflow_accounting_info`: Workflow Usage
- `memberships[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `memberships[].space.workflow_accounting_info.limit`: Limit (number)
- `memberships[].space.workflow_accounting_info.count`: Count (number)
- `memberships[].space.workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_list_org_spaces`

**List Organization Spaces.** Lists the workspaces of an organization with their full details; use List All Organization Spaces as an organization admin to include workspaces the user is not in. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `spaces`: Spaces
- `spaces[].auto_join`: Auto Join (boolean)
- `spaces[].created_by`: Created By
- `spaces[].created_by.image`: Image
- `spaces[].created_by.last_seen_on`: Last Seen (datetime)
- `spaces[].created_by.link`: Link (url)
- `spaces[].created_by.org_id`: Organization ID
- `spaces[].created_by.profile_id`: Profile ID (number)
- `spaces[].created_by.type`: Type
- `spaces[].created_by.space_id`: Space ID
- `spaces[].created_by.user_id`: User ID (number)
- `spaces[].created_by.avatar`: Avatar
- `spaces[].created_by.name`: Name
- `spaces[].created_on`: Created (datetime)
- `spaces[].description`: Description
- `spaces[].is_overdue`: Overdue (boolean)
- `spaces[].item_accounting_info`: Item Usage
- `spaces[].item_accounting_info.org_id`: Organization ID (number)
- `spaces[].item_accounting_info.limit`: Limit (number)
- `spaces[].item_accounting_info.count`: Count (number)
- `spaces[].item_accounting_info.percent`: Percent Used (number)
- `spaces[].name`: Name
- `spaces[].org_id`: Organization ID (number)
- `spaces[].owner`: Owner
- `spaces[].owner.type`: Type
- `spaces[].owner.id`: ID (number)
- `spaces[].post_on_new_app`: Post On New App (boolean)
- `spaces[].post_on_new_member`: Post On New Member (boolean)
- `spaces[].premium`: Premium (boolean)
- `spaces[].privacy`: Privacy
- `spaces[].push`: Push
- `spaces[].push.channel`: Channel
- `spaces[].push.timestamp`: Timestamp (number)
- `spaces[].push.signature`: Signature
- `spaces[].push.expires_in`: Expires In (Seconds) (duration)
- `spaces[].rights`: Rights
- `spaces[].role`: Role
- `spaces[].sharefile_vault_url`: ShareFile Vault URL
- `spaces[].space_id`: Space ID (number)
- `spaces[].subscribed`: Subscribed (boolean)
- `spaces[].task_accounting_info`: Task Usage
- `spaces[].task_accounting_info.user_id`: User ID (number)
- `spaces[].task_accounting_info.org_id`: Organization ID (number)
- `spaces[].task_accounting_info.limit`: Limit (number)
- `spaces[].task_accounting_info.count`: Count (number)
- `spaces[].task_accounting_info.percent`: Percent Used (number)
- `spaces[].tier`: Tier
- `spaces[].type`: Type
- `spaces[].url`: URL (url)
- `spaces[].url_label`: URL Label
- `spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `spaces[].video`: Video
- `spaces[].workflow_accounting_info`: Workflow Usage
- `spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `spaces[].workflow_accounting_info.limit`: Limit (number)
- `spaces[].workflow_accounting_info.count`: Count (number)
- `spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_search_organization_members`

**Search Organization Members.** Finds members of an organization whose name matches a search term; works without organization admin rights, unlike Get Organization Members. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `query` | string | yes |  | Search Term. The name, or part of it, to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return. |

Output fields:

- `members`: Members
- `members[].admin`: Admin (boolean)
- `members[].employee`: Employee (boolean)
- `members[].profile`: Profile
- `members[].profile.external_id`: External ID
- `members[].profile.image`: Image
- `members[].profile.last_seen_on`: Last Seen (datetime)
- `members[].profile.link`: Link (url)
- `members[].profile.org_id`: Organization ID
- `members[].profile.profile_id`: Profile ID (number)
- `members[].profile.type`: Type
- `members[].profile.space_id`: Space ID
- `members[].profile.user_id`: User ID (number)
- `members[].profile.app_store_about`: App Store About
- `members[].profile.app_store_organization`: App Store Organization
- `members[].profile.app_store_title`: App Store Title
- `members[].profile.app_store_url`: App Store URL (url)
- `members[].profile.mail`: Email
- `members[].profile.name`: Name
- `members[].profile.phone`: Phone
- `members[].profile.country`: Country
- `members[].role`: Role
- `members[].role_type`: Role Type
- `members[].space_memberships`: Space Memberships (number)
- `members[].tier`: Tier
- `members[].user`: User
- `members[].user.domain`: Domain
- `members[].user.is_partner`: Partner (boolean)
- `members[].user.mail`: Email (email)
- `members[].user.sf_mail`: ShareFile Email
- `members[].user.user_id`: User ID (number)
- `count`: Count (number)

### `podio_update_organization`

**Update Organization.** Changes the name, URL subdomain or logo of an organization; only the fields given are sent, and renaming does not change the URL. The organization id comes from List Organizations and the logo file id from Upload File. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `name` | string | no |  | Name. The new name of the organization. |
| `urlLabel` | string | no |  | URL Label. The new subdomain of the organization URL. |
| `logo` | string | no |  | Logo File ID. The file id of an image to use as the logo, from Upload File. |

### `podio_update_organization_app_store_profile`

**Update Organization App Store Profile.** Sets fields on the app market profile of an organization; use Create Organization App Store Profile when it has none yet. The organization id comes from List Organizations. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `fields` | JSON | yes |  | Profile Fields. The fields to set, as an object of contact fields to values, such as {"about": "...", "url": ["https://acme.com"]}. |

### `podio_answer_question`

**Answer Question.** Answers one Podio question (a poll on a status update or comment) for the connected user by picking one of its options. The question id and option ids come from the questions on Get Status or Get Comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Question ID. The id of the question. |
| `questionOptionId` | string | yes |  | Option ID. The id of the option to pick, from the question options on Get Status or Get Comment. |

### `podio_create_question`

**Create Question.** Adds a question (a poll with fixed answer options) to one Podio status update or comment. Each call adds another question. The status id comes from Get Status or the stream actions, the comment id from Get Comment; the new question id goes to Answer Question and Get Question Answers. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object the question goes on: "status" or "comment". One of `"status"`, `"comment"`. |
| `refId` | string | yes |  | Object ID. The id of the status (from Get Status or the stream) or comment (from Get Comment). |
| `text` | string | yes |  | Question. The text of the question. |
| `options` | array | yes |  | Options. The answer options, one text per option. |

Output fields:

- `question_id`: Question ID (number)

### `podio_get_question_answers`

**Get Question Answers.** Lists who answered one Podio question (a poll on a status update or comment) and which option each user picked. The question id comes from Create Question or from the questions on Get Status or Get Comment. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `questionId` | string | yes |  | Question ID. The id of the question. |

Output fields:

- `answers`: Answers
- `answers[].question_option_id`: Question Option ID (number)
- `answers[].user`: User
- `answers[].user.image`: Image
- `answers[].user.last_seen_on`: Last Seen (datetime)
- `answers[].user.link`: Link (url)
- `answers[].user.org_id`: Organization ID
- `answers[].user.profile_id`: Profile ID (number)
- `answers[].user.type`: Type
- `answers[].user.space_id`: Space ID
- `answers[].user.user_id`: User ID (number)
- `answers[].user.avatar`: Avatar
- `answers[].user.name`: Name
- `count`: Count (number)

### `podio_add_rating`

**Add Rating.** Sets the connected user's rating of one type on a Podio object, such as a like on an item or a fivestar score; posting again replaces the earlier rating of that type. Podio marks this endpoint deprecated. Remove Rating undoes it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `ratingType` | string | yes |  | Rating Type. The kind of rating: like, approved, rsvp, fivestar, yesno or thumbs. One of `"like"`, `"approved"`, `"rsvp"`, `"fivestar"`, `"yesno"`, `"thumbs"`. |
| `value` | number | yes |  | Value. The rating value: like 1; fivestar 1 to 5; approved, yesno and thumbs 0 or 1; rsvp 0 (attend), 1 (not attend) or 2 (maybe). |

Output fields:

- `rating_id`: Rating ID (number)

### `podio_list_ratings`

**List Ratings.** Reads all ratings on one Podio object, grouped by each rating type enabled on it, with the count and users per value. For one rating type with its fivestar average use Get Ratings; for just the like count use Get Like Count. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |

Output fields:

- `like`: Like
- `like.average`: Average
- `like.counts`: Counts (an object whose keys vary)
- `like.counts.total`: Total (number)
- `like.counts.users`: Users
- `like.counts.users[].image`: Image
- `like.counts.users[].last_seen_on`: Last Seen (datetime)
- `like.counts.users[].link`: Link (url)
- `like.counts.users[].org_id`: Organization ID
- `like.counts.users[].profile_id`: Profile ID (number)
- `like.counts.users[].type`: Type
- `like.counts.users[].space_id`: Space ID
- `like.counts.users[].user_id`: User ID (number)
- `like.counts.users[].avatar`: Avatar
- `like.counts.users[].name`: Name

### `podio_get_like_count`

**Get Like Count.** Reads the number of users who liked one Podio object. To see who liked it, use Get Who Liked Object. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |

Output fields:

- `like_count`: Like Count (number)

### `podio_get_rating`

**Get Rating.** Reads the rating value a given user gave a Podio object for one rating type. For the connected user use Get Own Rating. The user id comes from List Space Members or Get Ratings. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `ratingType` | string | yes |  | Rating Type. The kind of rating: like, approved, rsvp, fivestar, yesno or thumbs. One of `"like"`, `"approved"`, `"rsvp"`, `"fivestar"`, `"yesno"`, `"thumbs"`. |
| `userId` | string | yes |  | User ID. The id of the user, from List Space Members or the users in Get Ratings. |

Output fields:

- `value`: Value (number)

### `podio_get_own_rating`

**Get Own Rating.** Reads the rating value the connected user gave a Podio object for one rating type. For another user use Get Rating. Podio marks this endpoint deprecated. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `ratingType` | string | yes |  | Rating Type. The kind of rating: like, approved, rsvp, fivestar, yesno or thumbs. One of `"like"`, `"approved"`, `"rsvp"`, `"fivestar"`, `"yesno"`, `"thumbs"`. |

Output fields:

- `value`: Value (number)

### `podio_get_ratings`

**Get Ratings.** Reads one rating type on a Podio object: the count and users per value, plus the average for fivestar. For every rating type at once use List Ratings. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `ratingType` | string | yes |  | Rating Type. The kind of rating: like, approved, rsvp, fivestar, yesno or thumbs. One of `"like"`, `"approved"`, `"rsvp"`, `"fivestar"`, `"yesno"`, `"thumbs"`. |

Output fields:

- `average`: Average
- `counts`: Counts (an object whose keys vary)
- `counts.total`: Total (number)
- `counts.users`: Users
- `counts.users[].image`: Image
- `counts.users[].last_seen_on`: Last Seen (datetime)
- `counts.users[].link`: Link (url)
- `counts.users[].org_id`: Organization ID
- `counts.users[].profile_id`: Profile ID (number)
- `counts.users[].type`: Type
- `counts.users[].space_id`: Space ID
- `counts.users[].user_id`: User ID (number)
- `counts.users[].avatar`: Avatar
- `counts.users[].name`: Name

### `podio_get_who_liked_object`

**Get Who Liked Object.** Lists the profiles of the users who liked one Podio object, up to Limit. For only the number of likes use Get Like Count. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `limit` | number | no |  | Limit. Maximum number of profiles to return. Defaults to 10. |

Output fields:

- `profiles`: Profiles
- `profiles[].image`: Image
- `profiles[].last_seen_on`: Last Seen (datetime)
- `profiles[].link`: Link (url)
- `profiles[].org_id`: Organization ID
- `profiles[].profile_id`: Profile ID (number)
- `profiles[].type`: Type
- `profiles[].space_id`: Space ID
- `profiles[].user_id`: User ID (number)
- `profiles[].avatar`: Avatar
- `profiles[].name`: Name
- `count`: Count (number)

### `podio_remove_rating`

**Remove Rating.** Removes the connected user's own rating of one type from a Podio object, such as un-liking an item; Add Rating sets it again. Podio marks this endpoint deprecated. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the rated object, such as "item", "status", "comment" or "file". |
| `refId` | string | yes |  | Object ID. The id of the rated object, such as an item id from Filter Items or a status id from Get Status. |
| `ratingType` | string | yes |  | Rating Type. The kind of rating: like, approved, rsvp, fivestar, yesno or thumbs. One of `"like"`, `"approved"`, `"rsvp"`, `"fivestar"`, `"yesno"`, `"thumbs"`. |

### `podio_create_or_update_recurrence`

**Create or Update Recurrence.** Sets the repeat schedule of one Podio object, such as a task, replacing any schedule already there: weekly on given weekdays, monthly on the same weekday or day of month, or yearly, every Step periods until an optional end date. Use Get Recurrence to read the current schedule and Delete Recurrence to stop it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object that repeats, such as "task". |
| `refId` | string | yes |  | Object ID. The id of the object, e.g. a task id from List Tasks or Get Task. |
| `name` | string | yes |  | Frequency. How often the object repeats. One of `"weekly"`, `"monthly"`, `"yearly"`. |
| `days` | array | no |  | Weekdays. For "weekly": the weekdays to repeat on, e.g. ["monday", "thursday"]. |
| `repeatOn` | string | no |  | Repeat On. For "monthly": "day_of_week" repeats on the same weekday of the month, "day_of_month" on the same date. One of `"day_of_week"`, `"day_of_month"`. |
| `step` | number | yes |  | Step. Repeat every this many weeks, months or years; 1 or more. |
| `until` | string | no |  | Until. The last date the object may repeat on, as YYYY-MM-DD. |

### `podio_delete_recurrence`

**Delete Recurrence.** Permanently removes the repeat schedule from one Podio object, such as a task; the object itself is kept. Use Create or Update Recurrence to set a schedule again. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object that repeats, such as "task". |
| `refId` | string | yes |  | Object ID. The id of the object, e.g. a task id from List Tasks or Get Task. |

### `podio_get_recurrence`

**Get Recurrence.** Reads the repeat schedule of one Podio object, such as a task: weekly, monthly or yearly, its step, weekdays and end date. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object that repeats, such as "task". |
| `refId` | string | yes |  | Object ID. The id of the object, e.g. a task id from List Tasks or Get Task. |

Output fields:

- `config`: Configuration
- `config.days`: Days
- `name`: Name
- `step`: Step (number)
- `until`: Until (date)

### `podio_count_user_profiles_with_access_to_object`

**Count User Profiles With Access to Object.** Counts the users other than the connected user who can access one Podio object, through a grant or as members of its workspace. Use Get User Profiles With Access to Object to see who they are. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from the action that returns that object. |

Output fields:

- `count`: Count (number)

### `podio_get_object_reference`

**Get Object Reference.** Reads a short summary of any Podio object by type and id: its title, link, creator, creation time and type-specific data, optionally with how many users can access it. Use it to describe an object found in a stream, notification or reference without knowing which get action fits. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from the action that returns that object. |
| `accessorCount` | string | no |  | Include Accessor Count. "true" adds the number of users who can access the object. Defaults to "false". One of `"true"`, `"false"`. |
| `contextType` | string | no |  | Context Type. The type of the context to check the reference against; only "app" is supported. One of `"app"`. |
| `contextId` | string | no |  | Context ID. The id of the context, e.g. an app id from Get App. |

Output fields:

- `accessor_count`: Accessor Count (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `data`: Data
- `data.app`: App
- `data.app.app_id`: App ID (number)
- `data.app.config`: Configuration
- `data.app.config.icon`: Icon
- `data.app.config.icon_id`: Icon ID (number)
- `data.app.config.item_name`: Item Name
- `data.app.config.name`: Name
- `data.app.config.type`: Type
- `data.app.current_revision`: Current Revision (number)
- `data.app.default_view_id`: Default View ID
- `data.app.icon`: Icon
- `data.app.icon_id`: Icon ID (number)
- `data.app.is_default`: Default (boolean)
- `data.app.item_accounting_info`: Item Usage
- `data.app.item_accounting_info.org_id`: Organization ID (number)
- `data.app.item_accounting_info.limit`: Limit (number)
- `data.app.item_accounting_info.count`: Count (number)
- `data.app.item_accounting_info.percent`: Percent Used (number)
- `data.app.item_name`: Item Name
- `data.app.link`: Link (url)
- `data.app.link_add`: Add Link (url)
- `data.app.name`: Name
- `data.app.sharefile_vault_url`: ShareFile Vault URL
- `data.app.space_id`: Space ID (number)
- `data.app.status`: Status
- `data.app.task_accounting_info`: Task Usage
- `data.app.task_accounting_info.user_id`: User ID (number)
- `data.app.task_accounting_info.org_id`: Organization ID (number)
- `data.app.task_accounting_info.limit`: Limit (number)
- `data.app.task_accounting_info.count`: Count (number)
- `data.app.task_accounting_info.percent`: Percent Used (number)
- `data.app.url_add`: Add URL (url)
- `data.app.url`: URL (url)
- `data.app.url_label`: URL Label
- `data.app.workflow_accounting_info`: Workflow Usage
- `data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `data.app.workflow_accounting_info.limit`: Limit (number)
- `data.app.workflow_accounting_info.count`: Count (number)
- `data.app.workflow_accounting_info.percent`: Percent Used (number)
- `data.app_item_id`: App Item ID (number)
- `data.created_by`: Created By
- `data.created_by.avatar`: Avatar
- `data.created_by.avatar_id`: Avatar ID
- `data.created_by.avatar_type`: Avatar Type
- `data.created_by.image`: Image
- `data.created_by.last_seen_on`: Last Seen (datetime)
- `data.created_by.name`: Name
- `data.created_by.id`: ID (number)
- `data.created_by.type`: Type
- `data.created_by.url`: URL (url)
- `data.created_by.user_id`: User ID (number)
- `data.created_on`: Created (datetime)
- `data.created_via`: Created Via
- `data.created_via.auth_client_id`: Auth Client ID (number)
- `data.created_via.display`: Display (boolean)
- `data.created_via.id`: ID (number)
- `data.created_via.name`: Name
- `data.created_via.url`: URL
- `data.excerpt`: Excerpt
- `data.excerpt.label`: Label
- `data.excerpt.text`: Text
- `data.item_id`: Item ID (number)
- `data.link`: Link (url)
- `data.revision`: Revision (number)
- `data.initial_revision`: Initial Revision
- `data.initial_revision.created_by`: Created By
- `data.initial_revision.created_by.avatar`: Avatar
- `data.initial_revision.created_by.avatar_id`: Avatar ID
- `data.initial_revision.created_by.avatar_type`: Avatar Type
- `data.initial_revision.created_by.image`: Image
- `data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `data.initial_revision.created_by.name`: Name
- `data.initial_revision.created_by.id`: ID (number)
- `data.initial_revision.created_by.type`: Type
- `data.initial_revision.created_by.url`: URL (url)
- `data.initial_revision.created_by.user_id`: User ID (number)
- `data.initial_revision.created_on`: Created (datetime)
- `data.initial_revision.created_via`: Created Via
- `data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `data.initial_revision.created_via.display`: Display (boolean)
- `data.initial_revision.created_via.id`: ID (number)
- `data.initial_revision.created_via.name`: Name
- `data.initial_revision.created_via.url`: URL
- `data.initial_revision.item_revision_id`: Item Revision ID (number)
- `data.initial_revision.revision`: Revision (number)
- `data.initial_revision.type`: Type
- `data.initial_revision.user`: User
- `data.initial_revision.user.avatar`: Avatar
- `data.initial_revision.user.avatar_id`: Avatar ID
- `data.initial_revision.user.avatar_type`: Avatar Type
- `data.initial_revision.user.image`: Image
- `data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `data.initial_revision.user.name`: Name
- `data.initial_revision.user.id`: ID (number)
- `data.initial_revision.user.type`: Type
- `data.initial_revision.user.url`: URL (url)
- `data.initial_revision.user.user_id`: User ID (number)
- `data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `data.sharefile_vault_url`: ShareFile Vault URL
- `data.title`: Title
- `id`: ID (number)
- `link`: Link (url)
- `title`: Title
- `type`: Type
- `type_name`: Type Name

### `podio_get_user_profiles_with_access_to_object`

**Get User Profiles With Access to Object.** Lists the profiles of users who can access one Podio object, either through an explicit grant or as members of its workspace. Use Count User Profiles With Access to Object when only the number is needed. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from the action that returns that object. |
| `limit` | number | no |  | Limit. Maximum number of profiles to return for each access type. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `profiles`: Profiles
- `count`: Count (number)

### `podio_resolve_url`

**Resolve URL.** Turns a Podio web URL into the object it points at, with its type and id, so a link a user pasted can be passed to other actions. Supports item, task, file and status permalinks, app, space, user profile and app market URLs; fails with not found or access denied otherwise. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The Podio URL to resolve, e.g. https://podio.com/org/space/apps/app/items/1. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `data`: Data
- `data.app`: App
- `data.app.app_id`: App ID (number)
- `data.app.config`: Configuration
- `data.app.config.icon`: Icon
- `data.app.config.icon_id`: Icon ID (number)
- `data.app.config.item_name`: Item Name
- `data.app.config.name`: Name
- `data.app.config.type`: Type
- `data.app.current_revision`: Current Revision (number)
- `data.app.default_view_id`: Default View ID
- `data.app.icon`: Icon
- `data.app.icon_id`: Icon ID (number)
- `data.app.is_default`: Default (boolean)
- `data.app.item_accounting_info`: Item Usage
- `data.app.item_accounting_info.org_id`: Organization ID (number)
- `data.app.item_accounting_info.limit`: Limit (number)
- `data.app.item_accounting_info.count`: Count (number)
- `data.app.item_accounting_info.percent`: Percent Used (number)
- `data.app.item_name`: Item Name
- `data.app.link`: Link (url)
- `data.app.link_add`: Add Link (url)
- `data.app.name`: Name
- `data.app.sharefile_vault_url`: ShareFile Vault URL
- `data.app.space_id`: Space ID (number)
- `data.app.status`: Status
- `data.app.task_accounting_info`: Task Usage
- `data.app.task_accounting_info.user_id`: User ID (number)
- `data.app.task_accounting_info.org_id`: Organization ID (number)
- `data.app.task_accounting_info.limit`: Limit (number)
- `data.app.task_accounting_info.count`: Count (number)
- `data.app.task_accounting_info.percent`: Percent Used (number)
- `data.app.url_add`: Add URL (url)
- `data.app.url`: URL (url)
- `data.app.url_label`: URL Label
- `data.app.workflow_accounting_info`: Workflow Usage
- `data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `data.app.workflow_accounting_info.limit`: Limit (number)
- `data.app.workflow_accounting_info.count`: Count (number)
- `data.app.workflow_accounting_info.percent`: Percent Used (number)
- `data.app_item_id`: App Item ID (number)
- `data.created_by`: Created By
- `data.created_by.avatar`: Avatar
- `data.created_by.avatar_id`: Avatar ID
- `data.created_by.avatar_type`: Avatar Type
- `data.created_by.image`: Image
- `data.created_by.last_seen_on`: Last Seen (datetime)
- `data.created_by.name`: Name
- `data.created_by.id`: ID (number)
- `data.created_by.type`: Type
- `data.created_by.url`: URL (url)
- `data.created_by.user_id`: User ID (number)
- `data.created_on`: Created (datetime)
- `data.created_via`: Created Via
- `data.created_via.auth_client_id`: Auth Client ID (number)
- `data.created_via.display`: Display (boolean)
- `data.created_via.id`: ID (number)
- `data.created_via.name`: Name
- `data.created_via.url`: URL
- `data.excerpt`: Excerpt
- `data.excerpt.label`: Label
- `data.excerpt.text`: Text
- `data.item_id`: Item ID (number)
- `data.link`: Link (url)
- `data.revision`: Revision (number)
- `data.initial_revision`: Initial Revision
- `data.initial_revision.created_by`: Created By
- `data.initial_revision.created_by.avatar`: Avatar
- `data.initial_revision.created_by.avatar_id`: Avatar ID
- `data.initial_revision.created_by.avatar_type`: Avatar Type
- `data.initial_revision.created_by.image`: Image
- `data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `data.initial_revision.created_by.name`: Name
- `data.initial_revision.created_by.id`: ID (number)
- `data.initial_revision.created_by.type`: Type
- `data.initial_revision.created_by.url`: URL (url)
- `data.initial_revision.created_by.user_id`: User ID (number)
- `data.initial_revision.created_on`: Created (datetime)
- `data.initial_revision.created_via`: Created Via
- `data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `data.initial_revision.created_via.display`: Display (boolean)
- `data.initial_revision.created_via.id`: ID (number)
- `data.initial_revision.created_via.name`: Name
- `data.initial_revision.created_via.url`: URL
- `data.initial_revision.item_revision_id`: Item Revision ID (number)
- `data.initial_revision.revision`: Revision (number)
- `data.initial_revision.type`: Type
- `data.initial_revision.user`: User
- `data.initial_revision.user.avatar`: Avatar
- `data.initial_revision.user.avatar_id`: Avatar ID
- `data.initial_revision.user.avatar_type`: Avatar Type
- `data.initial_revision.user.image`: Image
- `data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `data.initial_revision.user.name`: Name
- `data.initial_revision.user.id`: ID (number)
- `data.initial_revision.user.type`: Type
- `data.initial_revision.user.url`: URL (url)
- `data.initial_revision.user.user_id`: User ID (number)
- `data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `data.sharefile_vault_url`: ShareFile Vault URL
- `data.title`: Title
- `id`: ID (number)
- `link`: Link (url)
- `title`: Title
- `type`: Type
- `type_name`: Type Name

### `podio_search_references`

**Search References.** Searches the objects that can be used in one context, grouped by kind: for example the items an app relationship field can link to ("item_field" with target params {"field_id"}), the users a task can be assigned to ("task_responsible"), or the spaces and apps to search in. Returns ids that the matching create and update actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `target` | string | yes |  | Target. Where the references will be used. One of `"task_reference"`, `"task_responsible"`, `"alert"`, `"conversation"`, `"conversation_presence"`, `"grant"`, `"item_field"`, `"item_created_by"`, `"item_created_via"`, `"item_location"`, `"item_tags"`, `"global_nav"`, `"script_variables"`, `"apps"`, `"invite"`, `"extension"`, `"spaces"`, `"flow_app_dependencies"`, `"giphys"`, `"hash_tag"`, `"search_in"`, `"search_by"`. |
| `targetParams` | JSON | no |  | Target Parameters. Extra parameters for the target: {"field_id", "not_item_ids"} for "item_field"; {"app_id"} for "item_created_by", "item_created_via" and "item_tags"; {"field_id", "subfield"} for "item_location"; {"task_id"} for "task_responsible". |
| `text` | string | no |  | Search Text. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return. Defaults to 20. |

Output fields:

- `groups`: Groups
- `groups[].name`: Name
- `groups[].data`: Data
- `groups[].data.app_id`: App ID (number)
- `groups[].data.config`: Configuration
- `groups[].data.config.allow_create`: Allow Create (boolean)
- `groups[].data.config.allow_edit`: Allow Edit (boolean)
- `groups[].data.config.description`: Description
- `groups[].data.config.external_id`: External ID
- `groups[].data.config.icon`: Icon
- `groups[].data.config.icon_id`: Icon ID (number)
- `groups[].data.config.item_name`: Item Name
- `groups[].data.config.name`: Name
- `groups[].data.config.type`: Type
- `groups[].data.config.usage`: Usage
- `groups[].data.current_revision`: Current Revision (number)
- `groups[].data.default_view_id`: Default View ID (number)
- `groups[].data.is_default`: Default (boolean)
- `groups[].data.item_accounting_info`: Item Usage
- `groups[].data.item_accounting_info.org_id`: Organization ID (number)
- `groups[].data.item_accounting_info.limit`: Limit (number)
- `groups[].data.item_accounting_info.count`: Count (number)
- `groups[].data.item_accounting_info.percent`: Percent Used (number)
- `groups[].data.link`: Link (url)
- `groups[].data.link_add`: Add Link (url)
- `groups[].data.sharefile_vault_url`: ShareFile Vault URL
- `groups[].data.space`: Space
- `groups[].data.space.item_accounting_info`: Item Usage
- `groups[].data.space.item_accounting_info.org_id`: Organization ID (number)
- `groups[].data.space.item_accounting_info.limit`: Limit (number)
- `groups[].data.space.item_accounting_info.count`: Count (number)
- `groups[].data.space.item_accounting_info.percent`: Percent Used (number)
- `groups[].data.space.name`: Name
- `groups[].data.space.org`: Organization
- `groups[].data.space.org.contract_status`: Contract Status
- `groups[].data.space.org.domains`: Domains
- `groups[].data.space.org.image`: Image
- `groups[].data.space.org.logo`: Logo
- `groups[].data.space.org.name`: Name
- `groups[].data.space.org.org_id`: Organization ID (number)
- `groups[].data.space.org.premium`: Premium (boolean)
- `groups[].data.space.org.segment`: Segment
- `groups[].data.space.org.segment_size`: Segment Size (number)
- `groups[].data.space.org.status`: Status
- `groups[].data.space.org.tier`: Tier
- `groups[].data.space.org.type`: Type
- `groups[].data.space.org.url`: URL (url)
- `groups[].data.space.org.url_label`: URL Label
- `groups[].data.space.org_id`: Organization ID (number)
- `groups[].data.space.sharefile_vault_url`: ShareFile Vault URL
- `groups[].data.space.space_id`: Space ID (number)
- `groups[].data.space.task_accounting_info`: Task Usage
- `groups[].data.space.task_accounting_info.user_id`: User ID (number)
- `groups[].data.space.task_accounting_info.org_id`: Organization ID (number)
- `groups[].data.space.task_accounting_info.limit`: Limit (number)
- `groups[].data.space.task_accounting_info.count`: Count (number)
- `groups[].data.space.task_accounting_info.percent`: Percent Used (number)
- `groups[].data.space.type`: Type
- `groups[].data.space.url`: URL (url)
- `groups[].data.space.url_label`: URL Label
- `groups[].data.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `groups[].data.space.workflow_accounting_info`: Workflow Usage
- `groups[].data.space.workflow_accounting_info.org_id`: Organization ID (number)
- `groups[].data.space.workflow_accounting_info.limit`: Limit (number)
- `groups[].data.space.workflow_accounting_info.count`: Count (number)
- `groups[].data.space.workflow_accounting_info.percent`: Percent Used (number)
- `groups[].data.space_id`: Space ID (number)
- `groups[].data.status`: Status
- `groups[].data.task_accounting_info`: Task Usage
- `groups[].data.task_accounting_info.user_id`: User ID (number)
- `groups[].data.task_accounting_info.org_id`: Organization ID (number)
- `groups[].data.task_accounting_info.limit`: Limit (number)
- `groups[].data.task_accounting_info.count`: Count (number)
- `groups[].data.task_accounting_info.percent`: Percent Used (number)
- `groups[].data.url_add`: Add URL (url)
- `groups[].data.url`: URL (url)
- `groups[].data.url_label`: URL Label
- `groups[].data.workflow_accounting_info`: Workflow Usage
- `groups[].data.workflow_accounting_info.org_id`: Organization ID (number)
- `groups[].data.workflow_accounting_info.limit`: Limit (number)
- `groups[].data.workflow_accounting_info.count`: Count (number)
- `groups[].data.workflow_accounting_info.percent`: Percent Used (number)
- `groups[].contents`: Contents
- `groups[].contents[].app_item_id`: App Item ID (number)
- `groups[].contents[].badge_relationship`: Badge Relationship
- `groups[].contents[].badge_relationship.guest`: Guest (boolean)
- `groups[].contents[].badge_relationship.item`: Item
- `groups[].contents[].badge_relationship.item.app`: App
- `groups[].contents[].badge_relationship.item.app.app_id`: App ID (number)
- `groups[].contents[].badge_relationship.item.app.config`: Configuration
- `groups[].contents[].badge_relationship.item.app.current_revision`: Current Revision (number)
- `groups[].contents[].badge_relationship.item.app.default_view_id`: Default View ID (number)
- `groups[].contents[].badge_relationship.item.app.icon`: Icon
- `groups[].contents[].badge_relationship.item.app.icon_id`: Icon ID (number)
- `groups[].contents[].badge_relationship.item.app.is_default`: Default (boolean)
- `groups[].contents[].badge_relationship.item.app.item_accounting_info`: Item Usage
- `groups[].contents[].badge_relationship.item.app.item_name`: Item Name
- `groups[].contents[].badge_relationship.item.app.link`: Link (url)
- `groups[].contents[].badge_relationship.item.app.link_add`: Add Link (url)
- `groups[].contents[].badge_relationship.item.app.name`: Name
- `groups[].contents[].badge_relationship.item.app.rights`: Rights
- `groups[].contents[].badge_relationship.item.app.sharefile_vault_url`: ShareFile Vault URL
- `groups[].contents[].badge_relationship.item.app.space_id`: Space ID (number)
- `groups[].contents[].badge_relationship.item.app.status`: Status
- `groups[].contents[].badge_relationship.item.app.task_accounting_info`: Task Usage
- `groups[].contents[].badge_relationship.item.app.url_add`: Add URL (url)
- `groups[].contents[].badge_relationship.item.app.url`: URL (url)
- `groups[].contents[].badge_relationship.item.app.url_label`: URL Label
- `groups[].contents[].badge_relationship.item.app.workflow_accounting_info`: Workflow Usage
- `groups[].contents[].badge_relationship.item.app_item_id`: App Item ID (number)
- `groups[].contents[].badge_relationship.item.app_item_id_formatted`: App Item ID Formatted
- `groups[].contents[].badge_relationship.item.created_by`: Created By
- `groups[].contents[].badge_relationship.item.created_by.avatar`: Avatar
- `groups[].contents[].badge_relationship.item.created_by.avatar_id`: Avatar ID
- `groups[].contents[].badge_relationship.item.created_by.avatar_type`: Avatar Type
- `groups[].contents[].badge_relationship.item.created_by.image`: Image
- `groups[].contents[].badge_relationship.item.created_by.last_seen_on`: Last Seen (datetime)
- `groups[].contents[].badge_relationship.item.created_by.name`: Name
- `groups[].contents[].badge_relationship.item.created_by.id`: ID (number)
- `groups[].contents[].badge_relationship.item.created_by.type`: Type
- `groups[].contents[].badge_relationship.item.created_by.url`: URL (url)
- `groups[].contents[].badge_relationship.item.created_by.user_id`: User ID (number)
- `groups[].contents[].badge_relationship.item.created_on`: Created (datetime)
- `groups[].contents[].badge_relationship.item.created_via`: Created Via
- `groups[].contents[].badge_relationship.item.created_via.auth_client_id`: Auth Client ID (number)
- `groups[].contents[].badge_relationship.item.created_via.display`: Display (boolean)
- `groups[].contents[].badge_relationship.item.created_via.id`: ID (number)
- `groups[].contents[].badge_relationship.item.created_via.name`: Name
- `groups[].contents[].badge_relationship.item.created_via.url`: URL
- `groups[].contents[].badge_relationship.item.email_item_comment_app`: Email Item Comment App
- `groups[].contents[].badge_relationship.item.email_item_comment_app.name`: Name
- `groups[].contents[].badge_relationship.item.email_item_comment_app.mail`: Email (email)
- `groups[].contents[].badge_relationship.item.email_item_comment_user`: Email Item Comment User
- `groups[].contents[].badge_relationship.item.email_item_comment_user.name`: Name
- `groups[].contents[].badge_relationship.item.email_item_comment_user.mail`: Email (email)
- `groups[].contents[].badge_relationship.item.file_count`: File Count (number)
- `groups[].contents[].badge_relationship.item.item_id`: Item ID (number)
- `groups[].contents[].badge_relationship.item.link`: Link (url)
- `groups[].contents[].badge_relationship.item.participants`: Participants
- `groups[].contents[].badge_relationship.item.revision`: Revision (number)
- `groups[].contents[].badge_relationship.item.current_revision`: Current Revision
- `groups[].contents[].badge_relationship.item.current_revision.created_by`: Created By
- `groups[].contents[].badge_relationship.item.current_revision.created_on`: Created (datetime)
- `groups[].contents[].badge_relationship.item.current_revision.created_via`: Created Via
- `groups[].contents[].badge_relationship.item.current_revision.item_revision_id`: Item Revision ID (number)
- `groups[].contents[].badge_relationship.item.current_revision.revision`: Revision (number)
- `groups[].contents[].badge_relationship.item.current_revision.type`: Type
- `groups[].contents[].badge_relationship.item.current_revision.user`: User
- `groups[].contents[].badge_relationship.item.initial_revision`: Initial Revision
- `groups[].contents[].badge_relationship.item.initial_revision.created_by`: Created By
- `groups[].contents[].badge_relationship.item.initial_revision.created_on`: Created (datetime)
- `groups[].contents[].badge_relationship.item.initial_revision.created_via`: Created Via
- `groups[].contents[].badge_relationship.item.initial_revision.item_revision_id`: Item Revision ID (number)
- `groups[].contents[].badge_relationship.item.initial_revision.revision`: Revision (number)
- `groups[].contents[].badge_relationship.item.initial_revision.type`: Type
- `groups[].contents[].badge_relationship.item.initial_revision.user`: User
- `groups[].contents[].badge_relationship.item.rights`: Rights
- `groups[].contents[].badge_relationship.item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `groups[].contents[].badge_relationship.item.sharefile_vault_url`: ShareFile Vault URL
- `groups[].contents[].badge_relationship.item.space`: Space
- `groups[].contents[].badge_relationship.item.space.item_accounting_info`: Item Usage
- `groups[].contents[].badge_relationship.item.space.name`: Name
- `groups[].contents[].badge_relationship.item.space.org_id`: Organization ID (number)
- `groups[].contents[].badge_relationship.item.space.sharefile_vault_url`: ShareFile Vault URL
- `groups[].contents[].badge_relationship.item.space.space_id`: Space ID (number)
- `groups[].contents[].badge_relationship.item.space.task_accounting_info`: Task Usage
- `groups[].contents[].badge_relationship.item.space.type`: Type
- `groups[].contents[].badge_relationship.item.space.url`: URL (url)
- `groups[].contents[].badge_relationship.item.space.url_label`: URL Label
- `groups[].contents[].badge_relationship.item.space.v8_engine_updated`: V8 Engine Updated (boolean)
- `groups[].contents[].badge_relationship.item.space.workflow_accounting_info`: Workflow Usage
- `groups[].contents[].badge_relationship.item.tags`: Tags
- `groups[].contents[].badge_relationship.item.title`: Title
- `groups[].contents[].badge_relationship.item.votes`: Votes
- `groups[].contents[].badge_relationship.layout`: Layout
- `groups[].contents[].badge_relationship.layout.app_id`: App ID (number)
- `groups[].contents[].badge_relationship.layout.default`: Default (boolean)
- `groups[].contents[].badge_relationship.layout.fields`: Fields
- `groups[].contents[].badge_relationship.layout.fields.header`: Header
- `groups[].contents[].badge_relationship.layout.fields.details_1`: Details 1
- `groups[].contents[].badge_relationship.layout.fields.details_2`: Details 2
- `groups[].contents[].badge_relationship.layout.fields.details_3`: Details 3
- `groups[].contents[].badge_relationship.layout.fields.details_4`: Details 4
- `groups[].contents[].badge_relationship.layout.type`: Type
- `groups[].contents[].badge_relationship.layout_item_field_values`: Layout Item Field Values
- `groups[].contents[].badge_relationship.layout_item_field_values.header`: Header
- `groups[].contents[].badge_relationship.layout_item_field_values.header.config`: Configuration
- `groups[].contents[].badge_relationship.layout_item_field_values.header.external_id`: External ID
- `groups[].contents[].badge_relationship.layout_item_field_values.header.field_id`: Field ID (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.header.label`: Label
- `groups[].contents[].badge_relationship.layout_item_field_values.header.revision_from`: Revision From (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.header.status`: Status
- `groups[].contents[].badge_relationship.layout_item_field_values.header.type`: Type
- `groups[].contents[].badge_relationship.layout_item_field_values.header.values`: Values
- `groups[].contents[].badge_relationship.layout_item_field_values.header.read_only`: Read Only (boolean)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1`: Details 1
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.config`: Configuration
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.external_id`: External ID
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.field_id`: Field ID (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.label`: Label
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.revision_from`: Revision From (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.status`: Status
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.type`: Type
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.values`: Values
- `groups[].contents[].badge_relationship.layout_item_field_values.details_1.read_only`: Read Only (boolean)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2`: Details 2
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.config`: Configuration
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.external_id`: External ID
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.field_id`: Field ID (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.label`: Label
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.revision_from`: Revision From (number)
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.status`: Status
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.type`: Type
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.values`: Values
- `groups[].contents[].badge_relationship.layout_item_field_values.details_2.read_only`: Read Only (boolean)
- `groups[].contents[].item_id`: Item ID (number)
- `groups[].contents[].link`: Link (url)
- `groups[].contents[].revision`: Revision (number)
- `groups[].contents[].sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `groups[].contents[].sharefile_vault_url`: ShareFile Vault URL
- `groups[].contents[].title`: Title
- `count`: Count (number)

### `podio_create_or_update_reminder`

**Create or Update Reminder.** Sets the reminder of the connected user on one Podio task or item, replacing any reminder already there, so it fires the given number of minutes before the due date. Use Get Reminder to read the current one and Delete Reminder to remove it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object: "task" or "item". One of `"task"`, `"item"`. |
| `refId` | string | yes |  | Object ID. The id of the task (from List Tasks or Get Task) or item (from Filter Items or Get Item). |
| `remindDelta` | number | yes |  | Minutes Before. How many minutes before the due date the reminder fires. |

### `podio_delete_reminder`

**Delete Reminder.** Permanently removes the reminder of the connected user from one Podio task or item; the task or item itself is kept. Use Create or Update Reminder to set it again. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object: "task" or "item". One of `"task"`, `"item"`. |
| `refId` | string | yes |  | Object ID. The id of the task (from List Tasks or Get Task) or item (from Filter Items or Get Item). |

### `podio_get_reminder`

**Get Reminder.** Reads the reminder of the connected user on one Podio task or item: how many minutes before the due date it fires. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object: "task" or "item". One of `"task"`, `"item"`. |
| `refId` | string | yes |  | Object ID. The id of the task (from List Tasks or Get Task) or item (from Filter Items or Get Item). |

Output fields:

- `remind_delta`: Remind Before (Minutes) (duration)

### `podio_snooze_reminder`

**Snooze Reminder.** Postpones the reminder of the connected user on one Podio task or item by 10 minutes. Each call snoozes again, so it is not idempotent. Use Create or Update Reminder to change how early it fires. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object: "task" or "item". One of `"task"`, `"item"`. |
| `refId` | string | yes |  | Object ID. The id of the task (from List Tasks or Get Task) or item (from Filter Items or Get Item). |

### `podio_search_by_app_in_space`

**Search By App In Space.** Searches the items, files and tasks of one Podio app within the workspace that holds it, up to 20 per call. Search In App covers the same app without the workspace. The app id comes from List Apps In Space and the space id from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `spaceId` | string | yes |  | Space ID. The id of the space that holds the app, from List Org Spaces or Get Space. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type. One of `"item"`, `"task"`, `"conversation"`, `"app"`, `"status"`, `"file"`, `"profile"`. |
| `counts` | string | no |  | Include Counts. "true" also returns the number of matches per object type. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `counts`: Counts
- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type

### `podio_search_globally_with_statuses`

**Search Globally With Statuses.** Searches the items, statuses, profiles, files and non-private tasks the user can see across Podio, up to 20 per call. This is the older search; it exists because it accepts the object type "status", which the v2 search actions do not. Prefer Search Globally otherwise. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type; "status" is accepted here and not by the v2 search actions. One of `"item"`, `"status"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type
- `count`: Count (number)

### `podio_search_globally`

**Search Globally.** Searches the conversations, profiles, statuses, items, files and tasks the user can see across Podio, most recently updated first, up to 20 per call. Use Search In Organization, Search In Space or Search In App to narrow the scope, or Search Globally With Statuses to search only statuses. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type. One of `"item"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `counts` | string | no |  | Include Counts. "true" also returns the number of matches per object type. Defaults to "false". One of `"true"`, `"false"`. |
| `highlights` | string | no |  | Include Highlights. "true" also returns the matching text of each result. Defaults to "false". One of `"true"`, `"false"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `counts`: Counts
- `counts.app`: App (number)
- `counts.file`: File (number)
- `counts.item`: Item (number)
- `counts.space`: Space (number)
- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type

### `podio_search_in_app`

**Search In App.** Searches the items, files and tasks of one Podio app, most recently updated first, up to 20 per call. Use Filter Items to match on field values instead of text. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type. One of `"item"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `counts` | string | no |  | Include Counts. "true" also returns the number of matches per object type. Defaults to "false". One of `"true"`, `"false"`. |
| `highlights` | string | no |  | Include Highlights. "true" also returns the matching text of each result. Defaults to "false". One of `"true"`, `"false"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `counts`: Counts
- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type

### `podio_search_in_organization_with_statuses`

**Search In Organization With Statuses.** Searches the items, statuses and non-private tasks of one Podio organization, up to 20 per call. This is the older search; it exists because it accepts the object type "status", which the v2 search actions do not. Prefer Search In Organization otherwise. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type; "status" is accepted here and not by the v2 search actions. One of `"item"`, `"status"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type
- `count`: Count (number)

### `podio_search_in_organization`

**Search In Organization.** Searches the items, statuses, files, profiles, apps and non-private tasks of one Podio organization, most recently updated first, up to 20 per call. Use Search In Organization With Statuses to search only statuses. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type. One of `"item"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `counts` | string | no |  | Include Counts. "true" also returns the number of matches per object type. Defaults to "false". One of `"true"`, `"false"`. |
| `highlights` | string | no |  | Include Highlights. "true" also returns the matching text of each result. Defaults to "false". One of `"true"`, `"false"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `counts`: Counts
- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type

### `podio_search_in_space_with_statuses`

**Search In Space With Statuses.** Searches the items, statuses and non-private tasks of one Podio workspace, most recently updated first, up to 20 per call. This is the older search; it exists because it accepts the object type "status", which the v2 search actions do not. Prefer Search In Space otherwise. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type; "status" is accepted here and not by the v2 search actions. One of `"item"`, `"status"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type
- `count`: Count (number)

### `podio_search_in_space`

**Search In Space.** Searches the items, statuses, files, profiles, apps and tasks of one Podio workspace, most recently updated first, up to 20 per call. Use Search In Space With Statuses to search only statuses. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `query` | string | yes |  | Query. The text to search for. |
| `limit` | number | no |  | Limit. Maximum number of results to return, up to 20. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |
| `refType` | string | no |  | Object Type. Only results of this type. One of `"item"`, `"task"`, `"file"`, `"conversation"`, `"profile"`, `"app"`. |
| `counts` | string | no |  | Include Counts. "true" also returns the number of matches per object type. Defaults to "false". One of `"true"`, `"false"`. |
| `highlights` | string | no |  | Include Highlights. "true" also returns the matching text of each result. Defaults to "false". One of `"true"`, `"false"`. |
| `searchFields` | string | no |  | Search Fields. Comma-separated fields to search in, such as "title". Defaults to all fields. |

Output fields:

- `counts`: Counts
- `results`: Results
- `results[].app`: App
- `results[].app.app_id`: App ID (number)
- `results[].app.config`: Configuration
- `results[].app.config.allow_create`: Allow Create (boolean)
- `results[].app.config.allow_edit`: Allow Edit (boolean)
- `results[].app.config.description`: Description
- `results[].app.config.external_id`: External ID
- `results[].app.config.icon`: Icon
- `results[].app.config.icon_id`: Icon ID (number)
- `results[].app.config.item_name`: Item Name
- `results[].app.config.name`: Name
- `results[].app.config.type`: Type
- `results[].app.config.usage`: Usage
- `results[].app.current_revision`: Current Revision (number)
- `results[].app.default_view_id`: Default View ID
- `results[].app.is_default`: Default (boolean)
- `results[].app.item_accounting_info`: Item Usage
- `results[].app.item_accounting_info.org_id`: Organization ID (number)
- `results[].app.item_accounting_info.limit`: Limit (number)
- `results[].app.item_accounting_info.count`: Count (number)
- `results[].app.item_accounting_info.percent`: Percent Used (number)
- `results[].app.link`: Link (url)
- `results[].app.link_add`: Add Link (url)
- `results[].app.sharefile_vault_url`: ShareFile Vault URL
- `results[].app.space_id`: Space ID (number)
- `results[].app.status`: Status
- `results[].app.task_accounting_info`: Task Usage
- `results[].app.task_accounting_info.user_id`: User ID (number)
- `results[].app.task_accounting_info.org_id`: Organization ID (number)
- `results[].app.task_accounting_info.limit`: Limit (number)
- `results[].app.task_accounting_info.count`: Count (number)
- `results[].app.task_accounting_info.percent`: Percent Used (number)
- `results[].app.url_add`: Add URL (url)
- `results[].app.url`: URL (url)
- `results[].app.url_label`: URL Label
- `results[].app.workflow_accounting_info`: Workflow Usage
- `results[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].app.workflow_accounting_info.limit`: Limit (number)
- `results[].app.workflow_accounting_info.count`: Count (number)
- `results[].app.workflow_accounting_info.percent`: Percent Used (number)
- `results[].app.rights`: Rights
- `results[].created_by`: Created By
- `results[].created_by.avatar`: Avatar
- `results[].created_by.avatar_id`: Avatar ID
- `results[].created_by.avatar_type`: Avatar Type
- `results[].created_by.image`: Image
- `results[].created_by.last_seen_on`: Last Seen (datetime)
- `results[].created_by.name`: Name
- `results[].created_by.id`: ID (number)
- `results[].created_by.type`: Type
- `results[].created_by.url`: URL (url)
- `results[].created_by.user_id`: User ID (number)
- `results[].created_on`: Created (datetime)
- `results[].highlight`: Highlight
- `results[].id`: ID (number)
- `results[].item`: Item
- `results[].item.app_item_id`: App Item ID (number)
- `results[].item.item_id`: Item ID (number)
- `results[].item.link`: Link (url)
- `results[].item.revision`: Revision (number)
- `results[].item.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `results[].item.sharefile_vault_url`: ShareFile Vault URL
- `results[].item.title`: Title
- `results[].link`: Link (url)
- `results[].org`: Organization
- `results[].org.contract_status`: Contract Status
- `results[].org.domains`: Domains
- `results[].org.image`: Image
- `results[].org.logo`: Logo
- `results[].org.name`: Name
- `results[].org.org_id`: Organization ID (number)
- `results[].org.premium`: Premium (boolean)
- `results[].org.segment`: Segment
- `results[].org.segment_size`: Segment Size (number)
- `results[].org.status`: Status
- `results[].org.tier`: Tier
- `results[].org.type`: Type
- `results[].org.url`: URL (url)
- `results[].org.url_label`: URL Label
- `results[].rank`: Rank (number)
- `results[].search_id`: Search ID
- `results[].space`: Space
- `results[].space.item_accounting_info`: Item Usage
- `results[].space.item_accounting_info.org_id`: Organization ID (number)
- `results[].space.item_accounting_info.limit`: Limit (number)
- `results[].space.item_accounting_info.count`: Count (number)
- `results[].space.item_accounting_info.percent`: Percent Used (number)
- `results[].space.name`: Name
- `results[].space.org_id`: Organization ID (number)
- `results[].space.sharefile_vault_url`: ShareFile Vault URL
- `results[].space.space_id`: Space ID (number)
- `results[].space.task_accounting_info`: Task Usage
- `results[].space.task_accounting_info.user_id`: User ID (number)
- `results[].space.task_accounting_info.org_id`: Organization ID (number)
- `results[].space.task_accounting_info.limit`: Limit (number)
- `results[].space.task_accounting_info.count`: Count (number)
- `results[].space.task_accounting_info.percent`: Percent Used (number)
- `results[].space.type`: Type
- `results[].space.url`: URL (url)
- `results[].space.url_label`: URL Label
- `results[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `results[].space.workflow_accounting_info`: Workflow Usage
- `results[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `results[].space.workflow_accounting_info.limit`: Limit (number)
- `results[].space.workflow_accounting_info.count`: Count (number)
- `results[].space.workflow_accounting_info.percent`: Percent Used (number)
- `results[].title`: Title
- `results[].type`: Type

### `podio_count_space_members`

**Count Space Members.** Returns how many internal (employee) and external members a space has, without listing them; use List Space Members for the members themselves. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |

Output fields:

- `internal`: Internal (number)
- `external`: External (number)

### `podio_list_space_memberships`

**List Space Memberships.** Lists every active member of a space with their role and invitation and start dates, unpaged. To filter by member type, search or page, use List Space Members; for one role, List Space Members by Role. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |

Output fields:

- `memberships`: Memberships
- `memberships[].ended_on`: Ended (datetime)
- `memberships[].invited_on`: Invited (datetime)
- `memberships[].profile`: Profile
- `memberships[].profile.image`: Image
- `memberships[].profile.last_seen_on`: Last Seen (datetime)
- `memberships[].profile.link`: Link (url)
- `memberships[].profile.org_id`: Organization ID
- `memberships[].profile.profile_id`: Profile ID (number)
- `memberships[].profile.type`: Type
- `memberships[].profile.space_id`: Space ID
- `memberships[].profile.user_id`: User ID (number)
- `memberships[].profile.avatar`: Avatar
- `memberships[].profile.name`: Name
- `memberships[].role`: Role
- `memberships[].started_on`: Started (datetime)
- `memberships[].status`: Status
- `memberships[].user`: User
- `memberships[].user.domain`: Domain
- `memberships[].user.is_partner`: Partner (boolean)
- `memberships[].user.mail`: Email (email)
- `memberships[].user.sf_mail`: ShareFile Email
- `memberships[].user.user_id`: User ID (number)
- `count`: Count (number)

### `podio_get_space_member`

**Get Space Member.** Reads one user on a space: their profile, role (blank when they only have grants), whether they are an employee and how many grants they hold there. For invitation and end dates use Get Space Membership. User ids come from List Space Members. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `userId` | string | yes |  | User ID. The id of the user, from List Space Members. |

Output fields:

- `employee`: Employee (boolean)
- `grants`: Grants (number)
- `is_partner`: Partner (boolean)
- `profile`: Profile
- `profile.external_id`: External ID
- `profile.image`: Image
- `profile.last_seen_on`: Last Seen (datetime)
- `profile.link`: Link (url)
- `profile.org_id`: Organization ID
- `profile.profile_id`: Profile ID (number)
- `profile.type`: Type
- `profile.space_id`: Space ID
- `profile.user_id`: User ID (number)
- `profile.country`: Country
- `profile.mail`: Email
- `profile.name`: Name
- `role`: Role

### `podio_list_space_members_by_role`

**List Space Members by Role.** Lists the active members of a space with the given role (light, regular or admin), unpaged; for all members use List Space Memberships. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `role` | string | yes |  | Role. The role to list members for. One of `"light"`, `"regular"`, `"admin"`. |

Output fields:

- `members`: Members
- `members[].ended_on`: Ended (datetime)
- `members[].invited_on`: Invited (datetime)
- `members[].profile`: Profile
- `members[].profile.image`: Image
- `members[].profile.last_seen_on`: Last Seen (datetime)
- `members[].profile.link`: Link (url)
- `members[].profile.org_id`: Organization ID
- `members[].profile.profile_id`: Profile ID (number)
- `members[].profile.type`: Type
- `members[].profile.space_id`: Space ID
- `members[].profile.user_id`: User ID (number)
- `members[].profile.avatar`: Avatar
- `members[].profile.name`: Name
- `members[].role`: Role
- `members[].started_on`: Started (datetime)
- `members[].status`: Status
- `members[].user`: User
- `members[].user.domain`: Domain
- `members[].user.is_partner`: Partner (boolean)
- `members[].user.mail`: Email (email)
- `members[].user.sf_mail`: ShareFile Email
- `members[].user.user_id`: User ID (number)
- `count`: Count (number)

### `podio_list_space_members`

**List Space Members.** Lists one page of the members of a space with their profile, role, employee flag and grant count, optionally filtered by member type or a search term; page with Offset. Use it to find user ids for the other space member actions. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `memberType` | string | no |  | Member Type. Only return members of this type. One of `"employee"`, `"external"`, `"admin"`, `"regular"`, `"light"`, `"guest"`. |
| `query` | string | no |  | Search. A search term to match members against. |
| `limit` | number | no |  | Limit. Maximum number of members to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `members`: Members
- `members[].employee`: Employee (boolean)
- `members[].grants`: Grants (number)
- `members[].is_partner`: Partner (boolean)
- `members[].profile`: Profile
- `members[].profile.external_id`: External ID
- `members[].profile.image`: Image
- `members[].profile.last_seen_on`: Last Seen (datetime)
- `members[].profile.link`: Link (url)
- `members[].profile.org_id`: Organization ID
- `members[].profile.profile_id`: Profile ID (number)
- `members[].profile.type`: Type
- `members[].profile.space_id`: Space ID
- `members[].profile.user_id`: User ID (number)
- `members[].profile.country`: Country
- `members[].profile.mail`: Email
- `members[].profile.name`: Name
- `members[].role`: Role
- `count`: Count (number)

### `podio_get_space_membership`

**Get Space Membership.** Reads one user's membership of a space: role, and when they were invited, started and (if ended) left. For the employee flag and grant count use Get Space Member. User ids come from List Space Members. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `userId` | string | yes |  | User ID. The id of the user, from List Space Members. |

Output fields:

- `ended_on`: Ended (datetime)
- `invited_on`: Invited (datetime)
- `profile`: Profile
- `profile.image`: Image
- `profile.last_seen_on`: Last Seen (datetime)
- `profile.link`: Link (url)
- `profile.org_id`: Organization ID
- `profile.profile_id`: Profile ID (number)
- `profile.type`: Type
- `profile.space_id`: Space ID
- `profile.user_id`: User ID (number)
- `profile.avatar`: Avatar
- `profile.name`: Name
- `role`: Role
- `started_on`: Started (datetime)
- `status`: Status
- `user`: User
- `user.domain`: Domain
- `user.is_partner`: Partner (boolean)
- `user.mail`: Email (email)
- `user.sf_mail`: ShareFile Email
- `user.user_id`: User ID (number)

### `podio_join_space`

**Join Space.** Joins an open space in the connected user's organization directly; closed spaces cannot be joined this way. The space id comes from Get Available Spaces or List Org Spaces. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |

### `podio_update_space_memberships`

**Update Space Memberships.** Sets the role of one or more existing space members to light, regular or admin. User ids come from List Space Members. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `userIds` | array | yes |  | User IDs. The ids of the members whose role changes. |
| `role` | string | yes |  | Role. The new role of the members. One of `"light"`, `"regular"`, `"admin"`. |

### `podio_create_space`

**Create Space.** Creates a new workspace in an organization, closed by default. The organization id comes from List Organizations. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `name` | string | yes |  | Name. The name of the workspace. |
| `privacy` | string | no |  | Privacy. "open" lets any employee join, "closed" is invite-only. Defaults to "closed". One of `"open"`, `"closed"`. |
| `autoJoin` | string | no |  | Auto Join. "true" adds new employees automatically. Defaults to "false". One of `"true"`, `"false"`. |
| `postOnNewApp` | string | no |  | Announce New Apps. "true" posts a status update when an app is added. One of `"true"`, `"false"`. |
| `postOnNewMember` | string | no |  | Announce New Members. "true" posts a status update when a member joins. One of `"true"`, `"false"`. |

Output fields:

- `space_id`: Space ID (number)
- `url`: URL (url)
- `full_url`: Full URL (url)

### `podio_get_available_seats`

**Get Available Seats.** Reads how many employee and external seats are still free in a workspace; null means unlimited. The space id comes from List Organization Spaces, List Organizations or Get Top Spaces. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace, from List Organization Spaces, List Organizations or Get Top Spaces. |

Output fields:

- `employee`: Employee (number)
- `external`: External (number)

### `podio_get_available_spaces`

**Get Available Spaces.** Lists the open workspaces in an organization that the user is not in yet and can join. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `spaces`: Spaces
- `count`: Count (number)

### `podio_list_accessible_org_spaces`

**List Accessible Organization Spaces.** Lists the workspaces in an organization that the connected user can access; use Get Available Spaces for open ones the user can still join. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |

Output fields:

- `spaces`: Spaces
- `spaces[].item_accounting_info`: Item Usage
- `spaces[].item_accounting_info.org_id`: Organization ID (number)
- `spaces[].item_accounting_info.limit`: Limit (number)
- `spaces[].item_accounting_info.count`: Count (number)
- `spaces[].item_accounting_info.percent`: Percent Used (number)
- `spaces[].name`: Name
- `spaces[].org_id`: Organization ID (number)
- `spaces[].sharefile_vault_url`: ShareFile Vault URL
- `spaces[].space_id`: Space ID (number)
- `spaces[].task_accounting_info`: Task Usage
- `spaces[].task_accounting_info.user_id`: User ID (number)
- `spaces[].task_accounting_info.org_id`: Organization ID (number)
- `spaces[].task_accounting_info.limit`: Limit (number)
- `spaces[].task_accounting_info.count`: Count (number)
- `spaces[].task_accounting_info.percent`: Percent Used (number)
- `spaces[].type`: Type
- `spaces[].url`: URL (url)
- `spaces[].url_label`: URL Label
- `spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `spaces[].workflow_accounting_info`: Workflow Usage
- `spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `spaces[].workflow_accounting_info.limit`: Limit (number)
- `spaces[].workflow_accounting_info.count`: Count (number)
- `spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_get_space`

**Get Space.** Reads one workspace: name, url, privacy, auto-join and announcement settings, and the user's role and rights in it. The space id comes from List Organization Spaces, List Organizations or Get Top Spaces. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace, from List Organization Spaces, List Organizations or Get Top Spaces. |

Output fields:

- `auto_join`: Auto Join (boolean)
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `description`: Description
- `is_overdue`: Overdue (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `name`: Name
- `org`: Organization
- `org.contract_status`: Contract Status
- `org.domains`: Domains
- `org.grants_count`: Grants Count (number)
- `org.image`: Image
- `org.logo`: Logo
- `org.name`: Name
- `org.org_id`: Organization ID (number)
- `org.premium`: Premium (boolean)
- `org.rights`: Rights
- `org.role`: Role
- `org.sales_agent_id`: Sales Agent ID (number)
- `org.segment`: Segment
- `org.segment_size`: Segment Size (number)
- `org.status`: Status
- `org.tier`: Tier
- `org.trial_expired_on`: Trial Expired (datetime)
- `org.type`: Type
- `org.url`: URL (url)
- `org.url_label`: URL Label
- `org.user_limit`: User Limit (number)
- `org_id`: Organization ID (number)
- `owner`: Owner
- `owner.type`: Type
- `owner.id`: ID (number)
- `post_on_new_app`: Post On New App (boolean)
- `post_on_new_member`: Post On New Member (boolean)
- `premium`: Premium (boolean)
- `privacy`: Privacy
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `rights`: Rights
- `role`: Role
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `tier`: Tier
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `v8_engine_updated`: V8 Engine Updated (boolean)
- `video`: Video
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)

### `podio_get_space_by_org_and_url_label`

**Get Space by Organization and URL Label.** Reads the workspace in an organization with the given URL label, such as "intranet" for https://company.podio.com/intranet. The organization id comes from List Organizations or Get Organization by URL; use Get Space when the space id is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `urlLabel` | string | yes |  | URL Label. The URL label (slug) of the workspace, such as "intranet". |

Output fields:

- `auto_join`: Auto Join (boolean)
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `description`: Description
- `is_overdue`: Overdue (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `name`: Name
- `org_id`: Organization ID (number)
- `owner`: Owner
- `owner.type`: Type
- `owner.id`: ID (number)
- `post_on_new_app`: Post On New App (boolean)
- `post_on_new_member`: Post On New Member (boolean)
- `premium`: Premium (boolean)
- `privacy`: Privacy
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `rights`: Rights
- `role`: Role
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `tier`: Tier
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `v8_engine_updated`: V8 Engine Updated (boolean)
- `video`: Video
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)

### `podio_get_space_by_url`

**Get Space by URL.** Reads a workspace and its organization from a full Podio URL (any page inside the workspace works), or from the organization and workspace slugs together. Use Get Space when the space id is known. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | URL. A full Podio URL in the workspace, such as https://company.podio.com/intranet. Required unless both slugs are set. |
| `orgSlug` | string | no |  | Organization Slug. The organization slug, such as "company". Used together with Space Slug instead of URL. |
| `spaceSlug` | string | no |  | Space Slug. The workspace slug, such as "intranet". Used together with Organization Slug instead of URL. |

Output fields:

- `auto_join`: Auto Join (boolean)
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `description`: Description
- `is_overdue`: Overdue (boolean)
- `item_accounting_info`: Item Usage
- `item_accounting_info.org_id`: Organization ID (number)
- `item_accounting_info.limit`: Limit (number)
- `item_accounting_info.count`: Count (number)
- `item_accounting_info.percent`: Percent Used (number)
- `name`: Name
- `org`: Organization
- `org.contract_status`: Contract Status
- `org.domains`: Domains
- `org.grants_count`: Grants Count (number)
- `org.image`: Image
- `org.logo`: Logo
- `org.name`: Name
- `org.org_id`: Organization ID (number)
- `org.premium`: Premium (boolean)
- `org.rights`: Rights
- `org.role`: Role
- `org.sales_agent_id`: Sales Agent ID (number)
- `org.segment`: Segment
- `org.segment_size`: Segment Size (number)
- `org.status`: Status
- `org.tier`: Tier
- `org.trial_expired_on`: Trial Expired (datetime)
- `org.type`: Type
- `org.url`: URL (url)
- `org.url_label`: URL Label
- `org.user_limit`: User Limit (number)
- `org_id`: Organization ID (number)
- `owner`: Owner
- `owner.type`: Type
- `owner.id`: ID (number)
- `post_on_new_app`: Post On New App (boolean)
- `post_on_new_member`: Post On New Member (boolean)
- `premium`: Premium (boolean)
- `privacy`: Privacy
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `rights`: Rights
- `role`: Role
- `sharefile_vault_url`: ShareFile Vault URL
- `space_id`: Space ID (number)
- `subscribed`: Subscribed (boolean)
- `task_accounting_info`: Task Usage
- `task_accounting_info.user_id`: User ID (number)
- `task_accounting_info.org_id`: Organization ID (number)
- `task_accounting_info.limit`: Limit (number)
- `task_accounting_info.count`: Count (number)
- `task_accounting_info.percent`: Percent Used (number)
- `tier`: Tier
- `type`: Type
- `url`: URL (url)
- `url_label`: URL Label
- `v8_engine_updated`: V8 Engine Updated (boolean)
- `video`: Video
- `workflow_accounting_info`: Workflow Usage
- `workflow_accounting_info.org_id`: Organization ID (number)
- `workflow_accounting_info.limit`: Limit (number)
- `workflow_accounting_info.count`: Count (number)
- `workflow_accounting_info.percent`: Percent Used (number)

### `podio_get_top_spaces`

**Get Top Spaces.** Lists the workspaces the connected user uses most, each with its organization; a quick source of space ids. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of workspaces to return. Defaults to 6. |

Output fields:

- `spaces`: Spaces
- `spaces[].item_accounting_info`: Item Usage
- `spaces[].item_accounting_info.org_id`: Organization ID (number)
- `spaces[].item_accounting_info.limit`: Limit (number)
- `spaces[].item_accounting_info.count`: Count (number)
- `spaces[].item_accounting_info.percent`: Percent Used (number)
- `spaces[].name`: Name
- `spaces[].org`: Organization
- `spaces[].org.contract_status`: Contract Status
- `spaces[].org.domains`: Domains
- `spaces[].org.image`: Image
- `spaces[].org.logo`: Logo
- `spaces[].org.name`: Name
- `spaces[].org.org_id`: Organization ID (number)
- `spaces[].org.premium`: Premium (boolean)
- `spaces[].org.segment`: Segment
- `spaces[].org.segment_size`: Segment Size (number)
- `spaces[].org.status`: Status
- `spaces[].org.tier`: Tier
- `spaces[].org.type`: Type
- `spaces[].org.url`: URL (url)
- `spaces[].org.url_label`: URL Label
- `spaces[].org_id`: Organization ID (number)
- `spaces[].sharefile_vault_url`: ShareFile Vault URL
- `spaces[].space_id`: Space ID (number)
- `spaces[].task_accounting_info`: Task Usage
- `spaces[].task_accounting_info.user_id`: User ID (number)
- `spaces[].task_accounting_info.org_id`: Organization ID (number)
- `spaces[].task_accounting_info.limit`: Limit (number)
- `spaces[].task_accounting_info.count`: Count (number)
- `spaces[].task_accounting_info.percent`: Percent Used (number)
- `spaces[].type`: Type
- `spaces[].url`: URL (url)
- `spaces[].url_label`: URL Label
- `spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `spaces[].workflow_accounting_info`: Workflow Usage
- `spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `spaces[].workflow_accounting_info.limit`: Limit (number)
- `spaces[].workflow_accounting_info.count`: Count (number)
- `spaces[].workflow_accounting_info.percent`: Percent Used (number)
- `count`: Count (number)

### `podio_update_space`

**Update Space.** Changes the name, privacy, URL label, auto-join or announcement settings of a workspace; only the fields given are sent. The space id comes from List Organization Spaces, List Organizations or Get Top Spaces. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace, from List Organization Spaces, List Organizations or Get Top Spaces. |
| `name` | string | no |  | Name. The new name of the workspace. |
| `privacy` | string | no |  | Privacy. "open" lets any employee join, "closed" is invite-only. One of `"open"`, `"closed"`. |
| `urlLabel` | string | no |  | URL Label. The new URL label (slug) of the workspace. |
| `autoJoin` | string | no |  | Auto Join. "true" adds new employees automatically. One of `"true"`, `"false"`. |
| `postOnNewApp` | string | no |  | Announce New Apps. "true" posts a status update when an app is added. One of `"true"`, `"false"`. |
| `postOnNewMember` | string | no |  | Announce New Members. "true" posts a status update when a member joins. One of `"true"`, `"false"`. |

### `podio_create_status`

**Create Status.** Posts a status message to one Podio workspace stream, with optional files, link and a poll question. Each call posts a new status; use Update Status to correct one. The space id comes from List Org Spaces; Question Text and Question Options go together. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace to post in. |
| `value` | string | yes |  | Message. The text of the status message. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach as a link. |
| `questionText` | string | no |  | Question Text. The question of a poll to attach. Requires Question Options. |
| `questionOptions` | array | no |  | Question Options. The answer options of the poll, as text. Requires Question Text. |
| `alertInvite` | string | no |  | Invite Mentioned Users. "true" invites mentioned users who are not in the workspace. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `files`: Files
- `last_edit_on`: Last Edited (datetime)
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `questions`: Questions
- `rich_value`: Rich Text Value
- `rights`: Rights
- `status_id`: Status ID (number)
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `value`: Value

### `podio_delete_status`

**Delete Status.** Permanently deletes one Podio status message so nobody can see it again; it cannot be restored. The status id comes from Create Status or a stream action such as Get Space Stream. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `statusId` | string | yes |  | Status ID. The id of the status message to delete. |

### `podio_get_status`

**Get Status.** Reads one Podio status message with its text, author, comments, tasks, files, likes and poll. The status id comes from Create Status or a stream action such as Get Space Stream. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `statusId` | string | yes |  | Status ID. The id of the status message. |

Output fields:

- `comments`: Comments
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `embed`: Embed
- `embed_file`: Embed File
- `files`: Files
- `is_liked`: Liked (boolean)
- `last_edit_on`: Last Edited (datetime)
- `like_count`: Like Count (number)
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `questions`: Questions
- `ratings`: Ratings
- `ratings.like`: Like
- `ratings.like.average`: Average
- `ratings.like.counts`: Counts (an object whose keys vary)
- `ratings.like.counts.total`: Total (number)
- `ratings.like.counts.users`: Users
- `rich_value`: Rich Text Value
- `rights`: Rights
- `status_id`: Status ID (number)
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `user`: User
- `user.avatar`: Avatar
- `user.avatar_id`: Avatar ID
- `user.avatar_type`: Avatar Type
- `user.image`: Image
- `user.last_seen_on`: Last Seen (datetime)
- `user.name`: Name
- `user.id`: ID (number)
- `user.type`: Type
- `user.url`: URL (url)
- `user.user_id`: User ID (number)
- `user_ratings`: User Ratings
- `value`: Value

### `podio_update_status`

**Update Status.** Edits one Podio status message, meant for correcting its text; fields left unset keep their current value, including the attached files and link. Set at least one field. The status id comes from Create Status or a stream action such as Get Space Stream. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `statusId` | string | yes |  | Status ID. The id of the status message to edit. |
| `value` | string | no |  | Message. The new text of the status message. |
| `fileIds` | array | no |  | File IDs. Ids of the files the status should have, replacing the current ones, from Upload File. |
| `embedId` | string | no |  | Embed ID. The id of a link embed to attach instead of the current one, from Create Embed. |
| `embedUrl` | string | no |  | Embed URL. A URL to attach as a link instead of the current one. |

### `podio_filter_app_stream`

**Filter App Stream.** Reads the activity stream of one Podio app, limited to the items that match a view or a set of item filters, newest first, paged with limit and offset. Use Get App Stream for the whole app. The app id comes from List Apps In Space and view ids from List Views. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `viewId` | string | no |  | View. The id of a view from List Views, "default" for the default view, or "0" for the last used view. |
| `filters` | JSON | no |  | Filters. Item filters, keyed by field id or filter key, in the format Filter Items takes, such as {"created_on": {"from": "2024-01-01"}}. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity`: Activity
- `events[].activity[].activity_type`: Activity Type
- `events[].activity[].created_by`: Created By
- `events[].activity[].created_by.avatar`: Avatar
- `events[].activity[].created_by.avatar_id`: Avatar ID
- `events[].activity[].created_by.avatar_type`: Avatar Type
- `events[].activity[].created_by.image`: Image
- `events[].activity[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity[].created_by.name`: Name
- `events[].activity[].created_by.id`: ID (number)
- `events[].activity[].created_by.type`: Type
- `events[].activity[].created_by.url`: URL (url)
- `events[].activity[].created_by.user_id`: User ID (number)
- `events[].activity[].created_on`: Created (datetime)
- `events[].activity[].created_via`: Created Via
- `events[].activity[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity[].created_via.display`: Display (boolean)
- `events[].activity[].created_via.id`: ID (number)
- `events[].activity[].created_via.name`: Name
- `events[].activity[].created_via.url`: URL
- `events[].activity[].data`: Data
- `events[].activity[].id`: ID (number)
- `events[].activity[].type`: Type
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].comments`: Comments
- `events[].comments_allowed`: Comments Allowed (boolean)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].created_via`: Created Via
- `events[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].created_via.display`: Display (boolean)
- `events[].created_via.id`: ID (number)
- `events[].created_via.name`: Name
- `events[].created_via.url`: URL
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].last_update_on`: Last Updated (datetime)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].title`: Title
- `events[].type`: Type
- `events[].user_ratings`: User Ratings
- `events[].user_ratings.like`: Like
- `count`: Count (number)

### `podio_get_app_stream`

**Get App Stream.** Reads the activity stream of one Podio app, newest first, paged with limit and offset. Each entry is an object (such as an item or status) with its latest activity grouped; its type and id feed Get Stream Object and Get Object Event Groups. Use Filter App Stream to limit it to the items of a view or filter. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity_groups`: Activity Groups
- `events[].activity_groups[].activities`: Activities
- `events[].activity_groups[].activities[].created_on`: Created (datetime)
- `events[].activity_groups[].activities[].created_via`: Created Via
- `events[].activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].activities[].created_via.display`: Display (boolean)
- `events[].activity_groups[].activities[].created_via.id`: ID (number)
- `events[].activity_groups[].activities[].created_via.name`: Name
- `events[].activity_groups[].activities[].created_via.url`: URL
- `events[].activity_groups[].activities[].data`: Data
- `events[].activity_groups[].activities[].data_ref`: Data Reference
- `events[].activity_groups[].activities[].data_ref.type`: Type
- `events[].activity_groups[].activities[].data_ref.id`: ID (number)
- `events[].activity_groups[].activities[].event_id`: Event ID (number)
- `events[].activity_groups[].activities[].type`: Type
- `events[].activity_groups[].created_by`: Created By
- `events[].activity_groups[].created_by.avatar`: Avatar
- `events[].activity_groups[].created_by.avatar_id`: Avatar ID
- `events[].activity_groups[].created_by.avatar_type`: Avatar Type
- `events[].activity_groups[].created_by.image`: Image
- `events[].activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity_groups[].created_by.name`: Name
- `events[].activity_groups[].created_by.id`: ID (number)
- `events[].activity_groups[].created_by.type`: Type
- `events[].activity_groups[].created_by.url`: URL (url)
- `events[].activity_groups[].created_by.user_id`: User ID (number)
- `events[].activity_groups[].created_on`: Created (datetime)
- `events[].activity_groups[].created_via`: Created Via
- `events[].activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].created_via.display`: Display (boolean)
- `events[].activity_groups[].created_via.id`: ID (number)
- `events[].activity_groups[].created_via.name`: Name
- `events[].activity_groups[].created_via.url`: URL
- `events[].activity_groups[].group_id`: Group ID (number)
- `events[].activity_groups[].kind`: Kind
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].is_liked`: Liked (boolean)
- `events[].like_count`: Like Count (number)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].subscribed`: Subscribed (boolean)
- `events[].subscribed_count`: Subscribed Count (number)
- `events[].title`: Title
- `events[].type`: Type
- `count`: Count (number)

### `podio_get_global_stream`

**Get Global Stream.** Reads the Podio activity stream across every workspace the user can see, newest first, paged with limit and offset. Each entry is an object (such as an item or status) with its latest activity grouped; its type and id feed Get Stream Object and Get Object Event Groups. Use Get Organization Stream, Get Space Stream or Get App Stream to narrow it. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity_groups`: Activity Groups
- `events[].activity_groups[].activities`: Activities
- `events[].activity_groups[].activities[].created_on`: Created (datetime)
- `events[].activity_groups[].activities[].created_via`: Created Via
- `events[].activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].activities[].created_via.display`: Display (boolean)
- `events[].activity_groups[].activities[].created_via.id`: ID (number)
- `events[].activity_groups[].activities[].created_via.name`: Name
- `events[].activity_groups[].activities[].created_via.url`: URL
- `events[].activity_groups[].activities[].data`: Data
- `events[].activity_groups[].activities[].data_ref`: Data Reference
- `events[].activity_groups[].activities[].data_ref.type`: Type
- `events[].activity_groups[].activities[].data_ref.id`: ID (number)
- `events[].activity_groups[].activities[].event_id`: Event ID (number)
- `events[].activity_groups[].activities[].type`: Type
- `events[].activity_groups[].created_by`: Created By
- `events[].activity_groups[].created_by.avatar`: Avatar
- `events[].activity_groups[].created_by.avatar_id`: Avatar ID
- `events[].activity_groups[].created_by.avatar_type`: Avatar Type
- `events[].activity_groups[].created_by.image`: Image
- `events[].activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity_groups[].created_by.name`: Name
- `events[].activity_groups[].created_by.id`: ID (number)
- `events[].activity_groups[].created_by.type`: Type
- `events[].activity_groups[].created_by.url`: URL (url)
- `events[].activity_groups[].created_by.user_id`: User ID (number)
- `events[].activity_groups[].created_on`: Created (datetime)
- `events[].activity_groups[].created_via`: Created Via
- `events[].activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].created_via.display`: Display (boolean)
- `events[].activity_groups[].created_via.id`: ID (number)
- `events[].activity_groups[].created_via.name`: Name
- `events[].activity_groups[].created_via.url`: URL
- `events[].activity_groups[].group_id`: Group ID (number)
- `events[].activity_groups[].kind`: Kind
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].is_liked`: Liked (boolean)
- `events[].like_count`: Like Count (number)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].subscribed`: Subscribed (boolean)
- `events[].subscribed_count`: Subscribed Count (number)
- `events[].title`: Title
- `events[].type`: Type
- `count`: Count (number)

### `podio_get_object_event_group_by_data_reference`

**Get Object Event Group By Data Reference.** Reads the one activity group of a Podio object, such as an item or status, that holds the event about the given data, such as a comment or file on that object. The object type and id come from a stream entry; the data type and id come from the data of an event in Get Object Event Groups or Get Stream Object. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "status" or "task", from the type of a stream entry. |
| `refId` | string | yes |  | Object ID. The id of the object, from the id of a stream entry or from Filter Items. |
| `dataRefType` | string | yes |  | Data Type. The type of the data the event is about, such as "comment" or "file". |
| `dataRefId` | string | yes |  | Data ID. The id of that data, such as a comment id or file id. |
| `eventTypes` | string | no |  | Event Types. Comma-separated event types to return: comment, file, rating, creation, update, task, answer, rsvp, grant, reference. Groups without a matching event are left out. Defaults to all. |

Output fields:

- `activities`: Activities
- `activities[].created_on`: Created (datetime)
- `activities[].created_via`: Created Via
- `activities[].created_via.auth_client_id`: Auth Client ID (number)
- `activities[].created_via.display`: Display (boolean)
- `activities[].created_via.id`: ID (number)
- `activities[].created_via.name`: Name
- `activities[].created_via.url`: URL
- `activities[].data`: Data
- `activities[].data_ref`: Data Reference
- `activities[].data_ref.type`: Type
- `activities[].data_ref.id`: ID (number)
- `activities[].event_id`: Event ID (number)
- `activities[].type`: Type
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `group_id`: Group ID (number)
- `kind`: Kind

### `podio_get_object_event_group_by_event_id`

**Get Object Event Group By Event ID.** Reads the one activity group of a Podio object, such as an item or status, that holds the given event. The object type and id come from a stream entry, and the event id from the events in its activity groups (Get Object Event Groups or Get Stream Object). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "status" or "task", from the type of a stream entry. |
| `refId` | string | yes |  | Object ID. The id of the object, from the id of a stream entry or from Filter Items. |
| `eventId` | string | yes |  | Event ID. The id of an event, from the activity groups of Get Object Event Groups or Get Stream Object. |
| `eventTypes` | string | no |  | Event Types. Comma-separated event types to return: comment, file, rating, creation, update, task, answer, rsvp, grant, reference. Groups without a matching event are left out. Defaults to all. |

Output fields:

- `activities`: Activities
- `activities[].created_on`: Created (datetime)
- `activities[].created_via`: Created Via
- `activities[].created_via.auth_client_id`: Auth Client ID (number)
- `activities[].created_via.display`: Display (boolean)
- `activities[].created_via.id`: ID (number)
- `activities[].created_via.name`: Name
- `activities[].created_via.url`: URL
- `activities[].data`: Data
- `activities[].data_ref`: Data Reference
- `activities[].data_ref.type`: Type
- `activities[].data_ref.id`: ID (number)
- `activities[].event_id`: Event ID (number)
- `activities[].type`: Type
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `group_id`: Group ID (number)
- `kind`: Kind

### `podio_get_object_event_groups`

**Get Object Event Groups.** Lists the activity groups of one Podio object, such as an item or status, most recent first, paged with limit and offset or bounded by group ids. Use Get Stream Object for only the latest activity. The type and id come from a stream entry or, for items, from Filter Items. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "status" or "task", from the type of a stream entry. |
| `refId` | string | yes |  | Object ID. The id of the object, from the id of a stream entry or from Filter Items. |
| `eventTypes` | string | no |  | Event Types. Comma-separated event types to return: comment, file, rating, creation, update, task, answer, rsvp, grant, reference. Groups without a matching event are left out. Defaults to all. |
| `fromGroupId` | string | no |  | From Group ID. The id of the first group to return, from an earlier call. |
| `toGroupId` | string | no |  | To Group ID. The id of the last group to return, from an earlier call. |
| `limit` | number | no |  | Limit. Maximum number of groups to return. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `groups`: Groups
- `groups[].activities`: Activities
- `groups[].activities[].created_on`: Created (datetime)
- `groups[].activities[].created_via`: Created Via
- `groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `groups[].activities[].created_via.display`: Display (boolean)
- `groups[].activities[].created_via.id`: ID (number)
- `groups[].activities[].created_via.name`: Name
- `groups[].activities[].created_via.url`: URL
- `groups[].activities[].data`: Data
- `groups[].activities[].data_ref`: Data Reference
- `groups[].activities[].data_ref.type`: Type
- `groups[].activities[].data_ref.id`: ID (number)
- `groups[].activities[].event_id`: Event ID (number)
- `groups[].activities[].type`: Type
- `groups[].created_by`: Created By
- `groups[].created_by.avatar`: Avatar
- `groups[].created_by.avatar_id`: Avatar ID
- `groups[].created_by.avatar_type`: Avatar Type
- `groups[].created_by.image`: Image
- `groups[].created_by.last_seen_on`: Last Seen (datetime)
- `groups[].created_by.name`: Name
- `groups[].created_by.id`: ID (number)
- `groups[].created_by.type`: Type
- `groups[].created_by.url`: URL (url)
- `groups[].created_by.user_id`: User ID (number)
- `groups[].created_on`: Created (datetime)
- `groups[].created_via`: Created Via
- `groups[].created_via.auth_client_id`: Auth Client ID (number)
- `groups[].created_via.display`: Display (boolean)
- `groups[].created_via.id`: ID (number)
- `groups[].created_via.name`: Name
- `groups[].created_via.url`: URL
- `groups[].group_id`: Group ID (number)
- `groups[].kind`: Kind
- `count`: Count (number)

### `podio_get_organization_stream`

**Get Organization Stream.** Reads the activity stream of one Podio organization, newest first, paged with limit and offset. Each entry is an object (such as an item or status) with its latest activity grouped; its type and id feed Get Stream Object and Get Object Event Groups. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity_groups`: Activity Groups
- `events[].activity_groups[].activities`: Activities
- `events[].activity_groups[].activities[].created_on`: Created (datetime)
- `events[].activity_groups[].activities[].created_via`: Created Via
- `events[].activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].activities[].created_via.display`: Display (boolean)
- `events[].activity_groups[].activities[].created_via.id`: ID (number)
- `events[].activity_groups[].activities[].created_via.name`: Name
- `events[].activity_groups[].activities[].created_via.url`: URL
- `events[].activity_groups[].activities[].data`: Data
- `events[].activity_groups[].activities[].data_ref`: Data Reference
- `events[].activity_groups[].activities[].data_ref.type`: Type
- `events[].activity_groups[].activities[].data_ref.id`: ID (number)
- `events[].activity_groups[].activities[].event_id`: Event ID (number)
- `events[].activity_groups[].activities[].type`: Type
- `events[].activity_groups[].created_by`: Created By
- `events[].activity_groups[].created_by.avatar`: Avatar
- `events[].activity_groups[].created_by.avatar_id`: Avatar ID
- `events[].activity_groups[].created_by.avatar_type`: Avatar Type
- `events[].activity_groups[].created_by.image`: Image
- `events[].activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity_groups[].created_by.name`: Name
- `events[].activity_groups[].created_by.id`: ID (number)
- `events[].activity_groups[].created_by.type`: Type
- `events[].activity_groups[].created_by.url`: URL (url)
- `events[].activity_groups[].created_by.user_id`: User ID (number)
- `events[].activity_groups[].created_on`: Created (datetime)
- `events[].activity_groups[].created_via`: Created Via
- `events[].activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].created_via.display`: Display (boolean)
- `events[].activity_groups[].created_via.id`: ID (number)
- `events[].activity_groups[].created_via.name`: Name
- `events[].activity_groups[].created_via.url`: URL
- `events[].activity_groups[].group_id`: Group ID (number)
- `events[].activity_groups[].kind`: Kind
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].is_liked`: Liked (boolean)
- `events[].like_count`: Like Count (number)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].subscribed`: Subscribed (boolean)
- `events[].subscribed_count`: Subscribed Count (number)
- `events[].title`: Title
- `events[].type`: Type
- `count`: Count (number)

### `podio_list_space_stream_events`

**List Space Stream Events.** Lists the activity stream of one Podio workspace in the older format, one entry per object with its recent comments, files and activity, newest first, paged with limit and offset. Prefer Get Space Stream for grouped activity. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity`: Activity
- `events[].activity[].activity_type`: Activity Type
- `events[].activity[].created_by`: Created By
- `events[].activity[].created_by.avatar`: Avatar
- `events[].activity[].created_by.avatar_id`: Avatar ID
- `events[].activity[].created_by.avatar_type`: Avatar Type
- `events[].activity[].created_by.image`: Image
- `events[].activity[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity[].created_by.name`: Name
- `events[].activity[].created_by.id`: ID (number)
- `events[].activity[].created_by.type`: Type
- `events[].activity[].created_by.url`: URL (url)
- `events[].activity[].created_by.user_id`: User ID (number)
- `events[].activity[].created_on`: Created (datetime)
- `events[].activity[].created_via`: Created Via
- `events[].activity[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity[].created_via.display`: Display (boolean)
- `events[].activity[].created_via.id`: ID (number)
- `events[].activity[].created_via.name`: Name
- `events[].activity[].created_via.url`: URL
- `events[].activity[].data`: Data
- `events[].activity[].id`: ID (number)
- `events[].activity[].type`: Type
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].comments`: Comments
- `events[].comments_allowed`: Comments Allowed (boolean)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].created_via`: Created Via
- `events[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].created_via.display`: Display (boolean)
- `events[].created_via.id`: ID (number)
- `events[].created_via.name`: Name
- `events[].created_via.url`: URL
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].last_update_on`: Last Updated (datetime)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].title`: Title
- `events[].type`: Type
- `events[].user_ratings`: User Ratings
- `events[].user_ratings.like`: Like
- `count`: Count (number)

### `podio_get_space_stream`

**Get Space Stream.** Reads the activity stream of one Podio workspace with its activity grouped, newest first, paged with limit and offset. Each entry is an object (such as an item or status) with its latest activity grouped; its type and id feed Get Stream Object and Get Object Event Groups. List Space Stream Events returns the older ungrouped format. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity_groups`: Activity Groups
- `events[].activity_groups[].activities`: Activities
- `events[].activity_groups[].activities[].created_on`: Created (datetime)
- `events[].activity_groups[].activities[].created_via`: Created Via
- `events[].activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].activities[].created_via.display`: Display (boolean)
- `events[].activity_groups[].activities[].created_via.id`: ID (number)
- `events[].activity_groups[].activities[].created_via.name`: Name
- `events[].activity_groups[].activities[].created_via.url`: URL
- `events[].activity_groups[].activities[].data`: Data
- `events[].activity_groups[].activities[].data_ref`: Data Reference
- `events[].activity_groups[].activities[].data_ref.type`: Type
- `events[].activity_groups[].activities[].data_ref.id`: ID (number)
- `events[].activity_groups[].activities[].event_id`: Event ID (number)
- `events[].activity_groups[].activities[].type`: Type
- `events[].activity_groups[].created_by`: Created By
- `events[].activity_groups[].created_by.avatar`: Avatar
- `events[].activity_groups[].created_by.avatar_id`: Avatar ID
- `events[].activity_groups[].created_by.avatar_type`: Avatar Type
- `events[].activity_groups[].created_by.image`: Image
- `events[].activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity_groups[].created_by.name`: Name
- `events[].activity_groups[].created_by.id`: ID (number)
- `events[].activity_groups[].created_by.type`: Type
- `events[].activity_groups[].created_by.url`: URL (url)
- `events[].activity_groups[].created_by.user_id`: User ID (number)
- `events[].activity_groups[].created_on`: Created (datetime)
- `events[].activity_groups[].created_via`: Created Via
- `events[].activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].created_via.display`: Display (boolean)
- `events[].activity_groups[].created_via.id`: ID (number)
- `events[].activity_groups[].created_via.name`: Name
- `events[].activity_groups[].created_via.url`: URL
- `events[].activity_groups[].group_id`: Group ID (number)
- `events[].activity_groups[].kind`: Kind
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].is_liked`: Liked (boolean)
- `events[].like_count`: Like Count (number)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].subscribed`: Subscribed (boolean)
- `events[].subscribed_count`: Subscribed Count (number)
- `events[].title`: Title
- `events[].type`: Type
- `count`: Count (number)

### `podio_get_stream_object`

**Get Stream Object.** Reads one Podio object, such as an item or status, as it appears in the stream, with its latest activity grouped. Use Get Object Event Groups for its full activity history. The type and id come from a stream entry or, for items, from Filter Items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "status" or "task", from the type of a stream entry. |
| `refId` | string | yes |  | Object ID. The id of the object, from the id of a stream entry or from Filter Items. |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant, reference. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |

Output fields:

- `activity_groups`: Activity Groups
- `activity_groups[].activities`: Activities
- `activity_groups[].activities[].created_on`: Created (datetime)
- `activity_groups[].activities[].created_via`: Created Via
- `activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `activity_groups[].activities[].created_via.display`: Display (boolean)
- `activity_groups[].activities[].created_via.id`: ID (number)
- `activity_groups[].activities[].created_via.name`: Name
- `activity_groups[].activities[].created_via.url`: URL
- `activity_groups[].activities[].data`: Data
- `activity_groups[].activities[].data_ref`: Data Reference
- `activity_groups[].activities[].data_ref.type`: Type
- `activity_groups[].activities[].data_ref.id`: ID (number)
- `activity_groups[].activities[].event_id`: Event ID (number)
- `activity_groups[].activities[].type`: Type
- `activity_groups[].created_by`: Created By
- `activity_groups[].created_by.avatar`: Avatar
- `activity_groups[].created_by.avatar_id`: Avatar ID
- `activity_groups[].created_by.avatar_type`: Avatar Type
- `activity_groups[].created_by.image`: Image
- `activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `activity_groups[].created_by.name`: Name
- `activity_groups[].created_by.id`: ID (number)
- `activity_groups[].created_by.type`: Type
- `activity_groups[].created_by.url`: URL (url)
- `activity_groups[].created_by.user_id`: User ID (number)
- `activity_groups[].created_on`: Created (datetime)
- `activity_groups[].created_via`: Created Via
- `activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `activity_groups[].created_via.display`: Display (boolean)
- `activity_groups[].created_via.id`: ID (number)
- `activity_groups[].created_via.name`: Name
- `activity_groups[].created_via.url`: URL
- `activity_groups[].group_id`: Group ID (number)
- `activity_groups[].kind`: Kind
- `app`: App
- `app.app_id`: App ID (number)
- `app.config`: Configuration
- `app.config.icon`: Icon
- `app.config.icon_id`: Icon ID (number)
- `app.config.item_name`: Item Name
- `app.config.name`: Name
- `app.config.type`: Type
- `app.current_revision`: Current Revision (number)
- `app.default_view_id`: Default View ID
- `app.icon`: Icon
- `app.icon_id`: Icon ID (number)
- `app.is_default`: Default (boolean)
- `app.item_accounting_info`: Item Usage
- `app.item_accounting_info.org_id`: Organization ID (number)
- `app.item_accounting_info.limit`: Limit (number)
- `app.item_accounting_info.count`: Count (number)
- `app.item_accounting_info.percent`: Percent Used (number)
- `app.item_name`: Item Name
- `app.link`: Link (url)
- `app.link_add`: Add Link (url)
- `app.name`: Name
- `app.sharefile_vault_url`: ShareFile Vault URL
- `app.space_id`: Space ID (number)
- `app.status`: Status
- `app.task_accounting_info`: Task Usage
- `app.task_accounting_info.user_id`: User ID (number)
- `app.task_accounting_info.org_id`: Organization ID (number)
- `app.task_accounting_info.limit`: Limit (number)
- `app.task_accounting_info.count`: Count (number)
- `app.task_accounting_info.percent`: Percent Used (number)
- `app.url_add`: Add URL (url)
- `app.url`: URL (url)
- `app.url_label`: URL Label
- `app.workflow_accounting_info`: Workflow Usage
- `app.workflow_accounting_info.org_id`: Organization ID (number)
- `app.workflow_accounting_info.limit`: Limit (number)
- `app.workflow_accounting_info.count`: Count (number)
- `app.workflow_accounting_info.percent`: Percent Used (number)
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `data`: Data
- `data.app_item_id`: App Item ID (number)
- `data.item_id`: Item ID (number)
- `data.revision`: Revision (number)
- `data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `data.sharefile_vault_url`: ShareFile Vault URL
- `data.title`: Title
- `files`: Files
- `files[].description`: Description
- `files[].external_file_id`: External File ID
- `files[].file_id`: File ID (number)
- `files[].hosted_by`: Hosted By
- `files[].hosted_by_humanized_name`: Hosted By Name
- `files[].link`: Link
- `files[].link_target`: Link Target
- `files[].mimetype`: MIME Type
- `files[].name`: Name
- `files[].perma_link`: Permalink
- `files[].size`: Size (filesize)
- `files[].thumbnail_link`: Thumbnail Link
- `files[].uuid_link`: UUID Link
- `id`: ID (number)
- `is_liked`: Liked (boolean)
- `like_count`: Like Count (number)
- `link`: Link (url)
- `org`: Organization
- `org.contract_status`: Contract Status
- `org.domains`: Domains
- `org.image`: Image
- `org.logo`: Logo
- `org.name`: Name
- `org.org_id`: Organization ID (number)
- `org.premium`: Premium (boolean)
- `org.segment`: Segment
- `org.segment_size`: Segment Size (number)
- `org.status`: Status
- `org.tier`: Tier
- `org.type`: Type
- `org.url`: URL (url)
- `org.url_label`: URL Label
- `rights`: Rights
- `space`: Space
- `space.item_accounting_info`: Item Usage
- `space.item_accounting_info.org_id`: Organization ID (number)
- `space.item_accounting_info.limit`: Limit (number)
- `space.item_accounting_info.count`: Count (number)
- `space.item_accounting_info.percent`: Percent Used (number)
- `space.name`: Name
- `space.org_id`: Organization ID (number)
- `space.sharefile_vault_url`: ShareFile Vault URL
- `space.space_id`: Space ID (number)
- `space.task_accounting_info`: Task Usage
- `space.task_accounting_info.user_id`: User ID (number)
- `space.task_accounting_info.org_id`: Organization ID (number)
- `space.task_accounting_info.limit`: Limit (number)
- `space.task_accounting_info.count`: Count (number)
- `space.task_accounting_info.percent`: Percent Used (number)
- `space.type`: Type
- `space.url`: URL (url)
- `space.url_label`: URL Label
- `space.v8_engine_updated`: V8 Engine Updated (boolean)
- `space.workflow_accounting_info`: Workflow Usage
- `space.workflow_accounting_info.org_id`: Organization ID (number)
- `space.workflow_accounting_info.limit`: Limit (number)
- `space.workflow_accounting_info.count`: Count (number)
- `space.workflow_accounting_info.percent`: Percent Used (number)
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `title`: Title
- `type`: Type

### `podio_get_user_stream`

**Get User Stream.** Reads the activity of one Podio user that the active user can see, newest first, paged with limit and offset. Each entry is an object (such as an item or status) with its latest activity grouped; its type and id feed Get Stream Object and Get Object Event Groups. The user id comes from Get User or Get Organization Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. The user_id of the user, from Get User or Get Organization Members. |
| `groupsEventTypes` | string | no |  | Event Types. Comma-separated event types to include in the activity groups: comment, file, rating, creation, update, task, answer, rsvp, grant. Defaults to all. |
| `groupsLimit` | number | no |  | Events Per Group. Maximum number of events returned in each activity group. Defaults to 2. |
| `limit` | number | no |  | Limit. Maximum number of stream entries to return. Defaults to 10. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `events`: Events
- `events[].activity_groups`: Activity Groups
- `events[].activity_groups[].activities`: Activities
- `events[].activity_groups[].activities[].created_on`: Created (datetime)
- `events[].activity_groups[].activities[].created_via`: Created Via
- `events[].activity_groups[].activities[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].activities[].created_via.display`: Display (boolean)
- `events[].activity_groups[].activities[].created_via.id`: ID (number)
- `events[].activity_groups[].activities[].created_via.name`: Name
- `events[].activity_groups[].activities[].created_via.url`: URL
- `events[].activity_groups[].activities[].data`: Data
- `events[].activity_groups[].activities[].data_ref`: Data Reference
- `events[].activity_groups[].activities[].data_ref.type`: Type
- `events[].activity_groups[].activities[].data_ref.id`: ID (number)
- `events[].activity_groups[].activities[].event_id`: Event ID (number)
- `events[].activity_groups[].activities[].type`: Type
- `events[].activity_groups[].created_by`: Created By
- `events[].activity_groups[].created_by.avatar`: Avatar
- `events[].activity_groups[].created_by.avatar_id`: Avatar ID
- `events[].activity_groups[].created_by.avatar_type`: Avatar Type
- `events[].activity_groups[].created_by.image`: Image
- `events[].activity_groups[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].activity_groups[].created_by.name`: Name
- `events[].activity_groups[].created_by.id`: ID (number)
- `events[].activity_groups[].created_by.type`: Type
- `events[].activity_groups[].created_by.url`: URL (url)
- `events[].activity_groups[].created_by.user_id`: User ID (number)
- `events[].activity_groups[].created_on`: Created (datetime)
- `events[].activity_groups[].created_via`: Created Via
- `events[].activity_groups[].created_via.auth_client_id`: Auth Client ID (number)
- `events[].activity_groups[].created_via.display`: Display (boolean)
- `events[].activity_groups[].created_via.id`: ID (number)
- `events[].activity_groups[].created_via.name`: Name
- `events[].activity_groups[].created_via.url`: URL
- `events[].activity_groups[].group_id`: Group ID (number)
- `events[].activity_groups[].kind`: Kind
- `events[].app`: App
- `events[].app.app_id`: App ID (number)
- `events[].app.config`: Configuration
- `events[].app.config.icon`: Icon
- `events[].app.config.icon_id`: Icon ID (number)
- `events[].app.config.item_name`: Item Name
- `events[].app.config.name`: Name
- `events[].app.config.type`: Type
- `events[].app.current_revision`: Current Revision (number)
- `events[].app.default_view_id`: Default View ID
- `events[].app.icon`: Icon
- `events[].app.icon_id`: Icon ID (number)
- `events[].app.is_default`: Default (boolean)
- `events[].app.item_accounting_info`: Item Usage
- `events[].app.item_accounting_info.org_id`: Organization ID (number)
- `events[].app.item_accounting_info.limit`: Limit (number)
- `events[].app.item_accounting_info.count`: Count (number)
- `events[].app.item_accounting_info.percent`: Percent Used (number)
- `events[].app.item_name`: Item Name
- `events[].app.link`: Link (url)
- `events[].app.link_add`: Add Link (url)
- `events[].app.name`: Name
- `events[].app.sharefile_vault_url`: ShareFile Vault URL
- `events[].app.space_id`: Space ID (number)
- `events[].app.status`: Status
- `events[].app.task_accounting_info`: Task Usage
- `events[].app.task_accounting_info.user_id`: User ID (number)
- `events[].app.task_accounting_info.org_id`: Organization ID (number)
- `events[].app.task_accounting_info.limit`: Limit (number)
- `events[].app.task_accounting_info.count`: Count (number)
- `events[].app.task_accounting_info.percent`: Percent Used (number)
- `events[].app.url_add`: Add URL (url)
- `events[].app.url`: URL (url)
- `events[].app.url_label`: URL Label
- `events[].app.workflow_accounting_info`: Workflow Usage
- `events[].app.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].app.workflow_accounting_info.limit`: Limit (number)
- `events[].app.workflow_accounting_info.count`: Count (number)
- `events[].app.workflow_accounting_info.percent`: Percent Used (number)
- `events[].created_by`: Created By
- `events[].created_by.avatar`: Avatar
- `events[].created_by.avatar_id`: Avatar ID
- `events[].created_by.avatar_type`: Avatar Type
- `events[].created_by.image`: Image
- `events[].created_by.last_seen_on`: Last Seen (datetime)
- `events[].created_by.name`: Name
- `events[].created_by.id`: ID (number)
- `events[].created_by.type`: Type
- `events[].created_by.url`: URL (url)
- `events[].created_by.user_id`: User ID (number)
- `events[].created_on`: Created (datetime)
- `events[].data`: Data
- `events[].files`: Files
- `events[].id`: ID (number)
- `events[].is_liked`: Liked (boolean)
- `events[].like_count`: Like Count (number)
- `events[].link`: Link (url)
- `events[].org`: Organization
- `events[].org.contract_status`: Contract Status
- `events[].org.domains`: Domains
- `events[].org.image`: Image
- `events[].org.logo`: Logo
- `events[].org.name`: Name
- `events[].org.org_id`: Organization ID (number)
- `events[].org.premium`: Premium (boolean)
- `events[].org.segment`: Segment
- `events[].org.segment_size`: Segment Size (number)
- `events[].org.status`: Status
- `events[].org.tier`: Tier
- `events[].org.type`: Type
- `events[].org.url`: URL (url)
- `events[].org.url_label`: URL Label
- `events[].rights`: Rights
- `events[].space`: Space
- `events[].space.item_accounting_info`: Item Usage
- `events[].space.item_accounting_info.org_id`: Organization ID (number)
- `events[].space.item_accounting_info.limit`: Limit (number)
- `events[].space.item_accounting_info.count`: Count (number)
- `events[].space.item_accounting_info.percent`: Percent Used (number)
- `events[].space.name`: Name
- `events[].space.org_id`: Organization ID (number)
- `events[].space.sharefile_vault_url`: ShareFile Vault URL
- `events[].space.space_id`: Space ID (number)
- `events[].space.task_accounting_info`: Task Usage
- `events[].space.task_accounting_info.user_id`: User ID (number)
- `events[].space.task_accounting_info.org_id`: Organization ID (number)
- `events[].space.task_accounting_info.limit`: Limit (number)
- `events[].space.task_accounting_info.count`: Count (number)
- `events[].space.task_accounting_info.percent`: Percent Used (number)
- `events[].space.type`: Type
- `events[].space.url`: URL (url)
- `events[].space.url_label`: URL Label
- `events[].space.v8_engine_updated`: V8 Engine Updated (boolean)
- `events[].space.workflow_accounting_info`: Workflow Usage
- `events[].space.workflow_accounting_info.org_id`: Organization ID (number)
- `events[].space.workflow_accounting_info.limit`: Limit (number)
- `events[].space.workflow_accounting_info.count`: Count (number)
- `events[].space.workflow_accounting_info.percent`: Percent Used (number)
- `events[].subscribed`: Subscribed (boolean)
- `events[].subscribed_count`: Subscribed Count (number)
- `events[].title`: Title
- `events[].type`: Type
- `count`: Count (number)

### `podio_get_inactive_subscriptions`

**Get Inactive Subscriptions.** Lists the connected user's Podio subscriptions to workspaces and apps where the user has not been active recently, as candidates to stop with Unsubscribe By Reference. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `subscriptions`: Subscriptions
- `subscriptions.apps`: Apps
- `subscriptions.spaces`: Spaces
- `subscriptions.spaces[].item_accounting_info`: Item Usage
- `subscriptions.spaces[].item_accounting_info.org_id`: Organization ID (number)
- `subscriptions.spaces[].item_accounting_info.limit`: Limit (number)
- `subscriptions.spaces[].item_accounting_info.count`: Count (number)
- `subscriptions.spaces[].item_accounting_info.percent`: Percent Used (number)
- `subscriptions.spaces[].name`: Name
- `subscriptions.spaces[].org_id`: Organization ID (number)
- `subscriptions.spaces[].sharefile_vault_url`: ShareFile Vault URL
- `subscriptions.spaces[].space_id`: Space ID (number)
- `subscriptions.spaces[].task_accounting_info`: Task Usage
- `subscriptions.spaces[].task_accounting_info.user_id`: User ID (number)
- `subscriptions.spaces[].task_accounting_info.org_id`: Organization ID (number)
- `subscriptions.spaces[].task_accounting_info.limit`: Limit (number)
- `subscriptions.spaces[].task_accounting_info.count`: Count (number)
- `subscriptions.spaces[].task_accounting_info.percent`: Percent Used (number)
- `subscriptions.spaces[].type`: Type
- `subscriptions.spaces[].url`: URL (url)
- `subscriptions.spaces[].url_label`: URL Label
- `subscriptions.spaces[].v8_engine_updated`: V8 Engine Updated (boolean)
- `subscriptions.spaces[].workflow_accounting_info`: Workflow Usage
- `subscriptions.spaces[].workflow_accounting_info.org_id`: Organization ID (number)
- `subscriptions.spaces[].workflow_accounting_info.limit`: Limit (number)
- `subscriptions.spaces[].workflow_accounting_info.count`: Count (number)
- `subscriptions.spaces[].workflow_accounting_info.percent`: Percent Used (number)

### `podio_get_subscription_by_id`

**Get Subscription By ID.** Reads one Podio subscription by id: the object it follows, when it started and how many notifications it produced. The subscription id comes from Subscribe; to look one up by object use Get Subscription By Reference. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriptionId` | string | yes |  | Subscription ID. The id of the subscription, from Subscribe. |

Output fields:

- `started_on`: Started (datetime)
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)

### `podio_get_subscription_by_reference`

**Get Subscription By Reference.** Reads the connected user's Podio subscription to one object, such as an item, task, status, app or workspace, and fails with Not found when the user does not follow it. Use it to check whether the user gets notifications about the object. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from Get Item, Get Task, Get Status, Get App or Get Space. |

Output fields:

- `started_on`: Started (datetime)
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)

### `podio_subscribe`

**Subscribe.** Subscribes the connected user to one Podio object, such as an item, task, status, app or workspace, so they get notifications when it changes. Returns the subscription id; Unsubscribe By Reference or Unsubscribe By ID reverses it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from Get Item, Get Task, Get Status, Get App or Get Space. |

Output fields:

- `subscription_id`: Subscription ID (number)

### `podio_unsubscribe_by_id`

**Unsubscribe By ID.** Stops one Podio subscription by id, so the connected user no longer gets notifications about its object; Subscribe on the same object follows it again. The subscription id comes from Subscribe or Get Subscription By Reference. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriptionId` | string | yes |  | Subscription ID. The id of the subscription, from Subscribe. |

### `podio_unsubscribe_by_reference`

**Unsubscribe By Reference.** Unsubscribes the connected user from one Podio object, such as an item, task, status, app or workspace, so they no longer get its notifications; Subscribe follows it again. Use it when you know the object but not the subscription id. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the object, such as "item", "task", "status", "app" or "space". |
| `refId` | string | yes |  | Object ID. The id of the object, from Get Item, Get Task, Get Status, Get App or Get Space. |

### `podio_create_tags`

**Create Tags.** Adds tags to a Podio object such as an item or status; existing tags stay and a tag already on the object is ignored. Use Update Tags to replace the whole set and Remove Tag to take one off. Item ids come from Filter Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the tagged object, such as "item" or "status". |
| `refId` | string | yes |  | Object ID. The id of the object, such as an item id from Filter Items or a status id from Get Status. |
| `tags` | array | yes |  | Tags. The texts of the tags to add. |

### `podio_get_objects_on_app_with_tag`

**Get Objects On App With Tag.** Lists the items in a Podio app that carry the given tag, most recently tagged first. Tag texts come from Get Tags On App. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `text` | string | yes |  | Tag. The text of the tag to look for. |

Output fields:

- `objects`: Objects
- `objects[].type`: Type
- `objects[].id`: ID (number)
- `objects[].title`: Title
- `objects[].link`: Link (url)
- `objects[].created_on`: Created (datetime)
- `count`: Count (number)

### `podio_get_objects_on_organization_with_tag`

**Get Objects On Organization With Tag.** Lists the Podio objects, such as items and statuses, in an organization that carry the given tag, most recently tagged first. Tag texts come from Get Tags On Organization. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `text` | string | yes |  | Tag. The text of the tag to look for. |

Output fields:

- `objects`: Objects
- `objects[].type`: Type
- `objects[].id`: ID (number)
- `objects[].title`: Title
- `objects[].link`: Link (url)
- `objects[].created_on`: Created (datetime)
- `count`: Count (number)

### `podio_get_objects_on_space_with_tag`

**Get Objects On Space With Tag.** Lists the Podio objects, such as items and statuses, in a workspace that carry the given tag, most recently tagged first. Tag texts come from Get Tags On Space. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `text` | string | yes |  | Tag. The text of the tag to look for. |

Output fields:

- `objects`: Objects
- `objects[].type`: Type
- `objects[].id`: ID (number)
- `objects[].title`: Title
- `objects[].link`: Link (url)
- `objects[].created_on`: Created (datetime)
- `count`: Count (number)

### `podio_get_tags_on_app`

**Get Tags On App.** Lists the tags used on the items of an app, with how often each is used: the most used tags, sorted alphabetically. Use Get Top Tags On App for the most used tags only, and Get Objects On App With Tag to find what carries a tag. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `text` | string | no |  | Tag Text. Only tags matching this text. |
| `limit` | number | no |  | Limit. Maximum number of tags to return. |

Output fields:

- `tags`: Tags
- `tags[].count`: Count (number)
- `tags[].text`: Text
- `count`: Count (number)

### `podio_get_top_tags_on_app`

**Get Top Tags On App.** Lists the most used tags on the items of a Podio app. Use Get Tags On App for usage counts. The app id comes from List Apps In Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps In Space. |
| `text` | string | no |  | Tag Text. Only tags matching this text. |
| `limit` | number | no |  | Limit. Maximum number of tags to return. |

Output fields:

- `tags`: Tags
- `count`: Count (number)

### `podio_get_tags_on_organization`

**Get Tags On Organization.** Lists the tags used on items and statuses across the workspaces of an organization the user belongs to, with how often each is used: the most used tags, sorted alphabetically. Use Get Objects On Organization With Tag to find what carries a tag. The organization id comes from List Organizations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization, from List Organizations. |
| `text` | string | no |  | Tag Text. Only tags matching this text. |
| `limit` | number | no |  | Limit. Maximum number of tags to return. |

Output fields:

- `tags`: Tags
- `tags[].count`: Count (number)
- `tags[].text`: Text
- `count`: Count (number)

### `podio_get_tags_on_space`

**Get Tags On Space.** Lists the tags used on the items and statuses of a workspace, with how often each is used: the most used tags, sorted alphabetically. Use Get Objects On Space With Tag to find what carries a tag. The space id comes from List Org Spaces or Get Space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the space, from List Org Spaces or Get Space. |
| `text` | string | no |  | Tag Text. Only tags matching this text. |
| `limit` | number | no |  | Limit. Maximum number of tags to return. |

Output fields:

- `tags`: Tags
- `tags[].count`: Count (number)
- `tags[].text`: Text
- `count`: Count (number)

### `podio_remove_tag`

**Remove Tag.** Removes a single tag from a Podio object such as an item or status; the other tags stay. Use Update Tags to replace the whole set. Item ids come from Filter Items. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the tagged object, such as "item" or "status". |
| `refId` | string | yes |  | Object ID. The id of the object, such as an item id from Filter Items or a status id from Get Status. |
| `text` | string | yes |  | Tag. The text of the tag to remove. |

### `podio_update_tags`

**Update Tags.** Replaces every tag on a Podio object such as an item or status with the given list; tags not in the list are removed. Set Clear All Tags to "true" (with no tags) to remove them all. Use Create Tags to add without removing. Item ids come from Filter Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Object Type. The type of the tagged object, such as "item" or "status". |
| `refId` | string | yes |  | Object ID. The id of the object, such as an item id from Filter Items or a status id from Get Status. |
| `tags` | array | no |  | Tags. The texts of the tags the object should have. |
| `clearAllTags` | string | no |  | Clear All Tags. "true" removes every tag from the object. Cannot be combined with Tags. One of `"true"`, `"false"`. |

### `podio_assign_task`

**Assign Task.** Sets who is responsible for one Podio task: give Responsible User ID to assign it, or set Unassign to "true" to leave nobody responsible; exactly one of the two. The task id comes from List Tasks, List Object Tasks or Create Task. The user id comes from List Space Members. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `responsibleUserId` | string | no |  | Responsible User ID. The user id of the person to make responsible. |
| `unassign` | string | no |  | Unassign. "true" leaves nobody responsible. Cannot be combined with Responsible User ID. One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_complete_task`

**Complete Task.** Marks one Podio task as completed; for a recurring task Podio creates the next occurrence and returns its id. Use Reopen Task to undo. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `recurring_task_id`: Recurring Task ID

### `podio_create_task_label`

**Create Task Label.** Creates a task label for the connected user and returns its id, for use in Create Task, Update Task and Replace Task Labels. Each call creates a new label; check List Task Labels first to reuse one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Name. The name of the label. |
| `color` | string | no |  | Color. The color as a 6-digit hex code without "#", such as "E1D5E7". |

Output fields:

- `label_id`: Label ID (number)

### `podio_create_task`

**Create Task.** Creates one Podio task, standalone or linked to an object given by Reference Type and Reference ID together (an item id from the item actions, a status id from Create Status). Each call creates a new task. User ids come from List Space Members, label ids from List Task Labels, file ids from Upload File. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | yes |  | Text. The title of the task. |
| `description` | string | no |  | Description. The description of the task. |
| `refType` | string | no |  | Reference Type. The type of object to link the task to, such as "item", "status", "app" or "space". Requires Reference ID. |
| `refId` | string | no |  | Reference ID. The id of the object to link the task to. Requires Reference Type. |
| `responsible` | array | no |  | Responsible User IDs. User ids of the people responsible for the task. |
| `private` | string | no |  | Private. "true" makes the task visible only to its creator and responsible users. One of `"true"`, `"false"`. |
| `dueOn` | string | no |  | Due On (UTC). The due date and time in UTC, as "YYYY-MM-DD HH:MM:SS". Alternative to Due Date and Due Time. |
| `dueDate` | string | no |  | Due Date. The due date in local time, as "YYYY-MM-DD". |
| `dueTime` | string | no |  | Due Time. The due time in local time, as "HH:MM:SS". |
| `labelIds` | array | no |  | Label IDs. Ids of existing labels to put on the task. |
| `labels` | array | no |  | Label Names. Names of labels to put on the task. |
| `fileIds` | array | no |  | File IDs. Ids of uploaded files to attach. |
| `remindDelta` | number | no |  | Reminder (Minutes Before Due). Remind this many minutes before the due date. |
| `recurrence` | JSON | no |  | Recurrence. Repeat settings: {"name": "weekly"\|"monthly"\|"yearly", "config": {"days": ["monday"]} or {"repeat_on": "day_of_month"}, "step": 1, "until": "YYYY-MM-DD"}. |
| `externalId` | string | no |  | External ID. An id for the task from another system. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `labels`: Labels
- `labels[].color`: Color
- `labels[].label_id`: Label ID (number)
- `labels[].text`: Text
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `ref.created_by`: Created By
- `ref.created_by.avatar`: Avatar
- `ref.created_by.avatar_id`: Avatar ID
- `ref.created_by.avatar_type`: Avatar Type
- `ref.created_by.image`: Image
- `ref.created_by.last_seen_on`: Last Seen (datetime)
- `ref.created_by.name`: Name
- `ref.created_by.id`: ID (number)
- `ref.created_by.type`: Type
- `ref.created_by.url`: URL (url)
- `ref.created_by.user_id`: User ID (number)
- `ref.created_on`: Created (datetime)
- `ref.created_via`: Created Via
- `ref.created_via.auth_client_id`: Auth Client ID (number)
- `ref.created_via.display`: Display (boolean)
- `ref.created_via.id`: ID (number)
- `ref.created_via.name`: Name
- `ref.created_via.url`: URL
- `ref.data`: Data
- `ref.data.app`: App
- `ref.data.app.app_id`: App ID (number)
- `ref.data.app.config`: Configuration
- `ref.data.app.config.icon`: Icon
- `ref.data.app.config.icon_id`: Icon ID (number)
- `ref.data.app.config.item_name`: Item Name
- `ref.data.app.config.name`: Name
- `ref.data.app.config.type`: Type
- `ref.data.app.current_revision`: Current Revision (number)
- `ref.data.app.default_view_id`: Default View ID
- `ref.data.app.icon`: Icon
- `ref.data.app.icon_id`: Icon ID (number)
- `ref.data.app.is_default`: Default (boolean)
- `ref.data.app.item_accounting_info`: Item Usage
- `ref.data.app.item_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.item_accounting_info.limit`: Limit (number)
- `ref.data.app.item_accounting_info.count`: Count (number)
- `ref.data.app.item_accounting_info.percent`: Percent Used (number)
- `ref.data.app.item_name`: Item Name
- `ref.data.app.link`: Link (url)
- `ref.data.app.link_add`: Add Link (url)
- `ref.data.app.name`: Name
- `ref.data.app.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.app.space_id`: Space ID (number)
- `ref.data.app.status`: Status
- `ref.data.app.task_accounting_info`: Task Usage
- `ref.data.app.task_accounting_info.user_id`: User ID (number)
- `ref.data.app.task_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.task_accounting_info.limit`: Limit (number)
- `ref.data.app.task_accounting_info.count`: Count (number)
- `ref.data.app.task_accounting_info.percent`: Percent Used (number)
- `ref.data.app.url_add`: Add URL (url)
- `ref.data.app.url`: URL (url)
- `ref.data.app.url_label`: URL Label
- `ref.data.app.workflow_accounting_info`: Workflow Usage
- `ref.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.workflow_accounting_info.limit`: Limit (number)
- `ref.data.app.workflow_accounting_info.count`: Count (number)
- `ref.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `ref.data.app_item_id`: App Item ID (number)
- `ref.data.created_by`: Created By
- `ref.data.created_by.avatar`: Avatar
- `ref.data.created_by.avatar_id`: Avatar ID
- `ref.data.created_by.avatar_type`: Avatar Type
- `ref.data.created_by.image`: Image
- `ref.data.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.created_by.name`: Name
- `ref.data.created_by.id`: ID (number)
- `ref.data.created_by.type`: Type
- `ref.data.created_by.url`: URL (url)
- `ref.data.created_by.user_id`: User ID (number)
- `ref.data.created_on`: Created (datetime)
- `ref.data.created_via`: Created Via
- `ref.data.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.created_via.display`: Display (boolean)
- `ref.data.created_via.id`: ID (number)
- `ref.data.created_via.name`: Name
- `ref.data.created_via.url`: URL
- `ref.data.excerpt`: Excerpt
- `ref.data.excerpt.label`: Label
- `ref.data.excerpt.text`: Text
- `ref.data.item_id`: Item ID (number)
- `ref.data.link`: Link (url)
- `ref.data.revision`: Revision (number)
- `ref.data.initial_revision`: Initial Revision
- `ref.data.initial_revision.created_by`: Created By
- `ref.data.initial_revision.created_by.avatar`: Avatar
- `ref.data.initial_revision.created_by.avatar_id`: Avatar ID
- `ref.data.initial_revision.created_by.avatar_type`: Avatar Type
- `ref.data.initial_revision.created_by.image`: Image
- `ref.data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.created_by.name`: Name
- `ref.data.initial_revision.created_by.id`: ID (number)
- `ref.data.initial_revision.created_by.type`: Type
- `ref.data.initial_revision.created_by.url`: URL (url)
- `ref.data.initial_revision.created_by.user_id`: User ID (number)
- `ref.data.initial_revision.created_on`: Created (datetime)
- `ref.data.initial_revision.created_via`: Created Via
- `ref.data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.initial_revision.created_via.display`: Display (boolean)
- `ref.data.initial_revision.created_via.id`: ID (number)
- `ref.data.initial_revision.created_via.name`: Name
- `ref.data.initial_revision.created_via.url`: URL
- `ref.data.initial_revision.item_revision_id`: Item Revision ID (number)
- `ref.data.initial_revision.revision`: Revision (number)
- `ref.data.initial_revision.type`: Type
- `ref.data.initial_revision.user`: User
- `ref.data.initial_revision.user.avatar`: Avatar
- `ref.data.initial_revision.user.avatar_id`: Avatar ID
- `ref.data.initial_revision.user.avatar_type`: Avatar Type
- `ref.data.initial_revision.user.image`: Image
- `ref.data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.user.name`: Name
- `ref.data.initial_revision.user.id`: ID (number)
- `ref.data.initial_revision.user.type`: Type
- `ref.data.initial_revision.user.url`: URL (url)
- `ref.data.initial_revision.user.user_id`: User ID (number)
- `ref.data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `ref.data.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.title`: Title
- `ref.id`: ID (number)
- `ref.link`: Link (url)
- `ref.title`: Title
- `ref.type`: Type
- `ref.type_name`: Type Name
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID (number)
- `started`: Started (boolean)
- `status`: Status
- `task_id`: Task ID (number)
- `text`: Text

### `podio_delete_task_label`

**Delete Task Label.** Deletes one of the connected user's task labels, removing it from every task that has it. The label id comes from List Task Labels or Create Task Label. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `labelId` | string | yes |  | Label ID. The id of the label to delete. |

### `podio_delete_task`

**Delete Task.** Deletes one Podio task. Use Complete Task instead when the work is done. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_list_task_labels`

**List Task Labels.** Lists all task labels of the connected user with their ids, names and colors, for use in Create Task, Update Task and Replace Task Labels. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `labels`: Labels
- `labels[].color`: Color
- `labels[].label_id`: Label ID (number)
- `labels[].text`: Text
- `count`: Count (number)

### `podio_get_task`

**Get Task.** Reads one Podio task with its status, text, description, due date, responsible user, reference, labels, files, reminder, recurrence and comments. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `is_liked`: Liked (boolean)
- `labels`: Labels
- `labels[].color`: Color
- `labels[].label_id`: Label ID (number)
- `labels[].text`: Text
- `like_count`: Like Count (number)
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `ref.created_by`: Created By
- `ref.created_by.avatar`: Avatar
- `ref.created_by.avatar_id`: Avatar ID
- `ref.created_by.avatar_type`: Avatar Type
- `ref.created_by.image`: Image
- `ref.created_by.last_seen_on`: Last Seen (datetime)
- `ref.created_by.name`: Name
- `ref.created_by.id`: ID (number)
- `ref.created_by.type`: Type
- `ref.created_by.url`: URL (url)
- `ref.created_by.user_id`: User ID (number)
- `ref.created_on`: Created (datetime)
- `ref.created_via`: Created Via
- `ref.created_via.auth_client_id`: Auth Client ID (number)
- `ref.created_via.display`: Display (boolean)
- `ref.created_via.id`: ID (number)
- `ref.created_via.name`: Name
- `ref.created_via.url`: URL
- `ref.data`: Data
- `ref.data.app`: App
- `ref.data.app.app_id`: App ID (number)
- `ref.data.app.config`: Configuration
- `ref.data.app.config.icon`: Icon
- `ref.data.app.config.icon_id`: Icon ID (number)
- `ref.data.app.config.item_name`: Item Name
- `ref.data.app.config.name`: Name
- `ref.data.app.config.type`: Type
- `ref.data.app.current_revision`: Current Revision (number)
- `ref.data.app.default_view_id`: Default View ID
- `ref.data.app.icon`: Icon
- `ref.data.app.icon_id`: Icon ID (number)
- `ref.data.app.is_default`: Default (boolean)
- `ref.data.app.item_accounting_info`: Item Usage
- `ref.data.app.item_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.item_accounting_info.limit`: Limit (number)
- `ref.data.app.item_accounting_info.count`: Count (number)
- `ref.data.app.item_accounting_info.percent`: Percent Used (number)
- `ref.data.app.item_name`: Item Name
- `ref.data.app.link`: Link (url)
- `ref.data.app.link_add`: Add Link (url)
- `ref.data.app.name`: Name
- `ref.data.app.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.app.space_id`: Space ID (number)
- `ref.data.app.status`: Status
- `ref.data.app.task_accounting_info`: Task Usage
- `ref.data.app.task_accounting_info.user_id`: User ID (number)
- `ref.data.app.task_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.task_accounting_info.limit`: Limit (number)
- `ref.data.app.task_accounting_info.count`: Count (number)
- `ref.data.app.task_accounting_info.percent`: Percent Used (number)
- `ref.data.app.url_add`: Add URL (url)
- `ref.data.app.url`: URL (url)
- `ref.data.app.url_label`: URL Label
- `ref.data.app.workflow_accounting_info`: Workflow Usage
- `ref.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.workflow_accounting_info.limit`: Limit (number)
- `ref.data.app.workflow_accounting_info.count`: Count (number)
- `ref.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `ref.data.app_item_id`: App Item ID (number)
- `ref.data.created_by`: Created By
- `ref.data.created_by.avatar`: Avatar
- `ref.data.created_by.avatar_id`: Avatar ID
- `ref.data.created_by.avatar_type`: Avatar Type
- `ref.data.created_by.image`: Image
- `ref.data.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.created_by.name`: Name
- `ref.data.created_by.id`: ID (number)
- `ref.data.created_by.type`: Type
- `ref.data.created_by.url`: URL (url)
- `ref.data.created_by.user_id`: User ID (number)
- `ref.data.created_on`: Created (datetime)
- `ref.data.created_via`: Created Via
- `ref.data.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.created_via.display`: Display (boolean)
- `ref.data.created_via.id`: ID (number)
- `ref.data.created_via.name`: Name
- `ref.data.created_via.url`: URL
- `ref.data.excerpt`: Excerpt
- `ref.data.excerpt.label`: Label
- `ref.data.excerpt.text`: Text
- `ref.data.item_id`: Item ID (number)
- `ref.data.link`: Link (url)
- `ref.data.revision`: Revision (number)
- `ref.data.initial_revision`: Initial Revision
- `ref.data.initial_revision.created_by`: Created By
- `ref.data.initial_revision.created_by.avatar`: Avatar
- `ref.data.initial_revision.created_by.avatar_id`: Avatar ID
- `ref.data.initial_revision.created_by.avatar_type`: Avatar Type
- `ref.data.initial_revision.created_by.image`: Image
- `ref.data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.created_by.name`: Name
- `ref.data.initial_revision.created_by.id`: ID (number)
- `ref.data.initial_revision.created_by.type`: Type
- `ref.data.initial_revision.created_by.url`: URL (url)
- `ref.data.initial_revision.created_by.user_id`: User ID (number)
- `ref.data.initial_revision.created_on`: Created (datetime)
- `ref.data.initial_revision.created_via`: Created Via
- `ref.data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.initial_revision.created_via.display`: Display (boolean)
- `ref.data.initial_revision.created_via.id`: ID (number)
- `ref.data.initial_revision.created_via.name`: Name
- `ref.data.initial_revision.created_via.url`: URL
- `ref.data.initial_revision.item_revision_id`: Item Revision ID (number)
- `ref.data.initial_revision.revision`: Revision (number)
- `ref.data.initial_revision.type`: Type
- `ref.data.initial_revision.user`: User
- `ref.data.initial_revision.user.avatar`: Avatar
- `ref.data.initial_revision.user.avatar_id`: Avatar ID
- `ref.data.initial_revision.user.avatar_type`: Avatar Type
- `ref.data.initial_revision.user.image`: Image
- `ref.data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.user.name`: Name
- `ref.data.initial_revision.user.id`: ID (number)
- `ref.data.initial_revision.user.type`: Type
- `ref.data.initial_revision.user.url`: URL (url)
- `ref.data.initial_revision.user.user_id`: User ID (number)
- `ref.data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `ref.data.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.title`: Title
- `ref.id`: ID (number)
- `ref.link`: Link (url)
- `ref.title`: Title
- `ref.type`: Type
- `ref.type_name`: Type Name
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID (number)
- `started`: Started (boolean)
- `status`: Status
- `subscribed`: Subscribed (boolean)
- `subscribed_count`: Subscribed Count (number)
- `task_id`: Task ID (number)
- `text`: Text

### `podio_count_object_tasks`

**Count Object Tasks.** Returns how many open tasks the connected user has on one Podio object, chosen by Reference Type and Reference ID. Use List Object Tasks to get the tasks themselves. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. The type of object, such as "item", "status", "app" or "space". |
| `refId` | string | yes |  | Reference ID. The id of the object. |

Output fields:

- `count`: Count (number)

### `podio_get_task_summary`

**Get Task Summary.** Summarizes the tasks of the connected user across all workspaces: returns the open tasks grouped into overdue, due today and other, each group with its total and up to Limit tasks. Use List Tasks for a full filtered list. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of tasks to return in each group. Defaults to 4. |

Output fields:

- `overdue`: Overdue
- `overdue.tasks`: Tasks
- `overdue.tasks[].description`: Description
- `overdue.tasks[].due_date`: Due Date (date)
- `overdue.tasks[].due_on`: Due At (datetime)
- `overdue.tasks[].due_time`: Due Time
- `overdue.tasks[].external_id`: External ID
- `overdue.tasks[].link`: Link (url)
- `overdue.tasks[].private`: Private (boolean)
- `overdue.tasks[].responsible`: Responsible
- `overdue.tasks[].responsible.image`: Image
- `overdue.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `overdue.tasks[].responsible.link`: Link (url)
- `overdue.tasks[].responsible.org_id`: Organization ID
- `overdue.tasks[].responsible.profile_id`: Profile ID (number)
- `overdue.tasks[].responsible.type`: Type
- `overdue.tasks[].responsible.space_id`: Space ID
- `overdue.tasks[].responsible.user_id`: User ID (number)
- `overdue.tasks[].responsible.avatar`: Avatar
- `overdue.tasks[].responsible.name`: Name
- `overdue.tasks[].space_id`: Space ID (number)
- `overdue.tasks[].status`: Status
- `overdue.tasks[].task_id`: Task ID (number)
- `overdue.tasks[].text`: Text
- `overdue.total`: Total (number)
- `today`: Today
- `today.tasks`: Tasks
- `today.total`: Total (number)
- `other`: Other
- `other.tasks`: Tasks
- `other.tasks[].description`: Description
- `other.tasks[].due_date`: Due Date (date)
- `other.tasks[].due_on`: Due At (datetime)
- `other.tasks[].due_time`: Due Time
- `other.tasks[].external_id`: External ID
- `other.tasks[].link`: Link (url)
- `other.tasks[].private`: Private (boolean)
- `other.tasks[].responsible`: Responsible
- `other.tasks[].responsible.image`: Image
- `other.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `other.tasks[].responsible.link`: Link (url)
- `other.tasks[].responsible.org_id`: Organization ID
- `other.tasks[].responsible.profile_id`: Profile ID (number)
- `other.tasks[].responsible.type`: Type
- `other.tasks[].responsible.space_id`: Space ID
- `other.tasks[].responsible.user_id`: User ID (number)
- `other.tasks[].responsible.avatar`: Avatar
- `other.tasks[].responsible.name`: Name
- `other.tasks[].space_id`: Space ID (number)
- `other.tasks[].status`: Status
- `other.tasks[].task_id`: Task ID (number)
- `other.tasks[].text`: Text
- `other.total`: Total (number)

### `podio_get_organization_task_summary`

**Get Organization Task Summary.** Summarizes the tasks of the connected user in one Podio organization: returns the open tasks grouped into overdue, due today and other, each group with its total and up to Limit tasks. The org id comes from List Organizations. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization ID. The id of the organization. |
| `limit` | number | no |  | Limit. Maximum number of tasks to return in each group. Defaults to 4. |

Output fields:

- `overdue`: Overdue
- `overdue.tasks`: Tasks
- `overdue.tasks[].description`: Description
- `overdue.tasks[].due_date`: Due Date (date)
- `overdue.tasks[].due_on`: Due At (datetime)
- `overdue.tasks[].due_time`: Due Time
- `overdue.tasks[].external_id`: External ID
- `overdue.tasks[].link`: Link (url)
- `overdue.tasks[].private`: Private (boolean)
- `overdue.tasks[].responsible`: Responsible
- `overdue.tasks[].responsible.image`: Image
- `overdue.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `overdue.tasks[].responsible.link`: Link (url)
- `overdue.tasks[].responsible.org_id`: Organization ID
- `overdue.tasks[].responsible.profile_id`: Profile ID (number)
- `overdue.tasks[].responsible.type`: Type
- `overdue.tasks[].responsible.space_id`: Space ID
- `overdue.tasks[].responsible.user_id`: User ID (number)
- `overdue.tasks[].responsible.avatar`: Avatar
- `overdue.tasks[].responsible.name`: Name
- `overdue.tasks[].space_id`: Space ID (number)
- `overdue.tasks[].status`: Status
- `overdue.tasks[].task_id`: Task ID (number)
- `overdue.tasks[].text`: Text
- `overdue.total`: Total (number)
- `today`: Today
- `today.tasks`: Tasks
- `today.total`: Total (number)
- `other`: Other
- `other.tasks`: Tasks
- `other.tasks[].description`: Description
- `other.tasks[].due_date`: Due Date (date)
- `other.tasks[].due_on`: Due At (datetime)
- `other.tasks[].due_time`: Due Time
- `other.tasks[].external_id`: External ID
- `other.tasks[].link`: Link (url)
- `other.tasks[].private`: Private (boolean)
- `other.tasks[].responsible`: Responsible
- `other.tasks[].responsible.image`: Image
- `other.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `other.tasks[].responsible.link`: Link (url)
- `other.tasks[].responsible.org_id`: Organization ID
- `other.tasks[].responsible.profile_id`: Profile ID (number)
- `other.tasks[].responsible.type`: Type
- `other.tasks[].responsible.space_id`: Space ID
- `other.tasks[].responsible.user_id`: User ID (number)
- `other.tasks[].responsible.avatar`: Avatar
- `other.tasks[].responsible.name`: Name
- `other.tasks[].space_id`: Space ID (number)
- `other.tasks[].status`: Status
- `other.tasks[].task_id`: Task ID (number)
- `other.tasks[].text`: Text
- `other.total`: Total (number)

### `podio_get_personal_task_summary`

**Get Personal Task Summary.** Summarizes the personal tasks of the connected user, those not in any workspace: returns the open tasks grouped into overdue, due today and other, each group with its total and up to Limit tasks. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of tasks to return in each group. Defaults to 4. |

Output fields:

- `overdue`: Overdue
- `overdue.tasks`: Tasks
- `overdue.total`: Total (number)
- `today`: Today
- `today.tasks`: Tasks
- `today.total`: Total (number)
- `other`: Other
- `other.tasks`: Tasks
- `other.tasks[].description`: Description
- `other.tasks[].due_date`: Due Date (date)
- `other.tasks[].due_on`: Due At (datetime)
- `other.tasks[].due_time`: Due Time
- `other.tasks[].external_id`: External ID
- `other.tasks[].link`: Link (url)
- `other.tasks[].private`: Private (boolean)
- `other.tasks[].responsible`: Responsible
- `other.tasks[].responsible.image`: Image
- `other.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `other.tasks[].responsible.link`: Link (url)
- `other.tasks[].responsible.org_id`: Organization ID
- `other.tasks[].responsible.profile_id`: Profile ID (number)
- `other.tasks[].responsible.type`: Type
- `other.tasks[].responsible.space_id`: Space ID
- `other.tasks[].responsible.user_id`: User ID (number)
- `other.tasks[].responsible.avatar`: Avatar
- `other.tasks[].responsible.name`: Name
- `other.tasks[].space_id`: Space ID
- `other.tasks[].status`: Status
- `other.tasks[].task_id`: Task ID (number)
- `other.tasks[].text`: Text
- `other.total`: Total (number)

### `podio_get_object_task_summary`

**Get Object Task Summary.** Summarizes the tasks linked to one Podio object, chosen by Reference Type and Reference ID: returns the open tasks grouped into overdue, due today and other, each group with its total and up to Limit tasks. Use List Object Tasks for every task on it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. The type of object, such as "item", "status", "app" or "space". |
| `refId` | string | yes |  | Reference ID. The id of the object. |
| `limit` | number | no |  | Limit. Maximum number of tasks to return in each group. Defaults to 4. |

Output fields:

- `overdue`: Overdue
- `overdue.tasks`: Tasks
- `overdue.total`: Total (number)
- `today`: Today
- `today.tasks`: Tasks
- `today.total`: Total (number)
- `other`: Other
- `other.tasks`: Tasks
- `other.tasks[].description`: Description
- `other.tasks[].due_date`: Due Date (date)
- `other.tasks[].due_on`: Due At (datetime)
- `other.tasks[].due_time`: Due Time
- `other.tasks[].external_id`: External ID
- `other.tasks[].link`: Link (url)
- `other.tasks[].private`: Private (boolean)
- `other.tasks[].responsible`: Responsible
- `other.tasks[].responsible.image`: Image
- `other.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `other.tasks[].responsible.link`: Link (url)
- `other.tasks[].responsible.org_id`: Organization ID
- `other.tasks[].responsible.profile_id`: Profile ID (number)
- `other.tasks[].responsible.type`: Type
- `other.tasks[].responsible.space_id`: Space ID
- `other.tasks[].responsible.user_id`: User ID (number)
- `other.tasks[].responsible.avatar`: Avatar
- `other.tasks[].responsible.name`: Name
- `other.tasks[].space_id`: Space ID (number)
- `other.tasks[].status`: Status
- `other.tasks[].task_id`: Task ID (number)
- `other.tasks[].text`: Text
- `other.total`: Total (number)

### `podio_get_space_task_summary`

**Get Space Task Summary.** Summarizes the tasks in one Podio workspace: returns the open tasks grouped into overdue, due today and other, each group with its total and up to Limit tasks. The space id comes from List Org Spaces. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. The id of the workspace. |
| `limit` | number | no |  | Limit. Maximum number of tasks to return in each group. Defaults to 4. |

Output fields:

- `overdue`: Overdue
- `overdue.tasks`: Tasks
- `overdue.total`: Total (number)
- `today`: Today
- `today.tasks`: Tasks
- `today.total`: Total (number)
- `other`: Other
- `other.tasks`: Tasks
- `other.tasks[].description`: Description
- `other.tasks[].due_date`: Due Date (date)
- `other.tasks[].due_on`: Due At (datetime)
- `other.tasks[].due_time`: Due Time
- `other.tasks[].external_id`: External ID
- `other.tasks[].link`: Link (url)
- `other.tasks[].private`: Private (boolean)
- `other.tasks[].responsible`: Responsible
- `other.tasks[].responsible.image`: Image
- `other.tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `other.tasks[].responsible.link`: Link (url)
- `other.tasks[].responsible.org_id`: Organization ID
- `other.tasks[].responsible.profile_id`: Profile ID (number)
- `other.tasks[].responsible.type`: Type
- `other.tasks[].responsible.space_id`: Space ID
- `other.tasks[].responsible.user_id`: User ID (number)
- `other.tasks[].responsible.avatar`: Avatar
- `other.tasks[].responsible.name`: Name
- `other.tasks[].space_id`: Space ID (number)
- `other.tasks[].status`: Status
- `other.tasks[].task_id`: Task ID (number)
- `other.tasks[].text`: Text
- `other.total`: Total (number)

### `podio_get_task_totals_by_time`

**Get Task Totals By Time.** Returns how many tasks of the connected user match one time bucket ("overdue", "due", "today" or "all"), optionally only in one workspace. Use Get Task Totals for all buckets at once. The space id comes from List Org Spaces. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `time` | string | yes |  | Time. Which tasks to count. One of `"overdue"`, `"due"`, `"today"`, `"all"`. |
| `spaceId` | string | no |  | Space ID. Only count tasks in this workspace. |

Output fields:

- `count`: Count (number)

### `podio_get_task_totals`

**Get Task Totals.** Returns task counts for the connected user (completed yesterday, overdue, today, tomorrow, upcoming, later), for tasks assigned to them and tasks they reassigned, optionally limited to some workspaces. Space ids come from List Org Spaces. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space` | string | no |  | Space IDs. Only count tasks in these workspaces: one id, or several separated by semicolons. |

Output fields:

- `own`: Own
- `own.completed_yesterday`: Completed Yesterday (number)
- `own.overdue`: Overdue (number)
- `own.today`: Today (number)
- `own.tomorrow`: Tomorrow (number)
- `own.upcoming`: Upcoming (number)
- `own.later`: Later (number)
- `reassigned`: Reassigned
- `reassigned.completed_yesterday`: Completed Yesterday (number)
- `reassigned.overdue`: Overdue (number)
- `reassigned.today`: Today (number)
- `reassigned.tomorrow`: Tomorrow (number)
- `reassigned.upcoming`: Upcoming (number)
- `reassigned.later`: Later (number)

### `podio_list_tasks`

**List Tasks.** Lists Podio tasks matching all given filters, one page at a time with Limit and Offset. At least one of Organization IDs, Space IDs, App IDs, Responsible, Reference, Created By or Completed By is required. Org ids come from List Organizations, space ids from List Org Spaces, user ids from List Space Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `org` | string | no |  | Organization IDs. Only tasks in these organizations: one id, or several separated by semicolons. |
| `space` | string | no |  | Space IDs. Only tasks in these workspaces: one id, or several separated by semicolons. |
| `app` | string | no |  | App IDs. Only tasks on items of these apps: one id, or several separated by semicolons. |
| `responsible` | string | no |  | Responsible. Only tasks these users are responsible for: one user id, or several separated by semicolons. |
| `reference` | string | no |  | Reference. Only tasks linked to these objects, as "type:id" separated by semicolons, such as "item:123;status:456". |
| `createdBy` | string | no |  | Created By. Only tasks created by these entities, as "type:id" separated by semicolons, such as "user:123". |
| `completedBy` | string | no |  | Completed By. Only tasks completed by these entities, as "type:id" separated by semicolons, such as "user:123". |
| `completed` | string | no |  | Completed. "true" returns only completed tasks, "false" only open ones. Unset returns both. One of `"true"`, `"false"`. |
| `completedOn` | string | no |  | Completed On. Date range the tasks were completed in, as "YYYY-MM-DD-YYYY-MM-DD". |
| `createdOn` | string | no |  | Created On. Date range the tasks were created in, as "YYYY-MM-DD-YYYY-MM-DD". |
| `createdVia` | string | no |  | Created Via. The id of the client the tasks were created through. |
| `dueDate` | string | no |  | Due Date. Date range the tasks are due in, as "YYYY-MM-DD-YYYY-MM-DD". |
| `externalId` | string | no |  | External ID. Only the task with this external id. |
| `files` | string | no |  | Has Files. "true" returns only tasks with files, "false" only tasks without. Unset returns both. One of `"true"`, `"false"`. |
| `label` | string | no |  | Label ID. Only tasks with this label, from List Task Labels. |
| `reassigned` | string | no |  | Reassigned. "true" returns only tasks the connected user assigned to someone else, "false" only the others. One of `"true"`, `"false"`. |
| `grouping` | string | no |  | Grouping. Adds a "group" value to each task by this field. One of `"due_date"`, `"created_by"`, `"responsible"`, `"app"`, `"space"`, `"org"`. |
| `sortBy` | string | no |  | Sort By. The sort order. Defaults to "rank". One of `"rank"`, `"created_on"`, `"completed_on"`. |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending. Defaults to "false". One of `"true"`, `"false"`. |
| `view` | string | no |  | View. Set to "full" to return every task field, as Get Task does. |
| `limit` | number | no |  | Limit. Maximum number of tasks to return. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `tasks`: Tasks
- `tasks[].description`: Description
- `tasks[].due_date`: Due Date (date)
- `tasks[].due_on`: Due At (datetime)
- `tasks[].due_time`: Due Time
- `tasks[].external_id`: External ID
- `tasks[].group`: Group
- `tasks[].labels`: Labels
- `tasks[].labels[].color`: Color
- `tasks[].labels[].label_id`: Label ID (number)
- `tasks[].labels[].text`: Text
- `tasks[].link`: Link (url)
- `tasks[].private`: Private (boolean)
- `tasks[].recurrence`: Recurrence
- `tasks[].ref`: Reference
- `tasks[].ref.created_by`: Created By
- `tasks[].ref.created_by.avatar`: Avatar
- `tasks[].ref.created_by.avatar_id`: Avatar ID
- `tasks[].ref.created_by.avatar_type`: Avatar Type
- `tasks[].ref.created_by.image`: Image
- `tasks[].ref.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.created_by.name`: Name
- `tasks[].ref.created_by.id`: ID (number)
- `tasks[].ref.created_by.type`: Type
- `tasks[].ref.created_by.url`: URL (url)
- `tasks[].ref.created_by.user_id`: User ID (number)
- `tasks[].ref.created_on`: Created (datetime)
- `tasks[].ref.created_via`: Created Via
- `tasks[].ref.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.created_via.display`: Display (boolean)
- `tasks[].ref.created_via.id`: ID (number)
- `tasks[].ref.created_via.name`: Name
- `tasks[].ref.created_via.url`: URL
- `tasks[].ref.data`: Data
- `tasks[].ref.data.app`: App
- `tasks[].ref.data.app.app_id`: App ID (number)
- `tasks[].ref.data.app.config`: Configuration
- `tasks[].ref.data.app.config.icon`: Icon
- `tasks[].ref.data.app.config.icon_id`: Icon ID (number)
- `tasks[].ref.data.app.config.item_name`: Item Name
- `tasks[].ref.data.app.config.name`: Name
- `tasks[].ref.data.app.config.type`: Type
- `tasks[].ref.data.app.current_revision`: Current Revision (number)
- `tasks[].ref.data.app.default_view_id`: Default View ID
- `tasks[].ref.data.app.icon`: Icon
- `tasks[].ref.data.app.icon_id`: Icon ID (number)
- `tasks[].ref.data.app.is_default`: Default (boolean)
- `tasks[].ref.data.app.item_accounting_info`: Item Usage
- `tasks[].ref.data.app.item_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.item_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.item_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.item_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app.item_name`: Item Name
- `tasks[].ref.data.app.link`: Link (url)
- `tasks[].ref.data.app.link_add`: Add Link (url)
- `tasks[].ref.data.app.name`: Name
- `tasks[].ref.data.app.sharefile_vault_url`: ShareFile Vault URL
- `tasks[].ref.data.app.space_id`: Space ID (number)
- `tasks[].ref.data.app.status`: Status
- `tasks[].ref.data.app.task_accounting_info`: Task Usage
- `tasks[].ref.data.app.task_accounting_info.user_id`: User ID (number)
- `tasks[].ref.data.app.task_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.task_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.task_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.task_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app.url_add`: Add URL (url)
- `tasks[].ref.data.app.url`: URL (url)
- `tasks[].ref.data.app.url_label`: URL Label
- `tasks[].ref.data.app.workflow_accounting_info`: Workflow Usage
- `tasks[].ref.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.workflow_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.workflow_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app_item_id`: App Item ID (number)
- `tasks[].ref.data.created_by`: Created By
- `tasks[].ref.data.created_by.avatar`: Avatar
- `tasks[].ref.data.created_by.avatar_id`: Avatar ID
- `tasks[].ref.data.created_by.avatar_type`: Avatar Type
- `tasks[].ref.data.created_by.image`: Image
- `tasks[].ref.data.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.created_by.name`: Name
- `tasks[].ref.data.created_by.id`: ID (number)
- `tasks[].ref.data.created_by.type`: Type
- `tasks[].ref.data.created_by.url`: URL (url)
- `tasks[].ref.data.created_by.user_id`: User ID (number)
- `tasks[].ref.data.created_on`: Created (datetime)
- `tasks[].ref.data.created_via`: Created Via
- `tasks[].ref.data.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.data.created_via.display`: Display (boolean)
- `tasks[].ref.data.created_via.id`: ID (number)
- `tasks[].ref.data.created_via.name`: Name
- `tasks[].ref.data.created_via.url`: URL
- `tasks[].ref.data.excerpt`: Excerpt
- `tasks[].ref.data.excerpt.label`: Label
- `tasks[].ref.data.excerpt.text`: Text
- `tasks[].ref.data.item_id`: Item ID (number)
- `tasks[].ref.data.link`: Link (url)
- `tasks[].ref.data.revision`: Revision (number)
- `tasks[].ref.data.initial_revision`: Initial Revision
- `tasks[].ref.data.initial_revision.created_by`: Created By
- `tasks[].ref.data.initial_revision.created_by.avatar`: Avatar
- `tasks[].ref.data.initial_revision.created_by.avatar_id`: Avatar ID
- `tasks[].ref.data.initial_revision.created_by.avatar_type`: Avatar Type
- `tasks[].ref.data.initial_revision.created_by.image`: Image
- `tasks[].ref.data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.initial_revision.created_by.name`: Name
- `tasks[].ref.data.initial_revision.created_by.id`: ID (number)
- `tasks[].ref.data.initial_revision.created_by.type`: Type
- `tasks[].ref.data.initial_revision.created_by.url`: URL (url)
- `tasks[].ref.data.initial_revision.created_by.user_id`: User ID (number)
- `tasks[].ref.data.initial_revision.created_on`: Created (datetime)
- `tasks[].ref.data.initial_revision.created_via`: Created Via
- `tasks[].ref.data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.data.initial_revision.created_via.display`: Display (boolean)
- `tasks[].ref.data.initial_revision.created_via.id`: ID (number)
- `tasks[].ref.data.initial_revision.created_via.name`: Name
- `tasks[].ref.data.initial_revision.created_via.url`: URL
- `tasks[].ref.data.initial_revision.item_revision_id`: Item Revision ID (number)
- `tasks[].ref.data.initial_revision.revision`: Revision (number)
- `tasks[].ref.data.initial_revision.type`: Type
- `tasks[].ref.data.initial_revision.user`: User
- `tasks[].ref.data.initial_revision.user.avatar`: Avatar
- `tasks[].ref.data.initial_revision.user.avatar_id`: Avatar ID
- `tasks[].ref.data.initial_revision.user.avatar_type`: Avatar Type
- `tasks[].ref.data.initial_revision.user.image`: Image
- `tasks[].ref.data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.initial_revision.user.name`: Name
- `tasks[].ref.data.initial_revision.user.id`: ID (number)
- `tasks[].ref.data.initial_revision.user.type`: Type
- `tasks[].ref.data.initial_revision.user.url`: URL (url)
- `tasks[].ref.data.initial_revision.user.user_id`: User ID (number)
- `tasks[].ref.data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `tasks[].ref.data.sharefile_vault_url`: ShareFile Vault URL
- `tasks[].ref.data.title`: Title
- `tasks[].ref.id`: ID (number)
- `tasks[].ref.link`: Link (url)
- `tasks[].ref.title`: Title
- `tasks[].ref.type`: Type
- `tasks[].ref.type_name`: Type Name
- `tasks[].reminder`: Reminder
- `tasks[].responsible`: Responsible
- `tasks[].responsible.image`: Image
- `tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `tasks[].responsible.link`: Link (url)
- `tasks[].responsible.org_id`: Organization ID
- `tasks[].responsible.profile_id`: Profile ID (number)
- `tasks[].responsible.type`: Type
- `tasks[].responsible.space_id`: Space ID
- `tasks[].responsible.user_id`: User ID (number)
- `tasks[].responsible.avatar`: Avatar
- `tasks[].responsible.name`: Name
- `tasks[].space_id`: Space ID (number)
- `tasks[].status`: Status
- `tasks[].task_id`: Task ID (number)
- `tasks[].text`: Text
- `count`: Count (number)

### `podio_list_object_tasks`

**List Object Tasks.** Lists every task, active and completed, linked to one Podio object chosen by Reference Type and Reference ID (an item id from the item actions, a status id from Create Status). Use List Tasks to filter across workspaces. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. The type of object, such as "item", "status", "app" or "space". |
| `refId` | string | yes |  | Reference ID. The id of the object. |

Output fields:

- `tasks`: Tasks
- `tasks[].comments`: Comments
- `tasks[].completed_by`: Completed By
- `tasks[].completed_on`: Completed (datetime)
- `tasks[].completed_via`: Completed Via
- `tasks[].created_by`: Created By
- `tasks[].created_by.avatar`: Avatar
- `tasks[].created_by.avatar_id`: Avatar ID
- `tasks[].created_by.avatar_type`: Avatar Type
- `tasks[].created_by.image`: Image
- `tasks[].created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].created_by.name`: Name
- `tasks[].created_by.id`: ID (number)
- `tasks[].created_by.type`: Type
- `tasks[].created_by.url`: URL (url)
- `tasks[].created_by.user_id`: User ID (number)
- `tasks[].created_on`: Created (datetime)
- `tasks[].created_via`: Created Via
- `tasks[].created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].created_via.display`: Display (boolean)
- `tasks[].created_via.id`: ID (number)
- `tasks[].created_via.name`: Name
- `tasks[].created_via.url`: URL
- `tasks[].description`: Description
- `tasks[].due_date`: Due Date (date)
- `tasks[].due_on`: Due At (datetime)
- `tasks[].due_time`: Due Time
- `tasks[].external_id`: External ID
- `tasks[].files`: Files
- `tasks[].labels`: Labels
- `tasks[].labels[].color`: Color
- `tasks[].labels[].label_id`: Label ID (number)
- `tasks[].labels[].text`: Text
- `tasks[].link`: Link (url)
- `tasks[].presence`: Presence
- `tasks[].presence.user_id`: User ID (number)
- `tasks[].presence.signature`: Signature
- `tasks[].presence.ref_type`: Reference Type
- `tasks[].presence.ref_id`: Reference ID (number)
- `tasks[].private`: Private (boolean)
- `tasks[].push`: Push
- `tasks[].push.channel`: Channel
- `tasks[].push.timestamp`: Timestamp (number)
- `tasks[].push.signature`: Signature
- `tasks[].push.expires_in`: Expires In (Seconds) (duration)
- `tasks[].recurrence`: Recurrence
- `tasks[].ref`: Reference
- `tasks[].ref.created_by`: Created By
- `tasks[].ref.created_by.avatar`: Avatar
- `tasks[].ref.created_by.avatar_id`: Avatar ID
- `tasks[].ref.created_by.avatar_type`: Avatar Type
- `tasks[].ref.created_by.image`: Image
- `tasks[].ref.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.created_by.name`: Name
- `tasks[].ref.created_by.id`: ID (number)
- `tasks[].ref.created_by.type`: Type
- `tasks[].ref.created_by.url`: URL (url)
- `tasks[].ref.created_by.user_id`: User ID (number)
- `tasks[].ref.created_on`: Created (datetime)
- `tasks[].ref.created_via`: Created Via
- `tasks[].ref.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.created_via.display`: Display (boolean)
- `tasks[].ref.created_via.id`: ID (number)
- `tasks[].ref.created_via.name`: Name
- `tasks[].ref.created_via.url`: URL
- `tasks[].ref.data`: Data
- `tasks[].ref.data.app`: App
- `tasks[].ref.data.app.app_id`: App ID (number)
- `tasks[].ref.data.app.config`: Configuration
- `tasks[].ref.data.app.config.icon`: Icon
- `tasks[].ref.data.app.config.icon_id`: Icon ID (number)
- `tasks[].ref.data.app.config.item_name`: Item Name
- `tasks[].ref.data.app.config.name`: Name
- `tasks[].ref.data.app.config.type`: Type
- `tasks[].ref.data.app.current_revision`: Current Revision (number)
- `tasks[].ref.data.app.default_view_id`: Default View ID
- `tasks[].ref.data.app.icon`: Icon
- `tasks[].ref.data.app.icon_id`: Icon ID (number)
- `tasks[].ref.data.app.is_default`: Default (boolean)
- `tasks[].ref.data.app.item_accounting_info`: Item Usage
- `tasks[].ref.data.app.item_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.item_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.item_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.item_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app.item_name`: Item Name
- `tasks[].ref.data.app.link`: Link (url)
- `tasks[].ref.data.app.link_add`: Add Link (url)
- `tasks[].ref.data.app.name`: Name
- `tasks[].ref.data.app.sharefile_vault_url`: ShareFile Vault URL
- `tasks[].ref.data.app.space_id`: Space ID (number)
- `tasks[].ref.data.app.status`: Status
- `tasks[].ref.data.app.task_accounting_info`: Task Usage
- `tasks[].ref.data.app.task_accounting_info.user_id`: User ID (number)
- `tasks[].ref.data.app.task_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.task_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.task_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.task_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app.url_add`: Add URL (url)
- `tasks[].ref.data.app.url`: URL (url)
- `tasks[].ref.data.app.url_label`: URL Label
- `tasks[].ref.data.app.workflow_accounting_info`: Workflow Usage
- `tasks[].ref.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `tasks[].ref.data.app.workflow_accounting_info.limit`: Limit (number)
- `tasks[].ref.data.app.workflow_accounting_info.count`: Count (number)
- `tasks[].ref.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `tasks[].ref.data.app_item_id`: App Item ID (number)
- `tasks[].ref.data.created_by`: Created By
- `tasks[].ref.data.created_by.avatar`: Avatar
- `tasks[].ref.data.created_by.avatar_id`: Avatar ID
- `tasks[].ref.data.created_by.avatar_type`: Avatar Type
- `tasks[].ref.data.created_by.image`: Image
- `tasks[].ref.data.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.created_by.name`: Name
- `tasks[].ref.data.created_by.id`: ID (number)
- `tasks[].ref.data.created_by.type`: Type
- `tasks[].ref.data.created_by.url`: URL (url)
- `tasks[].ref.data.created_by.user_id`: User ID (number)
- `tasks[].ref.data.created_on`: Created (datetime)
- `tasks[].ref.data.created_via`: Created Via
- `tasks[].ref.data.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.data.created_via.display`: Display (boolean)
- `tasks[].ref.data.created_via.id`: ID (number)
- `tasks[].ref.data.created_via.name`: Name
- `tasks[].ref.data.created_via.url`: URL
- `tasks[].ref.data.excerpt`: Excerpt
- `tasks[].ref.data.excerpt.label`: Label
- `tasks[].ref.data.excerpt.text`: Text
- `tasks[].ref.data.item_id`: Item ID (number)
- `tasks[].ref.data.link`: Link (url)
- `tasks[].ref.data.revision`: Revision (number)
- `tasks[].ref.data.initial_revision`: Initial Revision
- `tasks[].ref.data.initial_revision.created_by`: Created By
- `tasks[].ref.data.initial_revision.created_by.avatar`: Avatar
- `tasks[].ref.data.initial_revision.created_by.avatar_id`: Avatar ID
- `tasks[].ref.data.initial_revision.created_by.avatar_type`: Avatar Type
- `tasks[].ref.data.initial_revision.created_by.image`: Image
- `tasks[].ref.data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.initial_revision.created_by.name`: Name
- `tasks[].ref.data.initial_revision.created_by.id`: ID (number)
- `tasks[].ref.data.initial_revision.created_by.type`: Type
- `tasks[].ref.data.initial_revision.created_by.url`: URL (url)
- `tasks[].ref.data.initial_revision.created_by.user_id`: User ID (number)
- `tasks[].ref.data.initial_revision.created_on`: Created (datetime)
- `tasks[].ref.data.initial_revision.created_via`: Created Via
- `tasks[].ref.data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `tasks[].ref.data.initial_revision.created_via.display`: Display (boolean)
- `tasks[].ref.data.initial_revision.created_via.id`: ID (number)
- `tasks[].ref.data.initial_revision.created_via.name`: Name
- `tasks[].ref.data.initial_revision.created_via.url`: URL
- `tasks[].ref.data.initial_revision.item_revision_id`: Item Revision ID (number)
- `tasks[].ref.data.initial_revision.revision`: Revision (number)
- `tasks[].ref.data.initial_revision.type`: Type
- `tasks[].ref.data.initial_revision.user`: User
- `tasks[].ref.data.initial_revision.user.avatar`: Avatar
- `tasks[].ref.data.initial_revision.user.avatar_id`: Avatar ID
- `tasks[].ref.data.initial_revision.user.avatar_type`: Avatar Type
- `tasks[].ref.data.initial_revision.user.image`: Image
- `tasks[].ref.data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `tasks[].ref.data.initial_revision.user.name`: Name
- `tasks[].ref.data.initial_revision.user.id`: ID (number)
- `tasks[].ref.data.initial_revision.user.type`: Type
- `tasks[].ref.data.initial_revision.user.url`: URL (url)
- `tasks[].ref.data.initial_revision.user.user_id`: User ID (number)
- `tasks[].ref.data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `tasks[].ref.data.sharefile_vault_url`: ShareFile Vault URL
- `tasks[].ref.data.title`: Title
- `tasks[].ref.id`: ID (number)
- `tasks[].ref.link`: Link (url)
- `tasks[].ref.title`: Title
- `tasks[].ref.type`: Type
- `tasks[].ref.type_name`: Type Name
- `tasks[].reminder`: Reminder
- `tasks[].responsible`: Responsible
- `tasks[].responsible.image`: Image
- `tasks[].responsible.last_seen_on`: Last Seen (datetime)
- `tasks[].responsible.link`: Link (url)
- `tasks[].responsible.org_id`: Organization ID
- `tasks[].responsible.profile_id`: Profile ID (number)
- `tasks[].responsible.type`: Type
- `tasks[].responsible.space_id`: Space ID
- `tasks[].responsible.user_id`: User ID (number)
- `tasks[].responsible.avatar`: Avatar
- `tasks[].responsible.name`: Name
- `tasks[].rights`: Rights
- `tasks[].space_id`: Space ID (number)
- `tasks[].started`: Started (boolean)
- `tasks[].status`: Status
- `tasks[].task_id`: Task ID (number)
- `tasks[].text`: Text
- `count`: Count (number)

### `podio_reopen_task`

**Reopen Task.** Marks one completed Podio task as active again, undoing Complete Task. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_rank_task`

**Rank Task.** Reorders one Podio task in the connected user's task list by placing it after one task, before another, or between the two; set at least one of After Task ID and Before Task ID. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `after` | string | no |  | After Task ID. The id of the task this task should come after. |
| `before` | string | no |  | Before Task ID. The id of the task this task should come before. |

### `podio_remove_task_reference`

**Remove Task Reference.** Detaches one Podio task from the item, status or other object it is linked to, leaving the task itself. Use Update Task Reference to link it again. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |

### `podio_update_task_label`

**Update Task Label.** Changes the name or color of one of the connected user's task labels; set at least one. The label id comes from List Task Labels or Create Task Label. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `labelId` | string | yes |  | Label ID. The id of the label. |
| `text` | string | no |  | Name. The new name of the label. |
| `color` | string | no |  | Color. The new color as a 6-digit hex code without "#", such as "E1D5E7". |

### `podio_update_task`

**Update Task.** Changes the fields that are set on one Podio task and leaves the rest; set at least one. Labels and files given replace the current ones. Reference Type and Reference ID go together. The task id comes from List Tasks, List Object Tasks or Create Task; user ids from List Space Members; label ids from List Task Labels. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `text` | string | no |  | Text. The new title of the task. |
| `description` | string | no |  | Description. The new description of the task. |
| `dueDate` | string | no |  | Due Date. The new due date in local time, as "YYYY-MM-DD". |
| `dueTime` | string | no |  | Due Time. The new due time in local time, as "HH:MM:SS". |
| `responsibleUserId` | string | no |  | Responsible User ID. The user id of the new responsible person. |
| `private` | string | no |  | Private. "true" makes the task private, "false" makes it visible. One of `"true"`, `"false"`. |
| `completed` | string | no |  | Completed. "true" marks the task completed, "false" reopens it. One of `"true"`, `"false"`. |
| `refType` | string | no |  | Reference Type. The type of object to link the task to, such as "item" or "status". Requires Reference ID. |
| `refId` | string | no |  | Reference ID. The id of the object to link the task to. Requires Reference Type. |
| `labelIds` | array | no |  | Label IDs. Ids of the labels the task should have, replacing the current ones. |
| `labelTexts` | array | no |  | Label Names. Names of the labels the task should have, replacing the current ones. |
| `fileIds` | array | no |  | File IDs. Ids of the files the task should have, replacing the current ones. |
| `remindDelta` | number | no |  | Reminder (Minutes Before Due). Remind this many minutes before the due date. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `comments`: Comments
- `completed_by`: Completed By
- `completed_on`: Completed (datetime)
- `completed_via`: Completed Via
- `created_by`: Created By
- `created_by.avatar`: Avatar
- `created_by.avatar_id`: Avatar ID
- `created_by.avatar_type`: Avatar Type
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.name`: Name
- `created_by.id`: ID (number)
- `created_by.type`: Type
- `created_by.url`: URL (url)
- `created_by.user_id`: User ID (number)
- `created_on`: Created (datetime)
- `created_via`: Created Via
- `created_via.auth_client_id`: Auth Client ID (number)
- `created_via.display`: Display (boolean)
- `created_via.id`: ID (number)
- `created_via.name`: Name
- `created_via.url`: URL
- `description`: Description
- `due_date`: Due Date (date)
- `due_on`: Due At (datetime)
- `due_time`: Due Time
- `external_id`: External ID
- `files`: Files
- `labels`: Labels
- `labels[].color`: Color
- `labels[].label_id`: Label ID (number)
- `labels[].text`: Text
- `link`: Link (url)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `private`: Private (boolean)
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `recurrence`: Recurrence
- `ref`: Reference
- `ref.created_by`: Created By
- `ref.created_by.avatar`: Avatar
- `ref.created_by.avatar_id`: Avatar ID
- `ref.created_by.avatar_type`: Avatar Type
- `ref.created_by.image`: Image
- `ref.created_by.last_seen_on`: Last Seen (datetime)
- `ref.created_by.name`: Name
- `ref.created_by.id`: ID (number)
- `ref.created_by.type`: Type
- `ref.created_by.url`: URL (url)
- `ref.created_by.user_id`: User ID (number)
- `ref.created_on`: Created (datetime)
- `ref.created_via`: Created Via
- `ref.created_via.auth_client_id`: Auth Client ID (number)
- `ref.created_via.display`: Display (boolean)
- `ref.created_via.id`: ID (number)
- `ref.created_via.name`: Name
- `ref.created_via.url`: URL
- `ref.data`: Data
- `ref.data.app`: App
- `ref.data.app.app_id`: App ID (number)
- `ref.data.app.config`: Configuration
- `ref.data.app.config.icon`: Icon
- `ref.data.app.config.icon_id`: Icon ID (number)
- `ref.data.app.config.item_name`: Item Name
- `ref.data.app.config.name`: Name
- `ref.data.app.config.type`: Type
- `ref.data.app.current_revision`: Current Revision (number)
- `ref.data.app.default_view_id`: Default View ID
- `ref.data.app.icon`: Icon
- `ref.data.app.icon_id`: Icon ID (number)
- `ref.data.app.is_default`: Default (boolean)
- `ref.data.app.item_accounting_info`: Item Usage
- `ref.data.app.item_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.item_accounting_info.limit`: Limit (number)
- `ref.data.app.item_accounting_info.count`: Count (number)
- `ref.data.app.item_accounting_info.percent`: Percent Used (number)
- `ref.data.app.item_name`: Item Name
- `ref.data.app.link`: Link (url)
- `ref.data.app.link_add`: Add Link (url)
- `ref.data.app.name`: Name
- `ref.data.app.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.app.space_id`: Space ID (number)
- `ref.data.app.status`: Status
- `ref.data.app.task_accounting_info`: Task Usage
- `ref.data.app.task_accounting_info.user_id`: User ID (number)
- `ref.data.app.task_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.task_accounting_info.limit`: Limit (number)
- `ref.data.app.task_accounting_info.count`: Count (number)
- `ref.data.app.task_accounting_info.percent`: Percent Used (number)
- `ref.data.app.url_add`: Add URL (url)
- `ref.data.app.url`: URL (url)
- `ref.data.app.url_label`: URL Label
- `ref.data.app.workflow_accounting_info`: Workflow Usage
- `ref.data.app.workflow_accounting_info.org_id`: Organization ID (number)
- `ref.data.app.workflow_accounting_info.limit`: Limit (number)
- `ref.data.app.workflow_accounting_info.count`: Count (number)
- `ref.data.app.workflow_accounting_info.percent`: Percent Used (number)
- `ref.data.app_item_id`: App Item ID (number)
- `ref.data.created_by`: Created By
- `ref.data.created_by.avatar`: Avatar
- `ref.data.created_by.avatar_id`: Avatar ID
- `ref.data.created_by.avatar_type`: Avatar Type
- `ref.data.created_by.image`: Image
- `ref.data.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.created_by.name`: Name
- `ref.data.created_by.id`: ID (number)
- `ref.data.created_by.type`: Type
- `ref.data.created_by.url`: URL (url)
- `ref.data.created_by.user_id`: User ID (number)
- `ref.data.created_on`: Created (datetime)
- `ref.data.created_via`: Created Via
- `ref.data.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.created_via.display`: Display (boolean)
- `ref.data.created_via.id`: ID (number)
- `ref.data.created_via.name`: Name
- `ref.data.created_via.url`: URL
- `ref.data.excerpt`: Excerpt
- `ref.data.excerpt.label`: Label
- `ref.data.excerpt.text`: Text
- `ref.data.item_id`: Item ID (number)
- `ref.data.link`: Link (url)
- `ref.data.revision`: Revision (number)
- `ref.data.initial_revision`: Initial Revision
- `ref.data.initial_revision.created_by`: Created By
- `ref.data.initial_revision.created_by.avatar`: Avatar
- `ref.data.initial_revision.created_by.avatar_id`: Avatar ID
- `ref.data.initial_revision.created_by.avatar_type`: Avatar Type
- `ref.data.initial_revision.created_by.image`: Image
- `ref.data.initial_revision.created_by.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.created_by.name`: Name
- `ref.data.initial_revision.created_by.id`: ID (number)
- `ref.data.initial_revision.created_by.type`: Type
- `ref.data.initial_revision.created_by.url`: URL (url)
- `ref.data.initial_revision.created_by.user_id`: User ID (number)
- `ref.data.initial_revision.created_on`: Created (datetime)
- `ref.data.initial_revision.created_via`: Created Via
- `ref.data.initial_revision.created_via.auth_client_id`: Auth Client ID (number)
- `ref.data.initial_revision.created_via.display`: Display (boolean)
- `ref.data.initial_revision.created_via.id`: ID (number)
- `ref.data.initial_revision.created_via.name`: Name
- `ref.data.initial_revision.created_via.url`: URL
- `ref.data.initial_revision.item_revision_id`: Item Revision ID (number)
- `ref.data.initial_revision.revision`: Revision (number)
- `ref.data.initial_revision.type`: Type
- `ref.data.initial_revision.user`: User
- `ref.data.initial_revision.user.avatar`: Avatar
- `ref.data.initial_revision.user.avatar_id`: Avatar ID
- `ref.data.initial_revision.user.avatar_type`: Avatar Type
- `ref.data.initial_revision.user.image`: Image
- `ref.data.initial_revision.user.last_seen_on`: Last Seen (datetime)
- `ref.data.initial_revision.user.name`: Name
- `ref.data.initial_revision.user.id`: ID (number)
- `ref.data.initial_revision.user.type`: Type
- `ref.data.initial_revision.user.url`: URL (url)
- `ref.data.initial_revision.user.user_id`: User ID (number)
- `ref.data.sharefile_vault_folder_id`: ShareFile Vault Folder ID
- `ref.data.sharefile_vault_url`: ShareFile Vault URL
- `ref.data.title`: Title
- `ref.id`: ID (number)
- `ref.link`: Link (url)
- `ref.title`: Title
- `ref.type`: Type
- `ref.type_name`: Type Name
- `reminder`: Reminder
- `responsible`: Responsible
- `responsible.image`: Image
- `responsible.last_seen_on`: Last Seen (datetime)
- `responsible.link`: Link (url)
- `responsible.org_id`: Organization ID
- `responsible.profile_id`: Profile ID (number)
- `responsible.type`: Type
- `responsible.space_id`: Space ID
- `responsible.user_id`: User ID (number)
- `responsible.avatar`: Avatar
- `responsible.name`: Name
- `rights`: Rights
- `space_id`: Space ID (number)
- `started`: Started (boolean)
- `status`: Status
- `task_id`: Task ID (number)
- `text`: Text

### `podio_update_task_description`

**Update Task Description.** Replaces the description of one Podio task. Use Update Task to change several fields at once. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `description` | string | yes |  | Description. The new description of the task. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_update_task_due`

**Update Task Due.** Changes when one Podio task is due: give Due On as a UTC date and time, or Due Date with an optional Due Time in the user's local time; set at least one. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `dueOn` | string | no |  | Due On (UTC). The due date and time in UTC, as "YYYY-MM-DD HH:MM:SS". |
| `dueDate` | string | no |  | Due Date. The due date in local time, as "YYYY-MM-DD". |
| `dueTime` | string | no |  | Due Time. The due time in local time, as "HH:MM:SS". |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_replace_task_labels`

**Replace Task Labels.** Replaces all of the connected user's labels on one Podio task with the given Label IDs and Label Names (a new name creates the label); set at least one, or set Remove All Labels to "true" alone. Label ids come from List Task Labels or Create Task Label. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `labelIds` | array | no |  | Label IDs. Ids of existing labels to put on the task. |
| `labelTexts` | array | no |  | Label Names. Names of labels to put on the task. |
| `removeAll` | string | no |  | Remove All Labels. "true" removes every label from the task. Cannot be combined with Label IDs or Label Names. One of `"true"`, `"false"`. |

### `podio_update_task_privacy`

**Update Task Privacy.** Sets whether one Podio task is private, visible only to its creator and responsible user, or visible to everyone who can see its workspace. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `private` | string | yes |  | Private. "true" makes the task private, "false" makes it visible. One of `"true"`, `"false"`. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_update_task_reference`

**Update Task Reference.** Links one Podio task to an object chosen by Reference Type and Reference ID, replacing its current link. Use Remove Task Reference to detach it. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `refType` | string | yes |  | Reference Type. The type of object, such as "item", "status", "app" or "space". |
| `refId` | string | yes |  | Reference ID. The id of the object. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_update_task_text`

**Update Task Text.** Replaces the text (title) of one Podio task. Use Update Task to change several fields at once. The task id comes from List Tasks, List Object Tasks or Create Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. The id of the task. |
| `text` | string | yes |  | Text. The new title of the task. |
| `hook` | string | no |  | Run Hooks. "false" skips the webhooks for this change. Defaults to "true". One of `"true"`, `"false"`. |
| `silent` | string | no |  | Silent. "true" keeps the change out of the stream and sends no notifications. Defaults to "false". One of `"true"`, `"false"`. |

### `podio_delete_user_property`

**Delete User Property.** Permanently deletes one named property stored on the connected user; properties are key/value data private to this connection's OAuth client, set with Set User Property. Read the current value first with Get User Property if it may be needed again. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Property Name. The name of the property. Properties belong to this connection's OAuth client. |

### `podio_get_user_notification_setting`

**Get User Notification Setting.** Reads whether one notification type is enabled for the connected user on email or mobile. For every type of a client at once use Get User Notification Settings. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientType` | string | yes |  | Client Type. Which notifications: "email" or "mobile". One of `"email"`, `"mobile"`. |
| `notificationType` | string | yes |  | Notification Type. The notification type. One of `"digest"`, `"bulletin"`, `"reference"`, `"message"`, `"space"`, `"subscription"`, `"user"`, `"reminder"`, `"push_notification"`, `"push_notification_sound"`, `"push_notification_browser"`. |

Output fields:

- `value`: Value (boolean)

### `podio_get_user_notification_settings`

**Get User Notification Settings.** Reads, for email or mobile, whether each notification type is enabled for the connected user, as one true/false value per type. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientType` | string | yes |  | Client Type. Which notifications: "email" or "mobile". One of `"email"`, `"mobile"`. |

Output fields:

- `bulletin`: Bulletin (boolean)
- `digest`: Digest (boolean)
- `meeting_update`: Meeting Update (boolean)
- `meeting_update_as_organizer`: Meeting Update As Organizer (boolean)
- `message`: Message (boolean)
- `push_notification`: Push Notification (boolean)
- `push_notification_browser`: Push Notification Browser (boolean)
- `push_notification_sound`: Push Notification Sound (boolean)
- `reference`: Reference (boolean)
- `reminder`: Reminder (boolean)
- `space`: Space (boolean)
- `subscription`: Subscription (boolean)

### `podio_get_profile`

**Get Profile.** Reads the connected user's own contact profile: profile id, user id and every filled profile field such as name, title, mail and phone. For one field use Get Profile Field. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `external_id`: External ID
- `image`: Image
- `last_seen_on`: Last Seen (datetime)
- `link`: Link (url)
- `org_id`: Organization ID
- `profile_id`: Profile ID (number)
- `type`: Type
- `rights`: Rights
- `space_id`: Space ID
- `user_id`: User ID (number)
- `country`: Country
- `mail`: Email
- `name`: Name

### `podio_get_profile_field`

**Get Profile Field.** Reads the values of one field of the connected user's own profile, such as mail or phone. The keys are the profile field names returned by Get Profile. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Field Key. The profile field key, such as "name", "mail" or "phone", as returned by Get Profile. |

Output fields:

- `values`: Values
- `count`: Count (number)

### `podio_get_user`

**Get User.** Reads the connected user's account record: user id, login email, status, locale, timezone, flags and creation date. For profile, properties and unread counts in one call use Get User Status. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `activated_on`: Activated (datetime)
- `created_on`: Created (datetime)
- `domain`: Domain
- `flags`: Flags
- `from_sharefile`: From ShareFile (boolean)
- `is_partner`: Partner (boolean)
- `locale`: Locale
- `mail`: Email (email)
- `mails`: Emails
- `mails[].disabled`: Disabled (boolean)
- `mails[].verified`: Verified (boolean)
- `mails[].mail`: Email (email)
- `mails[].primary`: Primary (boolean)
- `sf_mail`: ShareFile Email
- `status`: Status
- `timezone`: Timezone
- `user_id`: User ID (number)

### `podio_get_user_property`

**Get User Property.** Reads the JSON value of one named property stored on the connected user with Set User Property or Set User Properties; properties are private to this connection's OAuth client. Get User Status lists all of them. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Property Name. The name of the property. Properties belong to this connection's OAuth client. |

Output fields:

- `value`: Value

### `podio_get_user_status`

**Get User Status.** Reads who the connected user is in one call: account (user id, email), contact profile (profile id), stored properties, flags and the number of unread notifications and messages. Use it to find the connected user's own user and profile ids. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `betas`: Betas
- `calendar_code`: Calendar Code
- `flags`: Flags
- `inbox`: Inbox
- `inbox_new`: Inbox New (number)
- `mailbox`: Mailbox
- `message_unread_count`: Message Unread Count (number)
- `presence`: Presence
- `presence.user_id`: User ID (number)
- `presence.signature`: Signature
- `presence.ref_type`: Reference Type
- `presence.ref_id`: Reference ID (number)
- `profile`: Profile
- `profile.external_id`: External ID
- `profile.image`: Image
- `profile.last_seen_on`: Last Seen (datetime)
- `profile.link`: Link (url)
- `profile.org_id`: Organization ID
- `profile.profile_id`: Profile ID (number)
- `profile.push`: Push
- `profile.push.channel`: Channel
- `profile.push.timestamp`: Timestamp (number)
- `profile.push.signature`: Signature
- `profile.push.expires_in`: Expires In (Seconds) (duration)
- `profile.type`: Type
- `profile.space_id`: Space ID
- `profile.user_id`: User ID (number)
- `profile.country`: Country
- `profile.mail`: Email
- `profile.name`: Name
- `properties`: Properties (an object whose keys vary)
- `properties.value`: Value
- `push`: Push
- `push.channel`: Channel
- `push.timestamp`: Timestamp (number)
- `push.signature`: Signature
- `push.expires_in`: Expires In (Seconds) (duration)
- `referral`: Referral
- `referral.status`: Status
- `referral.code`: Code
- `user`: User
- `user.activated_on`: Activated (datetime)
- `user.created_on`: Created (datetime)
- `user.domain`: Domain
- `user.flags`: Flags
- `user.from_sharefile`: From ShareFile (boolean)
- `user.is_partner`: Partner (boolean)
- `user.locale`: Locale
- `user.mail`: Email (email)
- `user.mails`: Emails
- `user.mails[].disabled`: Disabled (boolean)
- `user.mails[].verified`: Verified (boolean)
- `user.mails[].mail`: Email (email)
- `user.mails[].primary`: Primary (boolean)
- `user.sf_mail`: ShareFile Email
- `user.status`: Status
- `user.timezone`: Timezone
- `user.user_id`: User ID (number)

### `podio_set_user_properties`

**Set User Properties.** Stores several named properties on the connected user at once, each value a JSON object; properties not named are kept. Properties are private to this connection's OAuth client. For a single one use Set User Property. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `properties` | JSON | yes |  | Properties. An object mapping each property name to its JSON object value, e.g. {"theme": {"dark": true}}. |

### `podio_set_user_property`

**Set User Property.** Stores one named property on the connected user, replacing its current value; the value is a JSON object. Properties are private to this connection's OAuth client; read one back with Get User Property. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Property Name. The name of the property. Properties belong to this connection's OAuth client. |
| `value` | JSON | yes |  | Value. The JSON object to store as the property value. |

### `podio_update_user_notification_setting`

**Update User Notification Setting.** Enables or disables one notification type for the connected user on email or mobile. To set several types at once use Update User Notification Settings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientType` | string | yes |  | Client Type. Which notifications: "email" or "mobile". One of `"email"`, `"mobile"`. |
| `notificationType` | string | yes |  | Notification Type. The notification type. One of `"digest"`, `"bulletin"`, `"reference"`, `"message"`, `"space"`, `"subscription"`, `"user"`, `"reminder"`, `"push_notification"`, `"push_notification_sound"`, `"push_notification_browser"`. |
| `value` | string | yes |  | Enabled. "true" turns the notification on, "false" turns it off. One of `"true"`, `"false"`. |

### `podio_update_user_notification_settings`

**Update User Notification Settings.** Enables or disables several notification types for the connected user on email or mobile in one call; types not named keep their setting. Read the current values with Get User Notification Settings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientType` | string | yes |  | Client Type. Which notifications: "email" or "mobile". One of `"email"`, `"mobile"`. |
| `settings` | JSON | yes |  | Settings. An object mapping notification types (digest, bulletin, reference, message, space, subscription, user, reminder, push_notification, push_notification_sound, push_notification_browser) to true or false, e.g. {"digest": false}. |

Output fields:

- `bulletin`: Bulletin (boolean)
- `digest`: Digest (boolean)
- `meeting_update`: Meeting Update (boolean)
- `meeting_update_as_organizer`: Meeting Update As Organizer (boolean)
- `message`: Message (boolean)
- `push_notification`: Push Notification (boolean)
- `push_notification_browser`: Push Notification Browser (boolean)
- `push_notification_sound`: Push Notification Sound (boolean)
- `reference`: Reference (boolean)
- `reminder`: Reminder (boolean)
- `space`: Space (boolean)
- `subscription`: Subscription (boolean)

### `podio_update_profile`

**Update Profile.** Updates the given fields of the connected user's own contact profile; fields not named are left unchanged and a field set to null is cleared. Field keys are those returned by Get Profile. For one field use Update Profile Field. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fields` | JSON | yes |  | Fields. An object mapping profile field keys to a value or list of values, e.g. {"title": ["Manager"], "phone": ["+4512345678"]}. Set a field to null to clear it. |

### `podio_update_profile_field`

**Update Profile Field.** Replaces the value of one field of the connected user's own profile with a single value or a list of values; set exactly one of Value and Values. Field keys are those returned by Get Profile; for several fields use Update Profile. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Field Key. The profile field key, such as "name", "title" or "phone", as returned by Get Profile. |
| `value` | string | no |  | Value. The new single value of the field. Set this or Values. |
| `values` | array | no |  | Values. The new list of values for a multi-value field such as mail or phone. Set this or Value. |

### `podio_create_view`

**Create View.** Creates a saved view on a Podio app from filters, sorting, layout and grouping, and returns its view_id for Filter Items by View, Update View or Set Default View. The app id comes from List Apps or Get App; filter keys are field ids from Get App. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app to add the view to. |
| `name` | string | yes |  | Name. The name of the view. |
| `private` | string | no |  | Private. "true" makes the view visible only to its creator. Defaults to "false". One of `"true"`, `"false"`. |
| `sortBy` | string | no |  | Sort By. What to sort by: a field id or a special key such as "created_on" or "last_edit_on". |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending. One of `"true"`, `"false"`. |
| `filters` | JSON | no |  | Filters. The filters as a JSON array of {"key", "values"}, such as [{"key": 123, "values": [1]}] for a category field or [{"key": "created_by", "values": [{"type": "user", "id": 456}]}]. |
| `layout` | string | no |  | Layout. The layout of the view, such as "table", "badge", "card" or "calendar". |
| `fields` | JSON | no |  | Field Settings. Per-field display settings as a JSON object keyed by field id, such as {"123": {"hidden": true, "width": 200}}. |
| `grouping` | JSON | no |  | Grouping. The grouping as a JSON object, such as {"type": "field", "value": 123} or {"type": "revision", "value": "created_on", "sub_value": "month"}. |

Output fields:

- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `field_visibility_revision`: Field Visibility Revision
- `fields`: Fields
- `filter_id`: Filter ID (number)
- `filters`: Filters
- `grouping`: Grouping
- `groupings`: Groupings
- `items`: Items (number)
- `layout`: Layout
- `name`: Name
- `private`: Private (boolean)
- `rights`: Rights
- `sort_by`: Sort By
- `sort_desc`: Sort Desc (boolean)
- `type`: Type
- `view_id`: View ID (number)

### `podio_delete_view`

**Delete View.** Permanently deletes a saved view of a Podio app; the app and its items are not touched. The view id comes from List Views or Create View. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `viewId` | string | yes |  | View ID. The id of the view to delete. |

### `podio_get_view`

**Get View.** Reads the definition of one view of a Podio app: filters, sorting, field settings and grouping. Takes a view id from List Views or Create View, the name of a standard view, or "last" for the view the user used last. The app id comes from List Apps or Get App. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app that has the view. |
| `viewIdOrName` | string | yes |  | View ID or Name. A view id from List Views, the name of a standard view, or "last" for the last used view. |

Output fields:

- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `field_visibility_revision`: Field Visibility Revision
- `fields`: Fields
- `filter_id`: Filter ID (number)
- `filters`: Filters
- `grouping`: Grouping
- `groupings`: Groupings
- `layout`: Layout
- `name`: Name
- `private`: Private (boolean)
- `rights`: Rights
- `sort_by`: Sort By
- `sort_desc`: Sort Desc (boolean)
- `type`: Type
- `view_id`: View ID (number)

### `podio_list_views`

**List Views.** Lists the saved views of a Podio app with their ids, names, creators and item counts; standard views are included only when Include Standard Views is "true". The app id comes from List Apps or Get App. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `includeStandardViews` | string | no |  | Include Standard Views. "true" also returns the standard views Podio provides. Defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `views`: Views
- `views[].created_by`: Created By
- `views[].created_by.image`: Image
- `views[].created_by.last_seen_on`: Last Seen (datetime)
- `views[].created_by.link`: Link (url)
- `views[].created_by.org_id`: Organization ID
- `views[].created_by.profile_id`: Profile ID (number)
- `views[].created_by.type`: Type
- `views[].created_by.space_id`: Space ID
- `views[].created_by.user_id`: User ID (number)
- `views[].created_by.avatar`: Avatar
- `views[].created_by.name`: Name
- `views[].created_on`: Created (datetime)
- `views[].field_visibility_revision`: Field Visibility Revision
- `views[].fields`: Fields
- `views[].filter_id`: Filter ID (number)
- `views[].filters`: Filters
- `views[].grouping`: Grouping
- `views[].grouping.type`: Type
- `views[].grouping.value`: Value (number)
- `views[].grouping.sub_value`: Sub Value
- `views[].groupings`: Groupings
- `views[].groupings.total`: Total (number)
- `views[].groupings.groups`: Groups
- `views[].groupings.groups[].count`: Count (number)
- `views[].groupings.groups[].groups`: Groups
- `views[].groupings.groups[].groups[].avatar`: Avatar
- `views[].groupings.groups[].groups[].color`: Color
- `views[].groupings.groups[].groups[].label`: Label
- `views[].groupings.groups[].groups[].stars`: Stars
- `views[].groupings.groups[].groups[].value`: Value (number)
- `views[].groupings.groups[].avatar`: Avatar
- `views[].groupings.groups[].color`: Color
- `views[].groupings.groups[].label`: Label
- `views[].groupings.groups[].stars`: Stars
- `views[].groupings.groups[].value`: Value (number)
- `views[].items`: Items (number)
- `views[].layout`: Layout
- `views[].name`: Name
- `views[].private`: Private (boolean)
- `views[].rights`: Rights
- `views[].sort_by`: Sort By
- `views[].sort_desc`: Sort Desc (boolean)
- `views[].type`: Type
- `views[].view_id`: View ID (number)
- `count`: Count (number)

### `podio_set_default_view`

**Set Default View.** Makes a saved, active view the default view of its Podio app for all members; the user needs the right to update the app. The view id comes from List Views or Create View. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `viewId` | string | yes |  | View ID. The id of a saved view. |

### `podio_update_last_view`

**Update Last View.** Sets the unsaved "last" view the connected user sees when opening a Podio app: filters, sorting, layout and field settings. It affects only this user; to save a shared view use Create View. Read it back with Get View and "last". The app id comes from List Apps or Get App. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app. |
| `sortBy` | string | no |  | Sort By. What to sort by: a field id or a special key such as "created_on" or "last_edit_on". |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending. One of `"true"`, `"false"`. |
| `filters` | JSON | no |  | Filters. The filters as a JSON array of {"key", "values"}, such as [{"key": 123, "values": [1]}] with a field id from Get App as key. |
| `layout` | string | no |  | Layout. The layout of the view, such as "table", "badge", "card" or "calendar". |
| `fields` | JSON | no |  | Field Settings. Per-field display settings as a JSON object keyed by field id, such as {"123": {"hidden": true, "width": 200}}. |

### `podio_update_view`

**Update View.** Updates a saved view of a Podio app; only the props you set are sent. Filters replace the view's whole filter list, so read the current ones with Get View first when adding one. The view id comes from List Views or Create View. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `viewId` | string | yes |  | View ID. The id of the view to update. |
| `name` | string | no |  | Name. The new name of the view. |
| `private` | string | no |  | Private. "true" makes the view visible only to its creator. One of `"true"`, `"false"`. |
| `sortBy` | string | no |  | Sort By. What to sort by: a field id or a special key such as "created_on" or "last_edit_on". |
| `sortDesc` | string | no |  | Sort Descending. "true" sorts descending. One of `"true"`, `"false"`. |
| `filters` | JSON | no |  | Filters. The full filter list as a JSON array of {"key", "values"}, such as [{"key": 123, "values": [1]}] with a field id from Get App as key. |
| `layout` | string | no |  | Layout. The layout of the view, such as "table", "badge", "card" or "calendar". |
| `fields` | JSON | no |  | Field Settings. Per-field display settings as a JSON object keyed by field id, such as {"123": {"hidden": true, "width": 200}}. |
| `grouping` | JSON | no |  | Grouping. The grouping as a JSON object, such as {"type": "field", "value": 123} or {"type": "revision", "value": "created_on", "sub_value": "month"}. |

### `podio_batch_update_votings`

**Batch Update Votings.** Replaces all votings of a Podio app in one transaction: votings and answers without an id are created, those with an id are updated, any existing voting or answer left out is deleted, and list order becomes the display order. Read the current list with Get App Votings first; for a single change use Create Voting, Update Voting or the answer actions. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |
| `votings` | array | yes |  | Votings. The complete list of votings, each an object {"voting_id"?: number, "kind": "fivestar" \| "answer", "question": string, "answers"?: [{"answer_id"?: number, "text": string}]}. Existing votings and answers missing from it are deleted. |

Output fields:

- `[].answers`: Answers
- `[].answers[].answer_id`: Answer ID (number)
- `[].answers[].text`: Text
- `[].filter_key`: Filter Key
- `[].kind`: Kind
- `[].question`: Question
- `[].sort_key`: Sort Key
- `[].voting_id`: Voting ID (number)

### `podio_reorder_voting_answers`

**Reorder Voting Answers.** Sets the order in which the answers of an answer-type Podio voting are shown. The voting id comes from Get App Votings and the answer ids from Get Voting. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `answerIds` | array | yes |  | Answer IDs. The ids of the voting answers in the wanted order, from Get Voting. |

### `podio_create_answer_in_voting`

**Create Answer in Voting.** Adds one answer option to an answer-type Podio voting. The voting id comes from Get App Votings or Create Voting. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `text` | string | yes |  | Answer Text. The text of the new answer. |

Output fields:

- `answer_id`: Answer ID (number)
- `text`: Text

### `podio_create_voting`

**Create Voting.** Creates a voting on a Podio app that people then vote on per item with Vote on Item: "fivestar" rates items 1 to 5, "answer" offers the given answer options. Returns the voting with its id. The app id comes from List Apps. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |
| `kind` | string | yes |  | Kind. "fivestar" for a 1 to 5 rating, "answer" for a choice between answers. One of `"fivestar"`, `"answer"`. |
| `question` | string | yes |  | Question. The question of the voting. |
| `answers` | array | no |  | Answers. The answer texts, for kind "answer" only. |

Output fields:

- `answers`: Answers
- `answers[].answer_id`: Answer ID (number)
- `answers[].text`: Text
- `filter_key`: Filter Key
- `kind`: Kind
- `question`: Question
- `sort_key`: Sort Key
- `voting_id`: Voting ID (number)

### `podio_delete_answer_in_voting`

**Delete Answer in Voting.** Permanently deletes one answer option from an answer-type Podio voting. The answer id comes from Get Voting or Get App Votings. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `answerId` | string | yes |  | Answer ID. The id of the answer, from the answers in Get Voting or Get App Votings. |

### `podio_delete_voting`

**Delete Voting.** Permanently deletes one voting from a Podio app. The voting id comes from Get App Votings or Create Voting. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |

### `podio_get_app_votings`

**Get App Votings.** Lists the votings of a Podio app in display order, each with its kind, question and answers; this is where voting and answer ids come from. The app id comes from List Apps. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. The id of the app, from List Apps or Get App. |

Output fields:

- `votings`: Votings
- `votings[].answers`: Answers
- `votings[].answers[].answer_id`: Answer ID (number)
- `votings[].answers[].text`: Text
- `votings[].filter_key`: Filter Key
- `votings[].kind`: Kind
- `votings[].question`: Question
- `votings[].sort_key`: Sort Key
- `votings[].voting_id`: Voting ID (number)
- `count`: Count (number)

### `podio_list_voters`

**List Voters.** Lists the profiles of users who voted on one Podio item in one voting, optionally only those who gave a given value. For the totals use Get Result of Voting on Item. The item id comes from Filter Items and the voting id from Get App Votings. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `value` | string | no |  | Value. Only voters who gave this value: 1 to 5 for a fivestar voting, an answer id from Get Voting for an answer voting. Leave empty for all voters. |
| `limit` | number | no |  | Limit. Maximum number of voters to return. Defaults to 20. |
| `offset` | number | no |  | Offset. Number of results to skip, for paging. Defaults to 0. |

Output fields:

- `users`: Users
- `users[].image`: Image
- `users[].last_seen_on`: Last Seen (datetime)
- `users[].link`: Link (url)
- `users[].org_id`: Organization ID
- `users[].profile_id`: Profile ID (number)
- `users[].type`: Type
- `users[].space_id`: Space ID
- `users[].user_id`: User ID (number)
- `users[].avatar`: Avatar
- `users[].name`: Name
- `count`: Count (number)

### `podio_get_result_of_voting_on_item`

**Get Result of Voting on Item.** Reads the result of one voting on one Podio item, with the votes per value and some voters. For every voting of the app at once use Get Item Voting Results. The item id comes from Filter Items and the voting id from Get App Votings. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `maxVoters` | number | no |  | Max Voters. Maximum number of voters returned per result. Defaults to 23. |

Output fields:

- `average`: Average
- `count`: Count (number)
- `value`: Value (number)
- `values`: Values (an object whose keys vary)
- `values.count`: Count (number)
- `values.users`: Users
- `values.users[].image`: Image
- `values.users[].last_seen_on`: Last Seen (datetime)
- `values.users[].link`: Link (url)
- `values.users[].org_id`: Organization ID
- `values.users[].profile_id`: Profile ID (number)
- `values.users[].type`: Type
- `values.users[].space_id`: Space ID
- `values.users[].user_id`: User ID (number)
- `values.users[].avatar`: Avatar
- `values.users[].name`: Name
- `voting`: Voting
- `voting.answers`: Answers
- `voting.answers[].answer_id`: Answer ID (number)
- `voting.answers[].text`: Text
- `voting.filter_key`: Filter Key
- `voting.kind`: Kind
- `voting.question`: Question
- `voting.sort_key`: Sort Key
- `voting.voting_id`: Voting ID (number)

### `podio_get_item_voting_results`

**Get Item Voting Results.** Reads the results of all votings of the app on one Podio item, keyed by voting id. For a single voting use Get Result of Voting on Item. The item id comes from Filter Items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `maxVoters` | number | no |  | Max Voters. Maximum number of voters returned per result. Defaults to 23. |

Output fields:

- `average`: Average
- `count`: Count (number)
- `value`: Value (number)
- `values`: Values (an object whose keys vary)
- `values.count`: Count (number)
- `values.users`: Users
- `values.users[].image`: Image
- `values.users[].last_seen_on`: Last Seen (datetime)
- `values.users[].link`: Link (url)
- `values.users[].org_id`: Organization ID
- `values.users[].profile_id`: Profile ID (number)
- `values.users[].type`: Type
- `values.users[].space_id`: Space ID
- `values.users[].user_id`: User ID (number)
- `values.users[].avatar`: Avatar
- `values.users[].name`: Name
- `voting`: Voting
- `voting.answers`: Answers
- `voting.answers[].answer_id`: Answer ID (number)
- `voting.answers[].text`: Text
- `voting.filter_key`: Filter Key
- `voting.kind`: Kind
- `voting.question`: Question
- `voting.sort_key`: Sort Key
- `voting.voting_id`: Voting ID (number)

### `podio_get_voting`

**Get Voting.** Reads one Podio voting: its kind, question and answers with their ids. The voting id comes from Get App Votings or Create Voting. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |

Output fields:

- `answers`: Answers
- `answers[].answer_id`: Answer ID (number)
- `answers[].text`: Text
- `filter_key`: Filter Key
- `kind`: Kind
- `question`: Question
- `sort_key`: Sort Key
- `voting_id`: Voting ID (number)

### `podio_remove_vote`

**Remove Vote.** Removes the connected user's own vote on one Podio item in one voting; Vote on Item casts it again. The item id comes from Filter Items and the voting id from Get App Votings. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |

### `podio_update_answer_in_voting`

**Update Answer in Voting.** Changes the text of one answer option in an answer-type Podio voting; votes already cast on it stay. The answer id comes from Get Voting or Get App Votings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `answerId` | string | yes |  | Answer ID. The id of the answer, from the answers in Get Voting or Get App Votings. |
| `text` | string | yes |  | Answer Text. The new text of the answer. |

Output fields:

- `answer_id`: Answer ID (number)
- `text`: Text

### `podio_update_voting`

**Update Voting.** Changes the question of one Podio voting; its kind and answers stay (use the answer actions for those). The voting id comes from Get App Votings or Create Voting. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `question` | string | yes |  | Question. The new question of the voting. |

Output fields:

- `answers`: Answers
- `answers[].answer_id`: Answer ID (number)
- `answers[].text`: Text
- `filter_key`: Filter Key
- `kind`: Kind
- `question`: Question
- `sort_key`: Sort Key
- `voting_id`: Voting ID (number)

### `podio_vote_on_item`

**Vote on Item.** Casts the connected user's vote on one Podio item in one voting: set Rating (1 to 5) for a fivestar voting, or Answer ID for an answer voting, exactly one of them. Remove Vote undoes it. The item id comes from Filter Items, the voting and answer ids from Get App Votings. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. The id of the item, from Filter Items or Get Item. |
| `votingId` | string | yes |  | Voting ID. The id of the voting, from Get App Votings or Create Voting. |
| `rating` | number | no |  | Rating. The rating from 1 to 5, for a fivestar voting. |
| `answerId` | string | no |  | Answer ID. The id of the chosen answer, for an answer voting, from Get Voting or Get App Votings. |

### `podio_clone_widget`

**Clone Widget.** Copies a Podio widget to the bottom of a user or space dashboard and returns the new widget id. The widget id comes from List Widgets; the space id from Get Space, the user id from Get User. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `widgetId` | string | yes |  | Widget ID. The id of the widget to copy, from List Widgets. |
| `targetType` | string | yes |  | Target Type. Where to place the copy: "user" or "space". One of `"user"`, `"space"`. |
| `targetId` | string | yes |  | Target ID. The id of the user or space to place the copy on. |

Output fields:

- `allowed_refs`: Allowed References
- `cols`: Cols (number)
- `config`: Configuration
- `config.text`: Text
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `data`: Data
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rights`: Rights
- `rows`: Rows (number)
- `title`: Title
- `type`: Type
- `widget_id`: Widget ID (number)
- `x`: X Position (number)
- `y`: Y Position (number)

### `podio_create_widget`

**Create Widget.** Creates a Podio widget on an organization, space, app or user and returns its widget id. Not every widget type fits every reference type (an "apps" widget only fits a user); the config depends on the widget type. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. Where the widgets live: "org", "space", "app" or "user". One of `"org"`, `"space"`, `"app"`, `"user"`. |
| `refId` | string | yes |  | Reference ID. The id of the organization, space, app or user, from List Organizations, Get Space, List Apps or Get User. |
| `type` | string | yes |  | Widget Type. The type of widget, such as "text", "link", "image" or "apps". |
| `title` | string | yes |  | Title. The title of the widget. |
| `config` | JSON | yes |  | Config. The widget configuration, which depends on the widget type. |

Output fields:

- `allowed_refs`: Allowed References
- `cols`: Cols (number)
- `config`: Configuration
- `config.text`: Text
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `data`: Data
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rights`: Rights
- `rows`: Rows (number)
- `title`: Title
- `type`: Type
- `widget_id`: Widget ID (number)
- `x`: X Position (number)
- `y`: Y Position (number)

### `podio_delete_widget`

**Delete Widget.** Permanently deletes a Podio widget; it cannot be restored. The widget id comes from List Widgets. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `widgetId` | string | yes |  | Widget ID. The id of the widget, from List Widgets. |

### `podio_get_widget`

**Get Widget.** Reads one Podio widget: its type, title, config, reference and the rights the user has on it, without its display data (List Widgets has that). The widget id comes from List Widgets. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `widgetId` | string | yes |  | Widget ID. The id of the widget, from List Widgets. |

Output fields:

- `allowed_refs`: Allowed References
- `cols`: Cols (number)
- `config`: Configuration
- `config.text`: Text
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `data`: Data
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rights`: Rights
- `rows`: Rows (number)
- `title`: Title
- `type`: Type
- `widget_id`: Widget ID (number)
- `x`: X Position (number)
- `y`: Y Position (number)

### `podio_list_widgets`

**List Widgets.** Lists every Podio widget on an organization, space, app or user in display order, with its current data and the widget ids the other widget actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. Where the widgets live: "org", "space", "app" or "user". One of `"org"`, `"space"`, `"app"`, `"user"`. |
| `refId` | string | yes |  | Reference ID. The id of the organization, space, app or user, from List Organizations, Get Space, List Apps or Get User. |

Output fields:

- `widgets`: Widgets
- `widgets[].allowed_refs`: Allowed References
- `widgets[].cols`: Cols (number)
- `widgets[].config`: Configuration
- `widgets[].config.links`: Links
- `widgets[].config.links[].title`: Title
- `widgets[].config.links[].url`: URL (url)
- `widgets[].config.kind`: Kind
- `widgets[].config.limit`: Limit (number)
- `widgets[].config.text`: Text
- `widgets[].created_by`: Created By
- `widgets[].created_by.image`: Image
- `widgets[].created_by.last_seen_on`: Last Seen (datetime)
- `widgets[].created_by.link`: Link (url)
- `widgets[].created_by.org_id`: Organization ID
- `widgets[].created_by.profile_id`: Profile ID (number)
- `widgets[].created_by.type`: Type
- `widgets[].created_by.space_id`: Space ID
- `widgets[].created_by.user_id`: User ID (number)
- `widgets[].created_by.avatar`: Avatar
- `widgets[].created_by.name`: Name
- `widgets[].created_on`: Created (datetime)
- `widgets[].data`: Data
- `widgets[].data.tasks`: Tasks
- `widgets[].data.total`: Total (number)
- `widgets[].data.events`: Events
- `widgets[].ref`: Reference
- `widgets[].ref.type`: Type
- `widgets[].ref.id`: ID (number)
- `widgets[].rights`: Rights
- `widgets[].rows`: Rows (number)
- `widgets[].title`: Title
- `widgets[].type`: Type
- `widgets[].widget_id`: Widget ID (number)
- `widgets[].x`: X Position (number)
- `widgets[].y`: Y Position (number)
- `count`: Count (number)

### `podio_update_widget`

**Update Widget.** Sets the title and config of a Podio widget; both are sent, so read the current ones with Get Widget to change only one. The widget id comes from List Widgets. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `widgetId` | string | yes |  | Widget ID. The id of the widget, from List Widgets. |
| `title` | string | yes |  | Title. The title of the widget. |
| `config` | JSON | yes |  | Config. The widget configuration, which depends on the widget type. |

Output fields:

- `allowed_refs`: Allowed References
- `cols`: Cols (number)
- `config`: Configuration
- `config.text`: Text
- `created_by`: Created By
- `created_by.image`: Image
- `created_by.last_seen_on`: Last Seen (datetime)
- `created_by.link`: Link (url)
- `created_by.org_id`: Organization ID
- `created_by.profile_id`: Profile ID (number)
- `created_by.type`: Type
- `created_by.space_id`: Space ID
- `created_by.user_id`: User ID (number)
- `created_by.avatar`: Avatar
- `created_by.name`: Name
- `created_on`: Created (datetime)
- `data`: Data
- `ref`: Reference
- `ref.type`: Type
- `ref.id`: ID (number)
- `rights`: Rights
- `rows`: Rows (number)
- `title`: Title
- `type`: Type
- `widget_id`: Widget ID (number)
- `x`: X Position (number)
- `y`: Y Position (number)

### `podio_update_widget_order`

**Update Widget Order.** Sets the display order of the Podio widgets on an organization, space, app or user. Pass every widget id on the reference, from List Widgets, in the new order. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refType` | string | yes |  | Reference Type. Where the widgets live: "org", "space", "app" or "user". One of `"org"`, `"space"`, `"app"`, `"user"`. |
| `refId` | string | yes |  | Reference ID. The id of the organization, space, app or user, from List Organizations, Get Space, List Apps or Get User. |
| `widgetIds` | array | yes |  | Widget IDs. All widget ids on the reference, from List Widgets, in the new order. |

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
