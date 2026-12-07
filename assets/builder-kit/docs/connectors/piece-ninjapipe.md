# NinjaPipe

NinjaPipe CRM integration with contacts, companies, deals, tasks (under projects), pipelines and pipeline items, products, budgets, projects, orders, lists, and Databin webhook delivery.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-ninjapipe'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: NinjaPipe API Connection

> Connect to your NinjaPipe workspace.
>
> 1. Log in to NinjaPipe and open **Workspace Settings > NinjaPipe API**.
> 2. Create an **API key** (starts with `np_`). Pick **write** permission if your flows create, update or delete records.
> 3. Enter your workspace **API Base URL**. The default is `https://www.ninjapipe.app/api`.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes | `"https://www.ninjapipe.app/api"` | API Base URL. Your workspace API base URL (e.g. https://www.ninjapipe.app/api). |
| `api_key` | string | yes |  | API Key. Your workspace API key from NinjaPipe Settings > API. |

## Actions

### `add_contact_note`

**Add Note to Contact.** Add a note to a NinjaPipe contact's activity timeline. Not idempotent: each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `content` | string | no |  | Content. |
| `date` | ISO date-time string | no |  | Date. When the note happened. Defaults to now. |

Output fields:

- `id`: Activity ID
- `contact_id`: Contact ID
- `type`: Type
- `title`: Title
- `date`: Date (datetime)
- `data`: Details (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `add_to_list`

**Add to List.** Add one member to a NinjaPipe CRM list by list ID: give exactly one of contactId or companyId, matching the list type. Safe to retry: adding a member already on the list returns already_in_list: true. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list UUID (open the list in NinjaPipe and copy it from the URL). |
| `contactId` | string | no |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `list_id`: List ID
- `list_member_id`: List Member ID
- `member_type`: Member Type
- `member_id`: Member ID
- `added_at`: Added At (datetime)
- `already_in_list`: Already In List (boolean)

### `create_budget_expense`

**Create Budget Expense.** Record one expense (description, amount, optional category and date) against a NinjaPipe budget by budget ID; the budget spent and remaining amounts update. Not idempotent: each call adds another expense. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget. Select a budget. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | yes |  | Description. |
| `amount` | number | yes |  | Amount. |
| `category` | string | no |  | Category. |
| `date` | ISO date-time string | no |  | Date. Date (YYYY-MM-DD). Defaults to today. |

Output fields:

- `id`: Expense ID
- `budget_id`: Budget ID
- `description`: Description
- `amount`: Amount (number)
- `category`: Category
- `date`: Date (date)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_budget`

**Create Budget.** Create a NinjaPipe budget. Required: name, allocated, category, period, and a start_date (end date derived from the period) or an end_date. Not idempotent: each call creates another budget. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `allocated` | number | yes |  | Allocated Amount. |
| `description` | string | no |  | Description. |
| `category` | string | yes |  | Category. Category. One of `"Marketing"`, `"Sales"`, `"Product"`, `"Operations"`. |
| `period` | string | yes |  | Period. Budget cycle. NinjaPipe derives the end date from the start date and period. One of `"Monthly"`, `"Quarterly"`, `"Yearly"`. |
| `currency` | string | no |  | Currency. |
| `status` | string | no |  | Status. Status. One of `"Active"`, `"Inactive"`, `"Completed"`. |
| `startDate` | ISO date-time string | no |  | Start Date. Date (YYYY-MM-DD). |
| `endDate` | ISO date-time string | no |  | End Date. Date (YYYY-MM-DD). |

Output fields:

- `id`: Budget ID
- `name`: Name
- `description`: Description
- `category`: Category
- `period`: Period
- `allocated_amount`: Allocated Amount (number)
- `spent_amount`: Spent Amount (number)
- `remaining_amount`: Remaining Amount (number)
- `currency`: Currency
- `status`: Status
- `start_date`: Start Date (date)
- `end_date`: End Date (date)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_company`

**Create Company.** Create a NinjaPipe company. Required: name. Not idempotent: each call creates another company. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. |
| `website` | string | no |  | Website. |
| `industry` | string | no |  | Industry. |
| `status` | string | no |  | Status. |
| `owner` | string | no |  | Owner. Workspace member who owns the company (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key (the key shown in NinjaPipe settings). |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_contact`

**Create Contact.** Create a NinjaPipe contact. When the email already exists, the If Contact Exists mode decides: fail, skip, return the existing contact, or update it. The default (fail) is not safe to retry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | yes |  | Email. Email address of the contact. NinjaPipe allows one contact per email. |
| `phone` | string | no |  | Phone. |
| `status` | string | no |  | Status. Contact status, e.g. Active or Lead. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Workspace member who owns the contact (owner_id). Defaults to the API key owner. A value the product loads from the provider, such as an id; write the value itself. |
| `assignedTo` | string | no |  | Assigned To. Workspace member shown as "Assign to" in NinjaPipe (assigned_to). A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key (the key shown in NinjaPipe settings). |
| `ifContactExists` | string | no | `"error"` | If Contact Exists. What to do when a contact with this email already exists. One of `"error"`, `"skip"`, `"getExisting"`, `"updateExisting"`. |

Output fields:

- `action`: Action (created, updated, existing or skipped)
- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_deal`

**Create Deal.** Create a NinjaPipe deal. Required: name. Not idempotent: each call creates another deal. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `value` | number | no |  | Value. Deal value as a number. |
| `status` | string | no |  | Status. Status. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `owner` | string | no |  | Owner. Workspace member who owns the deal (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | no |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key (the key shown in NinjaPipe settings). |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_order`

**Create Order.** Create a NinjaPipe order. Required: customer_name. Not idempotent: each call creates another order. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerName` | string | yes |  | Customer Name. |
| `customerEmail` | string | no |  | Customer Email. |
| `customerCompany` | string | no |  | Customer Company. |
| `contactId` | string | no |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `orderNumber` | string | no |  | Order Number. |
| `totalAmount` | number | no |  | Total Amount. |
| `status` | string | no |  | Status. Status. One of `"Processing"`, `"Shipped"`, `"Delivered"`, `"Cancelled"`. |
| `paymentStatus` | string | no |  | Payment Status. Payment Status. One of `"Pending"`, `"Paid"`, `"Refunded"`, `"Failed"`. |
| `orderDate` | ISO date-time string | no |  | Order Date. Date (YYYY-MM-DD). |
| `deliveryDate` | ISO date-time string | no |  | Delivery Date. Date (YYYY-MM-DD). |
| `priority` | string | no |  | Priority. Priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `trackingNumber` | string | no |  | Tracking Number. |
| `notes` | string | no |  | Notes. |

Output fields:

- `id`: Order ID
- `order_number`: Order Number
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_company`: Customer Company
- `contact_id`: Contact ID
- `total_amount`: Total Amount (number)
- `status`: Status
- `payment_status`: Payment Status
- `order_date`: Order Date (date)
- `delivery_date`: Delivery Date (date)
- `priority`: Priority
- `tracking_number`: Tracking Number
- `notes`: Notes
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_pipeline_item`

**Create Pipeline Item.** Create an item (card) in a NinjaPipe pipeline stage. Not idempotent: each call adds another card. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineId` | string | yes |  | Pipeline. Select a pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `stageId` | string | yes |  | Stage. Stage (column) of the selected pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `description` | string | no |  | Description. |
| `value` | number | no |  | Value. |
| `priority` | string | no |  | Priority. Item priority. One of `"low"`, `"medium"`, `"high"`. |
| `assignedTo` | string | no |  | Assigned To. Workspace member responsible for the item. A value the product loads from the provider, such as an id; write the value itself. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. |
| `company` | string | no |  | Company. Company name shown on the card. |
| `tags` | array | no |  | Tags. |

Output fields:

- `id`: Item ID
- `title`: Title
- `subtitle`: Subtitle
- `description`: Description
- `stage_id`: Stage ID
- `item_type`: Item Type
- `priority`: Priority
- `value`: Value (number)
- `assigned_to`: Assigned To (Member ID)
- `due_date`: Due Date (date)
- `email`: Email (email)
- `phone`: Phone
- `company`: Company
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_pipeline`

**Create Pipeline.** Create a NinjaPipe pipeline of type deals, contacts or general with an ordered list of stages (each needs a name; id and hex color are optional and generated when missing). Not idempotent: each call creates another pipeline. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `pipelineType` | string | yes | `"general"` | Pipeline Type. What this pipeline tracks. One of `"contacts"`, `"deals"`, `"general"`. |
| `stages` | array | yes |  | Stages. Stages in board order. Add at least one. Each item: { `name`, `id`?, `color`? }. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. e.g. Active. |

Output fields:

- `id`: Pipeline ID
- `name`: Name
- `description`: Description
- `pipeline_type`: Pipeline Type
- `stages`: Stages
- `stages[].id`: Stage ID
- `stages[].name`: Name
- `stages[].color`: Color
- `slug`: Slug
- `archived`: Archived (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_product`

**Create Product.** Create a NinjaPipe product. Required: name. Not idempotent: each call creates another product. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `sku` | string | no |  | SKU. |
| `price` | number | no |  | Price. |
| `cost` | number | no |  | Cost. |
| `description` | string | no |  | Description. |
| `currency` | string | no |  | Currency. ISO currency code, e.g. EUR. |
| `status` | string | no |  | Status. |
| `category` | string | no |  | Category. |

Output fields:

- `id`: Product ID
- `name`: Name
- `description`: Description
- `sku`: SKU
- `price`: Price (number)
- `cost`: Cost (number)
- `currency`: Currency
- `status`: Status
- `category`: Category
- `product_type`: Product Type
- `image_url`: Image URL (url)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_project`

**Create Project.** Create a NinjaPipe project. Required: name. Not idempotent: each call creates another project. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. Status. One of `"Planning"`, `"In Progress"`, `"Completed"`, `"On Hold"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `team` | array | no |  | Team Member IDs. |
| `tags` | array | no |  | Tags. |

Output fields:

- `id`: Project ID
- `name`: Name
- `description`: Description
- `status`: Status
- `priority`: Priority
- `progress`: Progress (number)
- `total_tasks`: Total Tasks (number)
- `completed_tasks`: Completed Tasks (number)
- `due_date`: Due Date (date)
- `team`: Team
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `create_task`

**Create Task.** Create a task in a NinjaPipe project. Not idempotent: each call creates another task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. Task status. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Task priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `assigneeId` | string | no |  | Assignee. Workspace member the task is assigned to. A value the product loads from the provider, such as an id; write the value itself. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `parentId` | string | no |  | Parent Task ID. Make this a subtask of another task in the same project. |
| `estimatedHours` | number | no |  | Estimated Hours. |
| `tags` | array | no |  | Tags. |

Output fields:

- `id`: Task ID
- `project_id`: Project ID
- `title`: Title
- `description`: Description
- `status`: Status
- `priority`: Priority
- `assignee_id`: Assignee ID
- `due_date`: Due Date (date)
- `parent_id`: Parent Task ID
- `estimated_hours`: Estimated Hours (number)
- `level`: Level (number)
- `has_children`: Has Subtasks (boolean)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `delete_budget`

**Delete Budget.** Permanently delete one NinjaPipe budget by ID (budgetId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the budget is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget. Select a budget. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_company`

**Delete Company.** Permanently delete one NinjaPipe company by ID (companyId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the company is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_contact`

**Delete Contact.** Permanently delete one NinjaPipe contact by ID (contactId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the contact is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_deal`

**Delete Deal.** Permanently delete one NinjaPipe deal by ID (dealId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the deal is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealId` | string | yes |  | Deal. Select a deal, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_order`

**Delete Order.** Permanently delete one NinjaPipe order by ID (orderId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the order is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orderId` | string | yes |  | Order. Select an order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_pipeline`

**Delete Pipeline.** Permanently delete one NinjaPipe pipeline by ID (pipelineId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the pipeline is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineId` | string | yes |  | Pipeline. Select a pipeline. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_product`

**Delete Product.** Permanently delete one NinjaPipe product by ID (productId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the product is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productId` | string | yes |  | Product. Select a product. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_project`

**Delete Project.** Permanently delete one NinjaPipe project by ID (projectId; get it from a list or search step). Cannot be undone. A second call fails with 404 because the project is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `delete_task`

**Delete Task.** Permanently delete one task by project ID and task ID. Cannot be undone. A second call fails with 404 because the task is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task. Select a task. Pick the project first. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Deleted ID
- `name`: Name
- `message`: Message

### `get_budget`

**Get Budget.** Fetch a single NinjaPipe budget by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget. Select a budget. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Budget ID
- `name`: Name
- `description`: Description
- `category`: Category
- `period`: Period
- `allocated_amount`: Allocated Amount (number)
- `spent_amount`: Spent Amount (number)
- `remaining_amount`: Remaining Amount (number)
- `currency`: Currency
- `status`: Status
- `start_date`: Start Date (date)
- `end_date`: End Date (date)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_company`

**Get Company.** Fetch a single NinjaPipe company by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_contact`

**Get Contact.** Fetch a single NinjaPipe contact by ID, including its custom fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_deal`

**Get Deal.** Fetch a single NinjaPipe deal by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealId` | string | yes |  | Deal. Select a deal, or type to search. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_order`

**Get Order.** Fetch a single NinjaPipe order by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orderId` | string | yes |  | Order. Select an order. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Order ID
- `order_number`: Order Number
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_company`: Customer Company
- `contact_id`: Contact ID
- `total_amount`: Total Amount (number)
- `status`: Status
- `payment_status`: Payment Status
- `order_date`: Order Date (date)
- `delivery_date`: Delivery Date (date)
- `priority`: Priority
- `tracking_number`: Tracking Number
- `notes`: Notes
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_pipeline`

**Get Pipeline.** Fetch a single NinjaPipe pipeline by ID including its stages (stage IDs are used by pipeline items). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineId` | string | yes |  | Pipeline. Select a pipeline. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Pipeline ID
- `name`: Name
- `description`: Description
- `pipeline_type`: Pipeline Type
- `stages`: Stages
- `stages[].id`: Stage ID
- `stages[].name`: Name
- `stages[].color`: Color
- `slug`: Slug
- `archived`: Archived (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_product`

**Get Product.** Fetch a single NinjaPipe product by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productId` | string | yes |  | Product. Select a product. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Product ID
- `name`: Name
- `description`: Description
- `sku`: SKU
- `price`: Price (number)
- `cost`: Cost (number)
- `currency`: Currency
- `status`: Status
- `category`: Category
- `product_type`: Product Type
- `image_url`: Image URL (url)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_project`

**Get Project.** Fetch a single NinjaPipe project by ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Project ID
- `name`: Name
- `description`: Description
- `status`: Status
- `priority`: Priority
- `progress`: Progress (number)
- `total_tasks`: Total Tasks (number)
- `completed_tasks`: Completed Tasks (number)
- `due_date`: Due Date (date)
- `team`: Team
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `get_task`

**Get Task.** Fetch a single task by project ID and task ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task. Select a task. Pick the project first. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Task ID
- `project_id`: Project ID
- `title`: Title
- `description`: Description
- `status`: Status
- `priority`: Priority
- `assignee_id`: Assignee ID
- `due_date`: Due Date (date)
- `parent_id`: Parent Task ID
- `estimated_hours`: Estimated Hours (number)
- `level`: Level (number)
- `has_children`: Has Subtasks (boolean)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `list_budgets`

**List Budgets.** List NinjaPipe budgets with allocated, spent and remaining amounts, filtered by search text or status. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only budgets with this status. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Budget ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].period`: Period
- `items[].allocated_amount`: Allocated Amount (number)
- `items[].spent_amount`: Spent Amount (number)
- `items[].remaining_amount`: Remaining Amount (number)
- `items[].currency`: Currency
- `items[].status`: Status
- `items[].start_date`: Start Date (date)
- `items[].end_date`: End Date (date)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_companies`

**List Companies.** List NinjaPipe companies, filtered by search text, status or owner. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only companies with this status. |
| `ownerFilter` | string | no |  | Owner. Only companies owned by this member (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Company ID
- `items[].name`: Name
- `items[].email`: Email (email)
- `items[].phone`: Phone
- `items[].website`: Website
- `items[].industry`: Industry
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].is_archived`: Archived (boolean)
- `items[].slug`: Slug
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_contacts`

**List Contacts.** List NinjaPipe contacts one page at a time, or every page with Return All (capped at 5,000), filtered by search text, status, owner or assignee. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only contacts with this status. |
| `ownerFilter` | string | no |  | Owner. Only contacts owned by this member (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `assignedTo` | string | no |  | Assigned To. Only contacts assigned to this member (assigned_to). A value the product loads from the provider, such as an id; write the value itself. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"first_name"`, `"last_name"`, `"email"`, `"status"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Contact ID
- `items[].first_name`: First Name
- `items[].last_name`: Last Name
- `items[].email`: Email (email)
- `items[].phone`: Phone
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].assigned_to`: Assigned To (Member ID)
- `items[].company_id`: Company ID
- `items[].slug`: Slug
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_deals`

**List Deals.** List NinjaPipe deals, filtered by search text, status or owner. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only deals with this status. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `ownerFilter` | string | no |  | Owner. Only deals owned by this member (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`, `"value"`, `"status"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Deal ID
- `items[].name`: Name
- `items[].value`: Value (number)
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].contact_id`: Contact ID
- `items[].company_id`: Company ID
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_orders`

**List Orders.** List NinjaPipe orders, filtered by search text or status. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only orders with this status. One of `"Processing"`, `"Shipped"`, `"Delivered"`, `"Cancelled"`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"order_date"`, `"total_amount"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Order ID
- `items[].order_number`: Order Number
- `items[].customer_name`: Customer Name
- `items[].customer_email`: Customer Email (email)
- `items[].customer_company`: Customer Company
- `items[].contact_id`: Contact ID
- `items[].total_amount`: Total Amount (number)
- `items[].status`: Status
- `items[].payment_status`: Payment Status
- `items[].order_date`: Order Date (date)
- `items[].delivery_date`: Delivery Date (date)
- `items[].priority`: Priority
- `items[].tracking_number`: Tracking Number
- `items[].notes`: Notes
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_pipelines`

**List Pipelines.** List NinjaPipe pipelines with their stages. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Pipeline ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].pipeline_type`: Pipeline Type
- `items[].stages`: Stages
- `items[].stages[].id`: Stage ID
- `items[].stages[].name`: Name
- `items[].stages[].color`: Color
- `items[].slug`: Slug
- `items[].archived`: Archived (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_products`

**List Products.** List NinjaPipe products (catalog items with SKU and price), filtered by search text or status. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only products with this status. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`, `"price"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Product ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].sku`: SKU
- `items[].price`: Price (number)
- `items[].cost`: Cost (number)
- `items[].currency`: Currency
- `items[].status`: Status
- `items[].category`: Category
- `items[].product_type`: Product Type
- `items[].image_url`: Image URL (url)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_projects`

**List Projects.** List NinjaPipe projects, filtered by search text or status. Returns one page (limit 1-100, use nextPage to continue) or every page with Return All (capped at 5,000; hasMore tells when the cap cut it short). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to search for. |
| `statusFilter` | string | no |  | Status. Only projects with this status, e.g. Planning or In Progress. |
| `sortBy` | string | no |  | Sort By. Field to sort by. Default: created_at. One of `"created_at"`, `"updated_at"`, `"name"`, `"due_date"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |
| `limit` | number | no | `20` | Limit. Records per page (1-100). Ignored when Return All is on. |
| `page` | number | no | `1` | Page. Page number to fetch (starts at 1). Ignored when Return All is on. |
| `returnAll` | boolean | no | `false` | Return All. Follow every page (up to 5,000 records). Has More is true when the cap cut the list short. |

Output fields:

- `items`: Items
- `items[].id`: Project ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].status`: Status
- `items[].priority`: Priority
- `items[].progress`: Progress (number)
- `items[].total_tasks`: Total Tasks (number)
- `items[].completed_tasks`: Completed Tasks (number)
- `items[].due_date`: Due Date (date)
- `items[].team`: Team
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `list_tasks`

**List Tasks.** List all tasks of a NinjaPipe project, with optional status, priority, parent and root-only filters. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `statusFilter` | string | no |  | Status. Only tasks with this status. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priorityFilter` | string | no |  | Priority. Only tasks with this priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `parentId` | string | no |  | Parent Task ID. Only subtasks of this task. |
| `rootOnly` | boolean | no | `false` | Root Tasks Only. Only top-level tasks (no subtasks). Ignored when Parent Task ID is set. |
| `sortBy` | string | no |  | Sort By. Default: created_at. One of `"created_at"`, `"updated_at"`, `"due_date"`, `"title"`, `"priority"`, `"order_index"`. |
| `sortOrder` | string | no |  | Sort Order. Default: desc. One of `"desc"`, `"asc"`. |

Output fields:

- `items`: Tasks
- `items[].id`: Task ID
- `items[].project_id`: Project ID
- `items[].title`: Title
- `items[].description`: Description
- `items[].status`: Status
- `items[].priority`: Priority
- `items[].assignee_id`: Assignee ID
- `items[].due_date`: Due Date (date)
- `items[].parent_id`: Parent Task ID
- `items[].estimated_hours`: Estimated Hours (number)
- `items[].level`: Level (number)
- `items[].has_children`: Has Subtasks (boolean)
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)

### `send_to_databin`

**Send to Databin.** Post a JSON object to a NinjaPipe Databin webhook URL. The URL must be https, contain /api/webhooks/, and use the same host as the connection (a www. prefix may differ); anything else is refused. Each call is a new delivery, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `webhookUrl` | string | yes |  | Databin Webhook URL. The full HTTPS webhook URL from your Databin. Must point to your connected NinjaPipe host and contain /api/webhooks/. |
| `payload` | JSON | yes |  | Payload. JSON object to send. |

Output fields:

- `status`: HTTP Status (number)
- `response`: Response

### `toggle_client_portal`

**Toggle Client Portal.** Turn client portal access on (enable: true) or off (enable: false) for a NinjaPipe contact by contact ID. Disabling revokes the login. Enabling sets a fresh auto-generated password every time and returns it as generated_password, so a repeated enable rotates the password. Not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `enable` | boolean | yes | `true` | Enable Client Portal. On to enable, off to disable. |
| `email` | string | no |  | Portal Email. Used only when enabling. Defaults to the contact's email. |

Output fields:

- `enabled`: Portal Enabled (boolean)
- `is_enabled`: Enabled In NinjaPipe (boolean)
- `id`: Portal Account ID
- `contact_id`: Contact ID
- `email`: Portal Email (email)
- `generated_password`: Generated Password
- `message`: Message
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_budget`

**Update Budget.** Update a NinjaPipe budget by ID. Only filled fields change and Clear Fields empties fields. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget. Select a budget. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `allocated` | number | no |  | Allocated Amount. |
| `description` | string | no |  | Description. |
| `category` | string | no |  | Category. Category. One of `"Marketing"`, `"Sales"`, `"Product"`, `"Operations"`. |
| `period` | string | no |  | Period. Budget cycle. NinjaPipe derives the end date from the start date and period. One of `"Monthly"`, `"Quarterly"`, `"Yearly"`. |
| `currency` | string | no |  | Currency. |
| `status` | string | no |  | Status. Status. One of `"Active"`, `"Inactive"`, `"Completed"`. |
| `startDate` | ISO date-time string | no |  | Start Date. Date (YYYY-MM-DD). |
| `endDate` | ISO date-time string | no |  | End Date. Date (YYYY-MM-DD). |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"description"`, `"currency"`, `"start_date"`, `"end_date"`. |

Output fields:

- `id`: Budget ID
- `name`: Name
- `description`: Description
- `category`: Category
- `period`: Period
- `allocated_amount`: Allocated Amount (number)
- `spent_amount`: Spent Amount (number)
- `remaining_amount`: Remaining Amount (number)
- `currency`: Currency
- `status`: Status
- `start_date`: Start Date (date)
- `end_date`: End Date (date)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_company`

**Update Company.** Update a NinjaPipe company by ID. Only filled fields change and Clear Fields empties fields; custom fields are merged with the existing ones. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. |
| `website` | string | no |  | Website. |
| `industry` | string | no |  | Industry. |
| `status` | string | no |  | Status. |
| `owner` | string | no |  | Owner. Workspace member who owns the company (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key. Keys you leave out keep their current value; set a key to an empty value to clear it. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"email"`, `"phone"`, `"website"`, `"industry"`, `"status"`. |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_contact`

**Update Contact.** Update a NinjaPipe contact by ID. Only filled fields change; Clear Fields empties fields; custom fields are merged with the existing ones. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. Email address of the contact. NinjaPipe allows one contact per email. |
| `phone` | string | no |  | Phone. |
| `status` | string | no |  | Status. Contact status, e.g. Active or Lead. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Workspace member who owns the contact (owner_id). Defaults to the API key owner. A value the product loads from the provider, such as an id; write the value itself. |
| `assignedTo` | string | no |  | Assigned To. Workspace member shown as "Assign to" in NinjaPipe (assigned_to). A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key. Keys you leave out keep their current value; set a key to an empty value to clear it. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"first_name"`, `"last_name"`, `"phone"`, `"company_id"`, `"assigned_to"`. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_deal`

**Update Deal.** Update a NinjaPipe deal by ID. Only filled fields change and Clear Fields empties fields; custom fields are merged with the existing ones. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealId` | string | yes |  | Deal. Select a deal, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `value` | number | no |  | Value. Deal value as a number. |
| `status` | string | no |  | Status. Status. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `owner` | string | no |  | Owner. Workspace member who owns the deal (owner_id). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | no |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key. Keys you leave out keep their current value; set a key to an empty value to clear it. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"contact_id"`, `"company_id"`. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_order`

**Update Order.** Update a NinjaPipe order by ID. Only filled fields change and Clear Fields empties fields. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orderId` | string | yes |  | Order. Select an order. A value the product loads from the provider, such as an id; write the value itself. |
| `customerName` | string | no |  | Customer Name. |
| `customerEmail` | string | no |  | Customer Email. |
| `customerCompany` | string | no |  | Customer Company. |
| `contactId` | string | no |  | Contact. Select a contact, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `orderNumber` | string | no |  | Order Number. |
| `totalAmount` | number | no |  | Total Amount. |
| `status` | string | no |  | Status. Status. One of `"Processing"`, `"Shipped"`, `"Delivered"`, `"Cancelled"`. |
| `paymentStatus` | string | no |  | Payment Status. Payment Status. One of `"Pending"`, `"Paid"`, `"Refunded"`, `"Failed"`. |
| `orderDate` | ISO date-time string | no |  | Order Date. Date (YYYY-MM-DD). |
| `deliveryDate` | ISO date-time string | no |  | Delivery Date. Date (YYYY-MM-DD). |
| `priority` | string | no |  | Priority. Priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `trackingNumber` | string | no |  | Tracking Number. |
| `notes` | string | no |  | Notes. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"customer_email"`, `"customer_company"`, `"contact_id"`, `"order_number"`, `"order_date"`, `"delivery_date"`, `"tracking_number"`, `"notes"`. |

Output fields:

- `id`: Order ID
- `order_number`: Order Number
- `customer_name`: Customer Name
- `customer_email`: Customer Email (email)
- `customer_company`: Customer Company
- `contact_id`: Contact ID
- `total_amount`: Total Amount (number)
- `status`: Status
- `payment_status`: Payment Status
- `order_date`: Order Date (date)
- `delivery_date`: Delivery Date (date)
- `priority`: Priority
- `tracking_number`: Tracking Number
- `notes`: Notes
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_pipeline_item`

**Update Pipeline Item.** Update or move a NinjaPipe pipeline item. Only filled fields change. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineId` | string | yes |  | Pipeline. Select a pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `itemId` | string | yes |  | Pipeline Item. Select the item (card) to update. Pick the pipeline first. A value the product loads from the provider, such as an id; write the value itself. |
| `stageId` | string | no |  | Stage. Move the item to this stage. Leave empty to keep its stage. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. |
| `description` | string | no |  | Description. |
| `value` | number | no |  | Value. |
| `priority` | string | no |  | Priority. Item priority. One of `"low"`, `"medium"`, `"high"`. |
| `assignedTo` | string | no |  | Assigned To. Workspace member responsible for the item. A value the product loads from the provider, such as an id; write the value itself. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. |
| `company` | string | no |  | Company. Company name shown on the card. |
| `tags` | array | no |  | Tags. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"description"`, `"assigned_to"`, `"due_date"`, `"email"`, `"phone"`, `"company"`. |

Output fields:

- `id`: Item ID
- `title`: Title
- `subtitle`: Subtitle
- `description`: Description
- `stage_id`: Stage ID
- `item_type`: Item Type
- `priority`: Priority
- `value`: Value (number)
- `assigned_to`: Assigned To (Member ID)
- `due_date`: Due Date (date)
- `email`: Email (email)
- `phone`: Phone
- `company`: Company
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_pipeline`

**Update Pipeline.** Update a NinjaPipe pipeline by ID: name, type, description or status. Only filled fields change; stages stay as they are. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineId` | string | yes |  | Pipeline. Select a pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `pipelineType` | string | no |  | Pipeline Type. What this pipeline tracks. One of `"contacts"`, `"deals"`, `"general"`. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"description"`. |

Output fields:

- `id`: Pipeline ID
- `name`: Name
- `description`: Description
- `pipeline_type`: Pipeline Type
- `stages`: Stages
- `stages[].id`: Stage ID
- `stages[].name`: Name
- `stages[].color`: Color
- `slug`: Slug
- `archived`: Archived (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_product`

**Update Product.** Update a NinjaPipe product by ID. Only filled fields change and Clear Fields empties fields. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productId` | string | yes |  | Product. Select a product. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `sku` | string | no |  | SKU. |
| `price` | number | no |  | Price. |
| `cost` | number | no |  | Cost. |
| `description` | string | no |  | Description. |
| `currency` | string | no |  | Currency. ISO currency code, e.g. EUR. |
| `status` | string | no |  | Status. |
| `category` | string | no |  | Category. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"sku"`, `"description"`, `"currency"`, `"status"`, `"category"`. |

Output fields:

- `id`: Product ID
- `name`: Name
- `description`: Description
- `sku`: SKU
- `price`: Price (number)
- `cost`: Cost (number)
- `currency`: Currency
- `status`: Status
- `category`: Category
- `product_type`: Product Type
- `image_url`: Image URL (url)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_project`

**Update Project.** Update a NinjaPipe project by ID. Only filled fields change and Clear Fields empties fields. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. Status. One of `"Planning"`, `"In Progress"`, `"Completed"`, `"On Hold"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `team` | array | no |  | Team Member IDs. |
| `tags` | array | no |  | Tags. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"description"`, `"due_date"`. |

Output fields:

- `id`: Project ID
- `name`: Name
- `description`: Description
- `status`: Status
- `priority`: Priority
- `progress`: Progress (number)
- `total_tasks`: Total Tasks (number)
- `completed_tasks`: Completed Tasks (number)
- `due_date`: Due Date (date)
- `team`: Team
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `update_task`

**Update Task.** Update a task in a NinjaPipe project. Only filled fields change. Re-running with the same input gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `projectId` | string | yes |  | Project. Select a project. A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task. Select a task. Pick the project first. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. Task status. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Task priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `assigneeId` | string | no |  | Assignee. Workspace member the task is assigned to. A value the product loads from the provider, such as an id; write the value itself. |
| `dueDate` | ISO date-time string | no |  | Due Date. Date (YYYY-MM-DD). |
| `parentId` | string | no |  | Parent Task ID. Make this a subtask of another task in the same project. |
| `estimatedHours` | number | no |  | Estimated Hours. |
| `tags` | array | no |  | Tags. |
| `clearFields` | array | no |  | Clear Fields. Fields to empty on the record. A field you clear here must be left blank above. One of `"description"`, `"assignee_id"`, `"due_date"`, `"parent_id"`, `"estimated_hours"`. |

Output fields:

- `id`: Task ID
- `project_id`: Project ID
- `title`: Title
- `description`: Description
- `status`: Status
- `priority`: Priority
- `assignee_id`: Assignee ID
- `due_date`: Due Date (date)
- `parent_id`: Parent Task ID
- `estimated_hours`: Estimated Hours (number)
- `level`: Level (number)
- `has_children`: Has Subtasks (boolean)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `upsert_contact`

**Create or Update Contact.** Create-or-update a NinjaPipe contact keyed on an exact, case-insensitive email match. Use it when an email may already exist (sync, form submissions); safe to retry because a second call updates the same contact. Custom fields are merged. Output action is "created" or "updated". Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | yes |  | Email. Email address of the contact. NinjaPipe allows one contact per email. |
| `phone` | string | no |  | Phone. |
| `status` | string | no |  | Status. Contact status, e.g. Active or Lead. |
| `companyId` | string | no |  | Company. Select a company, or type to search. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Workspace member who owns the contact (owner_id). Defaults to the API key owner. A value the product loads from the provider, such as an id; write the value itself. |
| `assignedTo` | string | no |  | Assigned To. Workspace member shown as "Assign to" in NinjaPipe (assigned_to). A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. Custom field values by field key (the key shown in NinjaPipe settings). |

Output fields:

- `action`: Action (created, updated, existing or skipped)
- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_add_contact_note`

**Add Note to Contact.** Add a note (title plus optional content text) to a NinjaPipe contact's activity timeline by contact_id. Not idempotent: each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Contact UUID from ai_search_contacts. |
| `title` | string | yes |  | Title. Short note title. |
| `content` | string | no |  | Content. Note text. |

Output fields:

- `id`: Activity ID
- `contact_id`: Contact ID
- `type`: Type
- `title`: Title
- `date`: Date (datetime)
- `data`: Details (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_create_company`

**Create Company.** Create a NinjaPipe company (organisation). Only name is required. NinjaPipe does not block duplicate names, so search with ai_search_companies first when the company may exist. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Company name. |
| `website` | string | no |  | Website. Website URL. |
| `email` | string | no |  | Email. Company email. |
| `phone` | string | no |  | Phone. Company phone. |
| `industry` | string | no |  | Industry. Industry. |
| `status` | string | no |  | Status. Company status. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_create_contact`

**Create Contact.** Create a new NinjaPipe contact. NinjaPipe allows one contact per email: if the email already exists the step fails and the error names the existing contact_id, so update that contact instead. Use upsert_contact when you want create-or-update in one call. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `first_name` | string | no |  | First Name. First name. |
| `last_name` | string | no |  | Last Name. Last name. |
| `email` | string | no |  | Email. Email address, unique per workspace. |
| `phone` | string | no |  | Phone. Phone number. |
| `status` | string | no |  | Status. Contact status, e.g. Active or Lead. Defaults to Active. |
| `company_id` | string | no |  | Company ID. Company UUID from ai_search_companies. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. Defaults to the API key owner. |
| `assigned_to` | string | no |  | Assigned To. Assignee account_id from ai_list_workspace_members. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_create_deal`

**Create Deal.** Create a NinjaPipe deal with a name and optional value, status (Open, In Progress, Won, Lost), owner_id, contact_id and company_id. Not idempotent: each call creates another deal. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Deal name. |
| `value` | number | no |  | Value. Deal value as a plain number, e.g. 1500. |
| `status` | string | no |  | Status. Deal status. Default Open. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. |
| `contact_id` | string | no |  | Contact ID. Contact UUID from ai_search_contacts. |
| `company_id` | string | no |  | Company ID. Company UUID from ai_search_companies. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_create_pipeline_item`

**Create Pipeline Item.** Add an item (card) to a NinjaPipe pipeline: pipeline_id and stage_id come from ai_list_pipelines. Optional value, priority (low, medium, high), assigned_to (account_id), due_date (YYYY-MM-DD), email, phone and company name. Not idempotent: each call adds another card. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_id` | string | yes |  | Pipeline ID. Pipeline UUID from ai_list_pipelines. |
| `stage_id` | string | yes |  | Stage ID. Stage id of that pipeline, from ai_list_pipelines. |
| `title` | string | yes |  | Title. Card title. |
| `description` | string | no |  | Description. Card details. |
| `value` | number | no |  | Value. Value as a plain number. |
| `priority` | string | no |  | Priority. Default medium. One of `"low"`, `"medium"`, `"high"`. |
| `assigned_to` | string | no |  | Assigned To. account_id from ai_list_workspace_members. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `email` | string | no |  | Email. Email shown on the card. |
| `phone` | string | no |  | Phone. Phone shown on the card. |
| `company` | string | no |  | Company. Company name shown on the card. |

Output fields:

- `id`: Item ID
- `title`: Title
- `subtitle`: Subtitle
- `description`: Description
- `stage_id`: Stage ID
- `item_type`: Item Type
- `priority`: Priority
- `value`: Value (number)
- `assigned_to`: Assigned To (Member ID)
- `due_date`: Due Date (date)
- `email`: Email (email)
- `phone`: Phone
- `company`: Company
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_create_task`

**Create Task.** Create a task in a NinjaPipe project (project_id from ai_list_projects) with a title and optional description, status, priority, assignee_id (account_id from ai_list_workspace_members), due_date (YYYY-MM-DD) and parent_id for a subtask. Not idempotent: each call creates another task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Project UUID from ai_list_projects. |
| `title` | string | yes |  | Title. Task title. |
| `description` | string | no |  | Description. Task details. |
| `status` | string | no |  | Status. Default To Do. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Task priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `assignee_id` | string | no |  | Assignee ID. account_id from ai_list_workspace_members. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `parent_id` | string | no |  | Parent Task ID. Task UUID in the same project, to create a subtask. |

Output fields:

- `id`: Task ID
- `project_id`: Project ID
- `title`: Title
- `description`: Description
- `status`: Status
- `priority`: Priority
- `assignee_id`: Assignee ID
- `due_date`: Due Date (date)
- `parent_id`: Parent Task ID
- `estimated_hours`: Estimated Hours (number)
- `level`: Level (number)
- `has_children`: Has Subtasks (boolean)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_get_company`

**Get Company.** Fetch one NinjaPipe company by company_id, with its custom fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_id` | string | yes |  | Company ID. NinjaPipe company UUID, from ai_search_companies. |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_get_contact`

**Get Contact.** Fetch one NinjaPipe contact by contact_id, with its custom fields (fields object), owner_id and assigned_to. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. NinjaPipe contact UUID, from ai_search_contacts or ai_search_companies. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_get_deal`

**Get Deal.** Fetch one NinjaPipe deal by deal_id: name, value, status, owner, linked contact and company, custom fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. NinjaPipe deal UUID, from ai_search_deals or ai_search_companies. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_list_contact_activities`

**List Contact Activities.** List a NinjaPipe contact's timeline (notes, tasks, list changes and other events) by contact_id, newest first, optionally only one type such as note or task. Returns one page with items, total, hasMore and nextPage. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Contact UUID from ai_search_contacts. |
| `type` | string | no |  | Type. Only this activity type, e.g. note or task. |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Activity ID
- `items[].contact_id`: Contact ID
- `items[].type`: Type
- `items[].title`: Title
- `items[].date`: Date (datetime)
- `items[].data`: Details (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_list_pipeline_items`

**List Pipeline Items.** List all items (cards) of one NinjaPipe pipeline (pipeline_id from ai_list_pipelines), optionally only those in stage_id. Returns every matching item in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_id` | string | yes |  | Pipeline ID. Pipeline UUID from ai_list_pipelines. |
| `stage_id` | string | no |  | Stage ID. Only items in this stage (stage id from ai_list_pipelines). |

Output fields:

- `items`: Items
- `items[].id`: Item ID
- `items[].title`: Title
- `items[].subtitle`: Subtitle
- `items[].description`: Description
- `items[].stage_id`: Stage ID
- `items[].item_type`: Item Type
- `items[].priority`: Priority
- `items[].value`: Value (number)
- `items[].assigned_to`: Assigned To (Member ID)
- `items[].due_date`: Due Date (date)
- `items[].email`: Email (email)
- `items[].phone`: Phone
- `items[].company`: Company
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)

### `ai_list_pipelines`

**List Pipelines.** List NinjaPipe pipelines (boards) with their stages; each stage has the id that pipeline items use as stage_id. Each item has pipeline_type (deals, contacts, general). Returns one page with items, total, hasMore and nextPage. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Pipeline ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].pipeline_type`: Pipeline Type
- `items[].stages`: Stages
- `items[].stages[].id`: Stage ID
- `items[].stages[].name`: Name
- `items[].stages[].color`: Color
- `items[].slug`: Slug
- `items[].archived`: Archived (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_list_projects`

**List Projects.** List NinjaPipe projects, optionally filtered by free text or status (Planning, In Progress, Completed, On Hold, Cancelled). Returns one page with items, total, hasMore and nextPage. Use it to find the project_id that tasks belong to. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Free text matched against project names. |
| `status` | string | no |  | Status. Only projects with this status. One of `"Planning"`, `"In Progress"`, `"Completed"`, `"On Hold"`, `"Cancelled"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Project ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].status`: Status
- `items[].priority`: Priority
- `items[].progress`: Progress (number)
- `items[].total_tasks`: Total Tasks (number)
- `items[].completed_tasks`: Completed Tasks (number)
- `items[].due_date`: Due Date (date)
- `items[].team`: Team
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_list_tasks`

**List Tasks.** List every task of one NinjaPipe project (project_id from ai_list_projects), optionally only a status (To Do, In Progress, Done, Cancelled), a priority (High, Medium, Low) the subtasks of parent_id, or only top-level tasks with root_only. Returns all matching tasks in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Project UUID from ai_list_projects. |
| `status` | string | no |  | Status. Only tasks with this status. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. Only tasks with this priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `parent_id` | string | no |  | Parent Task ID. Only subtasks of this task. |
| `root_only` | boolean | no |  | Root Tasks Only. true returns only top-level tasks (no subtasks). Ignored when parent_id is set. |

Output fields:

- `items`: Tasks
- `items[].id`: Task ID
- `items[].project_id`: Project ID
- `items[].title`: Title
- `items[].description`: Description
- `items[].status`: Status
- `items[].priority`: Priority
- `items[].assignee_id`: Assignee ID
- `items[].due_date`: Due Date (date)
- `items[].parent_id`: Parent Task ID
- `items[].estimated_hours`: Estimated Hours (number)
- `items[].level`: Level (number)
- `items[].has_children`: Has Subtasks (boolean)
- `items[].tags`: Tags
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)

### `ai_list_workspace_members`

**List Workspace Members.** List the people in the NinjaPipe workspace with account_id, email, full name and role. Use account_id as owner_id, assigned_to or assignee_id in other steps. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Members
- `items[].account_id`: Member ID
- `items[].email`: Email (email)
- `items[].full_name`: Full Name
- `items[].first_name`: First Name
- `items[].last_name`: Last Name
- `items[].role`: Role
- `items[].joined_at`: Joined At (datetime)
- `count`: Returned (number)

### `ai_search_companies`

**Search Companies.** Search NinjaPipe companies by free text and filter by status or owner_id. Returns one page: items, total, hasMore and nextPage. Use it to find a company_id for contacts, deals or lists. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Free text matched against the company name and other text fields. |
| `status` | string | no |  | Status. Only companies with this status. |
| `owner_id` | string | no |  | Owner ID. Only companies owned by a workspace member account_id from ai_list_workspace_members. |
| `sort_by` | string | no |  | Sort By. Sort field. Default created_at. One of: created_at, updated_at, name. One of `"created_at"`, `"updated_at"`, `"name"`. |
| `sort_order` | string | no |  | Sort Order. asc or desc. Default desc. One of `"desc"`, `"asc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Company ID
- `items[].name`: Name
- `items[].email`: Email (email)
- `items[].phone`: Phone
- `items[].website`: Website
- `items[].industry`: Industry
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].is_archived`: Archived (boolean)
- `items[].slug`: Slug
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_search_contacts`

**Search Contacts.** Search NinjaPipe contacts by free text (name, email, phone) and filter by status, owner_id or assigned_to. Returns one page: items, total, hasMore and nextPage (pass it as page to continue). Use it to find a contact_id before get, update, note or delete steps. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Free text matched against name, email and phone. Not an exact match: check the email of each result. |
| `status` | string | no |  | Status. Only contacts with this status, e.g. Active or Lead. |
| `owner_id` | string | no |  | Owner ID. Only contacts owned by a workspace member account_id from ai_list_workspace_members. |
| `assigned_to` | string | no |  | Assigned To. Only contacts assigned to a workspace member account_id from ai_list_workspace_members. |
| `sort_by` | string | no |  | Sort By. Sort field. Default created_at. One of: created_at, updated_at, first_name, last_name, email. One of `"created_at"`, `"updated_at"`, `"first_name"`, `"last_name"`, `"email"`. |
| `sort_order` | string | no |  | Sort Order. asc or desc. Default desc. One of `"desc"`, `"asc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Contact ID
- `items[].first_name`: First Name
- `items[].last_name`: Last Name
- `items[].email`: Email (email)
- `items[].phone`: Phone
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].assigned_to`: Assigned To (Member ID)
- `items[].company_id`: Company ID
- `items[].slug`: Slug
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_search_deals`

**Search Deals.** Search NinjaPipe deals by name and filter by status (Open, In Progress, Won, Lost) or owner_id; sort by value to find the biggest. Returns one page: items, total, hasMore and nextPage. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Free text matched against the deal name. |
| `status` | string | no |  | Status. Only deals with this status. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `owner_id` | string | no |  | Owner ID. Only deals owned by a workspace member account_id from ai_list_workspace_members. |
| `sort_by` | string | no |  | Sort By. Sort field. Default created_at. One of: created_at, updated_at, name, value, status. One of `"created_at"`, `"updated_at"`, `"name"`, `"value"`, `"status"`. |
| `sort_order` | string | no |  | Sort Order. asc or desc. Default desc. One of `"desc"`, `"asc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Use nextPage from the previous result to continue. |
| `limit` | number | no |  | Limit. Records per page, 1-100. Default 20. |

Output fields:

- `items`: Items
- `items[].id`: Deal ID
- `items[].name`: Name
- `items[].value`: Value (number)
- `items[].status`: Status
- `items[].owner_id`: Owner ID
- `items[].contact_id`: Contact ID
- `items[].company_id`: Company ID
- `items[].fields`: Custom Fields (an object whose keys vary)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `count`: Returned (number)
- `total`: Total Matching (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)

### `ai_update_company`

**Update Company.** Change fields of an existing NinjaPipe company by company_id. Only the fields you give change; list field names in clear_fields to empty them. Custom fields are merged into the existing ones. Repeating the same call gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_id` | string | yes |  | Company ID. Company UUID from ai_search_companies. |
| `name` | string | no |  | Name. New name. |
| `website` | string | no |  | Website. New website URL. |
| `email` | string | no |  | Email. New email. |
| `phone` | string | no |  | Phone. New phone. |
| `industry` | string | no |  | Industry. New industry. |
| `status` | string | no |  | Status. New status. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. Merged into the existing custom fields; a key set to "" or null is removed. |
| `clear_fields` | array | no |  | Clear Fields. Field names to set to empty. Allowed: website, email, phone, industry. Do not also give a value for a cleared field. One of `"website"`, `"email"`, `"phone"`, `"industry"`. |

Output fields:

- `id`: Company ID
- `name`: Name
- `email`: Email (email)
- `phone`: Phone
- `website`: Website
- `industry`: Industry
- `status`: Status
- `owner_id`: Owner ID
- `is_archived`: Archived (boolean)
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_update_contact`

**Update Contact.** Change fields of an existing NinjaPipe contact by contact_id. Only the fields you give change; list field names in clear_fields to empty them (e.g. assigned_to to unassign). Custom fields are merged into the existing ones. Repeating the same call gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Contact UUID from ai_search_contacts. |
| `first_name` | string | no |  | First Name. New first name. |
| `last_name` | string | no |  | Last Name. New last name. |
| `email` | string | no |  | Email. New email, unique per workspace. |
| `phone` | string | no |  | Phone. New phone number. |
| `status` | string | no |  | Status. New status, e.g. Active or Lead. |
| `company_id` | string | no |  | Company ID. Company UUID from ai_search_companies. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. |
| `assigned_to` | string | no |  | Assigned To. Assignee account_id from ai_list_workspace_members. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. Merged into the existing custom fields; a key set to "" or null is removed. |
| `clear_fields` | array | no |  | Clear Fields. Field names to set to empty. Allowed: first_name, last_name, phone, company_id, assigned_to. Do not also give a value for a cleared field. One of `"first_name"`, `"last_name"`, `"phone"`, `"company_id"`, `"assigned_to"`. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `phone`: Phone
- `status`: Status
- `owner_id`: Owner ID
- `assigned_to`: Assigned To (Member ID)
- `company_id`: Company ID
- `slug`: Slug
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_update_deal`

**Update Deal.** Change an existing NinjaPipe deal by deal_id: name, value, status (e.g. mark Won or Lost), owner, contact or company. Only the fields you give change; clear_fields unlinks contact_id or company_id. Custom fields are merged. Repeating the same call gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. Deal UUID from ai_search_deals. |
| `name` | string | no |  | Name. New deal name. |
| `value` | number | no |  | Value. New value as a plain number. |
| `status` | string | no |  | Status. New status. One of `"Open"`, `"In Progress"`, `"Won"`, `"Lost"`. |
| `owner_id` | string | no |  | Owner ID. Owner account_id from ai_list_workspace_members. |
| `contact_id` | string | no |  | Contact ID. Contact UUID from ai_search_contacts. |
| `company_id` | string | no |  | Company ID. Company UUID from ai_search_companies. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field keys to values, e.g. {"industry_segment": "SMB"}. Merged into the existing custom fields; a key set to "" or null is removed. |
| `clear_fields` | array | no |  | Clear Fields. Field names to set to empty. Allowed: contact_id, company_id. Do not also give a value for a cleared field. One of `"contact_id"`, `"company_id"`. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `value`: Value (number)
- `status`: Status
- `owner_id`: Owner ID
- `contact_id`: Contact ID
- `company_id`: Company ID
- `fields`: Custom Fields (an object whose keys vary)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_update_pipeline_item`

**Update Pipeline Item.** Change an item of a NinjaPipe pipeline by pipeline_id and item_id (from ai_list_pipeline_items); set stage_id to move it to another stage. Only the fields you give change; clear_fields empties them. Repeating the same call gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_id` | string | yes |  | Pipeline ID. Pipeline UUID from ai_list_pipelines. |
| `item_id` | string | yes |  | Item ID. Item UUID from ai_list_pipeline_items. |
| `stage_id` | string | no |  | Stage ID. Move the item to this stage id. |
| `title` | string | no |  | Title. New title. |
| `description` | string | no |  | Description. New details. |
| `value` | number | no |  | Value. New value. |
| `priority` | string | no |  | Priority. New priority. One of `"low"`, `"medium"`, `"high"`. |
| `assigned_to` | string | no |  | Assigned To. account_id from ai_list_workspace_members. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `clear_fields` | array | no |  | Clear Fields. Field names to set to empty. Allowed: description, assigned_to, due_date, email, phone, company. Do not also give a value for a cleared field. One of `"description"`, `"assigned_to"`, `"due_date"`, `"email"`, `"phone"`, `"company"`. |

Output fields:

- `id`: Item ID
- `title`: Title
- `subtitle`: Subtitle
- `description`: Description
- `stage_id`: Stage ID
- `item_type`: Item Type
- `priority`: Priority
- `value`: Value (number)
- `assigned_to`: Assigned To (Member ID)
- `due_date`: Due Date (date)
- `email`: Email (email)
- `phone`: Phone
- `company`: Company
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `ai_update_task`

**Update Task.** Change a task by project_id and task_id (from ai_list_tasks): title, description, status (e.g. Done to complete it), priority, assignee_id or due_date. Only the fields you give change; clear_fields empties them. Repeating the same call gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Project UUID from ai_list_projects. |
| `task_id` | string | yes |  | Task ID. Task UUID from ai_list_tasks. |
| `title` | string | no |  | Title. New title. |
| `description` | string | no |  | Description. New details. |
| `status` | string | no |  | Status. New status. One of `"To Do"`, `"In Progress"`, `"Done"`, `"Cancelled"`. |
| `priority` | string | no |  | Priority. New priority. One of `"High"`, `"Medium"`, `"Low"`. |
| `assignee_id` | string | no |  | Assignee ID. account_id from ai_list_workspace_members. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `clear_fields` | array | no |  | Clear Fields. Field names to set to empty. Allowed: description, assignee_id, due_date, parent_id. Do not also give a value for a cleared field. One of `"description"`, `"assignee_id"`, `"due_date"`, `"parent_id"`. |

Output fields:

- `id`: Task ID
- `project_id`: Project ID
- `title`: Title
- `description`: Description
- `status`: Status
- `priority`: Priority
- `assignee_id`: Assignee ID
- `due_date`: Due Date (date)
- `parent_id`: Parent Task ID
- `estimated_hours`: Estimated Hours (number)
- `level`: Level (number)
- `has_children`: Has Subtasks (boolean)
- `tags`: Tags
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)

### `custom_api_call`

**Custom API Call.** Send a raw authenticated request to the NinjaPipe REST API of the connected workspace, for endpoints no other step covers. The URL must stay on the connection API Base URL. Needs authentication.

Kind: write, not safe to repeat.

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
