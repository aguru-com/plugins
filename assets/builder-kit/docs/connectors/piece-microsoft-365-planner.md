# Microsoft 365 Planner

Microsoft 365 Planner is part of the Microsoft 365 suite, offering lightweight task and bucket-based planning for teams. This integration supports creating plans, buckets, tasks, fetching them, deleting them, and custom API calls.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-365-planner'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> If you'd like to use your own custom Azure app instead of the default app, follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application),
> set the **Redirect URI** to {{redirectUrl}} and add the following **Microsoft Graph (Delegated) permissions** under **API permissions**:
> - Group.Read.All
> - Tasks.ReadWrite
> - User.Read
> - User.ReadBasic.All

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |

## Actions

### `createPlan`

**Create Plan.** Creates a new Microsoft 365 Planner plan with the given title, owned by a specified Microsoft 365 group. Use to set up a fresh planning board before adding buckets or tasks. The group must already exist; each call creates a separate plan, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group. Select the Grroup. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The title of the plan. |

Output fields:

- `id`: Plan ID
- `title`: Title
- `owner`: Owner Group ID
- `createdDateTime`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `container`: Container
- `container.containerId`: Container ID
- `container.type`: Container Type
- `container.url`: Container URL (url)
- `['@odata.etag']`: ETag

### `createBucket`

**Create Bucket.** Creates a new bucket (a column/category for grouping tasks) under an existing Planner plan, identified by plan ID. Use to organize tasks within a plan. Each call adds another bucket, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Bucket Name. The name of the bucket to be created. |
| `orderHint` | string | no |  | Order Hint. Hint used to order items of this type in a list. The format is defined as outlined here: https://learn.microsoft.com/en-us/graph/api/resources/planner-order-hint-format?view=graph-rest-1.0. |

Output fields:

- `id`: Bucket ID
- `name`: Name
- `planId`: Plan ID
- `orderHint`: Order Hint
- `['@odata.etag']`: ETag

### `createTask`

**Create Task.** Creates a new task in a Planner plan, optionally placing it in a bucket and setting assignees, due/start dates, priority, and percent complete. Use to add work items to a plan. Each call creates a separate task, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `bucketId` | string | no |  | Bucket. Select the bucket. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The title of the task to be created. |
| `assignments` | array | no |  | Assignments. Select users to assign the task to. If left empty, the task will be unassigned. Values the product loads from the provider, such as ids; write an array of them. |
| `dueDateTime` | ISO date-time string | no |  | Due Date. The due date and time for the task. |
| `percentComplete` | number | no |  | Percent Complete. The completion percentage of the task (0-100) |
| `priority` | number | no |  | Priority. The priority of the task between 0 and 10, with the increasing value being lower priority (0 has the highest priority and 10 has the lowest priority). |
| `startDateTime` | ISO date-time string | no |  | Start Date. The start date and time for the task. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `['@odata.etag']`: ETag

### `deleteBucket`

**Delete Bucket.** Permanently deletes a bucket from a Planner plan by bucket ID. Use to remove a category and stop grouping tasks under it. Destructive and not idempotent; once removed, repeating the call fails because the bucket no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `id` | string | yes |  | Bucket. Select the bucket. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)

### `deleteTask`

**Delete Task.** Permanently deletes a task from a Planner plan by task ID. Use to remove a work item. Destructive and not idempotent; once removed, repeating the call fails because the task no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `id` | string | yes |  | Task. Select the task. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)

### `updatePlan`

**Update Plan.** Updates an existing Planner plan's title, identified by plan ID. Use to rename a plan. Idempotent: setting the same title repeatedly leaves the plan in the same end state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The new title of the plan. |

Output fields:

- `success`: Success (boolean)

### `updateBucket`

**Update Bucket.** Updates an existing bucket's name and/or order hint, identified by bucket ID within a plan. Use to rename or reorder a bucket. Idempotent: applying the same field values repeatedly leaves the bucket in the same end state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `id` | string | yes |  | Bucket. Select the bucket. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. The new name of the bucket. |
| `orderHint` | string | no |  | Order Hint. Hint used to order items of this type in a list. The format is defined as outlined here: https://learn.microsoft.com/en-us/graph/api/resources/planner-order-hint-format?view=graph-rest-1.0. |

Output fields:

- `success`: Success (boolean)

### `updateTask`

**Update Task.** Updates fields on an existing Planner task identified by task ID, such as title, assignees, due/start dates, priority, and percent complete. Use to edit a task; only provided fields are changed. Idempotent: applying the same field values repeatedly leaves the task in the same end state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `id` | string | yes |  | Task. Select the task. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. The new title of the task. |
| `assignments` | array | no |  | Assignments. Select users to assign the task to. If left empty, the task will be unassigned. Values the product loads from the provider, such as ids; write an array of them. |
| `dueDateTime` | ISO date-time string | no |  | Due Date. The due date and time for the task. |
| `percentComplete` | number | no |  | Percent Complete. The completion percentage of the task (0-100) |
| `priority` | number | no |  | Priority. The priority of the task between 0 and 10, with the increasing value being lower priority (0 has the highest priority and 10 has the lowest priority). |
| `startDateTime` | ISO date-time string | no |  | Start Date. The start date and time for the task. |

Output fields:

- `success`: Success (boolean)

### `findAPlan`

**Find a Plan.** Searches across the authenticated user's Planner plans and returns those whose title contains the given text (case-insensitive substring match). Use to resolve a plan name into its plan ID before acting on it. Read-only and idempotent; the title input is required. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. The title of the plan to search for. |

Output fields:

- `[].id`: Plan ID
- `[].title`: Title
- `[].owner`: Owner Group ID
- `[].createdDateTime`: Created At (datetime)
- `[].createdBy`: Created By
- `[].createdBy.user`: User
- `[].createdBy.user.id`: User ID
- `[].createdBy.user.displayName`: Display Name
- `[].createdBy.application`: Application
- `[].createdBy.application.id`: Application ID
- `[].createdBy.application.displayName`: Display Name
- `[].container`: Container
- `[].container.containerId`: Container ID
- `[].container.type`: Container Type
- `[].container.url`: Container URL (url)
- `[].['@odata.etag']`: ETag

### `getABucket`

**Get a Bucket.** Retrieves the details of a single Planner bucket by its bucket ID (within a known plan). Use to inspect a bucket's current name and order hint. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `bucketId` | string | yes |  | Bucket. Select the bucket. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Bucket ID
- `name`: Name
- `planId`: Plan ID
- `orderHint`: Order Hint
- `['@odata.etag']`: ETag

### `findTask`

**Find Task.** Searches the tasks of a given Planner plan and returns those whose title contains the given text (case-insensitive substring match). Use to locate a task ID within a known plan. Read-only and idempotent; both plan ID and title are required. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan. Select the plan. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The title of the task to search for. |

Output fields:

- `[].id`: Task ID
- `[].title`: Title
- `[].planId`: Plan ID
- `[].bucketId`: Bucket ID
- `[].percentComplete`: Percent Complete (number)
- `[].priority`: Priority (number)
- `[].startDateTime`: Start Date (datetime)
- `[].dueDateTime`: Due Date (datetime)
- `[].createdDateTime`: Created At (datetime)
- `[].completedDateTime`: Completed At (datetime)
- `[].hasDescription`: Has Description (boolean)
- `[].previewType`: Preview Type
- `[].referenceCount`: Link Count (number)
- `[].checklistItemCount`: Checklist Item Count (number)
- `[].activeChecklistItemCount`: Open Checklist Item Count (number)
- `[].conversationThreadId`: Conversation Thread ID
- `[].orderHint`: Order Hint
- `[].assigneePriority`: Assignee Priority
- `[].createdBy`: Created By
- `[].createdBy.user`: User
- `[].createdBy.user.id`: User ID
- `[].createdBy.user.displayName`: Display Name
- `[].createdBy.application`: Application
- `[].createdBy.application.id`: Application ID
- `[].createdBy.application.displayName`: Display Name
- `[].completedBy`: Completed By
- `[].completedBy.user`: User
- `[].completedBy.user.id`: User ID
- `[].completedBy.user.displayName`: Display Name
- `[].completedBy.application`: Application
- `[].completedBy.application.id`: Application ID
- `[].completedBy.application.displayName`: Display Name
- `[].assignments`: Assignments (by User ID) (an object whose keys vary)
- `[].assignments.assignedDateTime`: Assigned At (datetime)
- `[].assignments.orderHint`: Order Hint
- `[].assignments.assignedBy`: Assigned By
- `[].assignments.assignedBy.user`: User
- `[].assignments.assignedBy.user.id`: User ID
- `[].assignments.assignedBy.user.displayName`: Display Name
- `[].assignments.assignedBy.application`: Application
- `[].assignments.assignedBy.application.id`: Application ID
- `[].assignments.assignedBy.application.displayName`: Display Name
- `[].appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `[].['@odata.etag']`: ETag

### `microsoft_365_planner_list_plans`

**List Plans.** Lists the Planner plans shared with the signed-in user, or, when Group ID is set, the plans owned by that Microsoft 365 group (from List Groups). Title Contains narrows the result to plans whose title contains the text, case-insensitive. Use it to turn a plan name into the Plan ID other actions need. Without Group ID, Microsoft can leave out plans created recently; set Group ID to be sure a new plan is listed. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | no |  | Group ID. Only list the plans of this Microsoft 365 group (from List Groups). Leave empty for every plan shared with you. |
| `titleContains` | string | no |  | Title Contains. Only return plans whose title contains this text (case-insensitive). |

Output fields:

- `plans`: Plans
- `plans[].id`: Plan ID
- `plans[].title`: Title
- `plans[].owner`: Owner Group ID
- `plans[].createdDateTime`: Created At (datetime)
- `plans[].createdBy`: Created By
- `plans[].createdBy.user`: User
- `plans[].createdBy.user.id`: User ID
- `plans[].createdBy.user.displayName`: Display Name
- `plans[].createdBy.application`: Application
- `plans[].createdBy.application.id`: Application ID
- `plans[].createdBy.application.displayName`: Display Name
- `plans[].container`: Container
- `plans[].container.containerId`: Container ID
- `plans[].container.type`: Container Type
- `plans[].container.url`: Container URL (url)
- `plans[].['@odata.etag']`: ETag
- `count`: Count (number)

### `microsoft_365_planner_get_plan`

**Get Plan.** Gets one Planner plan by its Plan ID (from List Plans): title, owning group, creator and created time. For category labels use Get Plan Details. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |

Output fields:

- `id`: Plan ID
- `title`: Title
- `owner`: Owner Group ID
- `createdDateTime`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `container`: Container
- `container.containerId`: Container ID
- `container.type`: Container Type
- `container.url`: Container URL (url)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_create_plan`

**Create Plan.** Creates a new Planner plan owned by a Microsoft 365 group (Group ID from List Groups). The signed-in user must be a member of the group. Each call creates another plan. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID (GUID) of a Microsoft 365 group. Use List Groups to find it. |
| `title` | string | yes |  | Title. Title of the new plan. |

Output fields:

- `id`: Plan ID
- `title`: Title
- `owner`: Owner Group ID
- `createdDateTime`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `container`: Container
- `container.containerId`: Container ID
- `container.type`: Container Type
- `container.url`: Container URL (url)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_update_plan`

**Update Plan.** Renames a Planner plan (Plan ID from List Plans) and returns the updated plan. Category labels are changed with Update Plan Details. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |
| `title` | string | yes |  | Title. New title of the plan. |

Output fields:

- `id`: Plan ID
- `title`: Title
- `owner`: Owner Group ID
- `createdDateTime`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `container`: Container
- `container.containerId`: Container ID
- `container.type`: Container Type
- `container.url`: Container URL (url)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_delete_plan`

**Delete Plan.** Permanently deletes a Planner plan (Plan ID from List Plans) together with all its buckets and tasks. Cannot be undone; repeating the call fails because the plan no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |

Output fields:

- `success`: Success (boolean)
- `id`: Deleted ID

### `microsoft_365_planner_get_plan_details`

**Get Plan Details.** Gets the details of a Planner plan (Plan ID from List Plans): the names of its label categories (category1 to category25, used by a task’s applied categories) and who it is shared with. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |

Output fields:

- `id`: Plan ID
- `sharedWith`: Shared With (by User or Group ID) (boolean) (an object whose keys vary)
- `categoryDescriptions`: Label Category Names
- `categoryDescriptions.category1`: Category 1
- `categoryDescriptions.category2`: Category 2
- `categoryDescriptions.category3`: Category 3
- `categoryDescriptions.category4`: Category 4
- `categoryDescriptions.category5`: Category 5
- `categoryDescriptions.category6`: Category 6
- `categoryDescriptions.category7`: Category 7
- `categoryDescriptions.category8`: Category 8
- `categoryDescriptions.category9`: Category 9
- `categoryDescriptions.category10`: Category 10
- `categoryDescriptions.category11`: Category 11
- `categoryDescriptions.category12`: Category 12
- `categoryDescriptions.category13`: Category 13
- `categoryDescriptions.category14`: Category 14
- `categoryDescriptions.category15`: Category 15
- `categoryDescriptions.category16`: Category 16
- `categoryDescriptions.category17`: Category 17
- `categoryDescriptions.category18`: Category 18
- `categoryDescriptions.category19`: Category 19
- `categoryDescriptions.category20`: Category 20
- `categoryDescriptions.category21`: Category 21
- `categoryDescriptions.category22`: Category 22
- `categoryDescriptions.category23`: Category 23
- `categoryDescriptions.category24`: Category 24
- `categoryDescriptions.category25`: Category 25
- `['@odata.etag']`: ETag

### `microsoft_365_planner_update_plan_details`

**Update Plan Details.** Sets the names of a Planner plan’s label categories (Plan ID from List Plans) and returns the updated details. Only the categories you pass change; pass null for a category to remove its name. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |
| `categoryLabels` | JSON | yes |  | Category Labels. Object mapping category keys (category1 to category25) to label names, e.g. {"category1": "Urgent", "category2": null}. null removes a label name. |

Output fields:

- `id`: Plan ID
- `sharedWith`: Shared With (by User or Group ID) (boolean) (an object whose keys vary)
- `categoryDescriptions`: Label Category Names
- `categoryDescriptions.category1`: Category 1
- `categoryDescriptions.category2`: Category 2
- `categoryDescriptions.category3`: Category 3
- `categoryDescriptions.category4`: Category 4
- `categoryDescriptions.category5`: Category 5
- `categoryDescriptions.category6`: Category 6
- `categoryDescriptions.category7`: Category 7
- `categoryDescriptions.category8`: Category 8
- `categoryDescriptions.category9`: Category 9
- `categoryDescriptions.category10`: Category 10
- `categoryDescriptions.category11`: Category 11
- `categoryDescriptions.category12`: Category 12
- `categoryDescriptions.category13`: Category 13
- `categoryDescriptions.category14`: Category 14
- `categoryDescriptions.category15`: Category 15
- `categoryDescriptions.category16`: Category 16
- `categoryDescriptions.category17`: Category 17
- `categoryDescriptions.category18`: Category 18
- `categoryDescriptions.category19`: Category 19
- `categoryDescriptions.category20`: Category 20
- `categoryDescriptions.category21`: Category 21
- `categoryDescriptions.category22`: Category 22
- `categoryDescriptions.category23`: Category 23
- `categoryDescriptions.category24`: Category 24
- `categoryDescriptions.category25`: Category 25
- `['@odata.etag']`: ETag

### `microsoft_365_planner_list_buckets`

**List Buckets.** Lists the buckets (columns) of a Planner plan (Plan ID from List Plans), with each bucket’s ID and name. Use it to find the Bucket ID for creating or moving tasks. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |

Output fields:

- `buckets`: Buckets
- `buckets[].id`: Bucket ID
- `buckets[].name`: Name
- `buckets[].planId`: Plan ID
- `buckets[].orderHint`: Order Hint
- `buckets[].['@odata.etag']`: ETag
- `count`: Count (number)

### `microsoft_365_planner_get_bucket`

**Get Bucket.** Gets one Planner bucket by its Bucket ID (from List Buckets): name, plan ID and order hint. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bucketId` | string | yes |  | Bucket ID. Planner bucket ID. Use List Buckets to find it. |

Output fields:

- `id`: Bucket ID
- `name`: Name
- `planId`: Plan ID
- `orderHint`: Order Hint
- `['@odata.etag']`: ETag

### `microsoft_365_planner_create_bucket`

**Create Bucket.** Creates a new bucket (column) in a Planner plan (Plan ID from List Plans). Each call creates another bucket, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |
| `name` | string | yes |  | Name. Name of the new bucket. |
| `orderHint` | string | no |  | Order Hint. Optional Planner order hint that positions the bucket, e.g. " !" to put it first. Leave empty to add it at the end. |

Output fields:

- `id`: Bucket ID
- `name`: Name
- `planId`: Plan ID
- `orderHint`: Order Hint
- `['@odata.etag']`: ETag

### `microsoft_365_planner_update_bucket`

**Update Bucket.** Changes a Planner bucket’s name and/or order hint (Bucket ID from List Buckets) and returns the updated bucket. Only the fields you set change. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bucketId` | string | yes |  | Bucket ID. Planner bucket ID. Use List Buckets to find it. |
| `name` | string | no |  | Name. New name of the bucket. |
| `orderHint` | string | no |  | Order Hint. New Planner order hint, e.g. " !" to move it first. |

Output fields:

- `id`: Bucket ID
- `name`: Name
- `planId`: Plan ID
- `orderHint`: Order Hint
- `['@odata.etag']`: ETag

### `microsoft_365_planner_delete_bucket`

**Delete Bucket.** Permanently deletes a Planner bucket (Bucket ID from List Buckets) and the tasks in it. Cannot be undone; repeating the call fails because the bucket no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bucketId` | string | yes |  | Bucket ID. Planner bucket ID. Use List Buckets to find it. |

Output fields:

- `success`: Success (boolean)
- `id`: Deleted ID

### `microsoft_365_planner_list_plan_tasks`

**List Plan Tasks.** Lists every task in a Planner plan (Plan ID from List Plans), with IDs, bucket, assignees, dates, priority and percent complete. Title Contains narrows the result to tasks whose title contains the text, case-insensitive. For one bucket use List Bucket Tasks; for your own tasks across plans use List My Tasks. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |
| `titleContains` | string | no |  | Title Contains. Only return tasks whose title contains this text (case-insensitive). |

Output fields:

- `tasks`: Tasks
- `tasks[].id`: Task ID
- `tasks[].title`: Title
- `tasks[].planId`: Plan ID
- `tasks[].bucketId`: Bucket ID
- `tasks[].percentComplete`: Percent Complete (number)
- `tasks[].priority`: Priority (number)
- `tasks[].startDateTime`: Start Date (datetime)
- `tasks[].dueDateTime`: Due Date (datetime)
- `tasks[].createdDateTime`: Created At (datetime)
- `tasks[].completedDateTime`: Completed At (datetime)
- `tasks[].hasDescription`: Has Description (boolean)
- `tasks[].previewType`: Preview Type
- `tasks[].referenceCount`: Link Count (number)
- `tasks[].checklistItemCount`: Checklist Item Count (number)
- `tasks[].activeChecklistItemCount`: Open Checklist Item Count (number)
- `tasks[].conversationThreadId`: Conversation Thread ID
- `tasks[].orderHint`: Order Hint
- `tasks[].assigneePriority`: Assignee Priority
- `tasks[].createdBy`: Created By
- `tasks[].createdBy.user`: User
- `tasks[].createdBy.user.id`: User ID
- `tasks[].createdBy.user.displayName`: Display Name
- `tasks[].createdBy.application`: Application
- `tasks[].createdBy.application.id`: Application ID
- `tasks[].createdBy.application.displayName`: Display Name
- `tasks[].completedBy`: Completed By
- `tasks[].completedBy.user`: User
- `tasks[].completedBy.user.id`: User ID
- `tasks[].completedBy.user.displayName`: Display Name
- `tasks[].completedBy.application`: Application
- `tasks[].completedBy.application.id`: Application ID
- `tasks[].completedBy.application.displayName`: Display Name
- `tasks[].assignments`: Assignments (by User ID) (an object whose keys vary)
- `tasks[].assignments.assignedDateTime`: Assigned At (datetime)
- `tasks[].assignments.orderHint`: Order Hint
- `tasks[].assignments.assignedBy`: Assigned By
- `tasks[].assignments.assignedBy.user`: User
- `tasks[].assignments.assignedBy.user.id`: User ID
- `tasks[].assignments.assignedBy.user.displayName`: Display Name
- `tasks[].assignments.assignedBy.application`: Application
- `tasks[].assignments.assignedBy.application.id`: Application ID
- `tasks[].assignments.assignedBy.application.displayName`: Display Name
- `tasks[].appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `tasks[].['@odata.etag']`: ETag
- `count`: Count (number)

### `microsoft_365_planner_list_bucket_tasks`

**List Bucket Tasks.** Lists every task in one Planner bucket (Bucket ID from List Buckets), with IDs, assignees, dates, priority and percent complete. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `bucketId` | string | yes |  | Bucket ID. Planner bucket ID. Use List Buckets to find it. |

Output fields:

- `tasks`: Tasks
- `tasks[].id`: Task ID
- `tasks[].title`: Title
- `tasks[].planId`: Plan ID
- `tasks[].bucketId`: Bucket ID
- `tasks[].percentComplete`: Percent Complete (number)
- `tasks[].priority`: Priority (number)
- `tasks[].startDateTime`: Start Date (datetime)
- `tasks[].dueDateTime`: Due Date (datetime)
- `tasks[].createdDateTime`: Created At (datetime)
- `tasks[].completedDateTime`: Completed At (datetime)
- `tasks[].hasDescription`: Has Description (boolean)
- `tasks[].previewType`: Preview Type
- `tasks[].referenceCount`: Link Count (number)
- `tasks[].checklistItemCount`: Checklist Item Count (number)
- `tasks[].activeChecklistItemCount`: Open Checklist Item Count (number)
- `tasks[].conversationThreadId`: Conversation Thread ID
- `tasks[].orderHint`: Order Hint
- `tasks[].assigneePriority`: Assignee Priority
- `tasks[].createdBy`: Created By
- `tasks[].createdBy.user`: User
- `tasks[].createdBy.user.id`: User ID
- `tasks[].createdBy.user.displayName`: Display Name
- `tasks[].createdBy.application`: Application
- `tasks[].createdBy.application.id`: Application ID
- `tasks[].createdBy.application.displayName`: Display Name
- `tasks[].completedBy`: Completed By
- `tasks[].completedBy.user`: User
- `tasks[].completedBy.user.id`: User ID
- `tasks[].completedBy.user.displayName`: Display Name
- `tasks[].completedBy.application`: Application
- `tasks[].completedBy.application.id`: Application ID
- `tasks[].completedBy.application.displayName`: Display Name
- `tasks[].assignments`: Assignments (by User ID) (an object whose keys vary)
- `tasks[].assignments.assignedDateTime`: Assigned At (datetime)
- `tasks[].assignments.orderHint`: Order Hint
- `tasks[].assignments.assignedBy`: Assigned By
- `tasks[].assignments.assignedBy.user`: User
- `tasks[].assignments.assignedBy.user.id`: User ID
- `tasks[].assignments.assignedBy.user.displayName`: Display Name
- `tasks[].assignments.assignedBy.application`: Application
- `tasks[].assignments.assignedBy.application.id`: Application ID
- `tasks[].assignments.assignedBy.application.displayName`: Display Name
- `tasks[].appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `tasks[].['@odata.etag']`: ETag
- `count`: Count (number)

### `microsoft_365_planner_list_my_tasks`

**List My Tasks.** Lists every Planner task assigned to the signed-in user, across all plans, with each task’s plan ID, bucket ID, dates, priority and percent complete. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `tasks`: Tasks
- `tasks[].id`: Task ID
- `tasks[].title`: Title
- `tasks[].planId`: Plan ID
- `tasks[].bucketId`: Bucket ID
- `tasks[].percentComplete`: Percent Complete (number)
- `tasks[].priority`: Priority (number)
- `tasks[].startDateTime`: Start Date (datetime)
- `tasks[].dueDateTime`: Due Date (datetime)
- `tasks[].createdDateTime`: Created At (datetime)
- `tasks[].completedDateTime`: Completed At (datetime)
- `tasks[].hasDescription`: Has Description (boolean)
- `tasks[].previewType`: Preview Type
- `tasks[].referenceCount`: Link Count (number)
- `tasks[].checklistItemCount`: Checklist Item Count (number)
- `tasks[].activeChecklistItemCount`: Open Checklist Item Count (number)
- `tasks[].conversationThreadId`: Conversation Thread ID
- `tasks[].orderHint`: Order Hint
- `tasks[].assigneePriority`: Assignee Priority
- `tasks[].createdBy`: Created By
- `tasks[].createdBy.user`: User
- `tasks[].createdBy.user.id`: User ID
- `tasks[].createdBy.user.displayName`: Display Name
- `tasks[].createdBy.application`: Application
- `tasks[].createdBy.application.id`: Application ID
- `tasks[].createdBy.application.displayName`: Display Name
- `tasks[].completedBy`: Completed By
- `tasks[].completedBy.user`: User
- `tasks[].completedBy.user.id`: User ID
- `tasks[].completedBy.user.displayName`: Display Name
- `tasks[].completedBy.application`: Application
- `tasks[].completedBy.application.id`: Application ID
- `tasks[].completedBy.application.displayName`: Display Name
- `tasks[].assignments`: Assignments (by User ID) (an object whose keys vary)
- `tasks[].assignments.assignedDateTime`: Assigned At (datetime)
- `tasks[].assignments.orderHint`: Order Hint
- `tasks[].assignments.assignedBy`: Assigned By
- `tasks[].assignments.assignedBy.user`: User
- `tasks[].assignments.assignedBy.user.id`: User ID
- `tasks[].assignments.assignedBy.user.displayName`: Display Name
- `tasks[].assignments.assignedBy.application`: Application
- `tasks[].assignments.assignedBy.application.id`: Application ID
- `tasks[].assignments.assignedBy.application.displayName`: Display Name
- `tasks[].appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `tasks[].['@odata.etag']`: ETag
- `count`: Count (number)

### `microsoft_365_planner_get_task`

**Get Task.** Gets one Planner task by its Task ID: title, plan and bucket IDs, assignees, applied categories, dates, priority and percent complete. For the description, checklist and links use Get Task Details. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_create_task`

**Create Task.** Creates a new task in a Planner plan (Plan ID from List Plans), optionally in a bucket (from List Buckets), assigned to users (from List Group Members), with dates, priority, percent complete and label categories. Each call creates another task. Set the description and checklist afterwards with Update Task Details. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `planId` | string | yes |  | Plan ID. Planner plan ID. Use List Plans to find it. |
| `title` | string | yes |  | Title. Title of the new task. |
| `bucketId` | string | no |  | Bucket ID. Bucket to put the task in (from List Buckets). Leave empty for the plan’s default placement. |
| `assigneeIds` | array | no |  | Assignee IDs. User IDs to assign the task to (from List Group Members or Get Current User). |
| `dueDateTime` | ISO date-time string | no |  | Due Date. Due date and time, ISO 8601 (e.g. 2026-11-01T17:00:00Z). |
| `startDateTime` | ISO date-time string | no |  | Start Date. Start date and time, ISO 8601. |
| `percentComplete` | number | no |  | Percent Complete. Progress from 0 to 100. Planner shows 0 as not started, 1–99 as in progress and 100 as completed. |
| `priority` | number | no |  | Priority. Priority from 0 (highest) to 10 (lowest). Planner shows 1 as urgent, 3 as important, 5 as medium and 9 as low. |
| `categories` | array | no |  | Label Categories. Label categories to apply, e.g. ["category1", "category4"]. Get Plan Details shows each category’s name. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_update_task`

**Update Task.** Changes any of a Planner task’s title, bucket (same plan), assignees (add or remove), dates (set or clear), priority, percent complete and label categories (add or remove), and returns the updated task. Only the fields you set change. For a single change prefer Complete Task, Assign Task or Move Task; for description and checklist use Update Task Details. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |
| `title` | string | no |  | Title. New title. |
| `bucketId` | string | no |  | Bucket ID. Move the task to this bucket of the same plan. |
| `assignUserIds` | array | no |  | Assign User IDs. User IDs to add as assignees (existing assignees stay). From List Group Members or Get Current User. |
| `unassignUserIds` | array | no |  | Unassign User IDs. User IDs to remove from the assignees. |
| `dueDateTime` | ISO date-time string | no |  | Due Date. New due date and time, ISO 8601. |
| `clearDueDate` | boolean | no |  | Clear Due Date. Remove the due date. Cannot be combined with Due Date. |
| `startDateTime` | ISO date-time string | no |  | Start Date. New start date and time, ISO 8601. |
| `clearStartDate` | boolean | no |  | Clear Start Date. Remove the start date. Cannot be combined with Start Date. |
| `percentComplete` | number | no |  | Percent Complete. Progress from 0 to 100; 100 marks the task completed. |
| `priority` | number | no |  | Priority. Priority from 0 (highest) to 10 (lowest). Planner shows 1 as urgent, 3 as important, 5 as medium and 9 as low. |
| `addCategories` | array | no |  | Add Label Categories. Label categories to apply, e.g. ["category1"]. |
| `removeCategories` | array | no |  | Remove Label Categories. Label categories to remove, e.g. ["category2"]. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_complete_task`

**Complete Task.** Marks a Planner task completed (sets percent complete to 100) and returns the updated task. To reopen a task, use Update Task with a lower percent complete. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_assign_task`

**Assign Task.** Adds users (IDs from List Group Members or Get Current User) as assignees of a Planner task and returns the updated task. Existing assignees stay; to remove someone use Update Task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |
| `userIds` | array | yes |  | User IDs. User IDs (GUIDs). Use List Group Members or Get Current User to find them. |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_move_task`

**Move Task.** Moves a Planner task to another bucket of the same plan (Bucket ID from List Buckets) and returns the updated task. Tasks cannot move between plans. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |
| `bucketId` | string | yes |  | Bucket ID. Bucket of the same plan to move the task to (from List Buckets). |

Output fields:

- `id`: Task ID
- `title`: Title
- `planId`: Plan ID
- `bucketId`: Bucket ID
- `percentComplete`: Percent Complete (number)
- `priority`: Priority (number)
- `startDateTime`: Start Date (datetime)
- `dueDateTime`: Due Date (datetime)
- `createdDateTime`: Created At (datetime)
- `completedDateTime`: Completed At (datetime)
- `hasDescription`: Has Description (boolean)
- `previewType`: Preview Type
- `referenceCount`: Link Count (number)
- `checklistItemCount`: Checklist Item Count (number)
- `activeChecklistItemCount`: Open Checklist Item Count (number)
- `conversationThreadId`: Conversation Thread ID
- `orderHint`: Order Hint
- `assigneePriority`: Assignee Priority
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: User ID
- `createdBy.user.displayName`: Display Name
- `createdBy.application`: Application
- `createdBy.application.id`: Application ID
- `createdBy.application.displayName`: Display Name
- `completedBy`: Completed By
- `completedBy.user`: User
- `completedBy.user.id`: User ID
- `completedBy.user.displayName`: Display Name
- `completedBy.application`: Application
- `completedBy.application.id`: Application ID
- `completedBy.application.displayName`: Display Name
- `assignments`: Assignments (by User ID) (an object whose keys vary)
- `assignments.assignedDateTime`: Assigned At (datetime)
- `assignments.orderHint`: Order Hint
- `assignments.assignedBy`: Assigned By
- `assignments.assignedBy.user`: User
- `assignments.assignedBy.user.id`: User ID
- `assignments.assignedBy.user.displayName`: Display Name
- `assignments.assignedBy.application`: Application
- `assignments.assignedBy.application.id`: Application ID
- `assignments.assignedBy.application.displayName`: Display Name
- `appliedCategories`: Applied Label Categories (boolean) (an object whose keys vary)
- `['@odata.etag']`: ETag

### `microsoft_365_planner_delete_task`

**Delete Task.** Permanently deletes a Planner task. Cannot be undone; repeating the call fails because the task no longer exists. To close a task instead, use Complete Task. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |

Output fields:

- `success`: Success (boolean)
- `id`: Deleted ID

### `microsoft_365_planner_get_task_details`

**Get Task Details.** Gets the details of a Planner task: its description, checklist items (keyed by item ID, with title and checked state) and attached links. The checklist item IDs are what Update Task Details needs to check, uncheck or remove items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |

Output fields:

- `id`: Task ID
- `description`: Description
- `previewType`: Preview Type
- `checklist`: Checklist (by Item ID) (an object whose keys vary)
- `checklist.title`: Title
- `checklist.isChecked`: Is Checked (boolean)
- `checklist.orderHint`: Order Hint
- `checklist.lastModifiedDateTime`: Last Modified At (datetime)
- `checklist.lastModifiedBy`: Last Modified By
- `checklist.lastModifiedBy.user`: User
- `checklist.lastModifiedBy.user.id`: User ID
- `checklist.lastModifiedBy.user.displayName`: Display Name
- `references`: Links (by Encoded URL) (an object whose keys vary)
- `references.alias`: Name
- `references.type`: Type
- `references.previewPriority`: Preview Priority
- `references.lastModifiedDateTime`: Last Modified At (datetime)
- `references.lastModifiedBy`: Last Modified By
- `references.lastModifiedBy.user`: User
- `references.lastModifiedBy.user.id`: User ID
- `references.lastModifiedBy.user.displayName`: Display Name
- `['@odata.etag']`: ETag

### `microsoft_365_planner_update_task_details`

**Update Task Details.** Sets a Planner task’s description, adds checklist items, checks, unchecks or removes existing ones (item IDs from Get Task Details), and adds or removes links. Returns the updated details. Only what you set changes. Each call with Add Checklist Items adds new items, even with the same titles. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Planner task ID. Use List Plan Tasks, List Bucket Tasks or List My Tasks to find it. |
| `description` | string | no |  | Description. New description (replaces the current one). |
| `addChecklistItems` | array | no |  | Add Checklist Items. Titles of checklist items to add, unchecked. |
| `checkChecklistItemIds` | array | no |  | Check Checklist Item IDs. Checklist item IDs (from Get Task Details) to mark done. |
| `uncheckChecklistItemIds` | array | no |  | Uncheck Checklist Item IDs. Checklist item IDs to mark not done. |
| `removeChecklistItemIds` | array | no |  | Remove Checklist Item IDs. Checklist item IDs to delete. |
| `addLinks` | array | no |  | Add Links. Links to attach to the task. Each item: { `url`, `alias`? }. |
| `removeLinkUrls` | array | no |  | Remove Link URLs. URLs of attached links to remove, exactly as attached. |

Output fields:

- `id`: Task ID
- `description`: Description
- `previewType`: Preview Type
- `checklist`: Checklist (by Item ID) (an object whose keys vary)
- `checklist.title`: Title
- `checklist.isChecked`: Is Checked (boolean)
- `checklist.orderHint`: Order Hint
- `checklist.lastModifiedDateTime`: Last Modified At (datetime)
- `checklist.lastModifiedBy`: Last Modified By
- `checklist.lastModifiedBy.user`: User
- `checklist.lastModifiedBy.user.id`: User ID
- `checklist.lastModifiedBy.user.displayName`: Display Name
- `references`: Links (by Encoded URL) (an object whose keys vary)
- `references.alias`: Name
- `references.type`: Type
- `references.previewPriority`: Preview Priority
- `references.lastModifiedDateTime`: Last Modified At (datetime)
- `references.lastModifiedBy`: Last Modified By
- `references.lastModifiedBy.user`: User
- `references.lastModifiedBy.user.id`: User ID
- `references.lastModifiedBy.user.displayName`: Display Name
- `['@odata.etag']`: ETag

### `microsoft_365_planner_get_current_user`

**Get Current User.** Gets the signed-in Microsoft 365 user: ID, name, email and user principal name. Use the ID to assign tasks to yourself. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `displayName`: Display Name
- `mail`: Email (email)
- `userPrincipalName`: User Principal Name (email)
- `jobTitle`: Job Title
- `givenName`: First Name
- `surname`: Last Name
- `businessPhones`: Business Phones
- `mobilePhone`: Mobile Phone
- `officeLocation`: Office Location
- `preferredLanguage`: Preferred Language

### `microsoft_365_planner_list_groups`

**List Groups.** Lists Microsoft 365 groups in the organization (only these can own Planner plans), with ID, name, email and visibility, one page at a time. Pass Next Cursor from the previous page to continue. Use a group ID with Create Plan, List Plans or List Group Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Groups per page, 1 to 999. Defaults to 100. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous page. Leave empty for the first page. |

Output fields:

- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].displayName`: Display Name
- `groups[].description`: Description
- `groups[].mail`: Email (email)
- `groups[].visibility`: Visibility
- `groups[].createdDateTime`: Created At (datetime)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `microsoft_365_planner_list_group_members`

**List Group Members.** Lists the users in a Microsoft 365 group (Group ID from List Groups or from a plan’s owner), one page at a time: the people tasks in that group’s plans can be assigned to. Non-user members such as devices and nested groups are left out, so a page can hold fewer than Limit users. Pass Next Cursor to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID (GUID) of a Microsoft 365 group. Use List Groups to find it. |
| `limit` | number | no |  | Limit. Members per page, 1 to 999. Defaults to 100. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous page. Leave empty for the first page. |

Output fields:

- `users`: Members
- `users[].id`: User ID
- `users[].displayName`: Display Name
- `users[].mail`: Email (email)
- `users[].userPrincipalName`: User Principal Name (email)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `microsoft_365_planner_list_users`

**List Users.** Lists the users in the signed-in user’s Microsoft 365 organization, one page at a time, or finds them by the start of their name or email with Starts With. Use it to turn a person’s name or email into the User ID that Create Task, Assign Task and Update Task need. A task can only be assigned to a member of the plan’s group; List Group Members lists those. Pass Next Cursor to continue. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startsWith` | string | no |  | Starts With. Only return users whose display name, email or user principal name starts with this text (case-insensitive), e.g. "ada" or "ada@contoso.com". |
| `limit` | number | no |  | Limit. Users per page, 1 to 999. Defaults to 100. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous page. Leave empty for the first page. |

Output fields:

- `users`: Members
- `users[].id`: User ID
- `users[].displayName`: Display Name
- `users[].mail`: Email (email)
- `users[].userPrincipalName`: User Principal Name (email)
- `count`: Count (number)
- `nextCursor`: Next Cursor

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
