# Clockify

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-clockify'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> You can obtain your API key by navigating to **Preferences->Advanced**.

## Actions

### `create-task`

**Create Task.** Creates a new task inside a specific Clockify project, optionally setting a status and assignees. Requires the workspace and project to target. Not idempotent: each call creates a separate task even with identical inputs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `projectId` | string | yes |  | Project. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Task Name. |
| `status` | string | no |  | Status. One of `"ACTIVE"`, `"DONE"`, `"ALL"`. |
| `assigneeIds` | array | no |  | Assignee. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `create-time-entry`

**Create Time Entry.** Logs a completed time entry on a Clockify workspace for an explicit start and end datetime, optionally tied to a project, task, tags, and billable flag. Use to record past or fixed-duration work rather than to start a live timer (use Start Timer for that). Not idempotent: each call adds a new entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `start` | ISO date-time string | yes |  | Start Datetime. |
| `end` | ISO date-time string | yes |  | End Datetime. |
| `description` | string | no |  | Entry Description. |
| `projectId` | string | no |  | Project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | no |  | Task. A value the product loads from the provider, such as an id; write the value itself. |
| `billable` | boolean | no |  | Billable. |
| `tagIds` | array | no |  | Tags. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `start-timer`

**Start Timer.** Starts a live, currently-running timer on a Clockify workspace from the current moment, optionally tied to a project, task, tags, and billable flag. Use to begin tracking ongoing work; use Stop Timer to end it and Create Time Entry to log a finished interval. Not idempotent: each call starts a new running entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Entry Description. |
| `projectId` | string | no |  | Project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | no |  | Task. A value the product loads from the provider, such as an id; write the value itself. |
| `billable` | boolean | no |  | Billable. |
| `tagIds` | array | no |  | Tags. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `stop-timer`

**Stop Timer.** Stops the authenticated user's currently running timer on the given workspace by setting its end time to now. Use after Start Timer to finalize tracked work. Not idempotent in effect: if no timer is running there is nothing to stop, and the stopped time depends on when it is called. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `find-task`

**Find Task.** Searches for tasks by name within a specific Clockify project and returns matches. Toggle Exact Match for strict name matching versus a looser substring search. Use to resolve a task id or confirm a task exists before creating time entries. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `projectId` | string | yes |  | Project. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Task Name. |
| `exactMatch` | boolean | no |  | Exact Match ?. |

Output fields:

- `[].id`: Task ID
- `[].name`: Name
- `[].projectId`: Project ID
- `[].status`: Status
- `[].assigneeIds`: Assignee IDs
- `[].userGroupIds`: User Group IDs
- `[].estimate`: Estimate (duration)
- `[].budgetEstimate`: Budget Estimate (Cents) (number)
- `[].duration`: Tracked Duration (duration)
- `[].billable`: Billable (boolean)
- `[].hourlyRate`: Billable Rate
- `[].hourlyRate.amount`: Amount (Cents) (number)
- `[].hourlyRate.currency`: Currency
- `[].costRate`: Cost Rate
- `[].costRate.amount`: Amount (Cents) (number)
- `[].costRate.currency`: Currency

### `find-time-entry`

**Find Time Entry.** Searches the authenticated user's time entries on a workspace, optionally filtered by description, start/end datetime, project, or task. With no filters it returns recent entries; supplied filters narrow the results. Use to locate an existing entry or verify logged time. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |
| `start` | ISO date-time string | no |  | Start Datetime. |
| `end` | ISO date-time string | no |  | End Datetime. |
| `description` | string | no |  | Entry Description. |
| `projectId` | string | no |  | Project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | no |  | Task. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].id`: Time Entry ID
- `[].description`: Description
- `[].userId`: User ID
- `[].workspaceId`: Workspace ID
- `[].projectId`: Project ID
- `[].taskId`: Task ID
- `[].tagIds`: Tag IDs
- `[].billable`: Billable (boolean)
- `[].isLocked`: Locked (boolean)
- `[].type`: Type
- `[].timeInterval`: Time Interval
- `[].timeInterval.start`: Start (datetime)
- `[].timeInterval.end`: End (datetime)
- `[].timeInterval.duration`: Duration (duration)
- `[].timeInterval.zonedStart`: Zoned Start
- `[].timeInterval.zonedEnd`: Zoned End
- `[].timeInterval.timeZone`: Time Zone
- `[].customFieldValues`: Custom Field Values
- `[].hourlyRate`: Billable Rate
- `[].hourlyRate.amount`: Amount (Cents) (number)
- `[].hourlyRate.currency`: Currency
- `[].costRate`: Cost Rate
- `[].costRate.amount`: Amount (Cents) (number)
- `[].costRate.currency`: Currency
- `[].project`: Project
- `[].project.id`: Project ID
- `[].project.name`: Project Name
- `[].project.clientId`: Client ID
- `[].project.clientName`: Client Name
- `[].project.color`: Color
- `[].project.billable`: Billable (boolean)
- `[].task`: Task
- `[].task.id`: Task ID
- `[].task.name`: Task Name
- `[].task.status`: Status
- `[].tags`: Tags
- `[].tags[].id`: Tag ID
- `[].tags[].name`: Name
- `[].user`: User
- `[].user.id`: User ID
- `[].user.name`: Name
- `[].user.email`: Email (email)

### `find-running-timer`

**Find Running Timer.** Returns the in-progress (currently running) time entries for the authenticated user on the given workspace. Use to check whether a timer is active before starting or stopping one. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].id`: Time Entry ID
- `[].description`: Description
- `[].userId`: User ID
- `[].workspaceId`: Workspace ID
- `[].projectId`: Project ID
- `[].taskId`: Task ID
- `[].tagIds`: Tag IDs
- `[].billable`: Billable (boolean)
- `[].isLocked`: Locked (boolean)
- `[].type`: Type
- `[].timeInterval`: Time Interval
- `[].timeInterval.start`: Start (datetime)
- `[].timeInterval.end`: End (datetime)
- `[].timeInterval.duration`: Duration (duration)
- `[].timeInterval.zonedStart`: Zoned Start
- `[].timeInterval.zonedEnd`: Zoned End
- `[].timeInterval.timeZone`: Time Zone
- `[].customFieldValues`: Custom Field Values
- `[].hourlyRate`: Billable Rate
- `[].hourlyRate.amount`: Amount (Cents) (number)
- `[].hourlyRate.currency`: Currency
- `[].costRate`: Cost Rate
- `[].costRate.amount`: Amount (Cents) (number)
- `[].costRate.currency`: Currency

### `clockify_add_user_role`

**Add User Role.** Gives a workspace member the Workspace Admin, Team Manager or Project Manager role over an entity (see Entity ID). Workspace Admin grants full control of the workspace. Needs workspace admin. Returns the user roles after the change. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `role` | string | yes |  | Role. One of `"WORKSPACE_ADMIN"`, `"TEAM_MANAGER"`, `"PROJECT_MANAGER"`. |
| `entityId` | string | yes |  | Entity ID. What the role applies to. Workspace Admin: the workspace ID. Team Manager: the ID of the user (or user group) to manage. Project Manager: the project ID. |
| `entityIsUserGroup` | boolean | no |  | Entity Is a User Group. Team Manager only: set when Entity ID is a user group ID rather than a user ID. Default false. |

Output fields:

- `[].userId`: User ID
- `[].workspaceId`: Workspace ID
- `[].role`: Role
- `[].role.id`: Entity ID
- `[].role.name`: Name

### `clockify_add_user_to_group`

**Add User to Group.** Adds one workspace member to a user group and returns the group with its member IDs. Needs workspace admin. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userGroupId` | string | yes |  | User Group ID. User group ID. Use List User Groups to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |

Output fields:

- `id`: User Group ID
- `name`: Name
- `workspaceId`: Workspace ID
- `userIds`: User IDs
- `teamManagers`: Team Managers

### `clockify_assign_project_users`

**Assign Project Users.** Adds the given users to a project as members, or removes them when Remove is set. Other members are untouched. Returns the updated project. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userIds` | array | yes |  | User IDs. User IDs to add or remove. Use List Users to find them. |
| `remove` | boolean | no |  | Remove. Remove these users instead of adding them. Default false. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_bulk_delete_time_entries`

**Bulk Delete Time Entries.** Permanently deletes several time entries of one user in one call and returns the deleted entries. All IDs must belong to that user. Defaults to the connected user. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | no |  | User ID. User ID. Empty = the connected user. Another user needs workspace admin. |
| `timeEntryIds` | array | yes |  | Time Entry IDs. Time entry IDs. Use List Time Entries to find them. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].id`: Time Entry ID
- `timeEntries[].description`: Description
- `timeEntries[].userId`: User ID
- `timeEntries[].workspaceId`: Workspace ID
- `timeEntries[].projectId`: Project ID
- `timeEntries[].taskId`: Task ID
- `timeEntries[].tagIds`: Tag IDs
- `timeEntries[].billable`: Billable (boolean)
- `timeEntries[].isLocked`: Locked (boolean)
- `timeEntries[].type`: Type
- `timeEntries[].timeInterval`: Time Interval
- `timeEntries[].timeInterval.start`: Start (datetime)
- `timeEntries[].timeInterval.end`: End (datetime)
- `timeEntries[].timeInterval.duration`: Duration (duration)
- `timeEntries[].timeInterval.zonedStart`: Zoned Start
- `timeEntries[].timeInterval.zonedEnd`: Zoned End
- `timeEntries[].timeInterval.timeZone`: Time Zone
- `timeEntries[].customFieldValues`: Custom Field Values
- `count`: Count (number)

### `clockify_bulk_update_time_entries`

**Bulk Update Time Entries.** Applies the same project, task, tags, description or billable change to several time entries of one user in one call. Each entry keeps its own times and every field you leave empty: the action reads the entries and sends them back with only your changes. Defaults to the connected user. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | no |  | User ID. User ID. Empty = the connected user. Another user needs workspace admin. |
| `timeEntryIds` | array | yes |  | Time Entry IDs. IDs of the entries to change, all belonging to the user. Use List Time Entries to find them. |
| `description` | string | no |  | Description. What the time was spent on. |
| `projectId` | string | no |  | Project ID. New project ID. Empty = unchanged. |
| `taskId` | string | no |  | Task ID. New task ID. Empty = unchanged. |
| `tagIds` | array | no |  | Tag IDs. Replaces the tags. Empty = unchanged. |
| `billable` | string | no |  | Billable. Billable (Yes) or not (No). Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].id`: Time Entry ID
- `timeEntries[].description`: Description
- `timeEntries[].userId`: User ID
- `timeEntries[].workspaceId`: Workspace ID
- `timeEntries[].projectId`: Project ID
- `timeEntries[].taskId`: Task ID
- `timeEntries[].tagIds`: Tag IDs
- `timeEntries[].billable`: Billable (boolean)
- `timeEntries[].isLocked`: Locked (boolean)
- `timeEntries[].type`: Type
- `timeEntries[].timeInterval`: Time Interval
- `timeEntries[].timeInterval.start`: Start (datetime)
- `timeEntries[].timeInterval.end`: End (datetime)
- `timeEntries[].timeInterval.duration`: Duration (duration)
- `timeEntries[].timeInterval.zonedStart`: Zoned Start
- `timeEntries[].timeInterval.zonedEnd`: Zoned End
- `timeEntries[].timeInterval.timeZone`: Time Zone
- `timeEntries[].customFieldValues`: Custom Field Values
- `count`: Count (number)

### `clockify_create_client`

**Create Client.** Creates a client in a Clockify workspace and returns it with its ID, to attach projects to. Not idempotent: client names must be unique, so a repeat fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. Client name, unique in the workspace. |
| `email` | string | no |  | Email. |
| `address` | string | no |  | Address. |
| `note` | string | no |  | Note. |

Output fields:

- `id`: Client ID
- `name`: Name
- `email`: Email (email)
- `address`: Address
- `note`: Note
- `archived`: Archived (boolean)
- `workspaceId`: Workspace ID
- `currencyId`: Currency ID
- `currencyCode`: Currency

### `clockify_create_holiday`

**Create Holiday.** Adds a holiday (one day or a date range) for everyone or for chosen users and groups, optionally repeating every year. Needs workspace admin and a Clockify plan with time off (Standard or higher). Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. |
| `startDate` | string | yes |  | Start Date. First day, YYYY-MM-DD. |
| `endDate` | string | yes |  | End Date. Last day, YYYY-MM-DD. Same as Start Date for one day. |
| `userIds` | array | no |  | User IDs. Users it applies to. Use List Users. |
| `userGroupIds` | array | no |  | User Group IDs. User groups it applies to. Use List User Groups. |
| `everyone` | boolean | no | `true` | Everyone. Applies to all current and future members; User IDs and User Group IDs are then ignored. Default true. |
| `occursAnnually` | boolean | no |  | Repeats Yearly. Default false. |

Output fields:

- `id`: Holiday ID
- `name`: Name
- `workspaceId`: Workspace ID
- `datePeriod`: Date Period
- `datePeriod.startDate`: Start Date (date)
- `datePeriod.endDate`: End Date (date)
- `occursAnnually`: Occurs Annually (boolean)
- `everyoneIncludingNew`: Everyone (boolean)
- `userIds`: User IDs
- `userGroupIds`: User Group IDs

### `clockify_create_project_from_template`

**Create Project from Template.** Creates a project copied from a template project (its tasks, rates and settings). Template projects are found with List Projects and Template = Yes, and made with Update Project Template. Needs a Clockify plan with project templates (Pro or higher). Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `templateProjectId` | string | yes |  | Template Project ID. ID of a template project. Use List Projects with Template = Yes. |
| `name` | string | yes |  | Name. |
| `clientId` | string | no |  | Client ID. Optional client ID. Use List Clients to find it. |
| `color` | string | no |  | Color. Hex color, for example #03A9F4. |
| `isPublic` | boolean | no |  | Public. Every workspace member can track time on it. Default false. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_create_project`

**Create Project.** Creates a project in a Clockify workspace, optionally for a client, and returns it with its ID. Not idempotent: project names must be unique per client, so a repeat fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. |
| `clientId` | string | no |  | Client ID. Optional client ID. Use List Clients to find it. |
| `color` | string | no |  | Color. Hex color, for example #03A9F4. |
| `note` | string | no |  | Note. |
| `billable` | boolean | no |  | Billable. Time on this project is billable by default. Default false. |
| `isPublic` | boolean | no |  | Public. Every workspace member can track time on it. Default false (only members). |
| `billableRate` | number | no |  | Billable Rate. Optional project billable rate in cents, for example 5000 for 50.00. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_create_shared_report`

**Create Shared Report.** Saves a detailed, summary or weekly report for a period (optionally filtered by project or user) as a shared report, and returns it with its ID. Share it publicly or with chosen users. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. |
| `type` | string | yes |  | Type. One of `"DETAILED"`, `"SUMMARY"`, `"WEEKLY"`. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. |
| `isPublic` | boolean | no |  | Public. Anyone with the link can view it. Default false. |
| `fixedDate` | boolean | no |  | Fixed Period. Viewers cannot change the period. Default false. |
| `visibleToUsers` | array | no |  | Visible to Users. User IDs that can view it. |
| `visibleToUserGroups` | array | no |  | Visible to User Groups. User group IDs that can view it. |

Output fields:

- `id`: Shared Report ID
- `name`: Name
- `type`: Type
- `workspaceId`: Workspace ID
- `userId`: Author ID
- `isPublic`: Public (boolean)
- `fixedDate`: Fixed Date (boolean)
- `visibleToUsers`: Visible To Users
- `visibleToUserGroups`: Visible To User Groups
- `filter`: Filter
- `filter.dateRangeStart`: From (datetime)
- `filter.dateRangeEnd`: To (datetime)
- `filter.users`: Users
- `filter.users.ids`: IDs
- `filter.users.contains`: Contains
- `filter.users.status`: Status
- `filter.projects`: Projects
- `filter.projects.ids`: IDs
- `filter.projects.contains`: Contains
- `filter.projects.status`: Status
- `filter.exportType`: Export Type
- `filter.timeZone`: Time Zone

### `clockify_create_tag`

**Create Tag.** Creates a tag in a Clockify workspace and returns it with its ID. Not idempotent: tag names must be unique, so a repeat fails; use List Tags with Exact Name Match to check first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. Tag name, unique in the workspace. |

Output fields:

- `id`: Tag ID
- `name`: Name
- `workspaceId`: Workspace ID
- `archived`: Archived (boolean)

### `clockify_create_task`

**Create Task.** Creates a task in a Clockify project, optionally assigned to users or user groups with a time estimate, and returns it with its ID. Not idempotent: task names must be unique per project, so a repeat fails; use List Tasks with Exact Name Match to check first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `name` | string | yes |  | Name. |
| `status` | string | no |  | Status. Default Active. One of `"ACTIVE"`, `"DONE"`. |
| `assigneeIds` | array | no |  | Assignee IDs. User IDs to assign. Use List Users to find them. |
| `userGroupIds` | array | no |  | User Group IDs. User group IDs to assign. Use List User Groups to find them. |
| `estimate` | string | no |  | Estimate. Time estimate as an ISO 8601 duration, for example PT8H. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_create_template`

**Create Template.** Creates a timesheet template: a named set of project rows that can be loaded into a weekly timesheet. Returns the new template with its ID. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. |
| `projectIds` | array | yes |  | Project IDs. Projects to put on the template, one row each. Use List Projects. |

Output fields:

- `id`: Template ID
- `name`: Name
- `userId`: User ID
- `workspaceId`: Workspace ID
- `entries`: Entries
- `projectsAndTasks`: Rows
- `projectsAndTasks[].projectId`: Project ID
- `projectsAndTasks[].taskId`: Task ID

### `clockify_create_time_entry`

**Create Time Entry.** Logs a finished time entry for the connected user from Start to End, optionally on a project, task and tags. To log time for another user use Create User Time Entry; to start a running timer use Start Timer. Not idempotent: each call adds an entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `start` | ISO date-time string | yes |  | Start. ISO 8601 start datetime, for example 2026-10-21T09:00:00Z. |
| `end` | ISO date-time string | yes |  | End. ISO 8601 end datetime, after Start. |
| `description` | string | no |  | Description. What the time was spent on. |
| `projectId` | string | no |  | Project ID. Optional project ID. Use List Projects to find it. |
| `taskId` | string | no |  | Task ID. Optional task ID in that project. Use List Tasks to find it. |
| `tagIds` | array | no |  | Tag IDs. Tag IDs to put on the time entry. Use List Tags to find them. |
| `billable` | boolean | no |  | Billable. Default false. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_create_user_group`

**Create User Group.** Creates an empty user group (team) in a Clockify workspace and returns it with its ID. Add members with Add User to Group. Needs workspace admin. Not idempotent: names must be unique, so a repeat fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | yes |  | Name. Name of the group, unique in the workspace. |

Output fields:

- `id`: User Group ID
- `name`: Name
- `workspaceId`: Workspace ID
- `userIds`: User IDs
- `teamManagers`: Team Managers

### `clockify_create_user_time_entry`

**Create User Time Entry.** Logs a time entry for another workspace member from Start to End (omit End to start a running timer for them), optionally on a project, task and tags. Needs workspace admin. Not idempotent: each call adds an entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `start` | ISO date-time string | yes |  | Start. ISO 8601 start datetime, for example 2026-10-21T09:00:00Z. |
| `end` | ISO date-time string | no |  | End. ISO 8601 end datetime. Empty = start a running timer. |
| `description` | string | no |  | Description. What the time was spent on. |
| `projectId` | string | no |  | Project ID. Optional project ID. Use List Projects to find it. |
| `taskId` | string | no |  | Task ID. Optional task ID in that project. Use List Tasks to find it. |
| `tagIds` | array | no |  | Tag IDs. Tag IDs to put on the time entry. Use List Tags to find them. |
| `billable` | boolean | no |  | Billable. Default false. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_create_workspace`

**Create Workspace.** Creates a new Clockify workspace owned by the connected user, in the same organization as the active workspace unless Organization ID is set, and returns it with its new ID. Clockify has no API to delete a workspace, so only call this when a new workspace is really wanted. Not idempotent: each call creates another workspace. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the new workspace. |
| `organizationId` | string | no |  | Organization ID. Optional organization to create the workspace in: the cakeOrganizationId of an existing workspace (Get Workspace). Empty = the organization of your active workspace. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_delete_client`

**Delete Client.** Permanently deletes a client. Clockify only deletes archived clients, so archive it first with Update Client. Its projects stay, without a client. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `clientId` | string | yes |  | Client ID. Client ID. Use List Clients to find it. |

Output fields:

- `id`: Client ID
- `name`: Name
- `email`: Email (email)
- `address`: Address
- `note`: Note
- `archived`: Archived (boolean)
- `workspaceId`: Workspace ID
- `currencyId`: Currency ID

### `clockify_delete_holiday`

**Delete Holiday.** Permanently deletes a holiday from the workspace. Needs workspace admin and a Clockify plan with time off (Standard or higher). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `holidayId` | string | yes |  | Holiday ID. Holiday ID. Use List Holidays to find it. |

Output fields:

- `id`: Holiday ID
- `name`: Name
- `workspaceId`: Workspace ID
- `datePeriod`: Date Period
- `datePeriod.startDate`: Start Date (date)
- `datePeriod.endDate`: End Date (date)
- `occursAnnually`: Occurs Annually (boolean)
- `everyoneIncludingNew`: Everyone (boolean)
- `userIds`: User IDs
- `userGroupIds`: User Group IDs

### `clockify_delete_project`

**Delete Project.** Permanently deletes a project with its tasks. Clockify only deletes archived projects, so archive it first with Update Project. Time entries on it lose their project. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_delete_shared_report`

**Delete Shared Report.** Permanently deletes a shared report; its link stops working. The time data it showed is untouched. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `sharedReportId` | string | yes |  | Shared Report ID. Shared report ID. Use List Shared Reports to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `clockify_delete_tag`

**Delete Tag.** Permanently deletes a tag and removes it from every time entry that used it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `tagId` | string | yes |  | Tag ID. Tag ID. Use List Tags to find it. |

Output fields:

- `id`: Tag ID
- `name`: Name
- `workspaceId`: Workspace ID
- `archived`: Archived (boolean)

### `clockify_delete_task`

**Delete Task.** Permanently deletes a task from a project. Clockify only deletes tasks marked Done, so set its status to Done with Update Task first. Time entries on it keep their project but lose the task. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Task ID. Use List Tasks to find it. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_delete_template`

**Delete Template.** Permanently deletes a timesheet template. Time entries made from it are untouched. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `templateId` | string | yes |  | Template ID. Timesheet template ID. Use List Templates to find it. |

Output fields:

- `id`: Template ID
- `name`: Name
- `userId`: User ID
- `workspaceId`: Workspace ID
- `entries`: Entries
- `projectsAndTasks`: Rows
- `projectsAndTasks[].projectId`: Project ID
- `projectsAndTasks[].taskId`: Task ID

### `clockify_delete_time_entry`

**Delete Time Entry.** Permanently deletes one time entry. Locked (approved) entries cannot be deleted. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `clockify_delete_user_group`

**Delete User Group.** Permanently deletes a user group. Its members stay in the workspace; only the grouping and its project memberships go. Needs workspace admin. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userGroupId` | string | yes |  | User Group ID. User group ID. Use List User Groups to find it. |

Output fields:

- `id`: User Group ID
- `name`: Name
- `workspaceId`: Workspace ID
- `userIds`: User IDs
- `teamManagers`: Team Managers

### `clockify_duplicate_time_entry`

**Duplicate Time Entry.** Creates a copy of an existing time entry of a user (same times, project, task, tags and description) and returns the new entry. Defaults to the connected user. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | no |  | User ID. User ID. Empty = the connected user. Another user needs workspace admin. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_generate_attendance_report`

**Generate Attendance Report.** Returns per-user, per-day attendance in a period: first start, last end, tracked time, breaks and overtime. Needs a Clockify plan with attendance (Standard or higher). Clockify counts whole days: From is moved to the start of its day and To to the end of its day (UTC). Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. Use List Projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. Use List Users. |
| `clientIds` | array | no |  | Client IDs. Optional: only these clients. Use List Clients. |
| `tagIds` | array | no |  | Tag IDs. Optional: only entries with these tags. Use List Tags. |
| `billable` | string | no |  | Billable. Optional: only billable (Yes) or non-billable (No) time. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `totals`: Totals
- `totals.capacity`: Capacity (Seconds) (number)
- `totals.totalDuration`: Tracked (Seconds) (number)
- `totals.break`: Break (Seconds) (number)
- `totals.overtime`: Overtime (Seconds) (number)
- `totals.timeOff`: Time Off (Seconds) (number)
- `totals.entriesCount`: Entries (number)
- `entities`: Days
- `entities[].userId`: User ID
- `entities[].userName`: User Name
- `entities[].date`: Date (datetime)
- `entities[].capacity`: Capacity (Seconds) (number)
- `entities[].totalDuration`: Tracked (Seconds) (number)
- `entities[].break`: Break (Seconds) (number)
- `entities[].overtime`: Overtime (Seconds) (number)
- `entities[].timeOff`: Time Off (Seconds) (number)
- `entities[].hasRunningEntry`: Timer Running (boolean)

### `clockify_generate_detailed_report`

**Generate Detailed Report.** Returns the time entries of the whole workspace (all users) in a period, with totals, optionally filtered by project, user, client, tag or billable. Use it for timesheets and exports; for one user List Time Entries is enough. Returns one page; ask for the next page while there are more. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. Use List Projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. Use List Users. |
| `clientIds` | array | no |  | Client IDs. Optional: only these clients. Use List Clients. |
| `tagIds` | array | no |  | Tag IDs. Optional: only entries with these tags. Use List Tags. |
| `billable` | string | no |  | Billable. Optional: only billable (Yes) or non-billable (No) time. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `totals`: Totals
- `totals[].totalTime`: Total Time (duration)
- `totals[].totalBillableTime`: Billable Time (duration)
- `totals[].entriesCount`: Entries (number)
- `totals[].totalAmount`: Total Amount (Cents) (number)
- `totals[].numOfCurrencies`: Currencies (number)
- `timeentries`: Time Entries
- `timeentries[]._id`: Time Entry ID
- `timeentries[].description`: Description
- `timeentries[].userId`: User ID
- `timeentries[].userName`: User Name
- `timeentries[].userEmail`: User Email (email)
- `timeentries[].projectId`: Project ID
- `timeentries[].projectName`: Project Name
- `timeentries[].clientId`: Client ID
- `timeentries[].clientName`: Client Name
- `timeentries[].taskId`: Task ID
- `timeentries[].taskName`: Task Name
- `timeentries[].billable`: Billable (boolean)
- `timeentries[].isLocked`: Locked (boolean)
- `timeentries[].approvalStatus`: Approval Status
- `timeentries[].timeInterval`: Time Interval
- `timeentries[].timeInterval.start`: Start (datetime)
- `timeentries[].timeInterval.end`: End (datetime)
- `timeentries[].timeInterval.duration`: Duration (Seconds) (number)
- `timeentries[].tags`: Tags
- `timeentries[].tags[]._id`: Tag ID
- `timeentries[].tags[].name`: Name

### `clockify_generate_expense_report`

**Generate Expense Report.** Returns the expenses of the workspace in a period with totals, optionally filtered by project or user. Needs a Clockify plan with expenses (Pro or higher). Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. Use List Projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. Use List Users. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `totals`: Totals
- `expenses`: Expenses
- `exportFields`: Export Fields

### `clockify_generate_summary_report`

**Generate Summary Report.** Returns total tracked time and amounts in a period, grouped by up to three levels (project, client, user, task, tag, date...), optionally filtered by project, user, client, tag or billable. Use it for "how much time did we spend on X". Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. Use List Projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. Use List Users. |
| `clientIds` | array | no |  | Client IDs. Optional: only these clients. Use List Clients. |
| `tagIds` | array | no |  | Tag IDs. Optional: only entries with these tags. Use List Tags. |
| `billable` | string | no |  | Billable. Optional: only billable (Yes) or non-billable (No) time. Empty = both. One of `"true"`, `"false"`. |
| `groups` | array | no |  | Group By. Up to three levels of grouping, in order. Default Project. One of `"PROJECT"`, `"CLIENT"`, `"USER"`, `"USER_GROUP"`, `"TASK"`, `"TAG"`, `"DATE"`, `"WEEK"`, `"MONTH"`. |

Output fields:

- `totals`: Totals
- `totals[].totalTime`: Total Time (duration)
- `totals[].totalBillableTime`: Billable Time (duration)
- `totals[].entriesCount`: Entries (number)
- `totals[].totalAmount`: Total Amount (Cents) (number)
- `totals[].numOfCurrencies`: Currencies (number)
- `groupOne`: Groups
- `groupOne[]._id`: ID
- `groupOne[].name`: Name
- `groupOne[].duration`: Duration (duration)
- `groupOne[].color`: Color
- `groupOne[].clientName`: Client Name
- `groupOne[].amounts`: Amounts

### `clockify_generate_weekly_report`

**Generate Weekly Report.** Returns tracked time per day for a period, as a grid by project or by user, with daily totals. Use it for weekly timesheet overviews. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `dateRangeStart` | ISO date-time string | yes |  | From. Start of the report period, ISO 8601, for example 2026-10-01T00:00:00Z. |
| `dateRangeEnd` | ISO date-time string | yes |  | To. End of the report period, ISO 8601, for example 2026-10-31T23:59:59Z. |
| `projectIds` | array | no |  | Project IDs. Optional: only these projects. Use List Projects. |
| `userIds` | array | no |  | User IDs. Optional: only these users. Use List Users. |
| `clientIds` | array | no |  | Client IDs. Optional: only these clients. Use List Clients. |
| `tagIds` | array | no |  | Tag IDs. Optional: only entries with these tags. Use List Tags. |
| `billable` | string | no |  | Billable. Optional: only billable (Yes) or non-billable (No) time. Empty = both. One of `"true"`, `"false"`. |
| `group` | string | no |  | Group By. Rows of the weekly grid. Default Project. One of `"PROJECT"`, `"USER"`. |

Output fields:

- `totals`: Totals
- `totals[].totalTime`: Total Time (duration)
- `totals[].totalBillableTime`: Billable Time (duration)
- `totals[].entriesCount`: Entries (number)
- `totals[].totalAmount`: Total Amount (Cents) (number)
- `totals[].numOfCurrencies`: Currencies (number)
- `totalsByDay`: Totals By Day
- `totalsByDay[].date`: Date (datetime)
- `totalsByDay[].duration`: Duration (Seconds) (number)
- `totalsByDay[].amount`: Amount (Cents) (number)
- `groupOne`: Rows
- `groupOne[]._id`: ID
- `groupOne[].name`: Name
- `groupOne[].duration`: Duration (Seconds) (number)
- `groupOne[].amount`: Amount (Cents) (number)
- `groupOne[].days`: Days
- `groupOne[].days[].date`: Date (datetime)
- `groupOne[].days[].duration`: Duration (Seconds) (number)

### `clockify_get_client`

**Get Client.** Returns one Clockify client by ID: name, email, address, note, currency and archived state. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `clientId` | string | yes |  | Client ID. Client ID. Use List Clients to find it. |

Output fields:

- `id`: Client ID
- `name`: Name
- `email`: Email (email)
- `address`: Address
- `note`: Note
- `archived`: Archived (boolean)
- `workspaceId`: Workspace ID
- `currencyId`: Currency ID
- `currencyCode`: Currency

### `clockify_get_current_user`

**Get Current User.** Returns the connected Clockify user: ID, name, email, active and default workspace IDs and settings. Use it to get your own user ID for actions that take one. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `includeMemberships` | boolean | no |  | Include Memberships. Also return the user memberships (workspaces and projects the user belongs to). Default false. |

Output fields:

- `id`: User ID
- `name`: Name
- `email`: Email (email)
- `status`: Status
- `profilePicture`: Profile Picture (image)
- `activeWorkspace`: Active Workspace ID
- `defaultWorkspace`: Default Workspace ID
- `settings`: Settings
- `settings.timeZone`: Time Zone
- `settings.weekStart`: Week Start
- `settings.dateFormat`: Date Format
- `settings.timeFormat`: Time Format
- `settings.lang`: Language
- `memberships`: Memberships
- `customFields`: Custom Fields

### `clockify_get_member_profile`

**Get Member Profile.** Returns a workspace member's profile: name, email, week start, daily work capacity, working days and user custom field values. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |

Output fields:

- `name`: Name
- `email`: Email (email)
- `weekStart`: Week Start
- `workCapacity`: Work Capacity (duration)
- `workingDays`: Working Days
- `imageUrl`: Image URL (image)
- `hasPendingApprovalRequest`: Pending Approval (boolean)
- `userCustomFieldValues`: Custom Field Values

### `clockify_get_project`

**Get Project.** Returns one Clockify project by ID: name, client, color, billable and archived state, rates, estimates and memberships. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_get_shared_report`

**Get Shared Report.** Runs a shared report by ID and returns its data (totals and rows, in the shape of its type), optionally for a different period than it was saved with. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sharedReportId` | string | yes |  | Shared Report ID. Shared report ID. Use List Shared Reports to find it. |
| `dateRangeStart` | ISO date-time string | no |  | From. Optional start of the period, ISO 8601. Empty = the saved period. |
| `dateRangeEnd` | ISO date-time string | no |  | To. Optional end of the period, ISO 8601. Empty = the saved period. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `totals`: Totals
- `totals[].totalTime`: Total Time (duration)
- `totals[].totalBillableTime`: Billable Time (duration)
- `totals[].entriesCount`: Entries (number)
- `totals[].totalAmount`: Total Amount (Cents) (number)
- `totals[].numOfCurrencies`: Currencies (number)
- `groupOne`: Groups
- `groupOne[]._id`: ID
- `groupOne[].name`: Name
- `groupOne[].duration`: Duration (duration)
- `groupOne[].color`: Color
- `groupOne[].clientName`: Client Name
- `groupOne[].amounts`: Amounts
- `groupOne[].amount`: Amount (Cents) (number)
- `groupOne[].days`: Days
- `groupOne[].days[].date`: Date (datetime)
- `groupOne[].days[].duration`: Duration (Seconds) (number)
- `timeentries`: Time Entries
- `timeentries[]._id`: Time Entry ID
- `timeentries[].description`: Description
- `timeentries[].userId`: User ID
- `timeentries[].userName`: User Name
- `timeentries[].userEmail`: User Email (email)
- `timeentries[].projectId`: Project ID
- `timeentries[].projectName`: Project Name
- `timeentries[].clientId`: Client ID
- `timeentries[].clientName`: Client Name
- `timeentries[].taskId`: Task ID
- `timeentries[].taskName`: Task Name
- `timeentries[].billable`: Billable (boolean)
- `timeentries[].isLocked`: Locked (boolean)
- `timeentries[].approvalStatus`: Approval Status
- `timeentries[].timeInterval`: Time Interval
- `timeentries[].timeInterval.start`: Start (datetime)
- `timeentries[].timeInterval.end`: End (datetime)
- `timeentries[].timeInterval.duration`: Duration (Seconds) (number)
- `timeentries[].tags`: Tags
- `timeentries[].tags[]._id`: Tag ID
- `timeentries[].tags[].name`: Name
- `totalsByDay`: Totals By Day
- `totalsByDay[].date`: Date (datetime)
- `totalsByDay[].duration`: Duration (Seconds) (number)
- `totalsByDay[].amount`: Amount (Cents) (number)
- `filters`: Report
- `filters.id`: Shared Report ID
- `filters.name`: Name
- `filters.type`: Type

### `clockify_get_tag`

**Get Tag.** Returns one Clockify tag by ID: name and archived state. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `tagId` | string | yes |  | Tag ID. Tag ID. Use List Tags to find it. |

Output fields:

- `id`: Tag ID
- `name`: Name
- `workspaceId`: Workspace ID
- `archived`: Archived (boolean)

### `clockify_get_task`

**Get Task.** Returns one task of a Clockify project by ID: name, status, assignees, estimate, billable flag and rates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Task ID. Use List Tasks to find it. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_get_template`

**Get Template.** Returns one timesheet template by ID, with its project and task rows when Include Details is set. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `templateId` | string | yes |  | Template ID. Timesheet template ID. Use List Templates to find it. |
| `hydrated` | boolean | no |  | Include Details. Return the template projects, tasks and entries. Default false. |

Output fields:

- `id`: Template ID
- `name`: Name
- `userId`: User ID
- `workspaceId`: Workspace ID
- `entries`: Entries
- `projectsAndTasks`: Rows
- `projectsAndTasks[].projectId`: Project ID
- `projectsAndTasks[].taskId`: Task ID
- `projectsAndTasks[].type`: Type
- `projectsAndTasks[].project`: Project
- `projectsAndTasks[].project.id`: Project ID
- `projectsAndTasks[].project.name`: Project Name
- `projectsAndTasks[].project.clientId`: Client ID
- `projectsAndTasks[].project.clientName`: Client Name
- `projectsAndTasks[].project.color`: Color
- `projectsAndTasks[].project.billable`: Billable (boolean)
- `projectsAndTasks[].task`: Task

### `clockify_get_time_entries_by_ids`

**Get Time Entries by IDs.** Returns several time entries of a workspace in one call, by their IDs. Use it instead of repeating Get Time Entry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `timeEntryIds` | array | yes |  | Time Entry IDs. Time entry IDs. Use List Time Entries to find them. |
| `hydrated` | boolean | no |  | Include Details. Return project, task and tag objects instead of only their IDs. Default false. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].id`: Time Entry ID
- `timeEntries[].description`: Description
- `timeEntries[].userId`: User ID
- `timeEntries[].workspaceId`: Workspace ID
- `timeEntries[].projectId`: Project ID
- `timeEntries[].taskId`: Task ID
- `timeEntries[].tagIds`: Tag IDs
- `timeEntries[].billable`: Billable (boolean)
- `timeEntries[].isLocked`: Locked (boolean)
- `timeEntries[].type`: Type
- `timeEntries[].timeInterval`: Time Interval
- `timeEntries[].timeInterval.start`: Start (datetime)
- `timeEntries[].timeInterval.end`: End (datetime)
- `timeEntries[].timeInterval.duration`: Duration (duration)
- `timeEntries[].timeInterval.zonedStart`: Zoned Start
- `timeEntries[].timeInterval.zonedEnd`: Zoned End
- `timeEntries[].timeInterval.timeZone`: Time Zone
- `timeEntries[].customFieldValues`: Custom Field Values
- `timeEntries[].hourlyRate`: Billable Rate
- `timeEntries[].hourlyRate.amount`: Amount (Cents) (number)
- `timeEntries[].hourlyRate.currency`: Currency
- `timeEntries[].costRate`: Cost Rate
- `timeEntries[].costRate.amount`: Amount (Cents) (number)
- `timeEntries[].costRate.currency`: Currency
- `timeEntries[].project`: Project
- `timeEntries[].project.id`: Project ID
- `timeEntries[].project.name`: Project Name
- `timeEntries[].project.clientId`: Client ID
- `timeEntries[].project.clientName`: Client Name
- `timeEntries[].project.color`: Color
- `timeEntries[].project.billable`: Billable (boolean)
- `timeEntries[].task`: Task
- `timeEntries[].task.id`: Task ID
- `timeEntries[].task.name`: Task Name
- `timeEntries[].task.status`: Status
- `timeEntries[].tags`: Tags
- `timeEntries[].tags[].id`: Tag ID
- `timeEntries[].tags[].name`: Name
- `timeEntries[].user`: User
- `timeEntries[].user.id`: User ID
- `timeEntries[].user.name`: Name
- `timeEntries[].user.email`: Email (email)
- `count`: Count (number)

### `clockify_get_time_entry`

**Get Time Entry.** Returns one Clockify time entry by ID: description, start, end and duration, user, project, task, tags and billable flag. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |
| `hydrated` | boolean | no |  | Include Details. Return project, task and tag objects instead of only their IDs. Default false. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `project`: Project
- `project.id`: Project ID
- `project.name`: Project Name
- `project.clientId`: Client ID
- `project.clientName`: Client Name
- `project.color`: Color
- `project.billable`: Billable (boolean)
- `task`: Task
- `task.id`: Task ID
- `task.name`: Task Name
- `task.status`: Status
- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `user`: User
- `user.id`: User ID
- `user.name`: Name
- `user.email`: Email (email)

### `clockify_get_workspace`

**Get Workspace.** Returns one Clockify workspace by ID: name, billable and cost rates, currencies, members and workspace settings (time rounding, feature flags, plan features). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_list_assignments`

**List Assignments.** Lists scheduled assignments (who is planned on which project, hours per day) in a period across the workspace, optionally filtered by name. Needs a Clockify plan with scheduling (Pro or higher). Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `start` | ISO date-time string | yes |  | From. Start of the period, ISO 8601. |
| `end` | ISO date-time string | yes |  | To. End of the period, ISO 8601. |
| `name` | string | no |  | Name. Optional: only assignments whose project or user name contains this text. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `assignments`: Assignments
- `count`: Count (number)

### `clockify_list_clients`

**List Clients.** Lists the clients of a Clockify workspace, optionally filtered by name or archived state. Use it to find a client ID. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only clients whose name contains this text. |
| `archived` | string | no |  | Archived. Optional: only archived (Yes) or only active (No) clients. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `clients`: Clients
- `clients[].id`: Client ID
- `clients[].name`: Name
- `clients[].email`: Email (email)
- `clients[].address`: Address
- `clients[].note`: Note
- `clients[].archived`: Archived (boolean)
- `clients[].workspaceId`: Workspace ID
- `clients[].currencyId`: Currency ID
- `clients[].currencyCode`: Currency
- `count`: Count (number)

### `clockify_list_created_entities`

**List Created Entities.** Lists records of one type (for example TIME_ENTRY or PROJECTS) created in a workspace within a period: a change feed for syncing Clockify to another system. Set From and To to the period you need; without them Clockify only looks at a short recent window. Experimental Clockify endpoint. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `entityType` | string | yes |  | Record Type. Type of record to list changes for. One of `"TIME_ENTRY"`, `"PROJECTS"`, `"TASKS"`, `"CLIENTS"`, `"TAGS"`, `"USER"`, `"USER_GROUPS"`, `"CUSTOM_FIELDS"`, `"TIME_ENTRY_CUSTOM_FIELD_VALUE"`, `"TIME_ENTRY_RATE"`, `"HOLIDAYS"`, `"INVOICES"`, `"APPROVAL_REQUESTS"`, `"SCHEDULED_ASSIGNMENT"`, `"TIME_OFF_REQUEST"`, `"PTO_POLICY"`, `"BALANCE"`. |
| `start` | ISO date-time string | no |  | From. Optional start of the period, ISO 8601. |
| `end` | ISO date-time string | no |  | To. Optional end of the period, ISO 8601. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `limit` | number | no |  | Limit. Items per page. Default 50. |

Output fields:

- `[].id`: Record ID
- `[].documentCode`: Record Type
- `[].workspaceId`: Workspace ID
- `[].auditMetadata`: Audit
- `[].auditMetadata.createdAt`: Created At (datetime)
- `[].auditMetadata.updatedAt`: Updated At (datetime)

### `clockify_list_custom_fields`

**List Custom Fields.** Lists the custom fields defined in a workspace with their IDs, types, allowed values and defaults, optionally filtered by name, status or entity type (TIMEENTRY or USER). Needs a Clockify plan with custom fields (Pro or higher). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only fields whose name contains this text. |
| `status` | string | no |  | Status. One of `"VISIBLE"`, `"INVISIBLE"`, `"INACTIVE"`. |
| `entityType` | string | no |  | Applies To. One of `"TIMEENTRY"`, `"USER"`. |

Output fields:

- `customFields`: Custom Fields
- `customFields[].id`: Custom Field ID
- `customFields[].name`: Name
- `customFields[].type`: Type
- `customFields[].entityType`: Applies To
- `customFields[].status`: Status
- `customFields[].required`: Required (boolean)
- `customFields[].onlyAdminCanEdit`: Only Admins Can Edit (boolean)
- `customFields[].placeholder`: Placeholder
- `customFields[].allowedValues`: Allowed Values
- `customFields[].workspaceDefaultValue`: Default Value
- `customFields[].workspaceId`: Workspace ID
- `count`: Count (number)

### `clockify_list_holidays_in_period`

**List Holidays in Period.** Lists the holidays that fall between two dates for one user (default: the connected user), including yearly repeats. Use it to check days off before planning or logging time. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `assignedTo` | string | no |  | User ID. User whose holidays to return. Empty = the connected user. |
| `start` | ISO date-time string | yes |  | From. Start of the period, ISO 8601. |
| `end` | ISO date-time string | yes |  | To. End of the period, ISO 8601. |

Output fields:

- `holidays`: Holidays
- `holidays[].id`: Holiday ID
- `holidays[].name`: Name
- `holidays[].workspaceId`: Workspace ID
- `holidays[].datePeriod`: Date Period
- `holidays[].datePeriod.startDate`: Start Date (date)
- `holidays[].datePeriod.endDate`: End Date (date)
- `holidays[].occursAnnually`: Occurs Annually (boolean)
- `holidays[].everyoneIncludingNew`: Everyone (boolean)
- `holidays[].userIds`: User IDs
- `holidays[].userGroupIds`: User Group IDs
- `count`: Count (number)

### `clockify_list_holidays`

**List Holidays.** Lists the holidays set up in a workspace with their dates, who they apply to and whether they repeat yearly. Optionally only holidays assigned to one user. Use it to find a holiday ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `assignedTo` | string | no |  | Assigned To. Optional: only holidays that apply to this user ID. |

Output fields:

- `holidays`: Holidays
- `holidays[].id`: Holiday ID
- `holidays[].name`: Name
- `holidays[].workspaceId`: Workspace ID
- `holidays[].datePeriod`: Date Period
- `holidays[].datePeriod.startDate`: Start Date (date)
- `holidays[].datePeriod.endDate`: End Date (date)
- `holidays[].occursAnnually`: Occurs Annually (boolean)
- `holidays[].everyoneIncludingNew`: Everyone (boolean)
- `holidays[].userIds`: User IDs
- `holidays[].userGroupIds`: User Group IDs
- `count`: Count (number)

### `clockify_list_project_custom_fields`

**List Project Custom Fields.** Lists the custom fields that apply to one project, with their IDs, types, allowed values and project default values. Needs a Clockify plan with custom fields (Pro or higher). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `status` | string | no |  | Status. Optional: only fields with this status. One of `"VISIBLE"`, `"INVISIBLE"`, `"INACTIVE"`. |

Output fields:

- `customFields`: Custom Fields
- `count`: Count (number)

### `clockify_list_projects`

**List Projects.** Lists the projects of a Clockify workspace, optionally filtered by name, client, billable, archived or template state. Use it to find a project ID. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only projects whose name contains this text. |
| `exactMatch` | boolean | no |  | Exact Name Match. Match Name exactly instead of contains. Default false. |
| `clientId` | string | no |  | Client ID. Optional: only projects of this client. Use List Clients to find it. |
| `archived` | string | no |  | Archived. Optional: only archived (Yes) or only active (No) projects. Empty = both. One of `"true"`, `"false"`. |
| `billable` | string | no |  | Billable. Optional: only billable (Yes) or non-billable (No) projects. Empty = both. One of `"true"`, `"false"`. |
| `isTemplate` | string | no |  | Template. Optional: only template (Yes) or regular (No) projects. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `projects`: Projects
- `projects[].id`: Project ID
- `projects[].name`: Name
- `projects[].workspaceId`: Workspace ID
- `projects[].clientId`: Client ID
- `projects[].clientName`: Client Name
- `projects[].color`: Color
- `projects[].note`: Note
- `projects[].billable`: Billable (boolean)
- `projects[].public`: Public (boolean)
- `projects[].archived`: Archived (boolean)
- `projects[].template`: Template (boolean)
- `projects[].duration`: Tracked Duration (duration)
- `projects[].hourlyRate`: Billable Rate
- `projects[].hourlyRate.amount`: Amount (Cents) (number)
- `projects[].hourlyRate.currency`: Currency
- `projects[].costRate`: Cost Rate
- `projects[].costRate.amount`: Amount (Cents) (number)
- `projects[].costRate.currency`: Currency
- `projects[].timeEstimate`: Time Estimate
- `projects[].timeEstimate.estimate`: Estimate
- `projects[].timeEstimate.type`: Type
- `projects[].timeEstimate.resetOption`: Reset Option
- `projects[].timeEstimate.active`: Active (boolean)
- `projects[].budgetEstimate`: Budget Estimate
- `projects[].budgetEstimate.estimate`: Estimate
- `projects[].budgetEstimate.type`: Type
- `projects[].budgetEstimate.resetOption`: Reset Option
- `projects[].budgetEstimate.active`: Active (boolean)
- `projects[].memberships`: Members
- `projects[].memberships[].userId`: User ID
- `projects[].memberships[].targetId`: Target ID
- `projects[].memberships[].membershipType`: Membership Type
- `projects[].memberships[].membershipStatus`: Membership Status
- `projects[].memberships[].hourlyRate`: Billable Rate
- `projects[].memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `projects[].memberships[].hourlyRate.currency`: Currency
- `projects[].memberships[].costRate`: Cost Rate
- `projects[].memberships[].costRate.amount`: Amount (Cents) (number)
- `projects[].memberships[].costRate.currency`: Currency
- `count`: Count (number)

### `clockify_list_running_time_entries`

**List Running Time Entries.** Lists every running timer in a workspace, for all members. Needs workspace admin; for only your own running timer use List Time Entries with Running Only. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].id`: Time Entry ID
- `timeEntries[].description`: Description
- `timeEntries[].userId`: User ID
- `timeEntries[].workspaceId`: Workspace ID
- `timeEntries[].projectId`: Project ID
- `timeEntries[].taskId`: Task ID
- `timeEntries[].tagIds`: Tag IDs
- `timeEntries[].billable`: Billable (boolean)
- `timeEntries[].isLocked`: Locked (boolean)
- `timeEntries[].type`: Type
- `timeEntries[].timeInterval`: Time Interval
- `timeEntries[].timeInterval.start`: Start (datetime)
- `timeEntries[].timeInterval.end`: End (datetime)
- `timeEntries[].timeInterval.duration`: Duration (duration)
- `timeEntries[].timeInterval.zonedStart`: Zoned Start
- `timeEntries[].timeInterval.zonedEnd`: Zoned End
- `timeEntries[].timeInterval.timeZone`: Time Zone
- `timeEntries[].customFieldValues`: Custom Field Values
- `timeEntries[].hourlyRate`: Billable Rate
- `timeEntries[].hourlyRate.amount`: Amount (Cents) (number)
- `timeEntries[].hourlyRate.currency`: Currency
- `timeEntries[].costRate`: Cost Rate
- `timeEntries[].costRate.amount`: Amount (Cents) (number)
- `timeEntries[].costRate.currency`: Currency
- `count`: Count (number)

### `clockify_list_shared_reports`

**List Shared Reports.** Lists shared (saved) reports of a workspace with their IDs, names, types and visibility. Use it to find a shared report ID for Get Shared Report. Returns one page with the total count. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `filter` | string | no |  | Which Reports. Default All. One of `"ALL"`, `"ALL_ADMIN"`, `"CREATED_BY_ME"`, `"SHARED_WITH_ME"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `reports`: Shared Reports
- `reports[].id`: Shared Report ID
- `reports[].name`: Name
- `reports[].type`: Type
- `reports[].link`: Link (url)
- `reports[].reportAuthor`: Author
- `reports[].isPublic`: Public (boolean)
- `reports[].fixedDate`: Fixed Date (boolean)
- `reports[].visibleToUsers`: Visible To Users
- `reports[].visibleToUserGroups`: Visible To User Groups
- `count`: Count (number)

### `clockify_list_tags`

**List Tags.** Lists the tags of a Clockify workspace, optionally filtered by name (exact or contains) or archived state. Use it to find tag IDs for time entries. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only tags whose name contains this text. |
| `exactMatch` | boolean | no |  | Exact Name Match. Match Name exactly instead of contains. Default false. |
| `archived` | string | no |  | Archived. Optional: only archived (Yes) or only active (No) tags. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].name`: Name
- `tags[].workspaceId`: Workspace ID
- `tags[].archived`: Archived (boolean)
- `count`: Count (number)

### `clockify_list_tasks`

**List Tasks.** Lists the tasks of one Clockify project, optionally filtered by name (exact or contains) or active state. Use it to find a task ID for time entries. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `name` | string | no |  | Name. Optional: only tasks whose name contains this text. |
| `exactMatch` | boolean | no |  | Exact Name Match. Match Name exactly instead of contains. Default false. |
| `isActive` | string | no |  | Active. Optional: only active (Yes) or only done (No) tasks. Empty = both. One of `"true"`, `"false"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `tasks`: Tasks
- `tasks[].id`: Task ID
- `tasks[].name`: Name
- `tasks[].projectId`: Project ID
- `tasks[].status`: Status
- `tasks[].assigneeIds`: Assignee IDs
- `tasks[].userGroupIds`: User Group IDs
- `tasks[].estimate`: Estimate (duration)
- `tasks[].budgetEstimate`: Budget Estimate (Cents) (number)
- `tasks[].duration`: Tracked Duration (duration)
- `tasks[].billable`: Billable (boolean)
- `tasks[].hourlyRate`: Billable Rate
- `tasks[].hourlyRate.amount`: Amount (Cents) (number)
- `tasks[].hourlyRate.currency`: Currency
- `tasks[].costRate`: Cost Rate
- `tasks[].costRate.amount`: Amount (Cents) (number)
- `tasks[].costRate.currency`: Currency
- `count`: Count (number)

### `clockify_list_templates`

**List Templates.** Lists the timesheet templates (saved sets of project/task rows) in a workspace, optionally filtered by name. Use it to find a template ID. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only templates whose name contains this text. |
| `hydrated` | boolean | no |  | Include Details. Return the template projects, tasks and entries. Default false. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `templates`: Templates
- `templates[].id`: Template ID
- `templates[].name`: Name
- `templates[].userId`: User ID
- `templates[].workspaceId`: Workspace ID
- `templates[].entries`: Entries
- `templates[].projectsAndTasks`: Rows
- `templates[].projectsAndTasks[].projectId`: Project ID
- `templates[].projectsAndTasks[].taskId`: Task ID
- `templates[].projectsAndTasks[].type`: Type
- `templates[].projectsAndTasks[].project`: Project
- `templates[].projectsAndTasks[].project.id`: Project ID
- `templates[].projectsAndTasks[].project.name`: Project Name
- `templates[].projectsAndTasks[].project.clientId`: Client ID
- `templates[].projectsAndTasks[].project.clientName`: Client Name
- `templates[].projectsAndTasks[].project.color`: Color
- `templates[].projectsAndTasks[].project.billable`: Billable (boolean)
- `templates[].projectsAndTasks[].task`: Task
- `count`: Count (number)

### `clockify_list_time_entries`

**List Time Entries.** Lists one user's time entries in a workspace, newest first, optionally filtered by date range, description, project, task, tags or running state. Defaults to the connected user. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | no |  | User ID. User ID. Empty = the connected user. Another user needs workspace admin. |
| `start` | ISO date-time string | no |  | From. Optional: only entries starting at or after this ISO 8601 datetime. |
| `end` | ISO date-time string | no |  | To. Optional: only entries starting before this ISO 8601 datetime. |
| `description` | string | no |  | Description. Optional: only entries whose description contains this text. |
| `projectId` | string | no |  | Project ID. Optional: only entries on this project. |
| `taskId` | string | no |  | Task ID. Optional: only entries on this task. |
| `tagIds` | array | no |  | Tag IDs. Optional: only entries with these tags. |
| `inProgress` | boolean | no |  | Running Only. Only the running entry. Default false. |
| `hydrated` | boolean | no |  | Include Details. Return project, task and tag objects instead of only their IDs. Default false. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].id`: Time Entry ID
- `timeEntries[].description`: Description
- `timeEntries[].userId`: User ID
- `timeEntries[].workspaceId`: Workspace ID
- `timeEntries[].projectId`: Project ID
- `timeEntries[].taskId`: Task ID
- `timeEntries[].tagIds`: Tag IDs
- `timeEntries[].billable`: Billable (boolean)
- `timeEntries[].isLocked`: Locked (boolean)
- `timeEntries[].type`: Type
- `timeEntries[].timeInterval`: Time Interval
- `timeEntries[].timeInterval.start`: Start (datetime)
- `timeEntries[].timeInterval.end`: End (datetime)
- `timeEntries[].timeInterval.duration`: Duration (duration)
- `timeEntries[].timeInterval.zonedStart`: Zoned Start
- `timeEntries[].timeInterval.zonedEnd`: Zoned End
- `timeEntries[].timeInterval.timeZone`: Time Zone
- `timeEntries[].customFieldValues`: Custom Field Values
- `timeEntries[].hourlyRate`: Billable Rate
- `timeEntries[].hourlyRate.amount`: Amount (Cents) (number)
- `timeEntries[].hourlyRate.currency`: Currency
- `timeEntries[].costRate`: Cost Rate
- `timeEntries[].costRate.amount`: Amount (Cents) (number)
- `timeEntries[].costRate.currency`: Currency
- `timeEntries[].project`: Project
- `timeEntries[].project.id`: Project ID
- `timeEntries[].project.name`: Project Name
- `timeEntries[].project.clientId`: Client ID
- `timeEntries[].project.clientName`: Client Name
- `timeEntries[].project.color`: Color
- `timeEntries[].project.billable`: Billable (boolean)
- `timeEntries[].task`: Task
- `timeEntries[].task.id`: Task ID
- `timeEntries[].task.name`: Task Name
- `timeEntries[].task.status`: Status
- `timeEntries[].tags`: Tags
- `timeEntries[].tags[].id`: Tag ID
- `timeEntries[].tags[].name`: Name
- `timeEntries[].user`: User
- `timeEntries[].user.id`: User ID
- `timeEntries[].user.name`: Name
- `timeEntries[].user.email`: Email (email)
- `count`: Count (number)

### `clockify_list_user_groups`

**List User Groups.** Lists the user groups (teams) of a Clockify workspace with their member IDs, optionally filtered by name or by project. Use it to find a user group ID. Returns one page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `name` | string | no |  | Name. Optional: only groups whose name contains this text. |
| `projectId` | string | no |  | Project ID. Optional: only groups that are members of this project. Use List Projects to find it. |
| `includeTeamManagers` | boolean | no |  | Include Team Managers. Also return each group team managers. Default false. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `userGroups`: User Groups
- `userGroups[].id`: User Group ID
- `userGroups[].name`: Name
- `userGroups[].workspaceId`: Workspace ID
- `userGroups[].userIds`: User IDs
- `userGroups[].teamManagers`: Team Managers
- `count`: Count (number)

### `clockify_list_user_managers`

**List User Managers.** Lists the team managers of one workspace member, for example to find who approves their timesheets. Returns one page of users. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `managers`: Managers
- `managers[].id`: User ID
- `managers[].name`: Name
- `managers[].email`: Email (email)
- `managers[].status`: Status
- `managers[].profilePicture`: Profile Picture (image)
- `managers[].activeWorkspace`: Active Workspace ID
- `managers[].defaultWorkspace`: Default Workspace ID
- `managers[].settings`: Settings
- `managers[].settings.timeZone`: Time Zone
- `managers[].settings.weekStart`: Week Start
- `managers[].settings.dateFormat`: Date Format
- `managers[].settings.timeFormat`: Time Format
- `managers[].settings.lang`: Language
- `managers[].memberships`: Memberships
- `managers[].customFields`: Custom Fields
- `count`: Count (number)

### `clockify_list_users`

**List Users.** Lists the members of a Clockify workspace, optionally filtered by email, name, status, project, user groups or roles. Use it to find a user ID by email or name. Returns one page; ask for the next page while count equals the page size. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `email` | string | no |  | Email. Optional: only users whose email contains this text. |
| `name` | string | no |  | Name. Optional: only users whose name contains this text. |
| `status` | string | no |  | Status. Optional: only users with this status. One of `"ACTIVE"`, `"PENDING"`, `"DECLINED"`, `"INACTIVE"`, `"ALL"`. |
| `projectId` | string | no |  | Project ID. Optional: only members of this project. Use List Projects to find it. |
| `userGroupIds` | array | no |  | User Group IDs. Optional: only members of these user groups. Use List User Groups to find them. |
| `roles` | array | no |  | Roles. Optional: only users with one of these roles. One of `"OWNER"`, `"WORKSPACE_ADMIN"`, `"TEAM_MANAGER"`, `"PROJECT_MANAGER"`. |
| `includeRoles` | boolean | no |  | Include Roles. Also return each user role. Default false. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `pageSize` | number | no |  | Page Size. Items per page, 1 to 5000. Default 50. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].name`: Name
- `users[].email`: Email (email)
- `users[].status`: Status
- `users[].profilePicture`: Profile Picture (image)
- `users[].activeWorkspace`: Active Workspace ID
- `users[].defaultWorkspace`: Default Workspace ID
- `users[].settings`: Settings
- `users[].settings.timeZone`: Time Zone
- `users[].settings.weekStart`: Week Start
- `users[].settings.dateFormat`: Date Format
- `users[].settings.timeFormat`: Time Format
- `users[].settings.lang`: Language
- `users[].memberships`: Memberships
- `users[].customFields`: Custom Fields
- `count`: Count (number)

### `clockify_list_workspaces`

**List Workspaces.** Lists every Clockify workspace the connected user belongs to, with id, name, rates and settings. Call this first to get the workspace ID that every other Clockify action needs. Optionally keep only workspaces where the user has a given role. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `role` | string | no |  | Role. Optional: only workspaces where the connected user has this role. One of `"OWNER"`, `"WORKSPACE_ADMIN"`, `"TEAM_MANAGER"`, `"PROJECT_MANAGER"`. |

Output fields:

- `workspaces`: Workspaces
- `workspaces[].id`: Workspace ID
- `workspaces[].name`: Name
- `workspaces[].imageUrl`: Image URL (image)
- `workspaces[].featureSubscriptionType`: Plan
- `workspaces[].cakeOrganizationId`: Organization ID
- `workspaces[].hourlyRate`: Billable Rate
- `workspaces[].hourlyRate.amount`: Amount (Cents) (number)
- `workspaces[].hourlyRate.currency`: Currency
- `workspaces[].costRate`: Cost Rate
- `workspaces[].costRate.amount`: Amount (Cents) (number)
- `workspaces[].costRate.currency`: Currency
- `workspaces[].memberships`: Members
- `workspaces[].memberships[].userId`: User ID
- `workspaces[].memberships[].targetId`: Target ID
- `workspaces[].memberships[].membershipType`: Membership Type
- `workspaces[].memberships[].membershipStatus`: Membership Status
- `workspaces[].memberships[].hourlyRate`: Billable Rate
- `workspaces[].memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `workspaces[].memberships[].hourlyRate.currency`: Currency
- `workspaces[].memberships[].costRate`: Cost Rate
- `workspaces[].memberships[].costRate.amount`: Amount (Cents) (number)
- `workspaces[].memberships[].costRate.currency`: Currency
- `workspaces[].currencies`: Currencies
- `workspaces[].subdomain`: Subdomain
- `workspaces[].subdomain.name`: Name
- `workspaces[].subdomain.enabled`: Enabled (boolean)
- `workspaces[].workspaceSettings`: Settings
- `workspaces[].workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaces[].workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaces[].workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaces[].workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaces[].workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaces[].workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaces[].workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaces[].workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaces[].workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaces[].workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaces[].workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaces[].workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaces[].workspaceSettings.kioskEnabled`: Kiosk On (boolean)
- `count`: Count (number)

### `clockify_mark_time_entries_invoiced`

**Mark Time Entries Invoiced.** Marks time entries as invoiced (or back to not invoiced when Invoiced is false), for example after billing them outside Clockify. Needs workspace admin and a Clockify plan with invoicing (Standard or higher). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `timeEntryIds` | array | yes |  | Time Entry IDs. Time entry IDs. Use List Time Entries to find them. |
| `invoiced` | boolean | yes |  | Invoiced. true = invoiced, false = not invoiced. |

Output fields:

- `success`: Success (boolean)
- `invoiced`: Invoiced (boolean)
- `timeEntryIds`: Time Entry IDs

### `clockify_remove_user_from_group`

**Remove User from Group.** Removes one member from a user group (they stay in the workspace) and returns the group. Needs workspace admin. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userGroupId` | string | yes |  | User Group ID. User group ID. Use List User Groups to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |

Output fields:

- `id`: User Group ID
- `name`: Name
- `workspaceId`: Workspace ID
- `userIds`: User IDs
- `teamManagers`: Team Managers

### `clockify_remove_user_role`

**Remove User Role.** Removes a Workspace Admin, Team Manager or Project Manager role from a workspace member, for the same Entity ID it was given on. Removing Workspace Admin takes away their control of the workspace. Needs workspace admin. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `role` | string | yes |  | Role. One of `"WORKSPACE_ADMIN"`, `"TEAM_MANAGER"`, `"PROJECT_MANAGER"`. |
| `entityId` | string | yes |  | Entity ID. What the role applies to. Workspace Admin: the workspace ID. Team Manager: the ID of the user (or user group) to manage. Project Manager: the project ID. |
| `entityIsUserGroup` | boolean | no |  | Entity Is a User Group. Team Manager only: set when Entity ID is a user group ID rather than a user ID. Default false. |

Output fields:

- `removed`: Removed (boolean)
- `userId`: User ID
- `role`: Role
- `entityId`: Entity ID

### `clockify_start_timer`

**Start Timer.** Starts a running timer for the connected user from now, optionally on a project, task and tags. Clockify allows one running timer per user, so any timer already running is stopped first. End it with Stop Timer. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `description` | string | no |  | Description. What the time was spent on. |
| `projectId` | string | no |  | Project ID. Optional project ID. Use List Projects to find it. |
| `taskId` | string | no |  | Task ID. Optional task ID in that project. Use List Tasks to find it. |
| `tagIds` | array | no |  | Tag IDs. Tag IDs to put on the time entry. Use List Tags to find them. |
| `billable` | boolean | no |  | Billable. Default false. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_stop_timer`

**Stop Timer.** Stops the running timer of a user (default: the connected user) at End, or now. Fails if no timer is running. Stopping another user needs workspace admin. Returns the stopped entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | no |  | User ID. User ID. Empty = the connected user. Another user needs workspace admin. |
| `end` | ISO date-time string | no |  | End. ISO 8601 stop time. Empty = now. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_update_client`

**Update Client.** Updates a client name, email, address or note, or archives / unarchives it. Only the fields you set change: the action reads the client and sends the rest back unchanged. Archiving is required before Delete Client. Not safe against a concurrent edit of the same client. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `clientId` | string | yes |  | Client ID. Client ID. Use List Clients to find it. |
| `name` | string | no |  | Name. |
| `email` | string | no |  | Email. |
| `address` | string | no |  | Address. |
| `note` | string | no |  | Note. |
| `archived` | string | no |  | Archived. Archive (Yes) or unarchive (No) the client. Empty = unchanged. One of `"true"`, `"false"`. |
| `archiveProjects` | boolean | no |  | Archive Projects Too. When archiving, also archive the client projects. Default false. |
| `markTasksAsDone` | boolean | no |  | Mark Tasks as Done. When archiving with its projects, also mark their tasks done. Default false. |

Output fields:

- `id`: Client ID
- `name`: Name
- `email`: Email (email)
- `address`: Address
- `note`: Note
- `archived`: Archived (boolean)
- `workspaceId`: Workspace ID
- `currencyId`: Currency ID

### `clockify_update_holiday`

**Update Holiday.** Changes a holiday name, dates, who it applies to or whether it repeats yearly. Only the fields you set change: the action reads the holiday and sends the rest back. User and group lists you set replace the current ones. Needs workspace admin and a Clockify plan with time off (Standard or higher). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `holidayId` | string | yes |  | Holiday ID. Holiday ID. Use List Holidays to find it. |
| `name` | string | no |  | Name. |
| `startDate` | string | no |  | Start Date. First day, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. Last day, YYYY-MM-DD. Same as Start Date for one day. |
| `userIds` | array | no |  | User IDs. Replaces the users it applies to. Use List Users. Empty = unchanged. |
| `userGroupIds` | array | no |  | User Group IDs. Replaces the user groups it applies to. Use List User Groups. Empty = unchanged. |
| `everyone` | string | no |  | Everyone. Applies to all members (Yes) or only the listed ones (No). Empty = unchanged. One of `"true"`, `"false"`. |
| `occursAnnually` | string | no |  | Repeats Yearly. Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: Holiday ID
- `name`: Name
- `workspaceId`: Workspace ID
- `datePeriod`: Date Period
- `datePeriod.startDate`: Start Date (date)
- `datePeriod.endDate`: End Date (date)
- `occursAnnually`: Occurs Annually (boolean)
- `everyoneIncludingNew`: Everyone (boolean)
- `userIds`: User IDs
- `userGroupIds`: User Group IDs

### `clockify_update_member_profile`

**Update Member Profile.** Updates a workspace member's name, week start, daily work capacity or working days. Only the fields you set change. Needs workspace admin (or the member themself). Returns the updated profile. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `name` | string | no |  | Name. |
| `weekStart` | string | no |  | Week Start. One of `"MONDAY"`, `"TUESDAY"`, `"WEDNESDAY"`, `"THURSDAY"`, `"FRIDAY"`, `"SATURDAY"`, `"SUNDAY"`. |
| `workCapacity` | string | no |  | Work Capacity. Daily work capacity as an ISO 8601 duration, for example PT8H. |
| `workingDays` | array | no |  | Working Days. Replaces the member working days. One of `"MONDAY"`, `"TUESDAY"`, `"WEDNESDAY"`, `"THURSDAY"`, `"FRIDAY"`, `"SATURDAY"`, `"SUNDAY"`. |

Output fields:

- `name`: Name
- `email`: Email (email)
- `weekStart`: Week Start
- `workCapacity`: Work Capacity (duration)
- `workingDays`: Working Days
- `imageUrl`: Image URL (image)
- `hasPendingApprovalRequest`: Pending Approval (boolean)
- `userCustomFieldValues`: Custom Field Values

### `clockify_update_project_estimate`

**Update Project Estimate.** Sets a manual time estimate (ISO 8601 duration) and/or budget estimate (in cents) on a project, optionally resetting every week, month or year. Set Disable to turn an estimate off. Returns the updated project. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `timeEstimate` | string | no |  | Time Estimate. Total time estimate as an ISO 8601 duration, for example PT120H. |
| `budgetEstimate` | number | no |  | Budget Estimate. Budget estimate in cents, for example 500000 for 5000.00. |
| `resetOption` | string | no |  | Reset. Optional: restart the estimate every period. One of `"WEEKLY"`, `"MONTHLY"`, `"YEARLY"`. |
| `disableTimeEstimate` | boolean | no |  | Disable Time Estimate. Turn the time estimate off. Default false. |
| `disableBudgetEstimate` | boolean | no |  | Disable Budget Estimate. Turn the budget estimate off. Default false. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_project_memberships`

**Replace Project Members.** Replaces the member list of a project with exactly the given users: anyone left out loses access to the project. To add or remove a few users without touching the rest, use Assign Project Users instead. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userIds` | array | yes |  | User IDs. The full list of user IDs that should be members. Use List Users to find them. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_project_template`

**Update Project Template.** Marks a project as a template (Is Template = true) so Create Project from Template can copy it, or turns that off. Needs a Clockify plan with project templates (Pro or higher). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `isTemplate` | boolean | yes |  | Is Template. true = make it a template, false = a regular project. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_project_user_billable_rate`

**Update Project User Billable Rate.** Sets the billable rate, in cents, of one member on one project, overriding their workspace rate there. Needs workspace admin. Returns the updated project. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_project_user_cost_rate`

**Update Project User Cost Rate.** Sets the cost rate, in cents, of one member on one project, overriding their workspace rate there. Needs workspace admin and a Clockify plan with cost rates (Pro or higher). Returns the updated project. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_project`

**Update Project.** Updates a project name, client, color, note, billable or public flag, or archives / unarchives it. Only the fields you set change: the action reads the project and sends the rest back unchanged. Archiving is required before Delete Project. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `name` | string | no |  | Name. |
| `clientId` | string | no |  | Client ID. Optional client ID. Use List Clients to find it. |
| `color` | string | no |  | Color. Hex color, for example #03A9F4. |
| `note` | string | no |  | Note. |
| `billable` | string | no |  | Billable. Make the project billable (Yes) or not (No). Empty = unchanged. One of `"true"`, `"false"`. |
| `isPublic` | string | no |  | Public. Make the project public (Yes) or members-only (No). Empty = unchanged. One of `"true"`, `"false"`. |
| `archived` | string | no |  | Archived. Archive (Yes) or unarchive (No). Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: Project ID
- `name`: Name
- `workspaceId`: Workspace ID
- `clientId`: Client ID
- `clientName`: Client Name
- `color`: Color
- `note`: Note
- `billable`: Billable (boolean)
- `public`: Public (boolean)
- `archived`: Archived (boolean)
- `template`: Template (boolean)
- `duration`: Tracked Duration (duration)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `timeEstimate`: Time Estimate
- `timeEstimate.estimate`: Estimate
- `timeEstimate.type`: Type
- `timeEstimate.resetOption`: Reset Option
- `timeEstimate.active`: Active (boolean)
- `budgetEstimate`: Budget Estimate
- `budgetEstimate.estimate`: Estimate
- `budgetEstimate.type`: Type
- `budgetEstimate.resetOption`: Reset Option
- `budgetEstimate.active`: Active (boolean)
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency

### `clockify_update_shared_report`

**Update Shared Report.** Changes a shared report name, public flag, fixed period or the users and groups it is visible to. Only the fields you set change: the action reads the report and sends the rest back. Its filters and type cannot be changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `sharedReportId` | string | yes |  | Shared Report ID. Shared report ID. Use List Shared Reports to find it. |
| `name` | string | no |  | Name. |
| `isPublic` | string | no |  | Public. Anyone with the link can view it. Empty = unchanged. One of `"true"`, `"false"`. |
| `fixedDate` | string | no |  | Fixed Period. Viewers cannot change the period. Empty = unchanged. One of `"true"`, `"false"`. |
| `visibleToUsers` | array | no |  | Visible to Users. User IDs that can view it; replaces the list. Empty = unchanged. |
| `visibleToUserGroups` | array | no |  | Visible to User Groups. User group IDs that can view it; replaces the list. Empty = unchanged. |

Output fields:

- `id`: Shared Report ID
- `name`: Name
- `type`: Type
- `workspaceId`: Workspace ID
- `userId`: Author ID
- `isPublic`: Public (boolean)
- `fixedDate`: Fixed Date (boolean)
- `visibleToUsers`: Visible To Users
- `visibleToUserGroups`: Visible To User Groups
- `filter`: Filter
- `filter.dateRangeStart`: From (datetime)
- `filter.dateRangeEnd`: To (datetime)
- `filter.users`: Users
- `filter.users.ids`: IDs
- `filter.users.contains`: Contains
- `filter.users.status`: Status
- `filter.projects`: Projects
- `filter.projects.ids`: IDs
- `filter.projects.contains`: Contains
- `filter.projects.status`: Status
- `filter.exportType`: Export Type
- `filter.timeZone`: Time Zone

### `clockify_update_tag`

**Update Tag.** Renames a tag or archives / unarchives it. Only the fields you set change: the action reads the tag and sends the rest back unchanged. Archiving is required before Delete Tag. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `tagId` | string | yes |  | Tag ID. Tag ID. Use List Tags to find it. |
| `name` | string | no |  | Name. |
| `archived` | string | no |  | Archived. Archive (Yes) or unarchive (No) the tag. Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: Tag ID
- `name`: Name
- `workspaceId`: Workspace ID
- `archived`: Archived (boolean)

### `clockify_update_task_billable_rate`

**Update Task Billable Rate.** Sets the billable rate of one task, in cents, overriding the project and user rates for time on that task. Needs workspace admin. Returns the updated task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Task ID. Use List Tasks to find it. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_update_task_cost_rate`

**Update Task Cost Rate.** Sets the cost rate of one task, in cents, overriding the project and user rates for time on that task. Needs workspace admin and a Clockify plan with cost rates (Pro or higher). Returns the updated task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Task ID. Use List Tasks to find it. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_update_task`

**Update Task.** Updates a task name, status (mark Done or reopen as Active), assignees, user groups, estimate or billable flag. Only the fields you set change: the action reads the task and sends the rest back unchanged. Assignee and group lists you set replace the current ones. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Task ID. Use List Tasks to find it. |
| `name` | string | no |  | Name. |
| `status` | string | no |  | Status. Active or Done. Empty = unchanged. One of `"ACTIVE"`, `"DONE"`. |
| `assigneeIds` | array | no |  | Assignee IDs. Replaces the assignees. Use List Users to find them. Empty = unchanged. |
| `userGroupIds` | array | no |  | User Group IDs. Replaces the assigned user groups. Use List User Groups. Empty = unchanged. |
| `estimate` | string | no |  | Estimate. Time estimate as an ISO 8601 duration, for example PT8H. |
| `billable` | string | no |  | Billable. Billable (Yes) or not (No). Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: Task ID
- `name`: Name
- `projectId`: Project ID
- `status`: Status
- `assigneeIds`: Assignee IDs
- `userGroupIds`: User Group IDs
- `estimate`: Estimate (duration)
- `budgetEstimate`: Budget Estimate (Cents) (number)
- `duration`: Tracked Duration (duration)
- `billable`: Billable (boolean)
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency

### `clockify_update_template`

**Update Template.** Renames a timesheet template (the name is the only field Clockify lets you change). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `templateId` | string | yes |  | Template ID. Timesheet template ID. Use List Templates to find it. |
| `name` | string | yes |  | Name. |

Output fields:

- `id`: Template ID
- `name`: Name
- `userId`: User ID
- `workspaceId`: Workspace ID
- `entries`: Entries
- `projectsAndTasks`: Rows
- `projectsAndTasks[].projectId`: Project ID
- `projectsAndTasks[].taskId`: Task ID

### `clockify_update_time_entry`

**Update Time Entry.** Updates a time entry start, end, description, project, task, tags or billable flag. Only the fields you set change: the action reads the entry and sends the rest back, because Clockify clears any field left out. Locked (approved) entries cannot be changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |
| `start` | ISO date-time string | no |  | Start. New ISO 8601 start. Empty = unchanged. |
| `end` | ISO date-time string | no |  | End. New ISO 8601 end. Empty = unchanged. |
| `description` | string | no |  | Description. What the time was spent on. |
| `projectId` | string | no |  | Project ID. New project ID. Empty = unchanged. |
| `taskId` | string | no |  | Task ID. New task ID. Empty = unchanged. |
| `tagIds` | array | no |  | Tag IDs. Replaces the tags. Empty = unchanged. |
| `billable` | string | no |  | Billable. Billable (Yes) or not (No). Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: Time Entry ID
- `description`: Description
- `userId`: User ID
- `workspaceId`: Workspace ID
- `projectId`: Project ID
- `taskId`: Task ID
- `tagIds`: Tag IDs
- `billable`: Billable (boolean)
- `isLocked`: Locked (boolean)
- `type`: Type
- `timeInterval`: Time Interval
- `timeInterval.start`: Start (datetime)
- `timeInterval.end`: End (datetime)
- `timeInterval.duration`: Duration (duration)
- `timeInterval.zonedStart`: Zoned Start
- `timeInterval.zonedEnd`: Zoned End
- `timeInterval.timeZone`: Time Zone
- `customFieldValues`: Custom Field Values

### `clockify_update_user_billable_rate`

**Update User Billable Rate.** Sets a member's billable (hourly) rate in a workspace, in cents, overriding the workspace default. Needs workspace admin. Returns the updated workspace. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_update_user_cost_rate`

**Update User Cost Rate.** Sets a member's cost (labour) rate in a workspace, in cents. Needs workspace admin and a Clockify plan with cost rates (Pro or higher). Returns the updated workspace. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_update_user_custom_field`

**Update User Custom Field.** Sets the value of a user-level custom field for one workspace member. Needs workspace admin and a Clockify plan with custom fields (Pro or higher). Get the field ID from List Custom Fields. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `customFieldId` | string | yes |  | Custom Field ID. Custom field ID. Use List Custom Fields to find it. |
| `value` | string | yes |  | Value. The new value of the field. |

Output fields:

- `customFieldId`: Custom Field ID
- `customFieldName`: Custom Field Name
- `customFieldType`: Custom Field Type
- `userId`: User ID
- `value`: Value

### `clockify_update_user_group`

**Update User Group.** Renames a user group (the name is its only editable field; members are changed with Add User to Group and Remove User from Group). Needs workspace admin. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userGroupId` | string | yes |  | User Group ID. User group ID. Use List User Groups to find it. |
| `name` | string | yes |  | Name. New name of the group. |

Output fields:

- `id`: User Group ID
- `name`: Name
- `workspaceId`: Workspace ID
- `userIds`: User IDs
- `teamManagers`: Team Managers

### `clockify_update_user_status`

**Update User Status.** Sets a workspace member to ACTIVE or INACTIVE. Inactive users keep their data but cannot track time in the workspace. Needs workspace admin. Returns the updated workspace. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users, or Get Current User for yourself. |
| `status` | string | yes |  | Status. One of `"ACTIVE"`, `"INACTIVE"`. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_update_workspace_billable_rate`

**Update Workspace Billable Rate.** Sets the workspace default billable (hourly) rate, in cents, and its currency. Users, projects and tasks without their own rate inherit it. Needs workspace admin. Returns the updated workspace. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `currency` | string | yes |  | Currency. Currency code, for example USD. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

### `clockify_update_workspace_cost_rate`

**Update Workspace Cost Rate.** Sets the workspace default cost (labour) rate, in cents. Needs workspace admin and a Clockify plan with cost rates (Pro or higher). Returns the updated workspace. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. Workspace ID. Use List Workspaces to find it. |
| `amount` | number | yes |  | Amount. Rate in cents, for example 2500 for 25.00. |
| `since` | ISO date-time string | no |  | Apply Since. Optional ISO 8601 datetime, for example 2026-01-01T00:00:00Z. Time entries from this moment on get the new rate. Empty = only new time entries. |
| `includeApproved` | boolean | no |  | Include Approved Entries. When Apply Since is set, also re-rate time entries that were already approved. Default false. |

Output fields:

- `id`: Workspace ID
- `name`: Name
- `imageUrl`: Image URL (image)
- `featureSubscriptionType`: Plan
- `cakeOrganizationId`: Organization ID
- `hourlyRate`: Billable Rate
- `hourlyRate.amount`: Amount (Cents) (number)
- `hourlyRate.currency`: Currency
- `costRate`: Cost Rate
- `costRate.amount`: Amount (Cents) (number)
- `costRate.currency`: Currency
- `memberships`: Members
- `memberships[].userId`: User ID
- `memberships[].targetId`: Target ID
- `memberships[].membershipType`: Membership Type
- `memberships[].membershipStatus`: Membership Status
- `memberships[].hourlyRate`: Billable Rate
- `memberships[].hourlyRate.amount`: Amount (Cents) (number)
- `memberships[].hourlyRate.currency`: Currency
- `memberships[].costRate`: Cost Rate
- `memberships[].costRate.amount`: Amount (Cents) (number)
- `memberships[].costRate.currency`: Currency
- `currencies`: Currencies
- `subdomain`: Subdomain
- `subdomain.name`: Name
- `subdomain.enabled`: Enabled (boolean)
- `workspaceSettings`: Settings
- `workspaceSettings.timeTrackingMode`: Time Tracking Mode
- `workspaceSettings.activeBillableHours`: Billable Hours On (boolean)
- `workspaceSettings.taskRateEnabled`: Task Rates On (boolean)
- `workspaceSettings.timeApprovalEnabled`: Time Approval On (boolean)
- `workspaceSettings.forceProjects`: Project Required (boolean)
- `workspaceSettings.forceTasks`: Task Required (boolean)
- `workspaceSettings.forceTags`: Tag Required (boolean)
- `workspaceSettings.forceDescription`: Description Required (boolean)
- `workspaceSettings.trackTimeDownToSecond`: Track To The Second (boolean)
- `workspaceSettings.invoicingEnabled`: Invoicing On (boolean)
- `workspaceSettings.expensesEnabled`: Expenses On (boolean)
- `workspaceSettings.schedulingEnabled`: Scheduling On (boolean)
- `workspaceSettings.kioskEnabled`: Kiosk On (boolean)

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
