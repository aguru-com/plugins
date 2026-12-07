# YouTrack

JetBrains project management and issue tracking for agile teams.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-youtrack'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: YouTrack Connection

> Connect your YouTrack instance.
>
> **How to get your permanent token:**
> 1. Log in to your YouTrack instance
> 2. Click your avatar -> **Profile** -> **Account Security** (older versions: **Authentication**)
> 3. Click **New token**, give it the **YouTrack** scope
> 4. Name it (e.g. "Activepieces") and click **Create**
> 5. **Copy the token immediately** - it is shown only once
> 6. Paste it below with your Instance URL
>
> Your **Instance URL** is your browser address, e.g. https://example.youtrack.cloud. A YouTrack Server installed under a path keeps it, e.g. https://example.com/youtrack. The server must use a TLS certificate from a trusted certificate authority.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `baseUrl` | string | yes |  | Instance URL. Your YouTrack URL (e.g. https://example.youtrack.cloud or https://example.com/youtrack). Do NOT include /api. |
| `apiToken` | string | yes |  | Permanent Token. From Profile -> Account Security -> Tokens. Starts with "perm:". |

## Actions

### `create_issue`

**Create Issue.** Create a new issue in a YouTrack project, given the project (ID like "0-5" or short name like "APT") and a summary; optionally a Markdown description and custom fields. Pass Custom Fields (JSON) as a simple map of field name to value, e.g. {"Priority":"Critical","Assignee":"jane.doe","Estimation":"2h","Due Date":"2026-12-01"}; call List Project Custom Fields first to learn the field names and allowed values, and Find Users for logins. Without project admin rights the field types are read from one existing issue; if a field is missing, pass it as an entry with $type. Not idempotent: each call creates a distinct issue. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | yes |  | Project. Select the YouTrack project to work with, or map the project ID (like 0-5) from List Projects. A value the product loads from the provider, such as an id; write the value itself. |
| `summary` | string | yes |  | Summary. A short, one-line title for the issue. |
| `description` | string | no |  | Description. Detailed description. Supports Markdown. |
| `customFieldsJson` | JSON | no |  | Custom Fields (JSON). Set custom field values on creation. Simplest form, a map of field name to value: { "Priority": "Critical", "Assignee": "jane.doe", "Estimation": "2h", "Due Date": "2026-12-01" } Multi-value fields take a list, and null clears a field. The full YouTrack form also works: [{ "name": "Priority", "$typ… |

Output fields:

- `idReadable`: Issue ID
- `summary`: Summary
- `description`: Description
- `id`: Internal ID
- `project_id`: Project ID
- `project_name`: Project Name
- `project_shortName`: Project Short Name
- `reporter_id`: Reporter ID
- `reporter_name`: Reporter Name
- `reporter_login`: Reporter Login
- `customFields`: Custom Fields (an object whose keys vary)
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `resolved`: Resolved (datetime)
- `commentsCount`: Comments Count (number)
- `votes`: Votes (number)
- `tags`: Tags

### `get_issue`

**Get Issue.** Fetch the full details of a single issue by its ID (like "2-38" or "APT-5"), including summary, description, tags and all custom field values. It does not return attachments or comments; use List Attachments and List Comments for those. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `idReadable`: Issue ID
- `summary`: Summary
- `description`: Description
- `id`: Internal ID
- `project_id`: Project ID
- `project_name`: Project Name
- `project_shortName`: Project Short Name
- `reporter_id`: Reporter ID
- `reporter_name`: Reporter Name
- `reporter_login`: Reporter Login
- `customFields`: Custom Fields (an object whose keys vary)
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `resolved`: Resolved (datetime)
- `commentsCount`: Comments Count (number)
- `votes`: Votes (number)
- `tags`: Tags

### `search_issues`

**Search Issues.** Search issues using YouTrack query syntax (e.g. "#unresolved", "assignee: me", "Priority: Critical"), optionally scoped to one project given by short name (like "APT") or project ID (like "0-5"). Leave both the project and query empty to list all accessible issues. Limit (default 100) caps the rows; use Skip to read further. Use to find issues before acting on them. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | no |  | Project. Optional: filter by project. Leave empty to search across all projects. You can also map a project short name or ID from List Projects. A value the product loads from the provider, such as an id; write the value itself. |
| `query` | string | no |  | Search Query. YouTrack search query. Examples: - #unresolved — all unresolved issues - assignee: me — assigned to you - Priority: Critical — critical priority - created: this week — created this week - summary: login — issues mentioning "login". |
| `limit` | number | no | `100` | Limit. Maximum issues to return. Default is 100. |
| `skip` | number | no |  | Skip. Number of matching issues to skip, for reading the next page. Default 0. |

Output fields:

- `[].idReadable`: Issue ID
- `[].summary`: Summary
- `[].description`: Description
- `[].id`: Internal ID
- `[].project_id`: Project ID
- `[].project_name`: Project Name
- `[].project_shortName`: Project Short Name
- `[].reporter_id`: Reporter ID
- `[].reporter_name`: Reporter Name
- `[].reporter_login`: Reporter Login
- `[].customFields`: Custom Fields (an object whose keys vary)
- `[].created`: Created (datetime)
- `[].updated`: Updated (datetime)
- `[].resolved`: Resolved (datetime)
- `[].commentsCount`: Comments Count (number)
- `[].votes`: Votes (number)
- `[].tags`: Tags

### `update_issue`

**Update Issue.** Update an existing issue identified by its ID, changing summary, description and/or custom fields; only the fields you provide are modified. Pass Custom Fields (JSON) as a map of field name to value, e.g. {"State":"In Progress","Assignee":"jane.doe"}, with null to clear a field; List Project Custom Fields shows names and allowed values. Set Clear Description to "yes" to blank the description. For free-text workflow commands use Apply Command instead. Idempotent: re-applying the same values leaves the issue in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `summary` | string | no |  | Summary. New summary. Leave empty to keep. |
| `description` | string | no |  | Description. New description. Leave empty to keep. |
| `clearDescription` | string | no |  | Clear Description. Choose Yes to remove the description. Leave empty or No to keep it (or to set the Description above). One of `"yes"`, `"no"`. |
| `customFieldsJson` | JSON | no |  | Custom Fields (JSON). Set custom fields. Simplest form, a map of field name to value: { "Priority": "Critical", "State": "In Progress", "Assignee": "jane.doe" } null clears a field. The full YouTrack form also works: [{ "name": "Priority", "$type": "SingleEnumIssueCustomField", "value": { "name": "Critical" } }]. |

Output fields:

- `idReadable`: Issue ID
- `summary`: Summary
- `description`: Description
- `id`: Internal ID
- `project_id`: Project ID
- `project_name`: Project Name
- `project_shortName`: Project Short Name
- `reporter_id`: Reporter ID
- `reporter_name`: Reporter Name
- `reporter_login`: Reporter Login
- `customFields`: Custom Fields (an object whose keys vary)
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `resolved`: Resolved (datetime)
- `commentsCount`: Comments Count (number)
- `votes`: Votes (number)
- `tags`: Tags

### `apply_command`

**Apply Command.** Apply a free-text YouTrack command to an issue (e.g. "State Fixed", "assignee jane.doe", "Priority Critical") to change its state, assignment, fields, or sprint in one step, optionally with a comment and silent (no-notification) mode. Use for workflow transitions expressed as commands; for structured field values prefer Update Issue. Mutating; idempotency depends on the command — setting a state or field is idempotent, while appending a comment is not. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `command` | string | yes |  | Command. YouTrack command. Examples: State Fixed \| assignee jane.doe \| Priority Critical \| for me Critical. |
| `comment` | string | no |  | Comment. Optional comment. |
| `silent` | boolean | no | `false` | Apply silently?. No notifications if enabled. |

Output fields:

- `success`: Success (boolean)
- `command`: Command

### `add_tag_to_issue`

**Add Tag to Issue.** Attach an existing tag to an issue, given the issue ID and the tag ID (from List Tags); the tag must already exist (use Create Tag first if needed). Idempotent: adding a tag already present leaves the issue unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | string | yes |  | Tag. Select a tag, or map the tag ID from List Tags. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Tag ID
- `name`: Name

### `remove_tag_from_issue`

**Remove Tag from Issue.** Detach a tag from an issue, given the issue ID and the tag ID (from List Tags). Not idempotent: removing a tag that is no longer on the issue fails with HTTP 404. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | string | yes |  | Tag. Select a tag, or map the tag ID from List Tags. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `issue_id`: Issue ID
- `tag_id`: Tag ID

### `create_tag`

**Create Tag.** Create a new tag in YouTrack with a given name, optionally set to auto-remove when an issue is resolved. Use to define a label before applying it with Add Tag to Issue; check List Tags first to avoid duplicates. Not idempotent: a tag name must be unique, so repeating the call with the same name fails (HTTP 400 "Property Tag.name is invalid"). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Tag Name. Name like "Regression" or "To deploy". |
| `untagOnResolve` | boolean | no | `false` | Remove when resolved?. |

Output fields:

- `id`: Tag ID
- `name`: Name
- `owner_id`: Owner ID
- `owner_name`: Owner Name
- `untagOnResolve`: Remove When Resolved (boolean)

### `list_tags`

**List Tags.** List tags visible to the current user, optionally filtered by a name substring; leave the filter empty to return all tags (up to Limit, default 100). Use to discover tag IDs before Add Tag to Issue or Remove Tag from Issue. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Filter by Name. Filter tags by name. Leave empty for all. |
| `limit` | number | no | `100` | Limit. Max tags. Default 100. |

Output fields:

- `[].id`: Tag ID
- `[].name`: Name
- `[].owner_id`: Owner ID
- `[].owner_name`: Owner Name
- `[].visible_for_name`: Visible For
- `[].updateable_by_name`: Updateable By
- `[].untag_on_resolve`: Remove When Resolved (boolean)

### `upload_attachment`

**Upload Attachment.** Attach one or more files to an existing issue, given the issue ID plus a file name and file for each entry; the file can be a URL, a file from an earlier step, or a base64 data URL (data:<type>;base64,...). Use to add screenshots, logs, or documents to an issue. Not idempotent: each call appends new attachments. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `files` | array | yes |  | Files. Add files to attach. Each needs a file name and a file. Each item: { `fileName`, `fileContent` }. |

Output fields:

- `[].id`: Attachment ID
- `[].name`: File Name

### `delete_attachment`

**Delete Attachment.** Delete a single attachment from an issue, given the issue ID and the attachment database ID (e.g. "134-31", found via List Attachments). Not idempotent: a second call fails with HTTP 404 because the attachment no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `attachmentId` | string | yes |  | Attachment ID. The database ID of the attachment (e.g. "134-31"). Use the "List Attachments" action to find it. |

Output fields:

- `success`: Success (boolean)
- `issue_id`: Issue ID
- `attachment_id`: Attachment ID

### `download_attachment`

**Download Attachment.** Download a single attachment from an issue and return its content as Base64 plus metadata, given the issue ID and attachment database ID (e.g. "134-31", found via List Attachments). The whole file is returned in the output, so prefer small files. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `attachmentId` | string | yes |  | Attachment ID. The attachment database ID (e.g. "134-31"). Use "List Attachments" to find it. |

Output fields:

- `file_name`: File Name
- `attachment_id`: Attachment ID
- `content_type`: Content Type
- `size_bytes`: Size (filesize)
- `base64_content`: Base64 Content

### `get_issue_history`

**Get Issue History.** Retrieve the change history (activity log) of an issue, oldest first, filtered to the selected activity types (custom field changes and/or comments). Each row names the changed field, the added and removed values, the author and, for comments, the comment text. Fails rather than truncating when an issue has more than 2,000 matching activities. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `categories` | array | yes | `["CustomFieldCategory","CommentsCategory"]` | Activity Types. Select which types of activities to include. One of `"CustomFieldCategory"`, `"CommentsCategory"`. |

Output fields:

- `[].type`: Activity Type
- `[].timestamp`: Timestamp (datetime)
- `[].author_name`: Author Name
- `[].author_login`: Author Login
- `[].field_name`: Changed Field
- `[].target_id`: Target ID
- `[].added_values`: Added Values
- `[].removed_values`: Removed Values
- `[].comment_text`: Comment Text

### `add_comment`

**Add Comment.** Post a comment on an issue, given the issue ID and Markdown text; optionally restrict visibility to one group (group ID from List Groups). Use to add a note or reply on an issue. Not idempotent: each call appends a new comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Comment Text. The comment text. Use Markdown for formatting. Mention users with @username. |
| `visibleToGroup` | string | no |  | Visible to Group. Restrict comment visibility to a group, or map the group ID from List Groups. Leave empty for everyone. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Comment ID
- `text`: Text
- `author_name`: Author Name
- `author_login`: Author Login
- `created`: Created (datetime)

### `list_comments`

**List Comments.** List the comments on an issue, given its ID, with author and timestamp details (up to Limit, default 100). Use to read the discussion on an issue or to find a comment ID for Update Comment or Delete Comment. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no | `100` | Limit. Max comments. Default 100. |

Output fields:

- `[].id`: Comment ID
- `[].text`: Text
- `[].author_name`: Author Name
- `[].author_login`: Author Login
- `[].created`: Created (datetime)
- `[].updated`: Updated (datetime)

### `add_user_to_team`

**Add User to Project Team.** Add a user as a direct member of a project team, granting them access to the project; requires the project ID (from List Projects) and the user ID (from Find Users). Idempotent: adding a user who is already a team member leaves membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | yes |  | Project. Select the YouTrack project to work with, or map the project ID (like 0-5) from List Projects. A value the product loads from the provider, such as an id; write the value itself. |
| `user` | string | yes |  | User. Select a YouTrack user (type to search), or map the user ID from Find Users. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: User ID
- `name`: Name
- `login`: Login

### `link_issues`

**Link Issues.** Create a directional relationship from a source issue (ID like "2-38" or "APT-5") to one or more target issues (readable IDs like "NP-92", several separated by spaces) with a link type phrase (relates to, depends on, duplicates, is duplicated by, parent for, subtask of, or another phrase from List Link Types). Each target is looked up first, one command clause is sent per target, and the links are read back afterwards; the step fails if YouTrack did not create them. Idempotent: re-creating an existing link of the same type leaves the relationship unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sourceIssue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `targetIssueId` | string | yes |  | Target Issue ID. The readable ID of the issue to link to (e.g. "NP-92"), or several IDs separated by spaces. You can find this in the issue URL or header. |
| `linkType` | string | yes | `"relates to"` | Link Type. The type of relationship between the issues. One of `"relates to"`, `"depends on"`, `"is duplicated by"`, `"duplicates"`, `"parent for"`, `"subtask of"`. |

Output fields:

- `success`: Success (boolean)
- `link_type`: Link Type
- `target_issue`: Target Issue

### `list_attachments`

**List Attachments.** List the attachments on an issue, given its ID, with metadata (name, size, content type, author), up to Limit (default 50). Use to find attachment IDs for Download Attachment or Delete Attachment. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no | `50` | Limit. Max attachments. Default 50. |

Output fields:

- `[].id`: Attachment ID
- `[].name`: File Name
- `[].content_type`: Content Type
- `[].size_bytes`: Size (filesize)
- `[].author_name`: Author Name
- `[].author_login`: Author Login
- `[].created`: Created (datetime)

### `list_projects`

**List Projects.** List YouTrack projects visible to the connected account, with each project's ID (like "0-5"), short name (like "APT") and name; optionally filter by a text contained in the name or short name. Use to find the project ID for Create Issue, Get Project, List Project Custom Fields or Create Article, or the short name for Search Issues. Returns items plus hasMore; use Skip for the next page. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Filter. Only projects whose name or short name contains this text (case-insensitive). Leave empty for all. |
| `limit` | number | no |  | Limit. Max projects to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of matching projects to skip. Default 0. |

Output fields:

- `items`: Projects
- `items[].id`: Project ID
- `items[].name`: Name
- `items[].shortName`: Short Name
- `items[].description`: Description
- `items[].archived`: Archived (boolean)
- `items[].leader_login`: Leader Login
- `items[].leader_name`: Leader Name
- `hasMore`: Has More (boolean)

### `get_project`

**Get Project.** Read one YouTrack project by its ID (like "0-5"): name, short name, leader, team, and time tracking settings including the work item types (IDs usable as the Work Type of Log Work on Issue). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | yes |  | Project. Select the YouTrack project to work with, or map the project ID (like 0-5) from List Projects. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Project ID
- `name`: Name
- `shortName`: Short Name
- `description`: Description
- `archived`: Archived (boolean)
- `leader_login`: Leader Login
- `leader_name`: Leader Name
- `leader_id`: Leader ID
- `team_id`: Team ID
- `team_name`: Team Name
- `time_tracking_enabled`: Time Tracking Enabled (boolean)
- `estimate_field`: Estimation Field
- `time_spent_field`: Spent Time Field
- `work_item_types`: Work Types
- `work_item_types[].id`: Work Type ID
- `work_item_types[].name`: Name

### `list_project_custom_fields`

**List Project Custom Fields.** List the custom fields of one project (ID like "0-5" or short name like "APT"): each field's name, type, whether it takes several values, whether it is required, and its allowed values as a list of strings (value names, or user logins for user fields; up to 200 each). Reading the field settings of a project needs project admin rights; for other tokens the fields are read from an issue in the project (fields_source is "sample issue") and allowedValues is empty; fields hidden on that issue are missing. If a field is missing, pass it as an entry with $type. Call this before Create Issue or Update Issue to build the Custom Fields (JSON) map. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | yes |  | Project. Select the YouTrack project to work with, or map the project ID (like 0-5) from List Projects. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `project_id`: Project ID
- `fields_source`: Fields Source
- `fields`: Custom Fields
- `fields[].name`: Field Name
- `fields[].fieldTypeId`: Field Type
- `fields[].issueFieldType`: Issue Field $type
- `fields[].isMultiValue`: Multiple Values (boolean)
- `fields[].required`: Required (boolean)
- `fields[].emptyFieldText`: Empty Text
- `fields[].allowedValues`: Allowed Values
- `fields[].allowedValuesTruncated`: Allowed Values Truncated (boolean)

### `find_users`

**Find Users.** Find YouTrack users whose name, login or email matches the search text (leave empty to list users), returning ID, login, full name and email. Use the login for an Assignee in Create Issue or Update Issue custom fields or the Author of Log Work on Issue, and the ID for Add User to Project Team. Returns items plus hasMore; Skip and Limit count matching users. With search text, at most the first 2000 users are checked, and scanLimitReached is true when more were not checked (use a more specific name, login or email). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Name, login or email to search for. Leave empty to list users. Only the first 2000 users are searched; Scan Limit Reached is true when there were more. |
| `limit` | number | no |  | Limit. Max users to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of users to skip. Default 0. |

Output fields:

- `items`: Users
- `items[].id`: User ID
- `items[].login`: Login
- `items[].fullName`: Full Name
- `items[].email`: Email (email)
- `items[].banned`: Banned (boolean)
- `items[].guest`: Guest (boolean)
- `items[].online`: Online (boolean)
- `hasMore`: Has More (boolean)
- `scanLimitReached`: Scan Limit Reached (boolean)

### `get_current_user`

**Get Current User.** Read the YouTrack user who owns the connection token: ID, login, full name, email and profile time zone. Use to learn "me" before assigning or logging work. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `login`: Login
- `fullName`: Full Name
- `email`: Email (email)
- `banned`: Banned (boolean)
- `guest`: Guest (boolean)
- `timezone`: Time Zone

### `list_groups`

**List Groups.** List YouTrack user groups with ID, name and member count. Use the group ID for Visible to Group in Add Comment. Returns items plus hasMore; use Skip for the next page. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max groups to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of groups to skip. Default 0. |

Output fields:

- `items`: Groups
- `items[].id`: Group ID
- `items[].name`: Name
- `items[].usersCount`: Members (number)
- `hasMore`: Has More (boolean)

### `list_agile_boards`

**List Agile Boards.** List agile boards with ID, name, projects, current sprint, whether sprints are enabled, and whether issues are added to sprints manually. Use the board ID for List Sprints, Create Sprint and Add Issue to Sprint. Returns items plus hasMore. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max boards to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of boards to skip. Default 0. |

Output fields:

- `items`: Agile Boards
- `items[].id`: Board ID
- `items[].name`: Name
- `items[].owner_login`: Owner Login
- `items[].projects`: Projects
- `items[].projects[].id`: Project ID
- `items[].projects[].shortName`: Short Name
- `items[].projects[].name`: Name
- `items[].current_sprint_id`: Current Sprint ID
- `items[].current_sprint_name`: Current Sprint
- `items[].sprints_enabled`: Sprints Enabled (boolean)
- `items[].manual_sprint_assignment`: Manual Sprint Assignment (boolean)
- `hasMore`: Has More (boolean)

### `list_sprints`

**List Sprints.** List the sprints of one agile board (board ID from List Agile Boards) with ID, name, goal, start and finish (epoch ms), archived flag and unresolved issue count. Use the sprint ID for Add Issue to Sprint. Returns items plus hasMore. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `board` | string | yes |  | Agile Board. Select the agile board, or map the board ID from List Agile Boards. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no |  | Limit. Max sprints to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of sprints to skip. Default 0. |

Output fields:

- `items`: Sprints
- `items[].id`: Sprint ID
- `items[].name`: Name
- `items[].goal`: Goal
- `items[].start`: Start (datetime)
- `items[].finish`: Finish (datetime)
- `items[].archived`: Archived (boolean)
- `items[].isDefault`: Default Sprint (boolean)
- `items[].unresolvedIssuesCount`: Unresolved Issues (number)
- `hasMore`: Has More (boolean)

### `create_sprint`

**Create Sprint.** Create a sprint on an agile board (board ID from List Agile Boards) with a name and optional goal, start and finish dates (YYYY-MM-DD or ISO-8601 with a time zone). Sprint names must be unique on a board: a repeat with the same name fails (HTTP 400 "Sprint is not unique"), so check List Sprints first. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `board` | string | yes |  | Agile Board. Select the agile board, or map the board ID from List Agile Boards. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Name. Sprint name, like "Sprint 12". |
| `goal` | string | no |  | Goal. Optional sprint goal. |
| `start` | string | no |  | Start Date. Optional start: YYYY-MM-DD (midnight UTC) or an ISO-8601 date-time with a time zone, like 2026-12-01T09:00:00Z. |
| `finish` | string | no |  | Finish Date. Optional finish: YYYY-MM-DD (midnight UTC) or an ISO-8601 date-time with a time zone. |
| `isDefault` | string | no |  | Default Sprint. Yes makes this the default sprint for new issues on the board. Leave empty for the YouTrack default. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Sprint ID
- `name`: Name
- `goal`: Goal
- `start`: Start (datetime)
- `finish`: Finish (datetime)
- `archived`: Archived (boolean)
- `isDefault`: Default Sprint (boolean)
- `unresolvedIssuesCount`: Unresolved Issues (number)

### `add_issue_to_sprint`

**Add Issue to Sprint.** Add an issue (ID like "2-38" or "APT-5") to a sprint (board ID from List Agile Boards, sprint ID from List Sprints). Works on boards with manual and with automatic sprint assignment. Idempotent: adding an issue already in the sprint leaves it there. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `board` | string | yes |  | Agile Board. Select the agile board, or map the board ID from List Agile Boards. A value the product loads from the provider, such as an id; write the value itself. |
| `sprint` | string | yes |  | Sprint. Select the sprint, or map the sprint ID from List Sprints. A value the product loads from the provider, such as an id; write the value itself. |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `board_id`: Board ID
- `sprint_id`: Sprint ID
- `issue_id`: Issue Internal ID
- `issue_idReadable`: Issue ID
- `issue_summary`: Issue Summary

### `list_link_types`

**List Link Types.** List the issue link types configured in YouTrack, with each type's name, outward phrase (sourceToTarget, e.g. "is required for") and inward phrase (targetToSource, e.g. "depends on"). Either phrase can be passed as the link type phrase to Link Issues. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Link Types
- `items[].id`: Link Type ID
- `items[].name`: Name
- `items[].sourceToTarget`: Outward Phrase
- `items[].targetToSource`: Inward Phrase
- `items[].directed`: Directed (boolean)
- `items[].aggregation`: Aggregation (boolean)
- `items[].readOnly`: Read Only (boolean)

### `get_issue_links`

**Get Issue Links.** Read the links of one issue: one row per linked issue with the link type, the relation phrase seen from this issue (e.g. "depends on", "subtask of"), and the linked issue's ID, readable ID, summary and resolved time. Use to check dependencies or subtasks; create links with Link Issues. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `items`: Linked Issues
- `items[].link_type`: Link Type
- `items[].direction`: Direction
- `items[].relation`: Relation
- `items[].issue_id`: Issue Internal ID
- `items[].issue_idReadable`: Issue ID
- `items[].issue_summary`: Summary
- `items[].issue_resolved`: Resolved (datetime)

### `find_work_items`

**Find Work Items.** Find logged time (work items) across YouTrack: filter by an issue query (e.g. "issue id: APT-5" or "project: APT"), by author login ("me" for the token user) and by a date range (YYYY-MM-DD). Each row has the work item ID (for Delete Work Item), date, duration in minutes and as text, work type, author and issue. Returns items plus hasMore. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Issue Query. Optional YouTrack issue query, like "issue id: APT-5" or "project: APT". |
| `author` | string | no |  | Author. Optional author login, or "me" for the token user. |
| `startDate` | string | no |  | From Date. Optional first day, YYYY-MM-DD. |
| `endDate` | string | no |  | To Date. Optional last day, YYYY-MM-DD. |
| `limit` | number | no |  | Limit. Max work items to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of work items to skip. Default 0. |

Output fields:

- `items`: Work Items
- `items[].id`: Work Item ID
- `items[].date`: Date (datetime)
- `items[].duration_minutes`: Duration (minutes) (number)
- `items[].duration_presentation`: Duration
- `items[].text`: Description
- `items[].type_id`: Work Type ID
- `items[].type_name`: Work Type
- `items[].author_login`: Author Login
- `items[].author_name`: Author Name
- `items[].creator_login`: Creator Login
- `items[].issue_id`: Issue Internal ID
- `items[].issue_idReadable`: Issue ID
- `items[].issue_summary`: Issue Summary
- `items[].created`: Created (datetime)
- `items[].updated`: Updated (datetime)
- `hasMore`: Has More (boolean)

### `add_work_item`

**Log Work on Issue.** Log spent time on an issue: a duration ("1h 30m", "2d" or a number of minutes), an optional date (YYYY-MM-DD, default today in UTC), an optional note, work type ID (from Get Project) and author login (from Find Users; default the token user). Time tracking must be enabled in the project. Not idempotent: each call logs another work item, so check Find Work Items first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `duration` | string | yes |  | Duration. Time spent, like "1h 30m", "45m", "2d", or a number of minutes like "90". |
| `date` | string | no |  | Date. Day the work was done, YYYY-MM-DD. Leave empty for today (UTC). |
| `text` | string | no |  | Description. Optional note about the work. |
| `type` | string | no |  | Work Type. Optional work type (like Development or Testing), or map a work item type ID from Get Project. Leave empty for none. A value the product loads from the provider, such as an id; write the value itself. |
| `author` | string | no |  | Author Login. Optional login of the user who did the work. Leave empty for the token user. |

Output fields:

- `id`: Work Item ID
- `date`: Date (datetime)
- `duration_minutes`: Duration (minutes) (number)
- `duration_presentation`: Duration
- `text`: Description
- `type_id`: Work Type ID
- `type_name`: Work Type
- `author_login`: Author Login
- `author_name`: Author Name
- `creator_login`: Creator Login
- `issue_id`: Issue Internal ID
- `issue_idReadable`: Issue ID
- `issue_summary`: Issue Summary
- `created`: Created (datetime)
- `updated`: Updated (datetime)

### `delete_work_item`

**Delete Work Item.** Permanently delete one work item (logged time) from an issue, given the issue ID and the work item ID from Find Work Items. Not idempotent: a second call fails because the work item no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `workItem` | string | yes |  | Work Item. Select the work item, or map the work item ID from Find Work Items. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `issue_id`: Issue ID
- `work_item_id`: Work Item ID

### `search_articles`

**Search Articles.** Search YouTrack Knowledge Base articles by text (leave empty to list articles), returning ID, readable ID, summary, project, parent article, reporter and timestamps (no content; use Get Article for the content). Returns items plus hasMore; Skip and Limit count matching articles. With search text, at most the first 2000 articles are checked, and scanLimitReached is true when more were not checked (use more specific words). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Words to search for in articles. Leave empty to list articles. Only the first 2000 articles are searched; Scan Limit Reached is true when there were more. |
| `limit` | number | no |  | Limit. Max articles to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of articles to skip. Default 0. |

Output fields:

- `items`: Articles
- `items[].id`: Article Internal ID
- `items[].idReadable`: Article ID
- `items[].summary`: Title
- `items[].project_id`: Project ID
- `items[].project_shortName`: Project Short Name
- `items[].parent_id`: Parent Internal ID
- `items[].parent_idReadable`: Parent Article ID
- `items[].reporter_login`: Reporter Login
- `items[].reporter_name`: Reporter Name
- `items[].created`: Created (datetime)
- `items[].updated`: Updated (datetime)
- `items[].hasChildren`: Has Sub-articles (boolean)
- `hasMore`: Has More (boolean)
- `scanLimitReached`: Scan Limit Reached (boolean)

### `get_article`

**Get Article.** Read one Knowledge Base article by ID (from Search Articles): summary, Markdown content, project, parent, child articles and tags. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article` | string | yes |  | Article. Select the Knowledge Base article (type to search), or map the article ID from Search Articles. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Article Internal ID
- `idReadable`: Article ID
- `summary`: Title
- `project_id`: Project ID
- `project_shortName`: Project Short Name
- `parent_id`: Parent Internal ID
- `parent_idReadable`: Parent Article ID
- `reporter_login`: Reporter Login
- `reporter_name`: Reporter Name
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `hasChildren`: Has Sub-articles (boolean)
- `content`: Content
- `child_articles`: Sub-articles
- `child_articles[].id`: Internal ID
- `child_articles[].idReadable`: Article ID
- `child_articles[].summary`: Title
- `tags`: Tags

### `create_article`

**Create Article.** Create a Knowledge Base article in a project (ID like "0-5" or short name) with a summary, optional Markdown content and optional parent article (ID from Search Articles). Not idempotent: each call creates another article, so check Search Articles first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project` | string | yes |  | Project. Select the YouTrack project to work with, or map the project ID (like 0-5) from List Projects. A value the product loads from the provider, such as an id; write the value itself. |
| `summary` | string | yes |  | Title. The article title. |
| `content` | string | no |  | Content. Optional article body. Supports Markdown. |
| `parentArticle` | string | no |  | Parent Article ID. Optional ID of the parent article (like "167-3" or "APT-A-1"), from Search Articles. |

Output fields:

- `id`: Article Internal ID
- `idReadable`: Article ID
- `summary`: Title
- `project_id`: Project ID
- `project_shortName`: Project Short Name
- `parent_id`: Parent Internal ID
- `parent_idReadable`: Parent Article ID
- `reporter_login`: Reporter Login
- `reporter_name`: Reporter Name
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `hasChildren`: Has Sub-articles (boolean)
- `content`: Content
- `child_articles`: Sub-articles
- `child_articles[].id`: Internal ID
- `child_articles[].idReadable`: Article ID
- `child_articles[].summary`: Title
- `tags`: Tags

### `update_article`

**Update Article.** Change the title and/or replace the Markdown content of a Knowledge Base article (ID from Search Articles); fields left empty are kept. Fails when nothing is given to change. Idempotent: sending the same values again leaves the article unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article` | string | yes |  | Article. Select the Knowledge Base article (type to search), or map the article ID from Search Articles. A value the product loads from the provider, such as an id; write the value itself. |
| `summary` | string | no |  | Title. New title. Leave empty to keep. |
| `content` | string | no |  | Content. New content, replacing the old one. Supports Markdown. Leave empty to keep. |

Output fields:

- `id`: Article Internal ID
- `idReadable`: Article ID
- `summary`: Title
- `project_id`: Project ID
- `project_shortName`: Project Short Name
- `parent_id`: Parent Internal ID
- `parent_idReadable`: Parent Article ID
- `reporter_login`: Reporter Login
- `reporter_name`: Reporter Name
- `created`: Created (datetime)
- `updated`: Updated (datetime)
- `hasChildren`: Has Sub-articles (boolean)
- `content`: Content
- `child_articles`: Sub-articles
- `child_articles[].id`: Internal ID
- `child_articles[].idReadable`: Article ID
- `child_articles[].summary`: Title
- `tags`: Tags

### `list_saved_searches`

**List Saved Searches.** List YouTrack saved searches visible to the token user, with ID, name, query text and owner. Pass a query to Search Issues to run it. Returns items plus hasMore. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max saved searches to return (1-200). Default 50. |
| `skip` | number | no |  | Skip. Number of saved searches to skip. Default 0. |

Output fields:

- `items`: Saved Searches
- `items[].id`: Saved Search ID
- `items[].name`: Name
- `items[].query`: Query
- `items[].owner_login`: Owner Login
- `hasMore`: Has More (boolean)

### `delete_issue`

**Delete Issue.** Permanently delete an issue (ID like "2-38" or "APT-5") with its comments, attachments and history; this cannot be undone. Prefer Update Issue or Apply Command to resolve an issue instead. Not idempotent: a second call fails because the issue no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `issue_id`: Issue ID

### `update_comment`

**Update Comment.** Replace the text of an existing comment, given the issue ID and the comment ID from List Comments; the new Markdown text replaces the old text completely. Idempotent: sending the same text again leaves the comment unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `comment` | string | yes |  | Comment. Select the comment, or map the comment ID from List Comments. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Comment Text. The new comment text. Supports Markdown. |

Output fields:

- `id`: Comment ID
- `text`: Text
- `author_name`: Author Name
- `author_login`: Author Login
- `created`: Created (datetime)
- `updated`: Updated (datetime)

### `delete_comment`

**Delete Comment.** Delete one comment from an issue, given the issue ID and the comment ID from List Comments. Not idempotent: a second call may fail because the comment no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `issue` | string | yes |  | Issue. Select the issue to work with (type to search), or map an issue ID such as "2-38" or "APT-5" from Search Issues. A value the product loads from the provider, such as an id; write the value itself. |
| `comment` | string | yes |  | Comment. Select the comment, or map the comment ID from List Comments. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `issue_id`: Issue ID
- `comment_id`: Comment ID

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
