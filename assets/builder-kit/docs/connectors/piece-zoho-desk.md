# Zoho Desk

Helpdesk management software

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zoho-desk'
```

Categories: CUSTOMER_SUPPORT. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Authentication for Zoho Desk

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `location` | string | yes |  | Location. The location of your Zoho Desk account. One of `"zoho.eu"`, `"zoho.com"`, `"zoho.com.au"`, `"zoho.jp"`, `"zoho.in"`, `"zohocloud.ca"`. |

## Actions

### `list_tickets`

**List tickets..** Retrieves tickets from a Zoho Desk organization, optionally expanding related data (contacts, products, departments, team, isRead, assignee) via the include option. Use to browse or page through existing tickets when you do not have a specific ticket ID; requires the organization ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. A value the product loads from the provider, such as an id; write the value itself. |
| `include` | array | no |  | include. Additional information related to the tickets. One of `"contacts"`, `"products"`, `"departments"`, `"team"`, `"isRead"`, `"assignee"`. |

Output fields:

- `data`: Data
- `data[].id`: ID
- `data[].ticketNumber`: Ticket Number
- `data[].layoutId`: Layout ID
- `data[].email`: Email (email)
- `data[].phone`: Phone
- `data[].subject`: Subject
- `data[].status`: Status
- `data[].statusType`: Status Type
- `data[].createdTime`: Created Time (datetime)
- `data[].category`: Category
- `data[].language`: Language
- `data[].subCategory`: Sub Category
- `data[].priority`: Priority
- `data[].channel`: Channel
- `data[].dueDate`: Due Date (datetime)
- `data[].responseDueDate`: Response Due Date (datetime)
- `data[].commentCount`: Comment Count
- `data[].sentiment`: Sentiment
- `data[].threadCount`: Thread Count
- `data[].closedTime`: Closed Time (datetime)
- `data[].onholdTime`: Onhold Time (datetime)
- `data[].accountId`: Account ID
- `data[].departmentId`: Department ID
- `data[].contactId`: Contact ID
- `data[].productId`: Product ID
- `data[].assigneeId`: Assignee ID
- `data[].teamId`: Team ID
- `data[].relationshipType`: Relationship Type
- `data[].contact`: Contact
- `data[].contact.id`: ID
- `data[].contact.firstName`: First Name
- `data[].contact.lastName`: Last Name
- `data[].contact.email`: Email (email)
- `data[].contact.mobile`: Mobile
- `data[].contact.phone`: Phone
- `data[].contact.type`: Type
- `data[].contact.account`: Account
- `data[].contact.account.website`: Website (url)
- `data[].contact.account.accountName`: Account Name
- `data[].contact.account.id`: ID
- `data[].assignee`: Assignee
- `data[].assignee.id`: ID
- `data[].assignee.firstName`: First Name
- `data[].assignee.lastName`: Last Name
- `data[].assignee.email`: Email (email)
- `data[].assignee.photoURL`: Photo URL (image)
- `data[].channelCode`: Channel Code
- `data[].lastThread`: Last Thread
- `data[].lastThread.channel`: Channel
- `data[].lastThread.isDraft`: Is Draft (boolean)
- `data[].lastThread.isForward`: Is Forward (boolean)
- `data[].lastThread.direction`: Direction
- `data[].customerResponseTime`: Customer Response Time (datetime)
- `data[].isArchived`: Is Archived (boolean)
- `data[].source`: Source
- `data[].source.extId`: Ext ID
- `data[].source.appName`: App Name
- `data[].source.appPhotoURL`: App Photo URL (image)
- `data[].source.permalink`: Permalink
- `data[].source.type`: Type
- `data[].webUrl`: Web URL (url)
- `data[].isSpam`: Is Spam (boolean)

### `create_ticket`

**Create Ticket.** Creates a new support ticket in a Zoho Desk organization. Use when an agent needs to log a new issue or request; requires the organization ID, a department ID, a subject, and a description, with optional contact, status, priority, channel, assignee, and custom fields. Not idempotent — each call creates a separate ticket. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | no |  | Contact ID. ID of the contact raising the ticket. |
| `subject` | string | yes |  | Subject. Subject of the ticket. |
| `description` | string | yes |  | Description. Description of the issue in the ticket. |
| `email` | string | no |  | Email. Email address of the contact raising the ticket. |
| `phone` | string | no |  | Phone. Phone number of the contact raising the ticket. |
| `status` | string | no | `"Open"` | Status. Status of the ticket. One of `"Open"`, `"On Hold"`, `"Escalated"`, `"Closed"`. |
| `priority` | string | no | `"Medium"` | Priority. Priority of the ticket. One of `"Low"`, `"Medium"`, `"High"`, `"Urgent"`. |
| `category` | string | no |  | Category. Category of the ticket. |
| `subCategory` | string | no |  | Sub Category. Sub-category of the ticket. |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date for the ticket (ISO format) |
| `channel` | string | no | `"Web"` | Channel. Channel through which the ticket is created. One of `"Email"`, `"Phone"`, `"Chat"`, `"Web"`, `"Social"`. |
| `assigneeId` | string | no |  | Assignee ID. ID of the agent to whom the ticket is assigned. |
| `productId` | string | no |  | Product ID. ID of the product to which the ticket belongs. |
| `classification` | string | no |  | Classification. Classification of the ticket. |
| `language` | string | no | `"English"` | Language. Language of the ticket. |
| `entitySkills` | array | no |  | Entity Skills. Array of skill IDs associated with the ticket. |
| `customFields` | object | no |  | Custom Fields. Custom fields in the ticket. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `subCategory`: Sub Category
- `statusType`: Status Type
- `subject`: Subject
- `dueDate`: Due Date (datetime)
- `departmentId`: Department ID
- `channel`: Channel
- `onholdTime`: Onhold Time (datetime)
- `language`: Language
- `source`: Source
- `source.appName`: App Name
- `source.extId`: Ext ID
- `source.permalink`: Permalink
- `source.type`: Type
- `source.uuid`: Uuid
- `source.appPhotoURL`: App Photo URL (image)
- `resolution`: Resolution
- `sharedDepartments`: Shared Departments
- `closedTime`: Closed Time (datetime)
- `approvalCount`: Approval Count
- `isOverDue`: Is Over Due (boolean)
- `isTrashed`: Is Trashed (boolean)
- `createdTime`: Created Time (datetime)
- `id`: ID
- `isResponseOverdue`: Is Response Overdue (boolean)
- `customerResponseTime`: Customer Response Time (datetime)
- `productId`: Product ID
- `contactId`: Contact ID
- `threadCount`: Thread Count
- `secondaryContacts`: Secondary Contacts
- `priority`: Priority
- `classification`: Classification
- `commentCount`: Comment Count
- `taskCount`: Task Count
- `accountId`: Account ID
- `phone`: Phone
- `webUrl`: Web URL (url)
- `isSpam`: Is Spam (boolean)
- `status`: Status
- `entitySkills`: Entity Skills
- `ticketNumber`: Ticket Number
- `customFields`: Custom Fields
- `isArchived`: Is Archived (boolean)
- `description`: Description
- `timeEntryCount`: Time Entry Count
- `channelRelatedInfo`: Channel Related Info
- `responseDueDate`: Response Due Date (datetime)
- `isDeleted`: Is Deleted (boolean)
- `modifiedBy`: Modified By
- `email`: Email (email)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `channelCode`: Channel Code
- `cf`: Custom Fields (API Names)
- `slaId`: Sla ID
- `layoutId`: Layout ID
- `assigneeId`: Assignee ID
- `teamId`: Team ID
- `attachmentCount`: Attachment Count
- `isEscalated`: Is Escalated (boolean)
- `category`: Category

### `find-contact`

**Find Contact.** Searches a Zoho Desk organization for contacts matching an exact email address, returning whether any were found along with the matches. Use to resolve a contact (e.g. before creating or routing a ticket) when you have the email rather than an ID; requires the organization ID and email. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. |

Output fields:

- `found`: Found (boolean)
- `result`: Result
- `result[].lastName`: Last Name
- `result[].country`: Country
- `result[].modifiedTime`: Modified Time (datetime)
- `result[].secondaryEmail`: Secondary Email (email)
- `result[].city`: City
- `result[].customFields`: Custom Fields
- `result[].description`: Description
- `result[].language`: Language
- `result[].title`: Title
- `result[].type`: Type
- `result[].ownerId`: Owner ID
- `result[].photoURL`: Photo URL (image)
- `result[].twitter`: Twitter
- `result[].street`: Street
- `result[].createdTime`: Created Time (datetime)
- `result[].isEndUser`: Is End User (boolean)
- `result[].zohoCRMContact`: Zoho CRM Contact
- `result[].id`: ID
- `result[].state`: State
- `result[].customerHappiness`: Customer Happiness
- `result[].customerHappiness.badPercentage`: Bad Percentage
- `result[].customerHappiness.okPercentage`: Ok Percentage
- `result[].customerHappiness.goodPercentage`: Good Percentage
- `result[].email`: Email (email)
- `result[].zip`: Zip
- `result[].owner`: Owner
- `result[].owner.photoURL`: Photo URL (image)
- `result[].owner.firstName`: First Name
- `result[].owner.lastName`: Last Name
- `result[].owner.emailId`: Email ID (email)
- `result[].owner.id`: ID
- `result[].owner.zuid`: Zuid
- `result[].accountCount`: Account Count
- `result[].cf`: Custom Fields (API Names)
- `result[].facebook`: Facebook
- `result[].mobile`: Mobile
- `result[].layoutId`: Layout ID
- `result[].firstName`: First Name
- `result[].accountId`: Account ID
- `result[].isAnonymous`: Is Anonymous (boolean)
- `result[].phone`: Phone
- `result[].webUrl`: Web URL (url)
- `result[].isSpam`: Is Spam (boolean)
- `result[].account`: Account
- `result[].account.website`: Website (url)
- `result[].account.accountName`: Account Name
- `result[].account.id`: ID

### `zoho_desk_list_tickets`

**List Tickets.** Lists tickets in an organization, filtered by department, view, status, priority, assignee or channel. Use Search Tickets to match text, email, phone or ticket number instead. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Only tickets in this department (from List Departments). |
| `viewId` | string | no |  | View ID. Predefined or custom view ID (from List Views). A single-department view also needs its Department ID. |
| `status` | array | no |  | Status. Status names to include, e.g. ["Open", "On Hold"]. |
| `priority` | array | no |  | Priority. Priorities to include, e.g. ["High", "Urgent"]. |
| `assignee` | array | no |  | Assignee. Agent IDs (from List Agents) to include, or ["Unassigned"]. |
| `channel` | array | no |  | Channel. Channels to include, e.g. ["Email", "Web", "Phone"]. |
| `receivedInDays` | string | no |  | Received In Days. Only tickets received in the last 15, 30 or 90 days. One of `"15"`, `"30"`, `"90"`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"dueDate"`, `"createdTime"`, `"recentThread"`. |
| `include` | array | no |  | Include. Related data to embed in each ticket. One of `"contacts"`, `"products"`, `"departments"`, `"team"`, `"assignee"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tickets`: Tickets
- `tickets[].id`: ID
- `tickets[].ticketNumber`: Ticket Number
- `tickets[].layoutId`: Layout ID
- `tickets[].email`: Email (email)
- `tickets[].phone`: Phone
- `tickets[].subject`: Subject
- `tickets[].status`: Status
- `tickets[].statusType`: Status Type
- `tickets[].createdTime`: Created Time (datetime)
- `tickets[].category`: Category
- `tickets[].language`: Language
- `tickets[].subCategory`: Sub Category
- `tickets[].priority`: Priority
- `tickets[].channel`: Channel
- `tickets[].dueDate`: Due Date (datetime)
- `tickets[].responseDueDate`: Response Due Date (datetime)
- `tickets[].commentCount`: Comment Count
- `tickets[].sentiment`: Sentiment
- `tickets[].threadCount`: Thread Count
- `tickets[].closedTime`: Closed Time (datetime)
- `tickets[].onholdTime`: Onhold Time (datetime)
- `tickets[].accountId`: Account ID
- `tickets[].departmentId`: Department ID
- `tickets[].contactId`: Contact ID
- `tickets[].productId`: Product ID
- `tickets[].assigneeId`: Assignee ID
- `tickets[].teamId`: Team ID
- `tickets[].relationshipType`: Relationship Type
- `tickets[].isSpam`: Is Spam (boolean)
- `tickets[].channelCode`: Channel Code
- `tickets[].lastThread`: Last Thread
- `tickets[].customerResponseTime`: Customer Response Time (datetime)
- `tickets[].isArchived`: Is Archived (boolean)
- `tickets[].source`: Source
- `tickets[].source.extId`: Ext ID
- `tickets[].source.appName`: App Name
- `tickets[].source.appPhotoURL`: App Photo URL (image)
- `tickets[].source.permalink`: Permalink
- `tickets[].source.type`: Type
- `tickets[].webUrl`: Web URL (url)
- `tickets[].department`: Department
- `tickets[].department.id`: ID
- `tickets[].department.name`: Name
- `tickets[].contact`: Contact
- `tickets[].contact.id`: ID
- `tickets[].contact.firstName`: First Name
- `tickets[].contact.lastName`: Last Name
- `tickets[].contact.email`: Email (email)
- `tickets[].contact.mobile`: Mobile
- `tickets[].contact.phone`: Phone
- `tickets[].contact.type`: Type
- `tickets[].contact.account`: Account
- `tickets[].contact.account.website`: Website (url)
- `tickets[].contact.account.accountName`: Account Name
- `tickets[].contact.account.id`: ID
- `tickets[].assignee`: Assignee
- `tickets[].assignee.id`: ID
- `tickets[].assignee.firstName`: First Name
- `tickets[].assignee.lastName`: Last Name
- `tickets[].assignee.email`: Email (email)
- `tickets[].assignee.photoURL`: Photo URL (image)
- `count`: Count (number)

### `zoho_desk_get_ticket`

**Get Ticket.** Gets one ticket by its ID with all fields, including status, assignee, contact, department and custom fields (`cf`). To find a ticket by its number (e.g. "#123"), use Search Tickets with Ticket Number. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `include` | array | no |  | Include. Related data to embed in the ticket. One of `"contacts"`, `"products"`, `"assignee"`, `"departments"`, `"contract"`, `"isRead"`, `"team"`, `"skills"`. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `subCategory`: Sub Category
- `statusType`: Status Type
- `subject`: Subject
- `dueDate`: Due Date (datetime)
- `departmentId`: Department ID
- `channel`: Channel
- `onholdTime`: Onhold Time (datetime)
- `language`: Language
- `source`: Source
- `source.appName`: App Name
- `source.extId`: Ext ID
- `source.permalink`: Permalink
- `source.type`: Type
- `source.uuid`: Uuid
- `source.appPhotoURL`: App Photo URL (image)
- `resolution`: Resolution
- `sharedDepartments`: Shared Departments
- `closedTime`: Closed Time (datetime)
- `approvalCount`: Approval Count
- `isOverDue`: Is Over Due (boolean)
- `isTrashed`: Is Trashed (boolean)
- `contact`: Contact
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.id`: ID
- `contact.isSpam`: Is Spam (boolean)
- `contact.type`: Type
- `contact.email`: Email (email)
- `contact.account`: Account
- `contact.account.website`: Website (url)
- `contact.account.accountName`: Account Name
- `contact.account.id`: ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `isResponseOverdue`: Is Response Overdue (boolean)
- `customerResponseTime`: Customer Response Time (datetime)
- `productId`: Product ID
- `contactId`: Contact ID
- `threadCount`: Thread Count
- `secondaryContacts`: Secondary Contacts
- `priority`: Priority
- `classification`: Classification
- `commentCount`: Comment Count
- `taskCount`: Task Count
- `accountId`: Account ID
- `phone`: Phone
- `webUrl`: Web URL (url)
- `assignee`: Assignee
- `assignee.id`: ID
- `assignee.firstName`: First Name
- `assignee.lastName`: Last Name
- `assignee.email`: Email (email)
- `assignee.photoURL`: Photo URL (image)
- `isSpam`: Is Spam (boolean)
- `status`: Status
- `entitySkills`: Entity Skills
- `ticketNumber`: Ticket Number
- `sentiment`: Sentiment
- `customFields`: Custom Fields
- `isArchived`: Is Archived (boolean)
- `skillsInfo`: Skills Info
- `isRead`: Is Read (boolean)
- `description`: Description
- `timeEntryCount`: Time Entry Count
- `channelRelatedInfo`: Channel Related Info
- `responseDueDate`: Response Due Date (datetime)
- `isDeleted`: Is Deleted (boolean)
- `modifiedBy`: Modified By
- `department`: Department
- `department.name`: Name
- `department.id`: ID
- `followerCount`: Follower Count
- `email`: Email (email)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `channelCode`: Channel Code
- `product`: Product
- `product.id`: ID
- `product.productName`: Product Name
- `isFollowing`: Is Following (boolean)
- `cf`: Custom Fields (API Names)
- `slaId`: Sla ID
- `team`: Team
- `layoutId`: Layout ID
- `assigneeId`: Assignee ID
- `createdBy`: Created By
- `teamId`: Team ID
- `contractId`: Contract ID
- `tagCount`: Tag Count
- `attachmentCount`: Attachment Count
- `isEscalated`: Is Escalated (boolean)
- `category`: Category

### `zoho_desk_create_ticket`

**Create Ticket.** Creates a ticket in a department. Needs a Department ID (from List Departments), a subject and a description; link the requester with Contact ID (from Search Contacts or Create Contact). Not idempotent: each call creates a new ticket. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `contactId` | string | no |  | Contact ID. Contact ID of the requester (from Search Contacts or Create Contact). |
| `subject` | string | yes |  | Subject. Ticket subject. |
| `description` | string | yes |  | Description. Ticket description; HTML is allowed. |
| `email` | string | no |  | Email. Requester email shown on the ticket. |
| `phone` | string | no |  | Phone. Requester phone shown on the ticket. |
| `status` | string | no |  | Status. Ticket status name, e.g. "Open", "On Hold", "Escalated" or "Closed". Custom statuses are listed by List Fields (module tickets, field status). |
| `priority` | string | no |  | Priority. Priority name, e.g. "Low", "Medium", "High" or "Urgent". |
| `category` | string | no |  | Category. Ticket category. |
| `subCategory` | string | no |  | Sub Category. Ticket sub-category. |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date, ISO 8601. |
| `channel` | string | no |  | Channel. Channel the ticket came in on, e.g. "Email", "Phone", "Web" or "Chat". |
| `assigneeId` | string | no |  | Assignee ID. Agent ID to assign the ticket to (from List Agents). |
| `productId` | string | no |  | Product ID. Product the ticket is about (from List Products). |
| `classification` | string | no |  | Classification. Classification, e.g. "Question", "Problem", "Feature" or "Others". |
| `language` | string | no |  | Language. Ticket language, e.g. "English". |
| `entitySkills` | array | no |  | Skill IDs. Skill IDs for skill-based assignment. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name, e.g. {"cf_order_id": "1234"} (names from List Fields). |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `subCategory`: Sub Category
- `statusType`: Status Type
- `subject`: Subject
- `dueDate`: Due Date (datetime)
- `departmentId`: Department ID
- `channel`: Channel
- `onholdTime`: Onhold Time (datetime)
- `language`: Language
- `source`: Source
- `source.appName`: App Name
- `source.extId`: Ext ID
- `source.permalink`: Permalink
- `source.type`: Type
- `source.uuid`: Uuid
- `source.appPhotoURL`: App Photo URL (image)
- `resolution`: Resolution
- `sharedDepartments`: Shared Departments
- `closedTime`: Closed Time (datetime)
- `approvalCount`: Approval Count
- `isOverDue`: Is Over Due (boolean)
- `isTrashed`: Is Trashed (boolean)
- `createdTime`: Created Time (datetime)
- `id`: ID
- `isResponseOverdue`: Is Response Overdue (boolean)
- `customerResponseTime`: Customer Response Time (datetime)
- `productId`: Product ID
- `contactId`: Contact ID
- `threadCount`: Thread Count
- `secondaryContacts`: Secondary Contacts
- `priority`: Priority
- `classification`: Classification
- `commentCount`: Comment Count
- `taskCount`: Task Count
- `accountId`: Account ID
- `phone`: Phone
- `webUrl`: Web URL (url)
- `isSpam`: Is Spam (boolean)
- `status`: Status
- `entitySkills`: Entity Skills
- `ticketNumber`: Ticket Number
- `customFields`: Custom Fields
- `isArchived`: Is Archived (boolean)
- `description`: Description
- `timeEntryCount`: Time Entry Count
- `channelRelatedInfo`: Channel Related Info
- `responseDueDate`: Response Due Date (datetime)
- `isDeleted`: Is Deleted (boolean)
- `modifiedBy`: Modified By
- `email`: Email (email)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `channelCode`: Channel Code
- `cf`: Custom Fields (API Names)
- `slaId`: Sla ID
- `layoutId`: Layout ID
- `assigneeId`: Assignee ID
- `teamId`: Team ID
- `attachmentCount`: Attachment Count
- `isEscalated`: Is Escalated (boolean)
- `category`: Category

### `zoho_desk_update_ticket`

**Update Ticket.** Updates only the fields you set on one ticket (status, priority, assignee, due date, custom fields, …); fields left empty are not changed and cannot be cleared here. Use Move Ticket to change its department and Close Tickets to close several at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `subject` | string | no |  | Subject. New subject. |
| `description` | string | no |  | Description. New description; HTML is allowed. |
| `status` | string | no |  | Status. Ticket status name, e.g. "Open", "On Hold", "Escalated" or "Closed". Custom statuses are listed by List Fields (module tickets, field status). |
| `priority` | string | no |  | Priority. Priority name, e.g. "Low", "Medium", "High" or "Urgent". |
| `assigneeId` | string | no |  | Assignee ID. Agent ID to assign the ticket to (from List Agents). |
| `contactId` | string | no |  | Contact ID. Contact ID to set as the requester. |
| `productId` | string | no |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `category` | string | no |  | Category. Ticket category. |
| `subCategory` | string | no |  | Sub Category. Ticket sub-category. |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date, ISO 8601. |
| `channel` | string | no |  | Channel. Channel, e.g. "Email", "Phone", "Web" or "Chat". |
| `classification` | string | no |  | Classification. Classification, e.g. "Question" or "Problem". |
| `language` | string | no |  | Language. Ticket language. |
| `email` | string | no |  | Email. Requester email shown on the ticket. |
| `phone` | string | no |  | Phone. Requester phone shown on the ticket. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name, e.g. {"cf_order_id": "1234"}. |
| `disableClosureNotification` | string | no |  | Disable Closure Notification. Yes skips the email Zoho sends to the contact when this update closes the ticket. One of `true`, `false`. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `subCategory`: Sub Category
- `statusType`: Status Type
- `subject`: Subject
- `dueDate`: Due Date (datetime)
- `departmentId`: Department ID
- `channel`: Channel
- `onholdTime`: Onhold Time (datetime)
- `language`: Language
- `source`: Source
- `source.appName`: App Name
- `source.extId`: Ext ID
- `source.permalink`: Permalink
- `source.type`: Type
- `source.uuid`: Uuid
- `source.appPhotoURL`: App Photo URL (image)
- `resolution`: Resolution
- `sharedDepartments`: Shared Departments
- `closedTime`: Closed Time (datetime)
- `approvalCount`: Approval Count
- `isOverDue`: Is Over Due (boolean)
- `isTrashed`: Is Trashed (boolean)
- `createdTime`: Created Time (datetime)
- `id`: ID
- `isResponseOverdue`: Is Response Overdue (boolean)
- `customerResponseTime`: Customer Response Time (datetime)
- `productId`: Product ID
- `contactId`: Contact ID
- `threadCount`: Thread Count
- `secondaryContacts`: Secondary Contacts
- `priority`: Priority
- `classification`: Classification
- `commentCount`: Comment Count
- `taskCount`: Task Count
- `accountId`: Account ID
- `phone`: Phone
- `webUrl`: Web URL (url)
- `isSpam`: Is Spam (boolean)
- `status`: Status
- `entitySkills`: Entity Skills
- `ticketNumber`: Ticket Number
- `customFields`: Custom Fields
- `isArchived`: Is Archived (boolean)
- `description`: Description
- `timeEntryCount`: Time Entry Count
- `channelRelatedInfo`: Channel Related Info
- `responseDueDate`: Response Due Date (datetime)
- `isDeleted`: Is Deleted (boolean)
- `modifiedBy`: Modified By
- `email`: Email (email)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `channelCode`: Channel Code
- `cf`: Custom Fields (API Names)
- `slaId`: Sla ID
- `layoutId`: Layout ID
- `assigneeId`: Assignee ID
- `teamId`: Team ID
- `attachmentCount`: Attachment Count
- `isEscalated`: Is Escalated (boolean)
- `category`: Category

### `zoho_desk_search_tickets`

**Search Tickets.** Searches tickets across the organization by free text (supports a trailing * wildcard), ticket number, requester email or phone, contact, account, assignee, status, priority or time range. Use it to resolve a ticket number like "#123" to a ticket ID. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across ticket fields; end with * for a prefix match, e.g. "refund*". |
| `ticketNumber` | string | no |  | Ticket Number. Ticket number without "#", e.g. "123". |
| `subject` | string | no |  | Subject. Text to match in the subject. |
| `email` | string | no |  | Email. Requester email. |
| `phone` | string | no |  | Phone. Requester phone. |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `accountId` | string | no |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Ticket status name, e.g. "Open", "On Hold", "Escalated" or "Closed". Custom statuses are listed by List Fields (module tickets, field status). |
| `priority` | string | no |  | Priority. Priority name, e.g. "High". |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tickets`: Tickets
- `tickets[].modifiedTime`: Modified Time (datetime)
- `tickets[].subCategory`: Sub Category
- `tickets[].statusType`: Status Type
- `tickets[].subject`: Subject
- `tickets[].dueDate`: Due Date (datetime)
- `tickets[].departmentId`: Department ID
- `tickets[].channel`: Channel
- `tickets[].onholdTime`: Onhold Time (datetime)
- `tickets[].language`: Language
- `tickets[].resolution`: Resolution
- `tickets[].sharedDepartments`: Shared Departments
- `tickets[].closedTime`: Closed Time (datetime)
- `tickets[].isOverDue`: Is Over Due (boolean)
- `tickets[].contact`: Contact
- `tickets[].contact.id`: ID
- `tickets[].contact.firstName`: First Name
- `tickets[].contact.lastName`: Last Name
- `tickets[].contact.email`: Email (email)
- `tickets[].contact.mobile`: Mobile
- `tickets[].contact.phone`: Phone
- `tickets[].contact.type`: Type
- `tickets[].contact.account`: Account
- `tickets[].contact.account.website`: Website (url)
- `tickets[].contact.account.accountName`: Account Name
- `tickets[].contact.account.id`: ID
- `tickets[].createdTime`: Created Time (datetime)
- `tickets[].id`: ID
- `tickets[].customerResponseTime`: Customer Response Time (datetime)
- `tickets[].parentTicket`: Parent Ticket
- `tickets[].productId`: Product ID
- `tickets[].contactId`: Contact ID
- `tickets[].threadCount`: Thread Count
- `tickets[].secondaryContacts`: Secondary Contacts
- `tickets[].priority`: Priority
- `tickets[].classification`: Classification
- `tickets[].commentCount`: Comment Count
- `tickets[].accountId`: Account ID
- `tickets[].phone`: Phone
- `tickets[].webUrl`: Web URL (url)
- `tickets[].assignee`: Assignee
- `tickets[].assignee.photoURL`: Photo URL (image)
- `tickets[].assignee.firstName`: First Name
- `tickets[].assignee.lastName`: Last Name
- `tickets[].assignee.emailId`: Email ID (email)
- `tickets[].assignee.id`: ID
- `tickets[].assignee.zuid`: Zuid
- `tickets[].isSpam`: Is Spam (boolean)
- `tickets[].childTicketCount`: Child Ticket Count
- `tickets[].status`: Status
- `tickets[].entitySkills`: Entity Skills
- `tickets[].ticketNumber`: Ticket Number
- `tickets[].customFields`: Custom Fields
- `tickets[].isArchived`: Is Archived (boolean)
- `tickets[].isRead`: Is Read (boolean)
- `tickets[].description`: Description
- `tickets[].responseDueDate`: Response Due Date (datetime)
- `tickets[].modifiedBy`: Modified By
- `tickets[].department`: Department
- `tickets[].department.name`: Name
- `tickets[].department.id`: ID
- `tickets[].email`: Email (email)
- `tickets[].product`: Product
- `tickets[].cf`: Custom Fields (API Names)
- `tickets[].slaId`: Sla ID
- `tickets[].relationshipType`: Relationship Type
- `tickets[].lastThread`: Last Thread
- `tickets[].team`: Team
- `tickets[].layoutId`: Layout ID
- `tickets[].assigneeId`: Assignee ID
- `tickets[].createdBy`: Created By
- `tickets[].teamId`: Team ID
- `tickets[].isEscalated`: Is Escalated (boolean)
- `tickets[].category`: Category
- `count`: Count (number)

### `zoho_desk_delete_tickets`

**Delete Tickets.** Moves one or more tickets to the recycle bin, where an admin can still restore them. Repeating the call on already-deleted tickets changes nothing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketIds` | array | yes |  | Ticket IDs. Ticket IDs to delete (from List Tickets or Search Tickets). |

Output fields:

- `success`: Success (boolean)
- `ticketIds`: Ticket IDs

### `zoho_desk_close_tickets`

**Close Tickets.** Sets the status of one or more tickets to Closed in one call. Use Update Ticket for any other status. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketIds` | array | yes |  | Ticket IDs. Ticket IDs to close. |

Output fields:

- `success`: Success (boolean)
- `ticketIds`: Ticket IDs

### `zoho_desk_update_many_tickets`

**Update Many Tickets.** Sets one field (by API name, e.g. "priority" or "cf_region") to the same value on several tickets at once. Use Update Ticket to change several fields on one ticket. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketIds` | array | yes |  | Ticket IDs. Ticket IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set, e.g. "priority" (names from List Fields). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `success`: Success (boolean)
- `ticketIds`: Ticket IDs

### `zoho_desk_merge_tickets`

**Merge Tickets.** Merges the listed tickets into the target ticket, combining their threads, comments and attachments; the merged tickets are removed. This cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Target Ticket ID. ID of the ticket the others are merged into. |
| `ticketIds` | array | yes |  | Ticket IDs. IDs of the tickets to merge into the target ticket. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `subCategory`: Sub Category
- `statusType`: Status Type
- `subject`: Subject
- `dueDate`: Due Date (datetime)
- `departmentId`: Department ID
- `channel`: Channel
- `onholdTime`: Onhold Time (datetime)
- `language`: Language
- `source`: Source
- `source.appName`: App Name
- `source.extId`: Ext ID
- `source.permalink`: Permalink
- `source.type`: Type
- `source.uuid`: Uuid
- `source.appPhotoURL`: App Photo URL (image)
- `resolution`: Resolution
- `sharedDepartments`: Shared Departments
- `closedTime`: Closed Time (datetime)
- `approvalCount`: Approval Count
- `isOverDue`: Is Over Due (boolean)
- `isTrashed`: Is Trashed (boolean)
- `createdTime`: Created Time (datetime)
- `id`: ID
- `isResponseOverdue`: Is Response Overdue (boolean)
- `customerResponseTime`: Customer Response Time (datetime)
- `productId`: Product ID
- `contactId`: Contact ID
- `threadCount`: Thread Count
- `secondaryContacts`: Secondary Contacts
- `priority`: Priority
- `classification`: Classification
- `commentCount`: Comment Count
- `taskCount`: Task Count
- `accountId`: Account ID
- `phone`: Phone
- `webUrl`: Web URL (url)
- `isSpam`: Is Spam (boolean)
- `status`: Status
- `entitySkills`: Entity Skills
- `ticketNumber`: Ticket Number
- `customFields`: Custom Fields
- `isArchived`: Is Archived (boolean)
- `description`: Description
- `timeEntryCount`: Time Entry Count
- `channelRelatedInfo`: Channel Related Info
- `responseDueDate`: Response Due Date (datetime)
- `isDeleted`: Is Deleted (boolean)
- `modifiedBy`: Modified By
- `email`: Email (email)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `channelCode`: Channel Code
- `cf`: Custom Fields (API Names)
- `slaId`: Sla ID
- `layoutId`: Layout ID
- `assigneeId`: Assignee ID
- `teamId`: Team ID
- `attachmentCount`: Attachment Count
- `isEscalated`: Is Escalated (boolean)
- `category`: Category

### `zoho_desk_move_ticket`

**Move Ticket.** Moves one ticket to another department (from List Departments). Moving to the department it is already in changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `departmentId` | string | yes |  | Department ID. Department to move the ticket to (from List Departments). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `departmentId`: Department ID

### `zoho_desk_list_ticket_history`

**List Ticket History.** Lists the audit history of one ticket: field changes, comments, attachments and other events, with who did them and when. Narrow it with Event Filter, Field Name or Agent ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `agentId` | string | no |  | Agent ID. Only events by this agent (from List Agents). |
| `fieldName` | string | no |  | Field Name. Only changes to this field, by API name. |
| `eventFilter` | string | no |  | Event Filter. Only this kind of event. One of `"CommentHistory"`, `"TimeEntryHistory"`, `"TaskHistory"`, `"CallHistory"`, `"EventHistory"`, `"AttachmentHistory"`, `"ApprovalHistory"`, `"SuperviseHistory"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `history`: History
- `history[].eventName`: Event Name
- `history[].eventTime`: Event Time (datetime)
- `history[].actor`: Actor
- `history[].actor.id`: ID
- `history[].actor.name`: Name
- `history[].actor.type`: Type
- `history[].source`: Source
- `history[].eventInfo`: Event Info
- `history[].eventInfo[].propertyName`: Property Name
- `history[].eventInfo[].propertyValue`: Property Value
- `history[].eventInfo[].propertyValue.previousValue`: Previous Value
- `history[].eventInfo[].propertyValue.updatedValue`: Updated Value
- `history[].eventInfo[].propertyValue.type`: Type
- `history[].eventInfo[].propertyType`: Property Type
- `history[].eventInfo[].systemProperty`: System Property (boolean)
- `history[].actorInfo`: Actor Info
- `count`: Count (number)

### `zoho_desk_get_ticket_metrics`

**Get Ticket Metrics.** Gets one ticket's metrics: first response time, total response time, resolution time, response and reassign counts, reopen count and agents who handled it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `firstResponseTime`: First Response Time
- `totalResponseTime`: Total Response Time
- `responseCount`: Response Count
- `outgoingCount`: Outgoing Count
- `threadCount`: Thread Count
- `resolutionTime`: Resolution Time
- `reopenCount`: Reopen Count
- `reassignCount`: Reassign Count
- `stagingData`: Staging Data
- `stagingData[].status`: Status
- `stagingData[].handledTime`: Handled Time
- `agentsHandled`: Agents Handled
- `agentsHandled[].agentId`: Agent ID
- `agentsHandled[].agentName`: Agent Name
- `agentsHandled[].handlingTime`: Handling Time

### `zoho_desk_get_ticket_resolution`

**Get Ticket Resolution.** Gets the resolution note recorded on one ticket, with its author and last-modified time. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `author`: Author
- `author.id`: ID
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.email`: Email (email)
- `author.photoURL`: Photo URL (image)
- `modifiedTime`: Modified Time (datetime)
- `content`: Content

### `zoho_desk_update_ticket_resolution`

**Update Ticket Resolution.** Replaces the resolution note on one ticket, optionally emailing it to the contact. Use Delete Ticket Resolution to remove it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `content` | string | yes |  | Content. Resolution text. |
| `isNotifyContact` | string | no |  | Notify Contact. Yes emails the resolution to the ticket's contact. One of `true`, `false`. |

Output fields:

- `author`: Author
- `author.id`: ID
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.email`: Email (email)
- `author.photoURL`: Photo URL (image)
- `modifiedTime`: Modified Time (datetime)
- `content`: Content

### `zoho_desk_delete_ticket_resolution`

**Delete Ticket Resolution.** Permanently removes the resolution note from one ticket. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID

### `zoho_desk_count_tickets`

**Count Tickets.** Returns the number of tickets matching the filters (department, contact, assignee, category, created or modified time range), without returning the tickets. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `category` | string | no |  | Category. Ticket category. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma. |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma. |

Output fields:

- `count`: Count (number)

### `zoho_desk_list_ticket_tags`

**List Ticket Tags.** Lists the tags currently on one ticket. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `tags`: Tags
- `tags[].name`: Name
- `tags[].tagType`: Tag Type
- `tags[].id`: ID

### `zoho_desk_add_ticket_tags`

**Add Ticket Tags.** Adds tags to one ticket, creating tags that don't exist yet. Tags already on the ticket are kept. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `tags` | array | yes |  | Tags. Tag names to add, e.g. ["billing", "vip"]. |

Output fields:

- `data`: Data
- `data[].name`: Name
- `data[].tagType`: Tag Type
- `data[].id`: ID

### `zoho_desk_remove_ticket_tags`

**Remove Ticket Tags.** Removes the named tags from one ticket; other tags stay. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `tags` | array | yes |  | Tags. Tag names to remove. |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `tags`: Tags

### `zoho_desk_get_suggested_articles`

**Get Suggested Articles.** Gets knowledge-base articles Zoho suggests for one ticket, based on its content. Use Get Article for an article's full text and Link Articles To Ticket to record that one was used. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `departmentId` | string | no |  | Department ID. Department whose knowledge base to search (from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `articles`: Articles
- `count`: Count (number)

### `zoho_desk_link_articles_to_ticket`

**Link Articles To Ticket.** Records that the given knowledge-base articles (from Search Articles or Get Suggested Articles) were used to answer one ticket. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `articleIds` | array | yes |  | Article IDs. Article IDs that were used. |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `articleIds`: Article IDs

### `zoho_desk_mark_tickets_spam`

**Mark Tickets Spam.** Marks one or more tickets as spam (Is Spam = Yes) or clears the spam mark (No). Optionally marks their contacts as spam too. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketIds` | array | yes |  | Ticket IDs. Ticket IDs to mark. |
| `isSpam` | string | yes |  | Is Spam. Yes marks the tickets as spam, No removes the spam mark. One of `true`, `false`. |
| `contactSpam` | string | no |  | Mark Contacts As Spam. Yes also marks the tickets' contacts as spam. One of `true`, `false`. |
| `handleExistingTickets` | string | no |  | Include Contacts' Other Tickets. Yes also marks the other tickets of those contacts. One of `true`, `false`. |

Output fields:

- `success`: Success (boolean)
- `ticketIds`: Ticket IDs

### `zoho_desk_delete_spam_tickets`

**Delete Spam Tickets.** Permanently deletes tickets that are already marked as spam (see Mark Tickets Spam). This cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketIds` | array | yes |  | Ticket IDs. IDs of spam tickets to delete. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_ticket_followers`

**List Ticket Followers.** Lists the agents following one ticket. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `followers`: Followers
- `followers[].id`: ID
- `followers[].firstName`: First Name
- `followers[].lastName`: Last Name
- `followers[].email`: Email (email)
- `followers[].following`: Following
- `followers[].photoURL`: Photo URL (image)
- `count`: Count (number)

### `zoho_desk_add_ticket_followers`

**Add Ticket Followers.** Adds agents (from List Agents) as followers of one ticket so they get its updates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to add as followers. |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `followerIds`: Follower IDs

### `zoho_desk_remove_ticket_followers`

**Remove Ticket Followers.** Removes agents from the followers of one ticket. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to remove. |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `followerIds`: Follower IDs

### `zoho_desk_list_ticket_activities`

**List Ticket Activities.** Lists the activities (tasks, calls and events) linked to one ticket. Use List Ticket Tasks, List Ticket Calls or List Ticket Events for one kind. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed activities, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Sort field. One of `"activityTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `activities`: Activities
- `activities[].modifiedTime`: Modified Time (datetime)
- `activities[].statusType`: Status Type
- `activities[].subject`: Subject
- `activities[].completedTime`: Completed Time (datetime)
- `activities[].departmentId`: Department ID
- `activities[].dueDate`: Due Date (datetime)
- `activities[].creatorId`: Creator ID
- `activities[].ownerId`: Owner ID
- `activities[].isTrashed`: Is Trashed (boolean)
- `activities[].isCommented`: Is Commented (boolean)
- `activities[].createdTime`: Created Time (datetime)
- `activities[].startTime`: Start Time (datetime)
- `activities[].modifiedBy`: Modified By
- `activities[].modifiedBy.emailId`: Email ID (email)
- `activities[].modifiedBy.firstName`: First Name
- `activities[].modifiedBy.lastName`: Last Name
- `activities[].modifiedBy.photoURL`: Photo URL (image)
- `activities[].modifiedBy.id`: ID
- `activities[].id`: ID
- `activities[].direction`: Direction
- `activities[].callId`: Call ID
- `activities[].contactId`: Contact ID
- `activities[].activityTime`: Activity Time (datetime)
- `activities[].priority`: Priority
- `activities[].layoutId`: Layout ID
- `activities[].webUrl`: Web URL (url)
- `activities[].isSpam`: Is Spam (boolean)
- `activities[].category`: Category
- `activities[].activityType`: Activity Type
- `activities[].ticketId`: Ticket ID
- `activities[].status`: Status
- `count`: Count (number)

### `zoho_desk_list_ticket_calls`

**List Ticket Calls.** Lists the calls logged on one ticket. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed calls, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Sort field. One of `"startTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `calls`: Calls
- `calls[].id`: ID
- `calls[].layoutId`: Layout ID
- `calls[].departmentId`: Department ID
- `calls[].subject`: Subject
- `calls[].contactId`: Contact ID
- `calls[].startTime`: Start Time (datetime)
- `calls[].direction`: Direction
- `calls[].activityTime`: Activity Time (datetime)
- `calls[].ownerId`: Owner ID
- `calls[].status`: Status
- `calls[].statusType`: Status Type
- `calls[].priority`: Priority
- `calls[].createdTime`: Created Time (datetime)
- `calls[].modifiedTime`: Modified Time (datetime)
- `calls[].creatorId`: Creator ID
- `calls[].callId`: Call ID
- `calls[].completedTime`: Completed Time (datetime)
- `calls[].isCommented`: Is Commented (boolean)
- `calls[].modifiedBy`: Modified By
- `calls[].modifiedBy.emailId`: Email ID (email)
- `calls[].modifiedBy.firstName`: First Name
- `calls[].modifiedBy.lastName`: Last Name
- `calls[].modifiedBy.photoURL`: Photo URL (image)
- `calls[].modifiedBy.id`: ID
- `calls[].ticketId`: Ticket ID
- `calls[].webUrl`: Web URL (url)
- `calls[].isTrashed`: Is Trashed (boolean)
- `calls[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_ticket_events`

**List Ticket Events.** Lists the events (meetings and appointments) linked to one ticket. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed events, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Sort field. One of `"startTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `events`: Events
- `events[].callId`: Call ID
- `events[].modifiedTime`: Modified Time (datetime)
- `events[].statusType`: Status Type
- `events[].contactId`: Contact ID
- `events[].subject`: Subject
- `events[].completedTime`: Completed Time (datetime)
- `events[].departmentId`: Department ID
- `events[].creatorId`: Creator ID
- `events[].activityTime`: Activity Time (datetime)
- `events[].ownerId`: Owner ID
- `events[].priority`: Priority
- `events[].layoutId`: Layout ID
- `events[].isTrashed`: Is Trashed (boolean)
- `events[].isCommented`: Is Commented (boolean)
- `events[].webUrl`: Web URL (url)
- `events[].createdTime`: Created Time (datetime)
- `events[].startTime`: Start Time (datetime)
- `events[].modifiedBy`: Modified By
- `events[].modifiedBy.emailId`: Email ID (email)
- `events[].modifiedBy.firstName`: First Name
- `events[].modifiedBy.lastName`: Last Name
- `events[].modifiedBy.photoURL`: Photo URL (image)
- `events[].modifiedBy.id`: ID
- `events[].id`: ID
- `events[].isSpam`: Is Spam (boolean)
- `events[].category`: Category
- `events[].ticketId`: Ticket ID
- `events[].status`: Status
- `count`: Count (number)

### `zoho_desk_list_ticket_resolution_history`

**List Ticket Resolution History.** Lists the earlier versions of one ticket's resolution note, with who changed it and when. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `history`: History
- `history[].author`: Author
- `history[].author.id`: ID
- `history[].author.firstName`: First Name
- `history[].author.lastName`: Last Name
- `history[].author.email`: Email (email)
- `history[].author.photoURL`: Photo URL (image)
- `history[].modifiedTime`: Modified Time (datetime)
- `history[].content`: Content
- `count`: Count (number)

### `zoho_desk_mark_ticket_read`

**Mark Ticket Read.** Marks one ticket as read for the connected agent only. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID

### `zoho_desk_mark_ticket_unread`

**Mark Ticket Unread.** Marks one ticket as unread for the connected agent only. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID

### `zoho_desk_list_ticket_pins`

**List Ticket Pins.** Lists the comments and threads pinned on one ticket. The pin `id` is what Unpin Ticket Pin takes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `types` | array | no |  | Types. Only pins of these types. One of `"comments"`, `"threads"`. |

Output fields:

- `pins`: Pins
- `pins[].pinnedTime`: Pinned Time (datetime)
- `pins[].pinnedById`: Pinned By ID
- `pins[].entityPinned`: Entity Pinned
- `pins[].entityPinned.modifiedTime`: Modified Time (datetime)
- `pins[].entityPinned.attachments`: Attachments
- `pins[].entityPinned.encodedContent`: Encoded Content
- `pins[].entityPinned.commentedTime`: Commented Time (datetime)
- `pins[].entityPinned.isPublic`: Is Public (boolean)
- `pins[].entityPinned.id`: ID
- `pins[].entityPinned.contentType`: Content Type
- `pins[].entityPinned.content`: Content
- `pins[].entityPinned.commenterId`: Commenter ID
- `pins[].entityPinned.commenter`: Commenter
- `pins[].entityPinned.commenter.id`: ID
- `pins[].entityPinned.commenter.name`: Name
- `pins[].entityPinned.commenter.email`: Email (email)
- `pins[].entityPinned.commenter.photoURL`: Photo URL (image)
- `pins[].entityPinned.commenter.type`: Type
- `pins[].entityPinned.commenter.firstName`: First Name
- `pins[].entityPinned.commenter.lastName`: Last Name
- `pins[].entityPinned.commenter.roleName`: Role Name
- `pins[].entityPinned.impersonatedUser`: Impersonated User
- `pins[].isPublic`: Is Public (boolean)
- `pins[].id`: ID
- `pins[].type`: Type
- `count`: Count (number)

### `zoho_desk_create_ticket_pin`

**Pin To Ticket.** Pins one comment (from List Ticket Comments) or thread (from List Ticket Threads) to the top of a ticket. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `entityId` | string | yes |  | Comment or Thread ID. ID of the comment or thread to pin. |
| `type` | string | yes |  | Type. Whether Comment or Thread ID is a comment or a thread. One of `"COMMENTS"`, `"THREADS"`. |
| `isPublic` | string | no |  | Is Public. Yes shows the pin to the contact in the help center. One of `true`, `false`. |

Output fields:

- `pinnedTime`: Pinned Time (datetime)
- `pinnedById`: Pinned By ID
- `entityPinned`: Entity Pinned
- `entityPinned.modifiedTime`: Modified Time (datetime)
- `entityPinned.attachments`: Attachments
- `entityPinned.encodedContent`: Encoded Content
- `entityPinned.commentedTime`: Commented Time (datetime)
- `entityPinned.isPublic`: Is Public (boolean)
- `entityPinned.id`: ID
- `entityPinned.contentType`: Content Type
- `entityPinned.content`: Content
- `entityPinned.commenterId`: Commenter ID
- `entityPinned.commenter`: Commenter
- `entityPinned.commenter.id`: ID
- `entityPinned.commenter.name`: Name
- `entityPinned.commenter.email`: Email (email)
- `entityPinned.commenter.photoURL`: Photo URL (image)
- `entityPinned.commenter.type`: Type
- `entityPinned.commenter.firstName`: First Name
- `entityPinned.commenter.lastName`: Last Name
- `entityPinned.commenter.roleName`: Role Name
- `entityPinned.impersonatedUser`: Impersonated User
- `isPublic`: Is Public (boolean)
- `id`: ID
- `type`: Type

### `zoho_desk_unpin_ticket_pin`

**Unpin From Ticket.** Removes pins (the pin `id` from List Ticket Pins) from one ticket. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `pinIds` | array | yes |  | Pin IDs. Pin IDs to remove (from List Ticket Pins). |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_ticket_approvals`

**List Ticket Approvals.** Lists the approval requests on one ticket, optionally only Pending, Approved or Rejected ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `status` | string | no |  | Status. Only approvals with this status. One of `"Pending"`, `"Approved"`, `"Rejected"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `approvals`: Approvals
- `approvals[].approver`: Approver
- `approvals[].approver.id`: ID
- `approvals[].approver.firstName`: First Name
- `approvals[].approver.lastName`: Last Name
- `approvals[].approver.email`: Email (email)
- `approvals[].approver.photoURL`: Photo URL (image)
- `approvals[].requester`: Requester
- `approvals[].requester.id`: ID
- `approvals[].requester.firstName`: First Name
- `approvals[].requester.lastName`: Last Name
- `approvals[].requester.email`: Email (email)
- `approvals[].requester.photoURL`: Photo URL (image)
- `approvals[].requestedTime`: Requested Time (datetime)
- `approvals[].subject`: Subject
- `approvals[].description`: Description
- `approvals[].id`: ID
- `approvals[].status`: Status
- `approvals[].processedTime`: Processed Time (datetime)
- `count`: Count (number)

### `zoho_desk_create_ticket_approval`

**Create Ticket Approval.** Creates an approval request on one ticket, sent to the given approver agents (from List Agents). Not idempotent: each call creates a new request. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `approverIds` | array | yes |  | Approver IDs. Agent IDs who can approve. |
| `subject` | string | yes |  | Subject. What is being approved. |
| `description` | string | no |  | Description. Details for the approver. |

Output fields:

- `approvals`: Approvals
- `approvals[].approver`: Approver
- `approvals[].approver.id`: ID
- `approvals[].approver.firstName`: First Name
- `approvals[].approver.lastName`: Last Name
- `approvals[].approver.email`: Email (email)
- `approvals[].approver.photoURL`: Photo URL (image)
- `approvals[].requester`: Requester
- `approvals[].requester.id`: ID
- `approvals[].requester.firstName`: First Name
- `approvals[].requester.lastName`: Last Name
- `approvals[].requester.email`: Email (email)
- `approvals[].requester.photoURL`: Photo URL (image)
- `approvals[].requestedTime`: Requested Time (datetime)
- `approvals[].subject`: Subject
- `approvals[].description`: Description
- `approvals[].id`: ID
- `approvals[].status`: Status
- `approvals[].processedTime`: Processed Time (datetime)

### `zoho_desk_get_ticket_approval`

**Get Ticket Approval.** Gets one approval request on a ticket, with its status, requester, approver and timestamps. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `approvalId` | string | yes |  | Approval ID. Approval ID (from List Ticket Approvals). |

Output fields:

- `approver`: Approver
- `approver.id`: ID
- `approver.firstName`: First Name
- `approver.lastName`: Last Name
- `approver.email`: Email (email)
- `approver.photoURL`: Photo URL (image)
- `requester`: Requester
- `requester.id`: ID
- `requester.firstName`: First Name
- `requester.lastName`: Last Name
- `requester.email`: Email (email)
- `requester.photoURL`: Photo URL (image)
- `requestedTime`: Requested Time (datetime)
- `subject`: Subject
- `description`: Description
- `id`: ID
- `status`: Status
- `processedTime`: Processed Time (datetime)

### `zoho_desk_update_ticket_approval`

**Approve Or Reject Ticket Approval.** Approves or rejects one pending approval request on a ticket. Only an agent named as its approver can do this. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `approvalId` | string | yes |  | Approval ID. Approval ID (from List Ticket Approvals). |
| `status` | string | yes |  | Decision. Approved or Rejected. One of `"Approved"`, `"Rejected"`. |

Output fields:

- `approver`: Approver
- `approver.id`: ID
- `approver.firstName`: First Name
- `approver.lastName`: Last Name
- `approver.email`: Email (email)
- `approver.photoURL`: Photo URL (image)
- `requester`: Requester
- `requester.id`: ID
- `requester.firstName`: First Name
- `requester.lastName`: Last Name
- `requester.email`: Email (email)
- `requester.photoURL`: Photo URL (image)
- `requestedTime`: Requested Time (datetime)
- `subject`: Subject
- `description`: Description
- `id`: ID
- `status`: Status
- `processedTime`: Processed Time (datetime)

### `zoho_desk_list_ticket_threads`

**List Ticket Threads.** Lists the threads (emails and channel messages) on one ticket, with a summary of each. Use Get Ticket Thread for a thread's full content and attachments. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `threads`: Threads
- `threads[].id`: ID
- `threads[].channel`: Channel
- `threads[].canReply`: Can Reply (boolean)
- `threads[].contentType`: Content Type
- `threads[].hasAttach`: Has Attach (boolean)
- `threads[].status`: Status
- `threads[].summary`: Summary
- `threads[].author`: Author
- `threads[].author.photoURL`: Photo URL (image)
- `threads[].author.firstName`: First Name
- `threads[].author.lastName`: Last Name
- `threads[].author.name`: Name
- `threads[].author.id`: ID
- `threads[].author.type`: Type
- `threads[].author.email`: Email (email)
- `threads[].attachmentCount`: Attachment Count
- `threads[].sentiment`: Sentiment
- `threads[].aspects`: Aspects
- `threads[].channelRelatedInfo`: Channel Related Info
- `threads[].respondedIn`: Responded In
- `threads[].lastRatingIconURL`: Last Rating Icon URL (image)
- `threads[].readReceipts`: Read Receipts
- `threads[].impersonatedUser`: Impersonated User
- `threads[].isDescriptionThread`: Is Description Thread (boolean)
- `threads[].source`: Source
- `threads[].source.extId`: Ext ID
- `threads[].source.appName`: App Name
- `threads[].source.appPhotoURL`: App Photo URL (image)
- `threads[].source.permalink`: Permalink
- `threads[].source.type`: Type
- `threads[].keyWords`: Key Words
- `threads[].actions`: Actions
- `threads[].visibility`: Visibility
- `threads[].createdTime`: Created Time (datetime)
- `threads[].direction`: Direction
- `threads[].cc`: Cc (email)
- `threads[].responderId`: Responder ID
- `threads[].bcc`: Bcc (email)
- `threads[].to`: To (email)
- `threads[].fromEmailAddress`: From Email Address (email)
- `threads[].isForward`: Is Forward (boolean)
- `count`: Count (number)

### `zoho_desk_get_ticket_thread`

**Get Ticket Thread.** Gets one thread on a ticket with its full content (HTML `content` and `plainText`) and its attachments; the attachment ids feed Download Thread Attachment. Long content is fetched in full, never truncated. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `threadId` | string | yes |  | Thread ID. Thread ID (from List Ticket Threads or Get Latest Ticket Thread). |

Output fields:

- `attachments`: Attachments
- `content`: Content
- `id`: ID
- `channel`: Channel
- `canReply`: Can Reply (boolean)
- `contentType`: Content Type
- `hasAttach`: Has Attach (boolean)
- `status`: Status
- `replyTo`: Reply To (email)
- `summary`: Summary
- `author`: Author
- `author.photoURL`: Photo URL (image)
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.name`: Name
- `author.id`: ID
- `author.type`: Type
- `author.email`: Email (email)
- `attachmentCount`: Attachment Count
- `sentiment`: Sentiment
- `aspects`: Aspects
- `plainText`: Plain Text
- `channelRelatedInfo`: Channel Related Info
- `readReceipts`: Read Receipts
- `impersonatedUser`: Impersonated User
- `source`: Source
- `source.extId`: Ext ID
- `source.appName`: App Name
- `source.appPhotoURL`: App Photo URL (image)
- `source.permalink`: Permalink
- `source.type`: Type
- `isDescriptionThread`: Is Description Thread (boolean)
- `isContentTruncated`: Is Content Truncated (boolean)
- `keyWords`: Key Words
- `fullContentURL`: Full Content URL (url)
- `actions`: Actions
- `visibility`: Visibility
- `createdTime`: Created Time (datetime)
- `direction`: Direction
- `cc`: Cc (email)
- `responderId`: Responder ID
- `bcc`: Bcc (email)
- `to`: To (email)
- `fromEmailAddress`: From Email Address (email)
- `isForward`: Is Forward (boolean)

### `zoho_desk_get_latest_ticket_thread`

**Get Latest Ticket Thread.** Gets the most recent thread on one ticket, optionally only public or only incoming (customer) threads. Use it to read the customer's latest message before replying. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `needPublic` | string | no |  | Public Only. Yes returns the latest public thread only. One of `true`, `false`. |
| `needIncomingThread` | string | no |  | Incoming Only. Yes returns the latest incoming (customer) thread only. One of `true`, `false`. |

Output fields:

- `attachments`: Attachments
- `content`: Content
- `id`: ID
- `channel`: Channel
- `canReply`: Can Reply (boolean)
- `contentType`: Content Type
- `hasAttach`: Has Attach (boolean)
- `status`: Status
- `replyTo`: Reply To (email)
- `summary`: Summary
- `author`: Author
- `author.photoURL`: Photo URL (image)
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.name`: Name
- `author.id`: ID
- `author.type`: Type
- `author.email`: Email (email)
- `attachmentCount`: Attachment Count
- `sentiment`: Sentiment
- `aspects`: Aspects
- `channelRelatedInfo`: Channel Related Info
- `readReceipts`: Read Receipts
- `impersonatedUser`: Impersonated User
- `source`: Source
- `source.extId`: Ext ID
- `source.appName`: App Name
- `source.appPhotoURL`: App Photo URL (image)
- `source.permalink`: Permalink
- `source.type`: Type
- `isDescriptionThread`: Is Description Thread (boolean)
- `isContentTruncated`: Is Content Truncated (boolean)
- `keyWords`: Key Words
- `fullContentURL`: Full Content URL (url)
- `actions`: Actions
- `visibility`: Visibility
- `createdTime`: Created Time (datetime)
- `direction`: Direction
- `cc`: Cc (email)
- `responderId`: Responder ID
- `bcc`: Bcc (email)
- `to`: To (email)
- `fromEmailAddress`: From Email Address (email)
- `isForward`: Is Forward (boolean)

### `zoho_desk_list_ticket_conversations`

**List Ticket Conversations.** Lists one ticket's threads and comments together in time order, the whole conversation in one call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `conversations`: Conversations
- `conversations[].sentiment`: Sentiment
- `conversations[].isDescriptionThread`: Is Description Thread (boolean)
- `conversations[].canReply`: Can Reply (boolean)
- `conversations[].bcc`: Bcc (email)
- `conversations[].channel`: Channel
- `conversations[].aspects`: Aspects
- `conversations[].source`: Source
- `conversations[].source.extId`: Ext ID
- `conversations[].source.appName`: App Name
- `conversations[].source.appPhotoURL`: App Photo URL (image)
- `conversations[].source.permalink`: Permalink
- `conversations[].source.type`: Type
- `conversations[].type`: Type
- `conversations[].lastRatingIconURL`: Last Rating Icon URL (image)
- `conversations[].impersonatedUser`: Impersonated User
- `conversations[].channelRelatedInfo`: Channel Related Info
- `conversations[].createdTime`: Created Time (datetime)
- `conversations[].id`: ID
- `conversations[].contentType`: Content Type
- `conversations[].direction`: Direction
- `conversations[].summary`: Summary
- `conversations[].cc`: Cc (email)
- `conversations[].keyWords`: Key Words
- `conversations[].visibility`: Visibility
- `conversations[].author`: Author
- `conversations[].author.photoURL`: Photo URL (image)
- `conversations[].author.firstName`: First Name
- `conversations[].author.lastName`: Last Name
- `conversations[].author.name`: Name
- `conversations[].author.id`: ID
- `conversations[].author.type`: Type
- `conversations[].author.email`: Email (email)
- `conversations[].isForward`: Is Forward (boolean)
- `conversations[].hasAttach`: Has Attach (boolean)
- `conversations[].responderId`: Responder ID
- `conversations[].respondedIn`: Responded In
- `conversations[].attachmentCount`: Attachment Count
- `conversations[].readReceipts`: Read Receipts
- `conversations[].to`: To (email)
- `conversations[].fromEmailAddress`: From Email Address (email)
- `conversations[].actions`: Actions
- `conversations[].actions[].method`: Method
- `conversations[].actions[].rel`: Rel
- `conversations[].actions[].href`: Download URL (url)
- `conversations[].status`: Status
- `conversations[].modifiedTime`: Modified Time (datetime)
- `conversations[].attachments`: Attachments
- `conversations[].encodedContent`: Encoded Content
- `conversations[].commentedTime`: Commented Time (datetime)
- `conversations[].isPublic`: Is Public (boolean)
- `conversations[].content`: Content
- `conversations[].commenterId`: Commenter ID
- `conversations[].commenter`: Commenter
- `conversations[].commenter.id`: ID
- `conversations[].commenter.name`: Name
- `conversations[].commenter.email`: Email (email)
- `conversations[].commenter.photoURL`: Photo URL (image)
- `conversations[].commenter.type`: Type
- `conversations[].commenter.firstName`: First Name
- `conversations[].commenter.lastName`: Last Name
- `conversations[].commenter.roleName`: Role Name
- `count`: Count (number)

### `zoho_desk_list_reply_addresses`

**List Reply Addresses.** Lists the From email addresses configured for one department. Send Ticket Reply and Create Draft Reply need one of these as From Address; prefer a verified, active one. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `isActive` | string | no |  | Active Only. Yes returns only active addresses. One of `true`, `false`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `addresses`: Addresses
- `addresses[].departmentId`: Department ID
- `addresses[].displayName`: Display Name
- `addresses[].createdTime`: Created Time (datetime)
- `addresses[].modifiedTime`: Modified Time (datetime)
- `addresses[].serviceProviderType`: Service Provider Type
- `addresses[].issues`: Issues
- `addresses[].smtpDetails`: Smtp Details
- `addresses[].isDepartmentDefault`: Is Department Default (boolean)
- `addresses[].id`: ID
- `addresses[].isActive`: Is Active (boolean)
- `addresses[].createdBy`: Created By
- `addresses[].createdBy.id`: ID
- `addresses[].createdBy.firstName`: First Name
- `addresses[].createdBy.lastName`: Last Name
- `addresses[].createdBy.email`: Email (email)
- `addresses[].createdBy.photoURL`: Photo URL (image)
- `addresses[].modifiedBy`: Modified By
- `addresses[].address`: Address (email)
- `addresses[].isVerified`: Is Verified (boolean)
- `count`: Count (number)

### `zoho_desk_send_ticket_reply`

**Send Ticket Reply.** Sends an email reply to the customer on one ticket, from one of the department's From addresses (List Reply Addresses). The email goes out immediately; use Create Draft Reply to leave it for a human to review. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `content` | string | yes |  | Content. Reply body. HTML unless Content Type is plainText. |
| `fromEmailAddress` | string | yes |  | From Address. Sender address; must be one of the department's From addresses (from List Reply Addresses). |
| `to` | string | no |  | To. Recipient email addresses, comma-separated. Defaults to the ticket's contact when empty. |
| `cc` | string | no |  | CC. CC email addresses, comma-separated. |
| `bcc` | string | no |  | BCC. BCC email addresses, comma-separated. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |
| `inReplyToThreadId` | string | no |  | In Reply To Thread ID. Thread ID being answered (from List Ticket Threads). |
| `ticketStatus` | string | no |  | Ticket Status After Reply. Status to set on the ticket after sending, e.g. "On Hold" or "Closed". |

Output fields:

- `attachments`: Attachments
- `content`: Content
- `id`: ID
- `channel`: Channel
- `canReply`: Can Reply (boolean)
- `contentType`: Content Type
- `hasAttach`: Has Attach (boolean)
- `status`: Status
- `replyTo`: Reply To
- `summary`: Summary
- `author`: Author
- `author.photoURL`: Photo URL (image)
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.name`: Name
- `author.id`: ID
- `author.type`: Type
- `author.email`: Email (email)
- `attachmentCount`: Attachment Count
- `channelRelatedInfo`: Channel Related Info
- `respondedIn`: Responded In
- `readReceipts`: Read Receipts
- `impersonatedUser`: Impersonated User
- `source`: Source
- `source.extId`: Ext ID
- `source.appName`: App Name
- `source.appPhotoURL`: App Photo URL (image)
- `source.permalink`: Permalink
- `source.type`: Type
- `isDescriptionThread`: Is Description Thread (boolean)
- `isContentTruncated`: Is Content Truncated (boolean)
- `fullContentURL`: Full Content URL (url)
- `actions`: Actions
- `visibility`: Visibility
- `createdTime`: Created Time (datetime)
- `direction`: Direction
- `cc`: Cc (email)
- `responderId`: Responder ID
- `bcc`: Bcc (email)
- `to`: To (email)
- `fromEmailAddress`: From Email Address (email)
- `isForward`: Is Forward (boolean)

### `zoho_desk_create_draft_reply`

**Create Draft Reply.** Saves an email reply on one ticket as a draft for an agent to review and send; nothing is emailed. Not idempotent: each call creates another draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `content` | string | yes |  | Content. Reply body. HTML unless Content Type is plainText. |
| `fromEmailAddress` | string | yes |  | From Address. Sender address; must be one of the department's From addresses (from List Reply Addresses). |
| `to` | string | no |  | To. Recipient email addresses, comma-separated. Defaults to the ticket's contact when empty. |
| `cc` | string | no |  | CC. CC email addresses, comma-separated. |
| `bcc` | string | no |  | BCC. BCC email addresses, comma-separated. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |
| `inReplyToThreadId` | string | no |  | In Reply To Thread ID. Thread ID being answered (from List Ticket Threads). |

Output fields:

- `attachments`: Attachments
- `content`: Content
- `id`: ID
- `channel`: Channel
- `canReply`: Can Reply (boolean)
- `contentType`: Content Type
- `hasAttach`: Has Attach (boolean)
- `status`: Status
- `replyTo`: Reply To
- `summary`: Summary
- `author`: Author
- `author.photoURL`: Photo URL (image)
- `author.firstName`: First Name
- `author.lastName`: Last Name
- `author.name`: Name
- `author.id`: ID
- `author.type`: Type
- `author.email`: Email (email)
- `attachmentCount`: Attachment Count
- `channelRelatedInfo`: Channel Related Info
- `readReceipts`: Read Receipts
- `impersonatedUser`: Impersonated User
- `source`: Source
- `source.extId`: Ext ID
- `source.appName`: App Name
- `source.appPhotoURL`: App Photo URL (image)
- `source.permalink`: Permalink
- `source.type`: Type
- `isDescriptionThread`: Is Description Thread (boolean)
- `isContentTruncated`: Is Content Truncated (boolean)
- `fullContentURL`: Full Content URL (url)
- `visibility`: Visibility
- `createdTime`: Created Time (datetime)
- `actions`: Actions
- `actions[].method`: Method
- `actions[].rel`: Rel
- `actions[].href`: Download URL (url)
- `direction`: Direction
- `cc`: Cc (email)
- `responderId`: Responder ID
- `bcc`: Bcc (email)
- `to`: To (email)
- `fromEmailAddress`: From Email Address (email)
- `isForward`: Is Forward (boolean)

### `zoho_desk_download_thread_attachment`

**Download Thread Attachment.** Downloads one file attached to a ticket thread and returns it as a file. Thread and attachment IDs come from Get Ticket Thread (`attachments[].id`). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `threadId` | string | yes |  | Thread ID. Thread ID (from List Ticket Threads or Get Latest Ticket Thread). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID from Get Ticket Thread (`attachments[].id`). |

Output fields:

- `fileName`: File Name
- `file`: File (url)

### `zoho_desk_list_ticket_comments`

**List Ticket Comments.** Lists the comments on one ticket, both private (agent-only) and public. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].attachments`: Attachments
- `comments[].encodedContent`: Encoded Content
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].isPublic`: Is Public (boolean)
- `comments[].id`: ID
- `comments[].contentType`: Content Type
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `count`: Count (number)

### `zoho_desk_get_ticket_comment`

**Get Ticket Comment.** Gets one comment on a ticket, with its author, visibility and attachments. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Ticket Comments). |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `attachments`: Attachments
- `encodedContent`: Encoded Content
- `commentedTime`: Commented Time (datetime)
- `isPublic`: Is Public (boolean)
- `id`: ID
- `contentType`: Content Type
- `content`: Content
- `commenterId`: Commenter ID
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User

### `zoho_desk_create_ticket_comment`

**Create Ticket Comment.** Adds a comment to one ticket; private by default so only agents see it, or public when Is Public is Yes. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `isPublic` | string | no |  | Is Public. Yes shows the comment to the contact; No keeps it agent-only. One of `true`, `false`. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `attachments`: Attachments
- `encodedContent`: Encoded Content
- `commentedTime`: Commented Time (datetime)
- `isPublic`: Is Public (boolean)
- `id`: ID
- `contentType`: Content Type
- `content`: Content
- `commenterId`: Commenter ID
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User

### `zoho_desk_update_ticket_comment`

**Update Ticket Comment.** Replaces the text of one ticket comment, and optionally its visibility. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Ticket Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `isPublic` | string | no |  | Is Public. Yes shows the comment to the contact; No keeps it agent-only. One of `true`, `false`. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `modifiedTime`: Modified Time (datetime)
- `attachments`: Attachments
- `encodedContent`: Encoded Content
- `commentedTime`: Commented Time (datetime)
- `isPublic`: Is Public (boolean)
- `id`: ID
- `contentType`: Content Type
- `content`: Content
- `commenterId`: Commenter ID
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User

### `zoho_desk_delete_ticket_comment`

**Delete Ticket Comment.** Permanently deletes one comment from a ticket. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Ticket Comments). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `commentId`: Comment ID

### `zoho_desk_get_ticket_comment_history`

**Get Ticket Comment History.** Lists the earlier versions of one ticket comment, with who edited it and when. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Ticket Comments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `history`: History
- `history[].attachments`: Attachments
- `history[].commentedTime`: Commented Time (datetime)
- `history[].isPublic`: Is Public (boolean)
- `history[].contentType`: Content Type
- `history[].commenterId`: Commenter ID
- `history[].content`: Content
- `history[].commenter`: Commenter
- `history[].commenter.id`: ID
- `history[].commenter.name`: Name
- `history[].commenter.email`: Email (email)
- `history[].commenter.photoURL`: Photo URL (image)
- `history[].commenter.type`: Type
- `history[].commenter.firstName`: First Name
- `history[].commenter.lastName`: Last Name
- `history[].commenter.roleName`: Role Name
- `count`: Count (number)

### `zoho_desk_list_ticket_attachments`

**List Ticket Attachments.** Lists the files attached directly to one ticket, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `isPublic` | string | no |  | Public Only. Yes returns only public attachments, No only private ones. One of `true`, `false`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].isPublic`: Is Public (boolean)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_ticket_attachment`

**Upload Ticket Attachment.** Uploads a file and attaches it to one ticket, private unless Is Public is Yes. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |
| `isPublic` | string | no |  | Is Public. Yes shows the file to the contact in the help center. One of `true`, `false`. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `isPublic`: Is Public (boolean)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_ticket_attachment`

**Delete Ticket Attachment.** Permanently deletes one file attached to a ticket (attachment ID from List Ticket Attachments). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Ticket Attachments). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `attachmentId`: Attachment ID

### `zoho_desk_list_contacts`

**List Contacts.** Lists contacts in an organization, optionally from a view. Use Search Contacts to find contacts by name, email or phone. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | no |  | View ID. Contact view ID (from List Views, module contacts). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"firstName"`, `"lastName"`, `"email"`, `"phone"`, `"account"`, `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: ID
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].accountCount`: Account Count
- `contacts[].email`: Email (email)
- `contacts[].secondaryEmail`: Secondary Email (email)
- `contacts[].mobile`: Mobile
- `contacts[].phone`: Phone
- `contacts[].type`: Type
- `contacts[].createdTime`: Created Time (datetime)
- `contacts[].ownerId`: Owner ID
- `contacts[].accountId`: Account ID
- `contacts[].zohoCRMContact`: Zoho CRM Contact
- `contacts[].isAnonymous`: Is Anonymous (boolean)
- `contacts[].isEndUser`: Is End User (boolean)
- `contacts[].webUrl`: Web URL (url)
- `contacts[].photoURL`: Photo URL (image)
- `contacts[].customerHappiness`: Customer Happiness
- `contacts[].customerHappiness.badPercentage`: Bad Percentage
- `contacts[].customerHappiness.okPercentage`: Ok Percentage
- `contacts[].customerHappiness.goodPercentage`: Good Percentage
- `contacts[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_get_contact`

**Get Contact.** Gets one contact by ID with all fields, including account, owner and custom fields (`cf`). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `firstName`: First Name
- `lastName`: Last Name
- `facebook`: Facebook
- `twitter`: Twitter
- `accountCount`: Account Count
- `email`: Email (email)
- `secondaryEmail`: Secondary Email (email)
- `mobile`: Mobile
- `phone`: Phone
- `city`: City
- `country`: Country
- `state`: State
- `street`: Street
- `zip`: Zip
- `description`: Description
- `title`: Title
- `type`: Type
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `language`: Language
- `accountId`: Account ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `zohoCRMContact`: Zoho CRM Contact
- `isFollowing`: Is Following (boolean)
- `isAnonymous`: Is Anonymous (boolean)
- `isDeleted`: Is Deleted (boolean)
- `isEndUser`: Is End User (boolean)
- `webUrl`: Web URL (url)
- `photoURL`: Photo URL (image)
- `customerHappiness`: Customer Happiness
- `customerHappiness.badPercentage`: Bad Percentage
- `customerHappiness.okPercentage`: Ok Percentage
- `customerHappiness.goodPercentage`: Good Percentage
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_create_contact`

**Create Contact.** Creates a contact; Last Name is required. Search Contacts first to avoid duplicates: this always creates a new contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `lastName` | string | yes |  | Last Name. Last name. |
| `firstName` | string | no |  | First Name. First name. |
| `email` | string | no |  | Email. Primary email. |
| `secondaryEmail` | string | no |  | Secondary Email. Secondary email. |
| `phone` | string | no |  | Phone. Phone number. |
| `mobile` | string | no |  | Mobile. Mobile number. |
| `accountId` | string | no |  | Account ID. Account the contact belongs to (from Search Accounts). |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the contact (from List Agents). |
| `title` | string | no |  | Title. Job title. |
| `type` | string | no |  | Type. Contact type. |
| `description` | string | no |  | Description. Notes about the contact. |
| `street` | string | no |  | Street. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `zip` | string | no |  | Zip. Postal code. |
| `country` | string | no |  | Country. Country. |
| `language` | string | no |  | Language. Preferred language, e.g. "English". |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module contacts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `firstName`: First Name
- `lastName`: Last Name
- `facebook`: Facebook
- `twitter`: Twitter
- `accountCount`: Account Count
- `email`: Email (email)
- `secondaryEmail`: Secondary Email (email)
- `mobile`: Mobile
- `phone`: Phone
- `city`: City
- `country`: Country
- `state`: State
- `street`: Street
- `zip`: Zip
- `description`: Description
- `title`: Title
- `type`: Type
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `language`: Language
- `accountId`: Account ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `zohoCRMContact`: Zoho CRM Contact
- `isFollowing`: Is Following (boolean)
- `isAnonymous`: Is Anonymous (boolean)
- `isDeleted`: Is Deleted (boolean)
- `isEndUser`: Is End User (boolean)
- `webUrl`: Web URL (url)
- `photoURL`: Photo URL (image)
- `customerHappiness`: Customer Happiness
- `customerHappiness.badPercentage`: Bad Percentage
- `customerHappiness.okPercentage`: Ok Percentage
- `customerHappiness.goodPercentage`: Good Percentage
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_update_contact`

**Update Contact.** Updates only the fields you set on one contact; fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `lastName` | string | no |  | Last Name. Last name. |
| `firstName` | string | no |  | First Name. First name. |
| `email` | string | no |  | Email. Primary email. |
| `secondaryEmail` | string | no |  | Secondary Email. Secondary email. |
| `phone` | string | no |  | Phone. Phone number. |
| `mobile` | string | no |  | Mobile. Mobile number. |
| `accountId` | string | no |  | Account ID. Account the contact belongs to (from Search Accounts). |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the contact (from List Agents). |
| `title` | string | no |  | Title. Job title. |
| `type` | string | no |  | Type. Contact type. |
| `description` | string | no |  | Description. Notes about the contact. |
| `street` | string | no |  | Street. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `zip` | string | no |  | Zip. Postal code. |
| `country` | string | no |  | Country. Country. |
| `language` | string | no |  | Language. Preferred language, e.g. "English". |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module contacts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `firstName`: First Name
- `lastName`: Last Name
- `facebook`: Facebook
- `twitter`: Twitter
- `accountCount`: Account Count
- `email`: Email (email)
- `secondaryEmail`: Secondary Email (email)
- `mobile`: Mobile
- `phone`: Phone
- `city`: City
- `country`: Country
- `state`: State
- `street`: Street
- `zip`: Zip
- `description`: Description
- `title`: Title
- `type`: Type
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `language`: Language
- `accountId`: Account ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `isFollowing`: Is Following (boolean)
- `zohoCRMContact`: Zoho CRM Contact
- `isAnonymous`: Is Anonymous (boolean)
- `isDeleted`: Is Deleted (boolean)
- `isEndUser`: Is End User (boolean)
- `webUrl`: Web URL (url)
- `photoURL`: Photo URL (image)
- `customerHappiness`: Customer Happiness
- `customerHappiness.badPercentage`: Bad Percentage
- `customerHappiness.okPercentage`: Ok Percentage
- `customerHappiness.goodPercentage`: Good Percentage
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_delete_contacts`

**Delete Contacts.** Moves one or more contacts to the recycle bin, where an admin can restore them. Needs the Desk.contacts.DELETE scope. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to delete. |

Output fields:

- `success`: Success (boolean)
- `contactIds`: Contact IDs

### `zoho_desk_search_contacts`

**Search Contacts.** Searches contacts by free text (supports a trailing * wildcard), name, email, phone, mobile, account name or time range. Use it to resolve an email address to a Contact ID before creating a ticket. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across contact fields; end with * for a prefix match. |
| `email` | string | no |  | Email. Exact email address. |
| `phone` | string | no |  | Phone. Phone number. |
| `mobile` | string | no |  | Mobile. Mobile number. |
| `firstName` | string | no |  | First Name. First name. |
| `lastName` | string | no |  | Last Name. Last name. |
| `fullName` | string | no |  | Full Name. Full name. |
| `accountName` | string | no |  | Account Name. Name of the contact's account. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `sortBy` | string | no |  | Sort By. Sort order. One of `"relevance"`, `"modifiedTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contacts`: Contacts
- `count`: Count (number)

### `zoho_desk_get_contacts_by_ids`

**Get Contacts By IDs.** Gets several contacts by ID in one call, in the same shape as Get Contact. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to fetch. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: ID
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].accountCount`: Account Count
- `contacts[].email`: Email (email)
- `contacts[].secondaryEmail`: Secondary Email (email)
- `contacts[].mobile`: Mobile
- `contacts[].phone`: Phone
- `contacts[].type`: Type
- `contacts[].createdTime`: Created Time (datetime)
- `contacts[].ownerId`: Owner ID
- `contacts[].accountId`: Account ID
- `contacts[].zohoCRMContact`: Zoho CRM Contact
- `contacts[].isAnonymous`: Is Anonymous (boolean)
- `contacts[].isEndUser`: Is End User (boolean)
- `contacts[].webUrl`: Web URL (url)
- `contacts[].photoURL`: Photo URL (image)
- `contacts[].customerHappiness`: Customer Happiness
- `contacts[].customerHappiness.badPercentage`: Bad Percentage
- `contacts[].customerHappiness.okPercentage`: Ok Percentage
- `contacts[].customerHappiness.goodPercentage`: Good Percentage
- `contacts[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_count_contacts`

**Count Contacts.** Returns the number of contacts in one contact view (from List Views, module contacts), optionally only names starting with a letter. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | yes |  | View ID. Contact view ID (from List Views, module contacts). |
| `startsWith` | string | no |  | Starts With. Only contacts whose name starts with this letter. |

Output fields:

- `count`: Count

### `zoho_desk_update_many_contacts`

**Update Many Contacts.** Sets one field (by API name) to the same value on several contacts at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module contacts). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_contact_accounts`

**List Contact Accounts.** Lists the accounts linked to one contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"accountName"`, `"createdTime"`, `"mappingType"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `accounts`: Accounts
- `accounts[].id`: ID
- `accounts[].accountName`: Account Name
- `accounts[].email`: Email (email)
- `accounts[].website`: Website (url)
- `accounts[].phone`: Phone
- `accounts[].createdTime`: Created Time (datetime)
- `accounts[].mappingInfo`: Mapping Info
- `accounts[].mappingInfo.mappingId`: Mapping ID
- `accounts[].mappingInfo.mappingType`: Mapping Type
- `accounts[].mappingInfo.isAccountTicketsViewable`: Is Account Tickets Viewable (boolean)
- `accounts[].mappingType`: Mapping Type
- `accounts[].zohoCRMAccount`: Zoho CRM Account
- `accounts[].webUrl`: Web URL (url)
- `accounts[].customerHappiness`: Customer Happiness
- `accounts[].customerHappiness.badPercentage`: Bad Percentage
- `accounts[].customerHappiness.okPercentage`: Ok Percentage
- `accounts[].customerHappiness.goodPercentage`: Good Percentage
- `count`: Count (number)

### `zoho_desk_list_contact_tickets`

**List Contact Tickets.** Lists the tickets raised by one contact, optionally only in one department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tickets`: Tickets
- `tickets[].id`: ID
- `tickets[].ticketNumber`: Ticket Number
- `tickets[].layoutId`: Layout ID
- `tickets[].email`: Email (email)
- `tickets[].phone`: Phone
- `tickets[].subject`: Subject
- `tickets[].status`: Status
- `tickets[].statusType`: Status Type
- `tickets[].createdTime`: Created Time (datetime)
- `tickets[].category`: Category
- `tickets[].language`: Language
- `tickets[].subCategory`: Sub Category
- `tickets[].priority`: Priority
- `tickets[].channel`: Channel
- `tickets[].dueDate`: Due Date (datetime)
- `tickets[].responseDueDate`: Response Due Date (datetime)
- `tickets[].commentCount`: Comment Count
- `tickets[].sentiment`: Sentiment
- `tickets[].threadCount`: Thread Count
- `tickets[].closedTime`: Closed Time (datetime)
- `tickets[].onholdTime`: Onhold Time (datetime)
- `tickets[].accountId`: Account ID
- `tickets[].departmentId`: Department ID
- `tickets[].contactId`: Contact ID
- `tickets[].productId`: Product ID
- `tickets[].assigneeId`: Assignee ID
- `tickets[].teamId`: Team ID
- `tickets[].relationshipType`: Relationship Type
- `tickets[].channelCode`: Channel Code
- `tickets[].lastThread`: Last Thread
- `tickets[].lastThread.channel`: Channel
- `tickets[].lastThread.isDraft`: Is Draft (boolean)
- `tickets[].lastThread.isForward`: Is Forward (boolean)
- `tickets[].lastThread.direction`: Direction
- `tickets[].customerResponseTime`: Customer Response Time (datetime)
- `tickets[].isArchived`: Is Archived (boolean)
- `tickets[].source`: Source
- `tickets[].source.extId`: Ext ID
- `tickets[].source.appName`: App Name
- `tickets[].source.appPhotoURL`: App Photo URL (image)
- `tickets[].source.permalink`: Permalink
- `tickets[].source.type`: Type
- `tickets[].webUrl`: Web URL (url)
- `tickets[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_contact_products`

**List Contact Products.** Lists the products linked to one contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `products`: Products
- `products[].id`: ID
- `products[].productName`: Product Name
- `products[].productCode`: Product Code
- `products[].unitPrice`: Unit Price (number)
- `count`: Count (number)

### `zoho_desk_associate_contact_accounts`

**Associate Contact Accounts.** Links one contact to one or more accounts (from Search Accounts). Can View Account Tickets lets the contact see those accounts' tickets in the help center; it defaults to No. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `accountIds` | array | yes |  | Account IDs. Account IDs to link. |
| `canViewAccountTickets` | string | no |  | Can View Account Tickets. Yes lets the contact see the accounts' tickets in the help center. Defaults to No. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_dissociate_contact_accounts`

**Dissociate Contact Accounts.** Unlinks one or more accounts from one contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `accountIds` | array | yes |  | Account IDs. Account IDs to unlink. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_associate_contact_products`

**Associate Contact Products.** Links products (from List Products) to one contact, or unlinks them when Associate is No. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `productIds` | array | yes |  | Product IDs. Product IDs to link or unlink. |
| `associate` | string | yes |  | Associate. Yes links the products, No unlinks them. One of `true`, `false`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_contact_attachments`

**List Contact Attachments.** Lists the files attached to one contact, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_contact_attachment`

**Upload Contact Attachment.** Uploads a file and attaches it to one contact. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_contact_attachment`

**Delete Contact Attachment.** Permanently deletes one file attached to a contact. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Contact Attachments). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `attachmentId`: Attachment ID

### `zoho_desk_list_contact_comments`

**List Contact Comments.** Lists the comments on one contact (internal notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `count`: Count (number)

### `zoho_desk_get_contact_comment`

**Get Contact Comment.** Gets one comment on a contact, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contact Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_create_contact_comment`

**Create Contact Comment.** Adds an internal comment to one contact. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_update_contact_comment`

**Update Contact Comment.** Replaces the text of one comment on a contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contact Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_delete_contact_comment`

**Delete Contact Comment.** Permanently deletes one comment from a contact. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contact Comments). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `commentId`: Comment ID

### `zoho_desk_list_contact_followers`

**List Contact Followers.** Lists the agents following one contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `followers`: Followers
- `followers[].id`: ID
- `followers[].firstName`: First Name
- `followers[].lastName`: Last Name
- `followers[].email`: Email (email)
- `followers[].photoURL`: Photo URL (image)
- `count`: Count (number)

### `zoho_desk_add_contact_followers`

**Add Contact Followers.** Adds agents (from List Agents) as followers of one contact so they get its updates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to add as followers. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `followerIds`: Follower IDs

### `zoho_desk_remove_contact_followers`

**Remove Contact Followers.** Removes agents from the followers of one contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to remove. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `followerIds`: Follower IDs

### `zoho_desk_list_contact_history`

**List Contact History.** Lists the activity history of one contact (tickets, replies, field changes), optionally only by one agent or in one department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `agentId` | string | no |  | Agent ID. Agent ID (the `id` from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `history`: History
- `history[].ticketId`: Ticket ID
- `history[].departmentId`: Department ID
- `history[].ticketNumber`: Ticket Number
- `history[].eventTime`: Event Time (datetime)
- `history[].dueDate`: Due Date (datetime)
- `history[].subject`: Subject
- `history[].status`: Status
- `history[].priority`: Priority
- `history[].operation`: Operation
- `history[].statusType`: Status Type
- `history[].author`: Author
- `history[].author.id`: ID
- `history[].author.email`: Email (email)
- `history[].author.photoURL`: Photo URL (image)
- `history[].author.type`: Type
- `history[].author.firstName`: First Name
- `history[].author.lastName`: Last Name
- `history[].recipients`: Recipients
- `history[].webUrl`: Web URL (url)
- `count`: Count (number)

### `zoho_desk_get_contact_statistics`

**Get Contact Statistics.** Gets one contact's ticket statistics: open, closed and overdue counts, and response and satisfaction figures. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `firstResponseTime`: First Response Time
- `openTickets`: Open Tickets
- `responseTime`: Response Time
- `spamTickets`: Spam Tickets
- `totalTickets`: Total Tickets
- `customerHappiness`: Customer Happiness
- `customerHappiness.badCount`: Bad Count
- `customerHappiness.goodCount`: Good Count
- `customerHappiness.okCount`: Ok Count
- `closedTickets`: Closed Tickets
- `resolutionTime`: Resolution Time
- `channelWiseCount`: Channel Wise Count
- `channelWiseCount.phone`: Phone
- `escalatedTickets`: Escalated Tickets
- `onholdTickets`: Onhold Tickets
- `overdueTickets`: Overdue Tickets

### `zoho_desk_merge_contacts`

**Merge Contacts.** Merges the listed contacts into the target contact, moving their tickets to it; the merged contacts are removed. This cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Target Contact ID. ID of the contact the others are merged into. |
| `contactIds` | array | yes |  | Contact IDs. IDs of the contacts to merge into the target contact. |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `firstName`: First Name
- `lastName`: Last Name
- `facebook`: Facebook
- `twitter`: Twitter
- `accountCount`: Account Count
- `email`: Email (email)
- `secondaryEmail`: Secondary Email (email)
- `mobile`: Mobile
- `phone`: Phone
- `city`: City
- `country`: Country
- `state`: State
- `street`: Street
- `zip`: Zip
- `description`: Description
- `title`: Title
- `type`: Type
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `language`: Language
- `accountId`: Account ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `isFollowing`: Is Following (boolean)
- `zohoCRMContact`: Zoho CRM Contact
- `isAnonymous`: Is Anonymous (boolean)
- `isDeleted`: Is Deleted (boolean)
- `isEndUser`: Is End User (boolean)
- `webUrl`: Web URL (url)
- `photoURL`: Photo URL (image)
- `customerHappiness`: Customer Happiness
- `customerHappiness.badPercentage`: Bad Percentage
- `customerHappiness.okPercentage`: Ok Percentage
- `customerHappiness.goodPercentage`: Good Percentage
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_mark_contacts_spam`

**Mark Contacts Spam.** Marks one or more contacts as spam (Is Spam = Yes) or clears the mark (No), optionally doing the same to their existing tickets. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to mark. |
| `isSpam` | string | yes |  | Is Spam. Yes marks the contacts as spam, No removes the mark. One of `true`, `false`. |
| `handleExistingTickets` | string | no |  | Include Their Tickets. Yes also marks the contacts' existing tickets. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_delete_spam_contacts`

**Delete Spam Contacts.** Permanently deletes contacts that are already marked as spam (see Mark Contacts Spam). This cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactIds` | array | yes |  | Contact IDs. IDs of spam contacts to delete. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_invite_contact_to_help_center`

**Invite Contact To Help Center.** Emails a help-center invitation to one contact. Not idempotent: each call sends the invitation again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `helpCenterId` | string | yes |  | Help Center ID. Help center ID (from List Help Centers). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `helpCenterId`: Help Center ID

### `zoho_desk_approve_contact_help_center_access`

**Approve Contact Help Center Access.** Approves one contact's pending signup to the given help centers. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `helpCenterIds` | array | yes |  | Help Center IDs. Help center IDs to approve the contact for. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_reject_contact_help_center_access`

**Reject Contact Help Center Access.** Rejects one contact's pending signup to the given help centers. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `helpCenterIds` | array | yes |  | Help Center IDs. Help center IDs to reject the contact for. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_contact_help_centers`

**List Contact Help Centers.** Lists one contact's membership status in each help center (invited, active, pending approval), with the help center IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `helpCenterId` | string | no |  | Help Center ID. Only this help center. |

Output fields:

- `helpCenters`: Help Centers
- `helpCenters[].helpCenter`: Help Center
- `helpCenters[].helpCenter.id`: ID
- `helpCenters[].helpCenter.name`: Name
- `helpCenters[].helpCenter.url`: URL (url)
- `helpCenters[].helpCenter.status`: Status
- `helpCenters[].userId`: User ID
- `helpCenters[].userStatus`: User Status
- `count`: Count (number)

### `zoho_desk_list_contact_profiles`

**List Contact Profiles.** Lists the channel profiles (email, social, chat) linked to one contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |

Output fields:

- `profiles`: Profiles
- `count`: Count (number)

### `zoho_desk_list_accounts`

**List Accounts.** Lists accounts (customer companies) in an organization, optionally from a view. Use Search Accounts to find one by name. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | no |  | View ID. Account view ID (from List Views, module accounts). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"accountName"`, `"email"`, `"phone"`, `"website"`, `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `accounts`: Accounts
- `accounts[].id`: ID
- `accounts[].accountName`: Account Name
- `accounts[].email`: Email (email)
- `accounts[].website`: Website (url)
- `accounts[].phone`: Phone
- `accounts[].createdTime`: Created Time (datetime)
- `accounts[].zohoCRMAccount`: Zoho CRM Account
- `accounts[].webUrl`: Web URL (url)
- `accounts[].customerHappiness`: Customer Happiness
- `accounts[].customerHappiness.badPercentage`: Bad Percentage
- `accounts[].customerHappiness.okPercentage`: Ok Percentage
- `accounts[].customerHappiness.goodPercentage`: Good Percentage
- `count`: Count (number)

### `zoho_desk_get_account`

**Get Account.** Gets one account by ID with all fields, including owner and custom fields (`cf`). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `accountName`: Account Name
- `email`: Email (email)
- `website`: Website (url)
- `fax`: Fax
- `industry`: Industry
- `street`: Street
- `city`: City
- `state`: State
- `country`: Country
- `code`: Code
- `description`: Description
- `phone`: Phone
- `annualrevenue`: Annualrevenue
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `customFields`: Custom Fields
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `cf`: Custom Fields (API Names)
- `isFollowing`: Is Following (boolean)
- `associatedSLAIds`: Associated SLAIds
- `zohoCRMAccount`: Zoho CRM Account
- `isDeleted`: Is Deleted (boolean)
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)

### `zoho_desk_create_account`

**Create Account.** Creates an account (customer company); Account Name is required. Search Accounts first to avoid duplicates: this always creates a new account. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountName` | string | yes |  | Account Name. Account (company) name. |
| `email` | string | no |  | Email. Account email. |
| `phone` | string | no |  | Phone. Phone number. |
| `website` | string | no |  | Website. Website URL. |
| `industry` | string | no |  | Industry. Industry. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the account (from List Agents). |
| `description` | string | no |  | Description. Notes about the account. |
| `street` | string | no |  | Street. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `code` | string | no |  | Postal Code. Postal code. |
| `country` | string | no |  | Country. Country. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module accounts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `accountName`: Account Name
- `email`: Email (email)
- `website`: Website (url)
- `fax`: Fax
- `industry`: Industry
- `street`: Street
- `city`: City
- `state`: State
- `country`: Country
- `code`: Code
- `description`: Description
- `phone`: Phone
- `annualrevenue`: Annualrevenue
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `customFields`: Custom Fields
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `cf`: Custom Fields (API Names)
- `associatedSLAIds`: Associated SLAIds
- `zohoCRMAccount`: Zoho CRM Account
- `isFollowing`: Is Following (boolean)
- `isDeleted`: Is Deleted (boolean)
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)

### `zoho_desk_update_account`

**Update Account.** Updates only the fields you set on one account; fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `accountName` | string | no |  | Account Name. Account (company) name. |
| `email` | string | no |  | Email. Account email. |
| `phone` | string | no |  | Phone. Phone number. |
| `website` | string | no |  | Website. Website URL. |
| `industry` | string | no |  | Industry. Industry. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the account (from List Agents). |
| `description` | string | no |  | Description. Notes about the account. |
| `street` | string | no |  | Street. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `code` | string | no |  | Postal Code. Postal code. |
| `country` | string | no |  | Country. Country. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module accounts). |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `accountName`: Account Name
- `email`: Email (email)
- `website`: Website (url)
- `fax`: Fax
- `industry`: Industry
- `street`: Street
- `city`: City
- `state`: State
- `country`: Country
- `code`: Code
- `description`: Description
- `phone`: Phone
- `annualrevenue`: Annualrevenue
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `customFields`: Custom Fields
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `cf`: Custom Fields (API Names)
- `isFollowing`: Is Following (boolean)
- `associatedSLAIds`: Associated SLAIds
- `zohoCRMAccount`: Zoho CRM Account
- `isDeleted`: Is Deleted (boolean)
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)

### `zoho_desk_delete_accounts`

**Delete Accounts.** Moves one or more accounts to the recycle bin, where an admin can restore them. Needs the Desk.contacts.DELETE scope. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountIds` | array | yes |  | Account IDs. Account IDs to delete. |

Output fields:

- `success`: Success (boolean)
- `accountIds`: Account IDs

### `zoho_desk_search_accounts`

**Search Accounts.** Searches accounts by free text (supports a trailing * wildcard), account name or time range. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across account fields; end with * for a prefix match. |
| `accountName` | string | no |  | Account Name. Account name. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `sortBy` | string | no |  | Sort By. Sort order. One of `"relevance"`, `"modifiedTime"`, `"createdTime"`, `"accountName"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `accounts`: Accounts
- `accounts[].owner`: Owner
- `accounts[].owner.photoURL`: Photo URL (image)
- `accounts[].owner.firstName`: First Name
- `accounts[].owner.lastName`: Last Name
- `accounts[].owner.emailId`: Email ID (email)
- `accounts[].owner.id`: ID
- `accounts[].owner.zuid`: Zuid
- `accounts[].country`: Country
- `accounts[].modifiedTime`: Modified Time (datetime)
- `accounts[].website`: Website
- `accounts[].code`: Code
- `accounts[].cf`: Custom Fields (API Names)
- `accounts[].accountName`: Account Name
- `accounts[].city`: City
- `accounts[].customFields`: Custom Fields
- `accounts[].description`: Description
- `accounts[].industry`: Industry
- `accounts[].ownerId`: Owner ID
- `accounts[].layoutId`: Layout ID
- `accounts[].phone`: Phone
- `accounts[].street`: Street
- `accounts[].annualrevenue`: Annualrevenue
- `accounts[].webUrl`: Web URL (url)
- `accounts[].createdTime`: Created Time (datetime)
- `accounts[].id`: ID
- `accounts[].state`: State
- `accounts[].fax`: Fax
- `accounts[].email`: Email
- `count`: Count (number)

### `zoho_desk_count_accounts`

**Count Accounts.** Returns the number of accounts in one account view (from List Views, module accounts). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | yes |  | View ID. Account view ID (from List Views, module accounts). |
| `startsWith` | string | no |  | Starts With. Only accounts whose name starts with this letter. |

Output fields:

- `count`: Count

### `zoho_desk_update_many_accounts`

**Update Many Accounts.** Sets one field (by API name) to the same value on several accounts at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountIds` | array | yes |  | Account IDs. Account IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module accounts). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `result`: Result
- `result[].id`: ID
- `result[].success`: Success (boolean)
- `result[].errors`: Errors

### `zoho_desk_list_account_contacts`

**List Account Contacts.** Lists the contacts linked to one account. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"firstName"`, `"lastName"`, `"fullName"`, `"email"`, `"phone"`, `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: ID
- `contacts[].mappingInfo`: Mapping Info
- `contacts[].mappingInfo.mappingId`: Mapping ID
- `contacts[].mappingInfo.mappingType`: Mapping Type
- `contacts[].mappingInfo.isAccountTicketsViewable`: Is Account Tickets Viewable (boolean)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].accountCount`: Account Count
- `contacts[].email`: Email (email)
- `contacts[].secondaryEmail`: Secondary Email (email)
- `contacts[].mobile`: Mobile
- `contacts[].phone`: Phone
- `contacts[].type`: Type
- `contacts[].createdTime`: Created Time (datetime)
- `contacts[].ownerId`: Owner ID
- `contacts[].accountId`: Account ID
- `contacts[].zohoCRMContact`: Zoho CRM Contact
- `contacts[].isAnonymous`: Is Anonymous (boolean)
- `contacts[].isEndUser`: Is End User (boolean)
- `contacts[].webUrl`: Web URL (url)
- `contacts[].photoURL`: Photo URL (image)
- `contacts[].customerHappiness`: Customer Happiness
- `contacts[].customerHappiness.badPercentage`: Bad Percentage
- `contacts[].customerHappiness.okPercentage`: Ok Percentage
- `contacts[].customerHappiness.goodPercentage`: Good Percentage
- `contacts[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_account_tickets`

**List Account Tickets.** Lists the tickets raised by contacts of one account, optionally only in one department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tickets`: Tickets
- `tickets[].id`: ID
- `tickets[].ticketNumber`: Ticket Number
- `tickets[].layoutId`: Layout ID
- `tickets[].email`: Email (email)
- `tickets[].phone`: Phone
- `tickets[].subject`: Subject
- `tickets[].status`: Status
- `tickets[].statusType`: Status Type
- `tickets[].createdTime`: Created Time (datetime)
- `tickets[].category`: Category
- `tickets[].language`: Language
- `tickets[].subCategory`: Sub Category
- `tickets[].priority`: Priority
- `tickets[].channel`: Channel
- `tickets[].dueDate`: Due Date (datetime)
- `tickets[].responseDueDate`: Response Due Date (datetime)
- `tickets[].commentCount`: Comment Count
- `tickets[].sentiment`: Sentiment
- `tickets[].threadCount`: Thread Count
- `tickets[].closedTime`: Closed Time (datetime)
- `tickets[].onholdTime`: Onhold Time (datetime)
- `tickets[].accountId`: Account ID
- `tickets[].departmentId`: Department ID
- `tickets[].contactId`: Contact ID
- `tickets[].productId`: Product ID
- `tickets[].assigneeId`: Assignee ID
- `tickets[].teamId`: Team ID
- `tickets[].relationshipType`: Relationship Type
- `tickets[].channelCode`: Channel Code
- `tickets[].lastThread`: Last Thread
- `tickets[].lastThread.channel`: Channel
- `tickets[].lastThread.isDraft`: Is Draft (boolean)
- `tickets[].lastThread.isForward`: Is Forward (boolean)
- `tickets[].lastThread.direction`: Direction
- `tickets[].customerResponseTime`: Customer Response Time (datetime)
- `tickets[].isArchived`: Is Archived (boolean)
- `tickets[].source`: Source
- `tickets[].source.extId`: Ext ID
- `tickets[].source.appName`: App Name
- `tickets[].source.appPhotoURL`: App Photo URL (image)
- `tickets[].source.permalink`: Permalink
- `tickets[].source.type`: Type
- `tickets[].webUrl`: Web URL (url)
- `tickets[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_account_products`

**List Account Products.** Lists the products linked to one account. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `products`: Products
- `products[].id`: ID
- `products[].productName`: Product Name
- `products[].productCode`: Product Code
- `products[].unitPrice`: Unit Price (number)
- `count`: Count (number)

### `zoho_desk_list_account_contracts`

**List Account Contracts.** Lists the support contracts of one account, optionally only active, expired or future ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `contractStatus` | string | no |  | Contract Status. Only contracts with this status. One of `"ACTIVE"`, `"EXPIRED"`, `"FUTURE"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contracts`: Contracts
- `count`: Count (number)

### `zoho_desk_list_account_slas`

**List Account SLAs.** Lists the SLA policies linked to one account. The SLA `id` feeds Set Account SLA. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Only SLAs with this status. One of `"ACTIVE"`, `"INACTIVE"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `slas`: Slas
- `count`: Count (number)

### `zoho_desk_set_account_sla`

**Set Account SLA.** Links one SLA policy to an account, or unlinks it when Associate is No. Needs the Desk.accounts.UPDATE scope. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `slaId` | string | yes |  | SLA ID. SLA policy ID (the `sla.id` of a plan from List Support Plans, or from List Account SLAs). |
| `associate` | string | yes |  | Associate. Yes links the SLA, No unlinks it. One of `true`, `false`. |

Output fields:

- `success`: Success (boolean)
- `accountId`: Account ID
- `slaId`: Sla ID
- `associate`: Associate (boolean)

### `zoho_desk_associate_account_products`

**Associate Account Products.** Links products (from List Products) to one account, or unlinks them when Associate is No. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `productIds` | array | yes |  | Product IDs. Product IDs to link or unlink. |
| `associate` | string | yes |  | Associate. Yes links the products, No unlinks them. One of `true`, `false`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_account_attachments`

**List Account Attachments.** Lists the files attached to one account, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_account_attachment`

**Upload Account Attachment.** Uploads a file and attaches it to one account. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_account_attachment`

**Delete Account Attachment.** Permanently deletes one file attached to a account. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Account Attachments). |

Output fields:

- `success`: Success (boolean)
- `accountId`: Account ID
- `attachmentId`: Attachment ID

### `zoho_desk_list_account_comments`

**List Account Comments.** Lists the comments on one account (internal notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `count`: Count (number)

### `zoho_desk_get_account_comment`

**Get Account Comment.** Gets one comment on a account, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Account Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_create_account_comment`

**Create Account Comment.** Adds an internal comment to one account. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_update_account_comment`

**Update Account Comment.** Replaces the text of one comment on a account. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Account Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content

### `zoho_desk_delete_account_comment`

**Delete Account Comment.** Permanently deletes one comment from a account. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Account Comments). |

Output fields:

- `success`: Success (boolean)
- `accountId`: Account ID
- `commentId`: Comment ID

### `zoho_desk_list_account_followers`

**List Account Followers.** Lists the agents following one account. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `followers`: Followers
- `followers[].id`: ID
- `followers[].firstName`: First Name
- `followers[].lastName`: Last Name
- `followers[].email`: Email (email)
- `followers[].photoURL`: Photo URL (image)
- `count`: Count (number)

### `zoho_desk_add_account_followers`

**Add Account Followers.** Adds agents (from List Agents) as followers of one account so they get its updates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to add as followers. |

Output fields:

- `success`: Success (boolean)
- `accountId`: Account ID
- `followerIds`: Follower IDs

### `zoho_desk_remove_account_followers`

**Remove Account Followers.** Removes agents from the followers of one account. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `followerIds` | array | yes |  | Agent IDs. Agent IDs to remove. |

Output fields:

- `success`: Success (boolean)
- `accountId`: Account ID
- `followerIds`: Follower IDs

### `zoho_desk_list_account_history`

**List Account History.** Lists the activity history of one account, optionally only for one contact, agent or department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `agentId` | string | no |  | Agent ID. Agent ID (the `id` from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `history`: History
- `history[].ticketId`: Ticket ID
- `history[].departmentId`: Department ID
- `history[].ticketNumber`: Ticket Number
- `history[].eventTime`: Event Time (datetime)
- `history[].dueDate`: Due Date (datetime)
- `history[].subject`: Subject
- `history[].status`: Status
- `history[].priority`: Priority
- `history[].operation`: Operation
- `history[].statusType`: Status Type
- `history[].author`: Author
- `history[].author.id`: ID
- `history[].author.email`: Email (email)
- `history[].author.photoURL`: Photo URL (image)
- `history[].author.type`: Type
- `history[].author.firstName`: First Name
- `history[].author.lastName`: Last Name
- `history[].recipients`: Recipients
- `history[].webUrl`: Web URL (url)
- `count`: Count (number)

### `zoho_desk_get_account_statistics`

**Get Account Statistics.** Gets one account's ticket statistics: open, closed and overdue counts, and response and satisfaction figures. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `firstResponseTime`: First Response Time
- `openTickets`: Open Tickets
- `responseTime`: Response Time
- `spamTickets`: Spam Tickets
- `totalTickets`: Total Tickets
- `customerHappiness`: Customer Happiness
- `customerHappiness.badCount`: Bad Count
- `customerHappiness.goodCount`: Good Count
- `customerHappiness.okCount`: Ok Count
- `closedTickets`: Closed Tickets
- `resolutionTime`: Resolution Time
- `channelWiseCount`: Channel Wise Count
- `channelWiseCount.phone`: Phone
- `escalatedTickets`: Escalated Tickets
- `onholdTickets`: Onhold Tickets
- `overdueTickets`: Overdue Tickets

### `zoho_desk_merge_accounts`

**Merge Accounts.** Merges the listed accounts into the target account, moving their contacts and tickets to it; the merged accounts are removed. This cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Target Account ID. ID of the account the others are merged into. |
| `accountIds` | array | yes |  | Account IDs. IDs of the accounts to merge into the target account. |

Output fields:

- `id`: ID
- `layoutId`: Layout ID
- `accountName`: Account Name
- `email`: Email (email)
- `website`: Website (url)
- `fax`: Fax
- `industry`: Industry
- `street`: Street
- `city`: City
- `state`: State
- `country`: Country
- `code`: Code
- `description`: Description
- `phone`: Phone
- `annualrevenue`: Annualrevenue
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `ownerId`: Owner ID
- `customFields`: Custom Fields
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `cf`: Custom Fields (API Names)
- `isFollowing`: Is Following (boolean)
- `associatedSLAIds`: Associated SLAIds
- `zohoCRMAccount`: Zoho CRM Account
- `isDeleted`: Is Deleted (boolean)
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)

### `zoho_desk_list_tasks`

**List Tasks.** Lists tasks across tickets, optionally by department, view, assignee or completion. Use List Ticket Tasks for one ticket's tasks. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `viewId` | string | no |  | View ID. Task view ID (from List Views, module tasks). |
| `assignee` | array | no |  | Assignee. Agent IDs (from List Agents) to include. |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed tasks, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"dueDate"`, `"createdTime"`, `"modifiedTime"`, `"priority"`, `"status"`, `"subject"`, `"category"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tasks`: Tasks
- `tasks[].id`: ID
- `tasks[].layoutId`: Layout ID
- `tasks[].departmentId`: Department ID
- `tasks[].subject`: Subject
- `tasks[].contactId`: Contact ID
- `tasks[].dueDate`: Due Date (datetime)
- `tasks[].activityTime`: Activity Time (datetime)
- `tasks[].ownerId`: Owner ID
- `tasks[].category`: Category
- `tasks[].status`: Status
- `tasks[].statusType`: Status Type
- `tasks[].priority`: Priority
- `tasks[].createdTime`: Created Time (datetime)
- `tasks[].modifiedTime`: Modified Time (datetime)
- `tasks[].creatorId`: Creator ID
- `tasks[].completedTime`: Completed Time (datetime)
- `tasks[].isCommented`: Is Commented (boolean)
- `tasks[].modifiedBy`: Modified By
- `tasks[].modifiedBy.emailId`: Email ID (email)
- `tasks[].modifiedBy.firstName`: First Name
- `tasks[].modifiedBy.lastName`: Last Name
- `tasks[].modifiedBy.photoURL`: Photo URL (image)
- `tasks[].modifiedBy.id`: ID
- `tasks[].ticketId`: Ticket ID
- `tasks[].webUrl`: Web URL (url)
- `tasks[].isTrashed`: Is Trashed (boolean)
- `tasks[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_ticket_tasks`

**List Ticket Tasks.** Lists the tasks linked to one ticket, optionally only completed or open ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed tasks, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"dueDate"`, `"createdTime"`, `"modifiedTime"`, `"priority"`, `"status"`, `"subject"`, `"category"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tasks`: Tasks
- `tasks[].callId`: Call ID
- `tasks[].modifiedTime`: Modified Time (datetime)
- `tasks[].statusType`: Status Type
- `tasks[].contactId`: Contact ID
- `tasks[].subject`: Subject
- `tasks[].completedTime`: Completed Time (datetime)
- `tasks[].departmentId`: Department ID
- `tasks[].dueDate`: Due Date (datetime)
- `tasks[].creatorId`: Creator ID
- `tasks[].activityTime`: Activity Time (datetime)
- `tasks[].ownerId`: Owner ID
- `tasks[].priority`: Priority
- `tasks[].layoutId`: Layout ID
- `tasks[].isTrashed`: Is Trashed (boolean)
- `tasks[].isCommented`: Is Commented (boolean)
- `tasks[].webUrl`: Web URL (url)
- `tasks[].createdTime`: Created Time (datetime)
- `tasks[].modifiedBy`: Modified By
- `tasks[].modifiedBy.emailId`: Email ID (email)
- `tasks[].modifiedBy.firstName`: First Name
- `tasks[].modifiedBy.lastName`: Last Name
- `tasks[].modifiedBy.photoURL`: Photo URL (image)
- `tasks[].modifiedBy.id`: ID
- `tasks[].id`: ID
- `tasks[].isSpam`: Is Spam (boolean)
- `tasks[].category`: Category
- `tasks[].ticketId`: Ticket ID
- `tasks[].status`: Status
- `count`: Count (number)

### `zoho_desk_get_task`

**Get Task.** Gets one task by ID with its subject, status, owner, due date, linked ticket and custom fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `dueDate`: Due Date (datetime)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_search_tasks`

**Search Tasks.** Searches tasks by free text (supports a trailing * wildcard), subject, ticket number, assignee, status, priority or time range. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across task fields; end with * for a prefix match. |
| `subject` | string | no |  | Subject. Text to match in the subject. |
| `ticketNumber` | string | no |  | Ticket Number. Number of the ticket the task belongs to. |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Task status. |
| `priority` | string | no |  | Priority. Task priority. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `dueDateRange` | string | no |  | Due Date Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tasks`: Tasks
- `count`: Count (number)

### `zoho_desk_count_tasks`

**Count Tasks.** Returns the number of tasks in one task view and department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | yes |  | View ID. Task view ID (from List Views, module tasks). |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `count`: Count

### `zoho_desk_create_task`

**Create Task.** Creates a task in a department, optionally on a ticket and assigned to an agent. Not idempotent: each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes |  | Subject. Task subject. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | no |  | Ticket ID. Ticket the task belongs to (from List Tickets). |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `ownerId` | string | no |  | Owner ID. Agent ID the task is assigned to (from List Agents). |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date, ISO 8601. |
| `status` | string | no |  | Status. Task status, e.g. "Not Started", "In Progress" or "Completed". |
| `priority` | string | no |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `category` | string | no |  | Category. Task category. |
| `description` | string | no |  | Description. Task details. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module tasks). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `dueDate`: Due Date (datetime)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_update_task`

**Update Task.** Updates only the fields you set on one task (status, owner, due date, …); fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `subject` | string | no |  | Subject. Task subject. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | no |  | Ticket ID. Ticket the task belongs to (from List Tickets). |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `ownerId` | string | no |  | Owner ID. Agent ID the task is assigned to (from List Agents). |
| `dueDate` | ISO date-time string | no |  | Due Date. Due date, ISO 8601. |
| `status` | string | no |  | Status. Task status, e.g. "Not Started", "In Progress" or "Completed". |
| `priority` | string | no |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `category` | string | no |  | Category. Task category. |
| `description` | string | no |  | Description. Task details. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module tasks). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `dueDate`: Due Date (datetime)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_delete_tasks`

**Delete Tasks.** Moves one or more tasks to the recycle bin, where an admin can restore them. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskIds` | array | yes |  | Task IDs. Task IDs to delete. |

Output fields:

- `success`: Success (boolean)
- `taskIds`: Task IDs

### `zoho_desk_update_many_tasks`

**Update Many Tasks.** Sets one field (by API name, e.g. "status") to the same value on several tasks at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskIds` | array | yes |  | Task IDs. Task IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module tasks). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_task_comments`

**List Task Comments.** Lists the comments on one task (agent notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `comments[].attachments`: Attachments
- `count`: Count (number)

### `zoho_desk_get_task_comment`

**Get Task Comment.** Gets one comment on a task, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Task Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_create_task_comment`

**Create Task Comment.** Adds an internal comment to one task. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_update_task_comment`

**Update Task Comment.** Replaces the text of one comment on a task. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Task Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_list_task_attachments`

**List Task Attachments.** Lists the files attached to one task, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_task_attachment`

**Upload Task Attachment.** Uploads a file and attaches it to one task. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_task_attachment`

**Delete Task Attachment.** Permanently deletes one file attached to a task. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Task Attachments). |

Output fields:

- `success`: Success (boolean)
- `taskId`: Task ID
- `attachmentId`: Attachment ID

### `zoho_desk_download_task_attachment`

**Download Task Attachment.** Downloads one file attached to a task and returns it as a file. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Task Attachments). |

Output fields:

- `fileName`: File Name
- `file`: File (url)

### `zoho_desk_list_products`

**List Products.** Lists products, optionally in one department or view. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `viewId` | string | no |  | View ID. Product view ID (from List Views, module products). |
| `ownerId` | string | no |  | Owner ID. Only products owned by this agent. |
| `sortBy` | string | no |  | Sort By. Field to sort by; a leading "-" sorts descending. One of `"productName"`, `"-productName"`, `"productCode"`, `"-productCode"`, `"unitPrice"`, `"-unitPrice"`, `"createdTime"`, `"-createdTime"`, `"modifiedTime"`, `"-modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `products`: Products
- `products[].id`: ID
- `products[].productName`: Product Name
- `products[].productCode`: Product Code
- `products[].unitPrice`: Unit Price (number)
- `count`: Count (number)

### `zoho_desk_get_product`

**Get Product.** Gets one product by ID with its code, price, category, departments and custom fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentIds`: Department IDs
- `layoutId`: Layout ID
- `productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `productCode`: Product Code
- `manufacturer`: Manufacturer
- `productCategory`: Product Category
- `unitPrice`: Unit Price (number)
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `isDeleted`: Is Deleted (boolean)

### `zoho_desk_search_products`

**Search Products.** Searches products by free text (supports a trailing * wildcard), product name, linked contact or account, or time range. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across product fields; end with * for a prefix match. |
| `productName` | string | no |  | Product Name. Product name. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `accountId` | string | no |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `products`: Products
- `count`: Count (number)

### `zoho_desk_find_duplicate_products`

**Find Duplicate Products.** Finds existing products whose name matches Product Name; use it before Create Product to avoid duplicates. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productName` | string | yes |  | Product Name. Product name to check. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `products`: Products
- `products[].id`: ID
- `products[].productName`: Product Name
- `products[].productCode`: Product Code
- `products[].unitPrice`: Unit Price (number)
- `count`: Count (number)

### `zoho_desk_create_product`

**Create Product.** Creates a product available in the given departments. Not idempotent: each call creates a new product. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productName` | string | yes |  | Product Name. Product name. |
| `departmentIds` | array | yes |  | Department IDs. Departments the product is available in (from List Departments). |
| `productCode` | string | no |  | Product Code. Product code or SKU. |
| `unitPrice` | number | no |  | Unit Price. Unit price. |
| `productCategory` | string | no |  | Category. Product category. |
| `manufacturer` | string | no |  | Manufacturer. Manufacturer. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the product (from List Agents). |
| `description` | string | no |  | Description. Product description. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module products). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentIds`: Department IDs
- `layoutId`: Layout ID
- `productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `productCode`: Product Code
- `manufacturer`: Manufacturer
- `productCategory`: Product Category
- `unitPrice`: Unit Price (number)
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `isDeleted`: Is Deleted (boolean)

### `zoho_desk_update_product`

**Update Product.** Updates only the fields you set on one product; fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `productName` | string | no |  | Product Name. Product name. |
| `departmentIds` | array | no |  | Department IDs. Departments the product is available in (from List Departments). |
| `productCode` | string | no |  | Product Code. Product code or SKU. |
| `unitPrice` | number | no |  | Unit Price. Unit price. |
| `productCategory` | string | no |  | Category. Product category. |
| `manufacturer` | string | no |  | Manufacturer. Manufacturer. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the product (from List Agents). |
| `description` | string | no |  | Description. Product description. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module products). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentIds`: Department IDs
- `layoutId`: Layout ID
- `productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `productCode`: Product Code
- `manufacturer`: Manufacturer
- `productCategory`: Product Category
- `unitPrice`: Unit Price (number)
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `isDeleted`: Is Deleted (boolean)

### `zoho_desk_delete_products`

**Delete Products.** Moves one or more products to the recycle bin, where an admin can restore them. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productIds` | array | yes |  | Product IDs. Product IDs to delete. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `success`: Success (boolean)
- `productIds`: Product IDs

### `zoho_desk_list_product_accounts`

**List Product Accounts.** Lists the accounts linked to one product. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `accounts`: Accounts
- `accounts[].id`: ID
- `accounts[].accountName`: Account Name
- `accounts[].email`: Email (email)
- `accounts[].website`: Website (url)
- `accounts[].phone`: Phone
- `accounts[].createdTime`: Created Time (datetime)
- `accounts[].zohoCRMAccount`: Zoho CRM Account
- `accounts[].webUrl`: Web URL (url)
- `accounts[].customerHappiness`: Customer Happiness
- `accounts[].customerHappiness.badPercentage`: Bad Percentage
- `accounts[].customerHappiness.okPercentage`: Ok Percentage
- `accounts[].customerHappiness.goodPercentage`: Good Percentage
- `count`: Count (number)

### `zoho_desk_list_product_contacts`

**List Product Contacts.** Lists the contacts linked to one product. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: ID
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].accountCount`: Account Count
- `contacts[].email`: Email (email)
- `contacts[].secondaryEmail`: Secondary Email (email)
- `contacts[].mobile`: Mobile
- `contacts[].phone`: Phone
- `contacts[].type`: Type
- `contacts[].createdTime`: Created Time (datetime)
- `contacts[].ownerId`: Owner ID
- `contacts[].accountId`: Account ID
- `contacts[].zohoCRMContact`: Zoho CRM Contact
- `contacts[].isAnonymous`: Is Anonymous (boolean)
- `contacts[].isEndUser`: Is End User (boolean)
- `contacts[].webUrl`: Web URL (url)
- `contacts[].photoURL`: Photo URL (image)
- `contacts[].customerHappiness`: Customer Happiness
- `contacts[].customerHappiness.badPercentage`: Bad Percentage
- `contacts[].customerHappiness.okPercentage`: Ok Percentage
- `contacts[].customerHappiness.goodPercentage`: Good Percentage
- `contacts[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_list_product_tickets`

**List Product Tickets.** Lists the tickets linked to one product, optionally only in one department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `tickets`: Tickets
- `tickets[].id`: ID
- `tickets[].ticketNumber`: Ticket Number
- `tickets[].layoutId`: Layout ID
- `tickets[].email`: Email (email)
- `tickets[].phone`: Phone
- `tickets[].subject`: Subject
- `tickets[].status`: Status
- `tickets[].statusType`: Status Type
- `tickets[].createdTime`: Created Time (datetime)
- `tickets[].category`: Category
- `tickets[].language`: Language
- `tickets[].subCategory`: Sub Category
- `tickets[].priority`: Priority
- `tickets[].channel`: Channel
- `tickets[].dueDate`: Due Date (datetime)
- `tickets[].responseDueDate`: Response Due Date (datetime)
- `tickets[].commentCount`: Comment Count
- `tickets[].sentiment`: Sentiment
- `tickets[].threadCount`: Thread Count
- `tickets[].closedTime`: Closed Time (datetime)
- `tickets[].onholdTime`: Onhold Time (datetime)
- `tickets[].accountId`: Account ID
- `tickets[].departmentId`: Department ID
- `tickets[].contactId`: Contact ID
- `tickets[].productId`: Product ID
- `tickets[].assigneeId`: Assignee ID
- `tickets[].teamId`: Team ID
- `tickets[].relationshipType`: Relationship Type
- `tickets[].channelCode`: Channel Code
- `tickets[].lastThread`: Last Thread
- `tickets[].lastThread.channel`: Channel
- `tickets[].lastThread.isDraft`: Is Draft (boolean)
- `tickets[].lastThread.isForward`: Is Forward (boolean)
- `tickets[].lastThread.direction`: Direction
- `tickets[].customerResponseTime`: Customer Response Time (datetime)
- `tickets[].isArchived`: Is Archived (boolean)
- `tickets[].source`: Source
- `tickets[].source.extId`: Ext ID
- `tickets[].source.appName`: App Name
- `tickets[].source.appPhotoURL`: App Photo URL (image)
- `tickets[].source.permalink`: Permalink
- `tickets[].source.type`: Type
- `tickets[].webUrl`: Web URL (url)
- `tickets[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_associate_product_accounts`

**Associate Product Accounts.** Links accounts to one product, or unlinks them when Associate is No. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `accountIds` | array | yes |  | Account IDs. Account IDs to link or unlink. |
| `associate` | string | yes |  | Associate. Yes links the accounts, No unlinks them. One of `true`, `false`. |

Output fields:

- `success`: Success (boolean)
- `productId`: Product ID
- `accountIds`: Account IDs
- `associate`: Associate (boolean)

### `zoho_desk_associate_product_contacts`

**Associate Product Contacts.** Links contacts to one product, or unlinks them when Associate is No. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to link or unlink. |
| `associate` | string | yes |  | Associate. Yes links the contacts, No unlinks them. One of `true`, `false`. |

Output fields:

- `success`: Success (boolean)
- `productId`: Product ID
- `contactIds`: Contact IDs
- `associate`: Associate (boolean)

### `zoho_desk_list_product_attachments`

**List Product Attachments.** Lists the files attached to one product, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_product_attachment`

**Upload Product Attachment.** Uploads a file and attaches it to one product. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_product_attachment`

**Delete Product Attachment.** Permanently deletes one file attached to a product. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `productId` | string | yes |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Product Attachments). |

Output fields:

- `success`: Success (boolean)
- `productId`: Product ID
- `attachmentId`: Attachment ID

### `zoho_desk_list_articles`

**List Articles.** Lists knowledge-base articles, optionally in one category or with a given status. Use Search Articles to find articles about a topic. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `categoryId` | string | no |  | Category ID. Only articles in this category. |
| `status` | array | no |  | Status. Statuses to include, e.g. ["Published"]. |
| `sortBy` | string | no |  | Sort By. Field to sort by; a leading "-" sorts descending. One of `"createdTime"`, `"-createdTime"`, `"modifiedTime"`, `"-modifiedTime"`, `"viewCount"`, `"-viewCount"`, `"likeCount"`, `"-likeCount"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `articles`: Articles
- `articles[].likeCount`: Like Count
- `articles[].commentCount`: Comment Count
- `articles[].templateUsedUsersCount`: Template Used Users Count
- `articles[].templateLastUpdatedTime`: Template Last Updated Time (datetime)
- `articles[].permission`: Permission
- `articles[].latestVersion`: Latest Version
- `articles[].title`: Title
- `articles[].creatorId`: Creator ID
- `articles[].authorId`: Author ID
- `articles[].modifierId`: Modifier ID
- `articles[].feedbackCount`: Feedback Count
- `articles[].translationState`: Translation State
- `articles[].viewCount`: View Count
- `articles[].usageCount`: Usage Count
- `articles[].dislikeCount`: Dislike Count
- `articles[].portalUrl`: Portal URL (url)
- `articles[].latestVersionModifierId`: Latest Version Modifier ID
- `articles[].translationSource`: Translation Source
- `articles[].latestPublishedVersion`: Latest Published Version
- `articles[].owner`: Owner
- `articles[].owner.photoURL`: Photo URL (image)
- `articles[].owner.name`: Name
- `articles[].owner.id`: ID
- `articles[].owner.status`: Status
- `articles[].owner.zuid`: Zuid
- `articles[].templateUsageCount`: Template Usage Count
- `articles[].availableLocaleTranslations`: Available Locale Translations
- `articles[].availableLocaleTranslations[].translationId`: Translation ID
- `articles[].availableLocaleTranslations[].authorId`: Author ID
- `articles[].availableLocaleTranslations[].status`: Status
- `articles[].availableLocaleTranslations[].latestVersionStatus`: Latest Version Status
- `articles[].availableLocaleTranslations[].latestPublishedVersion`: Latest Published Version
- `articles[].availableLocaleTranslations[].latestVersion`: Latest Version
- `articles[].availableLocaleTranslations[].href`: Download URL (url)
- `articles[].availableLocaleTranslations[].translationState`: Translation State
- `articles[].availableLocaleTranslations[].locale`: Locale
- `articles[].availableLocaleTranslations[].isTrashed`: Is Trashed (boolean)
- `articles[].availableLocaleTranslations[].isLocked`: Is Locked (boolean)
- `articles[].locale`: Locale
- `articles[].category`: Category
- `articles[].category.name`: Name
- `articles[].category.id`: ID
- `articles[].category.locale`: Locale
- `articles[].position`: Position
- `articles[].id`: ID
- `articles[].status`: Status
- `articles[].categoryId`: Category ID
- `articles[].author`: Author
- `articles[].author.photoURL`: Photo URL (image)
- `articles[].author.name`: Name
- `articles[].author.id`: ID
- `articles[].author.status`: Status
- `articles[].author.zuid`: Zuid
- `articles[].isTemplate`: Is Template (boolean)
- `articles[].modifiedTime`: Modified Time (datetime)
- `articles[].createdBy`: Created By
- `articles[].createdBy.photoURL`: Photo URL (image)
- `articles[].createdBy.name`: Name
- `articles[].createdBy.id`: ID
- `articles[].createdBy.status`: Status
- `articles[].createdBy.zuid`: Zuid
- `articles[].modifiedBy`: Modified By
- `articles[].modifiedBy.photoURL`: Photo URL (image)
- `articles[].modifiedBy.name`: Name
- `articles[].modifiedBy.id`: ID
- `articles[].modifiedBy.status`: Status
- `articles[].modifiedBy.zuid`: Zuid
- `articles[].createdTime`: Created Time (datetime)
- `articles[].departmentId`: Department ID
- `articles[].webUrl`: Web URL (url)
- `articles[].expiryDate`: Expiry Date (datetime)
- `articles[].permalink`: Permalink
- `articles[].rootCategoryId`: Root Category ID
- `articles[].translationId`: Translation ID
- `articles[].ownerId`: Owner ID
- `articles[].latestVersionStatus`: Latest Version Status
- `articles[].latestVersionModifiedBy`: Latest Version Modified By
- `articles[].latestVersionModifiedBy.photoURL`: Photo URL (image)
- `articles[].latestVersionModifiedBy.name`: Name
- `articles[].latestVersionModifiedBy.id`: ID
- `articles[].latestVersionModifiedBy.status`: Status
- `articles[].latestVersionModifiedBy.zuid`: Zuid
- `articles[].sourceLocale`: Source Locale
- `articles[].summary`: Summary
- `articles[].isTrashed`: Is Trashed (boolean)
- `articles[].articleNumber`: Article Number
- `articles[].attachmentCount`: Attachment Count
- `articles[].isLocked`: Is Locked (boolean)
- `count`: Count (number)

### `zoho_desk_search_articles`

**Search Articles.** Searches knowledge-base articles by free text (supports a trailing * wildcard), title, category or tag. Use Get Article for the full answer text. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched in titles and content; end with * for a prefix match. |
| `title` | string | no |  | Title. Text to match in the title. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `categoryId` | string | no |  | Category ID. Only articles in this category. |
| `tag` | array | no |  | Tags. Only articles with these tags. |
| `sortBy` | string | no |  | Sort By. Sort order. One of `"relevance"`, `"modifiedTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `articles`: Articles
- `count`: Count (number)

### `zoho_desk_get_article`

**Get Article.** Gets one knowledge-base article by ID (from Search Articles or Get Suggested Articles), including its full answer content, status, tags and public URL. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `articleId` | string | yes |  | Article ID. Article ID (from Search Articles). |

Output fields:

- `likeCount`: Like Count
- `commentCount`: Comment Count
- `templateUsedUsersCount`: Template Used Users Count
- `templateLastUpdatedTime`: Template Last Updated Time (datetime)
- `latestVersion`: Latest Version
- `modifierId`: Modifier ID
- `isFollowing`: Is Following (boolean)
- `isArticleSummaryPresent`: Is Article Summary Present (boolean)
- `latestVersionModifierId`: Latest Version Modifier ID
- `portalUrl`: Portal URL (url)
- `translationSource`: Translation Source
- `seo`: Seo
- `seo.keywords`: Keywords
- `seo.isEnabled`: Is Enabled (boolean)
- `seo.description`: Description
- `seo.title`: Title
- `latestPublishedVersion`: Latest Published Version
- `owner`: Owner
- `owner.photoURL`: Photo URL (image)
- `owner.name`: Name
- `owner.id`: ID
- `owner.status`: Status
- `owner.zuid`: Zuid
- `templateUsageCount`: Template Usage Count
- `myVote`: My Vote
- `availableLocaleTranslations`: Available Locale Translations
- `availableLocaleTranslations[].translationId`: Translation ID
- `availableLocaleTranslations[].authorId`: Author ID
- `availableLocaleTranslations[].status`: Status
- `availableLocaleTranslations[].latestVersionStatus`: Latest Version Status
- `availableLocaleTranslations[].latestPublishedVersion`: Latest Published Version
- `availableLocaleTranslations[].latestVersion`: Latest Version
- `availableLocaleTranslations[].href`: Download URL (url)
- `availableLocaleTranslations[].translationState`: Translation State
- `availableLocaleTranslations[].locale`: Locale
- `availableLocaleTranslations[].isTrashed`: Is Trashed (boolean)
- `availableLocaleTranslations[].isLocked`: Is Locked (boolean)
- `creatorId`: Creator ID
- `authorId`: Author ID
- `feedbackCount`: Feedback Count
- `translationState`: Translation State
- `viewCount`: View Count
- `usageCount`: Usage Count
- `dislikeCount`: Dislike Count
- `title`: Title
- `permission`: Permission
- `locale`: Locale
- `category`: Category
- `category.name`: Name
- `category.id`: ID
- `category.locale`: Locale
- `tags`: Tags
- `metrics`: Metrics
- `metrics.templateUsageCount`: Template Usage Count
- `metrics.feedbackCount`: Feedback Count
- `metrics.unlikeCount`: Unlike Count
- `metrics.dislikeCount`: Dislike Count
- `metrics.lastUsageTime`: Last Usage Time (datetime)
- `metrics.likeCount`: Like Count
- `metrics.viewCount`: View Count
- `metrics.lastActivityTime`: Last Activity Time (datetime)
- `metrics.usageCount`: Usage Count
- `position`: Position
- `id`: ID
- `status`: Status
- `answer`: Answer
- `categoryId`: Category ID
- `author`: Author
- `author.photoURL`: Photo URL (image)
- `author.name`: Name
- `author.id`: ID
- `author.status`: Status
- `author.zuid`: Zuid
- `isTemplate`: Is Template (boolean)
- `modifiedTime`: Modified Time (datetime)
- `expiryDate`: Expiry Date (datetime)
- `createdBy`: Created By
- `createdBy.photoURL`: Photo URL (image)
- `createdBy.name`: Name
- `createdBy.id`: ID
- `createdBy.status`: Status
- `createdBy.zuid`: Zuid
- `modifiedBy`: Modified By
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.name`: Name
- `modifiedBy.id`: ID
- `modifiedBy.status`: Status
- `modifiedBy.zuid`: Zuid
- `createdTime`: Created Time (datetime)
- `departmentId`: Department ID
- `webUrl`: Web URL (url)
- `currentVersion`: Current Version
- `attachments`: Attachments
- `permalink`: Permalink
- `rootCategoryId`: Root Category ID
- `translationId`: Translation ID
- `ownerId`: Owner ID
- `latestVersionStatus`: Latest Version Status
- `latestVersionModifiedBy`: Latest Version Modified By
- `latestVersionModifiedBy.photoURL`: Photo URL (image)
- `latestVersionModifiedBy.name`: Name
- `latestVersionModifiedBy.id`: ID
- `latestVersionModifiedBy.status`: Status
- `latestVersionModifiedBy.zuid`: Zuid
- `reviewedBy`: Reviewed By
- `reviewedTime`: Reviewed Time (datetime)
- `sourceLocale`: Source Locale
- `summary`: Summary
- `isTrashed`: Is Trashed (boolean)
- `articleNumber`: Article Number
- `attachmentCount`: Attachment Count
- `isLocked`: Is Locked (boolean)

### `zoho_desk_list_organizations`

**List Organizations.** Lists the Zoho Desk organizations (portals) the connected user belongs to. Every other action needs one of these IDs as Organization ID. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `organizations`: Organizations
- `organizations[].country`: Country
- `organizations[].migrationFrom`: Migration From
- `organizations[].city`: City
- `organizations[].preferredCommunicationChannels`: Preferred Communication Channels
- `organizations[].companyName`: Company Name
- `organizations[].description`: Description
- `organizations[].edition`: Edition
- `organizations[].industry`: Industry
- `organizations[].preferredSolution`: Preferred Solution
- `organizations[].employeeCount`: Employee Count (number)
- `organizations[].isAdminInOrg`: Is Admin In Org (boolean)
- `organizations[].faviconURL`: Favicon URL (url)
- `organizations[].portalName`: Portal Name
- `organizations[].street`: Street
- `organizations[].currencyLocale`: Currency Locale
- `organizations[].alias`: Alias
- `organizations[].id`: ID (number)
- `organizations[].state`: State
- `organizations[].isPayloadEncryptionEnabled`: Is Payload Encryption Enabled (boolean)
- `organizations[].fax`: Fax
- `organizations[].zip`: Zip
- `organizations[].website`: Website
- `organizations[].mobile`: Mobile
- `organizations[].timeZone`: Time Zone
- `organizations[].currencySymbol`: Currency Symbol
- `organizations[].logoURL`: Logo URL (image)
- `organizations[].employeeCountRange`: Employee Count Range
- `organizations[].isDefault`: Is Default (boolean)
- `organizations[].phoneNumber`: Phone Number
- `organizations[].portalURL`: Portal URL (url)
- `organizations[].primaryContact`: Primary Contact (email)
- `organizations[].designation`: Designation
- `organizations[].currencyCode`: Currency Code
- `organizations[].isSandboxPortal`: Is Sandbox Portal (boolean)
- `count`: Count (number)

### `zoho_desk_get_organization`

**Get Organization.** Gets one organization's details: company name, portal URL, edition, time zone and currency. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Organization ID (from List Organizations). |
| `includeCustomDomain` | string | no |  | Include Custom Domain. Yes adds the help center's custom domain. One of `true`, `false`. |

Output fields:

- `country`: Country
- `migrationFrom`: Migration From
- `city`: City
- `preferredCommunicationChannels`: Preferred Communication Channels
- `companyName`: Company Name
- `description`: Description
- `edition`: Edition
- `industry`: Industry
- `preferredSolution`: Preferred Solution
- `employeeCount`: Employee Count (number)
- `isAdminInOrg`: Is Admin In Org (boolean)
- `faviconURL`: Favicon URL (url)
- `portalName`: Portal Name
- `street`: Street
- `currencyLocale`: Currency Locale
- `alias`: Alias
- `id`: ID (number)
- `state`: State
- `isPayloadEncryptionEnabled`: Is Payload Encryption Enabled (boolean)
- `fax`: Fax
- `zip`: Zip
- `website`: Website
- `mobile`: Mobile
- `timeZone`: Time Zone
- `currencySymbol`: Currency Symbol
- `logoURL`: Logo URL (image)
- `customDomain`: Custom Domain
- `employeeCountRange`: Employee Count Range
- `isDefault`: Is Default (boolean)
- `phoneNumber`: Phone Number
- `portalURL`: Portal URL (url)
- `primaryContact`: Primary Contact (email)
- `designation`: Designation
- `currencyCode`: Currency Code
- `isSandboxPortal`: Is Sandbox Portal (boolean)

### `zoho_desk_list_agents`

**List Agents.** Lists agents, optionally by department, role, status or a name/email search. Agent `id` values feed assignee, owner and follower inputs. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchStr` | string | no |  | Search Text. Text to match in the field chosen by Search Field. |
| `fieldName` | string | no |  | Search Field. Field Search Text matches. Defaults to name. One of `"name"`, `"firstName"`, `"lastName"`, `"emailId"`. |
| `departmentIds` | array | no |  | Department IDs. Only agents in these departments. |
| `roleIds` | array | no |  | Role IDs. Only agents with these roles (from List Roles). |
| `status` | string | no |  | Status. Only agents with this status. One of `"ACTIVE"`, `"DISABLED"`, `"DELETED"`, `"IMPORTED"`. |
| `isConfirmed` | string | no |  | Is Confirmed. Yes returns only agents who accepted their invitation. One of `true`, `false`. |
| `isLightAgent` | string | no |  | Is Light Agent. Yes returns only light agents, No only full agents. One of `true`, `false`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `agents`: Agents
- `agents[].zuid`: Zuid
- `agents[].emailId`: Email ID (email)
- `agents[].isConfirmed`: Is Confirmed (boolean)
- `agents[].status`: Status
- `agents[].roleId`: Role ID
- `agents[].firstName`: First Name
- `agents[].lastName`: Last Name
- `agents[].phone`: Phone
- `agents[].mobile`: Mobile
- `agents[].aboutInfo`: About Info
- `agents[].extn`: Extn
- `agents[].countryCode`: Country Code
- `agents[].name`: Name
- `agents[].photoURL`: Photo URL (image)
- `agents[].rolePermissionType`: Role Permission Type
- `agents[].associatedDepartmentIds`: Associated Department IDs
- `agents[].timeZone`: Time Zone
- `agents[].id`: ID
- `agents[].profileId`: Profile ID
- `agents[].channelExpert`: Channel Expert
- `agents[].langCode`: Lang Code
- `agents[].cf`: Custom Fields (API Names)
- `agents[].associatedChatDepartmentIds`: Associated Chat Department IDs
- `agents[].isZiaAgent`: Is Zia Agent (boolean)
- `count`: Count (number)

### `zoho_desk_get_agent`

**Get Agent.** Gets one agent by ID with name, email, role, profile and departments. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `agentId` | string | yes |  | Agent ID. Agent ID (the `id` from List Agents). |

Output fields:

- `zuid`: Zuid
- `emailId`: Email ID (email)
- `isConfirmed`: Is Confirmed (boolean)
- `status`: Status
- `roleId`: Role ID
- `firstName`: First Name
- `lastName`: Last Name
- `phone`: Phone
- `mobile`: Mobile
- `aboutInfo`: About Info
- `extn`: Extn
- `countryCode`: Country Code
- `name`: Name
- `photoURL`: Photo URL (image)
- `rolePermissionType`: Role Permission Type
- `associatedDepartmentIds`: Associated Department IDs
- `timeZone`: Time Zone
- `id`: ID
- `profileId`: Profile ID
- `channelExpert`: Channel Expert
- `langCode`: Lang Code
- `cf`: Custom Fields (API Names)
- `associatedChatDepartmentIds`: Associated Chat Department IDs
- `isZiaAgent`: Is Zia Agent (boolean)

### `zoho_desk_find_agent_by_email`

**Find Agent By Email.** Gets the agent with this email address, for when you know an agent's email but not their ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. Agent email address. |

Output fields:

- `zuid`: Zuid
- `emailId`: Email ID (email)
- `isConfirmed`: Is Confirmed (boolean)
- `status`: Status
- `roleId`: Role ID
- `firstName`: First Name
- `lastName`: Last Name
- `phone`: Phone
- `mobile`: Mobile
- `aboutInfo`: About Info
- `extn`: Extn
- `countryCode`: Country Code
- `name`: Name
- `photoURL`: Photo URL (image)
- `rolePermissionType`: Role Permission Type
- `associatedDepartmentIds`: Associated Department IDs
- `timeZone`: Time Zone
- `id`: ID
- `profileId`: Profile ID
- `channelExpert`: Channel Expert
- `langCode`: Lang Code
- `cf`: Custom Fields (API Names)
- `associatedChatDepartmentIds`: Associated Chat Department IDs
- `isZiaAgent`: Is Zia Agent (boolean)

### `zoho_desk_count_agents`

**Count Agents.** Returns the number of agents, optionally only active or disabled, confirmed, or including light agents. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Status. Only agents with this status. One of `"ACTIVE"`, `"DISABLED"`. |
| `isConfirmed` | string | no |  | Is Confirmed. Yes counts only confirmed agents. One of `true`, `false`. |
| `includeLightAgent` | string | no |  | Include Light Agents. Yes includes light agents. One of `true`, `false`. |

Output fields:

- `count`: Count (number)

### `zoho_desk_count_agents_by_type`

**Count Agents By Type.** Returns agent counts by type: active, deactivated, unconfirmed, light, imported and deleted. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `lightAgents`: Light Agents (number)
- `deactivatedZiaAgents`: Deactivated Zia Agents (number)
- `importedAgents`: Imported Agents (number)
- `deactivatedAgents`: Deactivated Agents (number)
- `closedAgents`: Closed Agents (number)
- `allAgents`: All Agents (number)
- `activeAgents`: Active Agents (number)
- `allZiaAgents`: All Zia Agents (number)
- `unconfirmedAgents`: Unconfirmed Agents (number)
- `activeZiaAgents`: Active Zia Agents (number)
- `deletedAgents`: Deleted Agents (number)

### `zoho_desk_get_current_agent`

**Get Current Agent.** Gets the agent the connection signs in as, with their ID, role and departments. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `zuid`: Zuid
- `emailId`: Email ID (email)
- `isConfirmed`: Is Confirmed (boolean)
- `status`: Status
- `roleId`: Role ID
- `firstName`: First Name
- `lastName`: Last Name
- `phone`: Phone
- `mobile`: Mobile
- `aboutInfo`: About Info
- `extn`: Extn
- `countryCode`: Country Code
- `name`: Name
- `photoURL`: Photo URL (image)
- `rolePermissionType`: Role Permission Type
- `associatedDepartmentIds`: Associated Department IDs
- `timeZone`: Time Zone
- `id`: ID
- `profileId`: Profile ID
- `channelExpert`: Channel Expert
- `langCode`: Lang Code
- `cf`: Custom Fields (API Names)
- `associatedChatDepartmentIds`: Associated Chat Department IDs
- `isZiaAgent`: Is Zia Agent (boolean)

### `zoho_desk_list_departments`

**List Departments.** Lists departments; their `id` values feed every Department ID input. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchStr` | string | no |  | Search Text. Text to match in department names. |
| `isEnabled` | string | no |  | Is Enabled. Yes returns only enabled departments. One of `true`, `false`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `departments`: Departments
- `departments[].id`: ID
- `departments[].name`: Name
- `departments[].description`: Description
- `departments[].createdTime`: Created Time (datetime)
- `departments[].nameInCustomerPortal`: Name In Customer Portal
- `departments[].creatorId`: Creator ID
- `departments[].chatStatus`: Chat Status
- `departments[].isEnabled`: Is Enabled (boolean)
- `departments[].isDefault`: Is Default (boolean)
- `departments[].isVisibleInCustomerPortal`: Is Visible In Customer Portal (boolean)
- `departments[].hasLogo`: Has Logo (boolean)
- `departments[].sanitizedName`: Sanitized Name
- `departments[].isAssignToTeamEnabled`: Is Assign To Team Enabled (boolean)
- `count`: Count (number)

### `zoho_desk_get_department`

**Get Department.** Gets one department by ID with its name, description, help-center visibility and agent IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `createdTime`: Created Time (datetime)
- `nameInCustomerPortal`: Name In Customer Portal
- `creatorId`: Creator ID
- `chatStatus`: Chat Status
- `associatedAgentIds`: Associated Agent IDs
- `isEnabled`: Is Enabled (boolean)
- `isDefault`: Is Default (boolean)
- `isAssignToTeamEnabled`: Is Assign To Team Enabled (boolean)
- `isVisibleInCustomerPortal`: Is Visible In Customer Portal (boolean)
- `hasLogo`: Has Logo (boolean)
- `sanitizedName`: Sanitized Name

### `zoho_desk_count_departments`

**Count Departments.** Returns the number of departments, optionally only enabled ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `isEnabled` | string | no |  | Is Enabled. Yes counts only enabled departments. One of `true`, `false`. |

Output fields:

- `count`: Count (number)

### `zoho_desk_list_department_agents`

**List Department Agents.** Lists the agents in one department, optionally filtered by a name or email search. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `searchStr` | string | no |  | Search Text. Text to match in the field chosen by Search Field. |
| `fieldName` | string | no |  | Search Field. Field Search Text matches. One of `"name"`, `"firstName"`, `"lastName"`, `"emailId"`. |
| `status` | string | no |  | Status. Only agents with this status. One of `"ACTIVE"`, `"DISABLED"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `agents`: Agents
- `agents[].zuid`: Zuid
- `agents[].emailId`: Email ID (email)
- `agents[].isConfirmed`: Is Confirmed (boolean)
- `agents[].status`: Status
- `agents[].roleId`: Role ID
- `agents[].firstName`: First Name
- `agents[].lastName`: Last Name
- `agents[].phone`: Phone
- `agents[].mobile`: Mobile
- `agents[].aboutInfo`: About Info
- `agents[].extn`: Extn
- `agents[].countryCode`: Country Code
- `agents[].name`: Name
- `agents[].photoURL`: Photo URL (image)
- `agents[].rolePermissionType`: Role Permission Type
- `agents[].associatedDepartmentIds`: Associated Department IDs
- `agents[].timeZone`: Time Zone
- `agents[].id`: ID
- `agents[].profileId`: Profile ID
- `agents[].channelExpert`: Channel Expert
- `agents[].langCode`: Lang Code
- `agents[].associatedChatDepartmentIds`: Associated Chat Department IDs
- `agents[].isZiaAgent`: Is Zia Agent (boolean)
- `count`: Count (number)

### `zoho_desk_list_department_teams`

**List Department Teams.** Lists the teams in one department; a team `id` feeds Get Team and List Team Members. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `searchStr` | string | no |  | Search Text. Text to match in team names. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `teams`: Teams
- `teams[].rolesWithSubordinates`: Roles With Subordinates
- `teams[].departmentId`: Department ID
- `teams[].roles`: Roles
- `teams[].name`: Name
- `teams[].description`: Description
- `teams[].derivedAgents`: Derived Agents
- `teams[].id`: ID
- `teams[].subTeams`: Sub Teams
- `teams[].logoUrl`: Logo URL (image)
- `teams[].agents`: Agents

### `zoho_desk_get_team`

**Get Team.** Gets one team by ID with its department, roles, agents and sub-teams. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `teamId` | string | yes |  | Team ID. Team ID (from List Department Teams). |

Output fields:

- `rolesWithSubordinates`: Roles With Subordinates
- `departmentId`: Department ID
- `roles`: Roles
- `name`: Name
- `description`: Description
- `derivedAgents`: Derived Agents
- `id`: ID
- `subTeams`: Sub Teams
- `logoUrl`: Logo URL (image)
- `agents`: Agents

### `zoho_desk_list_team_members`

**List Team Members.** Lists the agents who are members of one team. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `teamId` | string | yes |  | Team ID. Team ID (from List Department Teams). |

Output fields:

- `members`: Members
- `members[].firstName`: First Name
- `members[].lastName`: Last Name
- `members[].photoURL`: Photo URL (image)
- `members[].roleId`: Role ID
- `members[].profileId`: Profile ID
- `members[].emailId`: Email ID (email)
- `members[].id`: ID
- `members[].zuid`: Zuid

### `zoho_desk_list_roles`

**List Roles.** Lists agent roles in the organization; role `id` values filter List Agents. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchStr` | string | no |  | Search Text. Text to match in role names. |
| `isDefault` | string | no |  | Is Default. Yes returns only default roles. One of `true`, `false`. |
| `isVisible` | string | no |  | Is Visible. Yes returns only visible roles. One of `true`, `false`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `roles`: Roles
- `roles[].id`: ID
- `roles[].name`: Name
- `roles[].description`: Description
- `roles[].reportsTo`: Reports To
- `roles[].immediateSubRoles`: Immediate Sub Roles
- `roles[].shareDataWithPeers`: Share Data With Peers (boolean)
- `roles[].isDefault`: Is Default (boolean)
- `roles[].isVisible`: Is Visible (boolean)
- `count`: Count (number)

### `zoho_desk_get_role`

**Get Role.** Gets one role by ID with its name, parent role and sub-roles. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `roleId` | string | yes |  | Role ID. Role ID (from List Roles). |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `reportsTo`: Reports To
- `immediateSubRoles`: Immediate Sub Roles
- `shareDataWithPeers`: Share Data With Peers (boolean)
- `isDefault`: Is Default (boolean)
- `isVisible`: Is Visible (boolean)

### `zoho_desk_get_roles_by_ids`

**Get Roles By IDs.** Gets several roles by ID in one call (IDs from List Roles or an agent's roleId), each with its name and parent role. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `roleIds` | array | yes |  | Role IDs. Role IDs to fetch (from List Roles). |

Output fields:

- `roles`: Roles
- `roles[].id`: ID
- `roles[].name`: Name
- `roles[].description`: Description
- `roles[].reportsTo`: Reports To
- `roles[].immediateSubRoles`: Immediate Sub Roles
- `roles[].shareDataWithPeers`: Share Data With Peers (boolean)
- `roles[].isDefault`: Is Default (boolean)
- `roles[].isVisible`: Is Visible (boolean)
- `count`: Count (number)

### `zoho_desk_count_roles`

**Count Roles.** Returns the number of roles, optionally only default or visible ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `isDefault` | string | no |  | Is Default. Yes counts only default roles. One of `true`, `false`. |
| `isVisible` | string | no |  | Is Visible. Yes counts only visible roles. One of `true`, `false`. |

Output fields:

- `count`: Count (number)

### `zoho_desk_list_views`

**List Views.** Lists the predefined and custom views for one module; view `id` values feed View ID inputs on List Tickets, List Contacts and the other list and count actions. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `module` | string | yes |  | Module. Module whose views to list. One of `"tickets"`, `"contacts"`, `"accounts"`, `"tasks"`, `"calls"`, `"events"`, `"activities"`, `"contracts"`, `"products"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |

Output fields:

- `views`: Views
- `views[].viewName`: View Name
- `views[].isCustomView`: Is Custom View (boolean)
- `views[].isLocked`: Is Locked (boolean)
- `views[].name`: Name
- `views[].id`: ID
- `views[].deprecatedViewId`: Deprecated View ID
- `count`: Count (number)

### `zoho_desk_list_fields`

**List Fields.** Lists the fields of one module with their API names, types and allowed values, including custom fields (`cf_*`) and ticket statuses. Use it to learn the names and values that create, update and update-many actions accept. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `module` | string | yes |  | Module. Module whose fields to list. One of `"tickets"`, `"contacts"`, `"accounts"`, `"tasks"`, `"calls"`, `"events"`, `"contracts"`, `"products"`. |
| `departmentId` | string | no |  | Department ID. Only fields used in this department. |
| `apiNames` | array | no |  | API Names. Only these fields, by API name. |

Output fields:

- `fields`: Fields
- `fields[].displayLabel`: Display Label
- `fields[].apiName`: API Name
- `fields[].isCustomField`: Is Custom Field (boolean)
- `fields[].showToHelpCenter`: Show To Help Center (boolean)
- `fields[].name`: Name
- `fields[].i18NLabel`: I18 NLabel
- `fields[].isEncryptedField`: Is Encrypted Field (boolean)
- `fields[].id`: ID
- `fields[].type`: Type
- `fields[].maxLength`: Max Length (number)
- `fields[].isMandatory`: Is Mandatory (boolean)
- `fields[].allowedValues`: Allowed Values
- `fields[].allowedValues[].statusType`: Status Type
- `fields[].allowedValues[].value`: Value
- `fields[].subType`: Sub Type
- `fields[].lookup`: Lookup
- `fields[].lookup.onDelete`: On Delete
- `fields[].lookup.relatedListLabel`: Related List Label
- `fields[].lookup.module`: Module
- `fields[].lookup.module.apiName`: API Name
- `fields[].lookup.module.nameField`: Name Field
- `fields[].lookup.module.id`: ID
- `count`: Count (number)

### `zoho_desk_search`

**Search.** Searches across modules (tickets, contacts, accounts, tasks and more) with one text query and returns the matches with their module. Use the module-specific search actions for field filters. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchStr` | string | yes |  | Search Text. Text to search for. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `sortBy` | string | no |  | Sort By. Sort order. One of `"relevance"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `results`: Results
- `results[].owner`: Owner
- `results[].owner.photoURL`: Photo URL (image)
- `results[].owner.firstName`: First Name
- `results[].owner.lastName`: Last Name
- `results[].owner.emailId`: Email ID (email)
- `results[].owner.id`: ID
- `results[].owner.zuid`: Zuid
- `results[].country`: Country
- `results[].modifiedTime`: Modified Time (datetime)
- `results[].website`: Website (url)
- `results[].code`: Code
- `results[].cf`: Custom Fields (API Names)
- `results[].accountName`: Account Name
- `results[].city`: City
- `results[].customFields`: Custom Fields
- `results[].module`: Module
- `results[].description`: Description
- `results[].industry`: Industry
- `results[].ownerId`: Owner ID
- `results[].layoutId`: Layout ID
- `results[].phone`: Phone
- `results[].street`: Street
- `results[].annualrevenue`: Annualrevenue
- `results[].webUrl`: Web URL (url)
- `results[].createdTime`: Created Time (datetime)
- `results[].id`: ID
- `results[].state`: State
- `results[].fax`: Fax
- `results[].email`: Email (email)
- `results[].subCategory`: Sub Category
- `results[].statusType`: Status Type
- `results[].subject`: Subject
- `results[].dueDate`: Due Date (datetime)
- `results[].departmentId`: Department ID
- `results[].channel`: Channel
- `results[].onholdTime`: Onhold Time (datetime)
- `results[].language`: Language
- `results[].resolution`: Resolution
- `results[].sharedDepartments`: Shared Departments
- `results[].closedTime`: Closed Time (datetime)
- `results[].isOverDue`: Is Over Due (boolean)
- `results[].contact`: Contact
- `results[].contact.id`: ID
- `results[].contact.firstName`: First Name
- `results[].contact.lastName`: Last Name
- `results[].contact.email`: Email (email)
- `results[].contact.mobile`: Mobile
- `results[].contact.phone`: Phone
- `results[].contact.type`: Type
- `results[].contact.account`: Account
- `results[].contact.account.website`: Website (url)
- `results[].contact.account.accountName`: Account Name
- `results[].contact.account.id`: ID
- `results[].customerResponseTime`: Customer Response Time (datetime)
- `results[].parentTicket`: Parent Ticket
- `results[].productId`: Product ID
- `results[].contactId`: Contact ID
- `results[].threadCount`: Thread Count
- `results[].secondaryContacts`: Secondary Contacts
- `results[].priority`: Priority
- `results[].classification`: Classification
- `results[].commentCount`: Comment Count
- `results[].accountId`: Account ID
- `results[].assignee`: Assignee
- `results[].assignee.photoURL`: Photo URL (image)
- `results[].assignee.firstName`: First Name
- `results[].assignee.lastName`: Last Name
- `results[].assignee.emailId`: Email ID (email)
- `results[].assignee.id`: ID
- `results[].assignee.zuid`: Zuid
- `results[].isSpam`: Is Spam (boolean)
- `results[].childTicketCount`: Child Ticket Count
- `results[].status`: Status
- `results[].entitySkills`: Entity Skills
- `results[].ticketNumber`: Ticket Number
- `results[].isArchived`: Is Archived (boolean)
- `results[].isRead`: Is Read (boolean)
- `results[].responseDueDate`: Response Due Date (datetime)
- `results[].modifiedBy`: Modified By
- `results[].department`: Department
- `results[].department.name`: Name
- `results[].department.id`: ID
- `results[].product`: Product
- `results[].product.id`: ID
- `results[].product.productName`: Product Name
- `results[].slaId`: Sla ID
- `results[].relationshipType`: Relationship Type
- `results[].lastThread`: Last Thread
- `results[].lastThread.channel`: Channel
- `results[].lastThread.isDraft`: Is Draft (boolean)
- `results[].lastThread.isForward`: Is Forward (boolean)
- `results[].lastThread.direction`: Direction
- `results[].team`: Team
- `results[].assigneeId`: Assignee ID
- `results[].createdBy`: Created By
- `results[].teamId`: Team ID
- `results[].isEscalated`: Is Escalated (boolean)
- `results[].category`: Category
- `results[].lastName`: Last Name
- `results[].secondaryEmail`: Secondary Email
- `results[].title`: Title
- `results[].type`: Type
- `results[].photoURL`: Photo URL (image)
- `results[].twitter`: Twitter
- `results[].isEndUser`: Is End User (boolean)
- `results[].zohoCRMContact`: Zoho CRM Contact
- `results[].customerHappiness`: Customer Happiness
- `results[].customerHappiness.badPercentage`: Bad Percentage
- `results[].customerHappiness.okPercentage`: Ok Percentage
- `results[].customerHappiness.goodPercentage`: Good Percentage
- `results[].zip`: Zip
- `results[].accountCount`: Account Count
- `results[].facebook`: Facebook
- `results[].mobile`: Mobile
- `results[].firstName`: First Name
- `results[].isAnonymous`: Is Anonymous (boolean)
- `results[].account`: Account
- `count`: Count (number)

### `zoho_desk_list_ticket_time_entries`

**List Ticket Time Entries.** Lists the time entries logged on one ticket and, with Module, on its tasks, calls or events. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].parent`: Parent
- `timeEntries[].parent.ticketNumber`: Ticket Number
- `timeEntries[].parent.subject`: Subject
- `timeEntries[].parent.id`: ID
- `timeEntries[].parent.type`: Type
- `timeEntries[].executedTime`: Executed Time (datetime)
- `timeEntries[].customFields`: Custom Fields
- `timeEntries[].departmentId`: Department ID
- `timeEntries[].agentCostPerHour`: Agent Cost Per Hour (number)
- `timeEntries[].description`: Description
- `timeEntries[].ownerId`: Owner ID
- `timeEntries[].mode`: Mode
- `timeEntries[].isTrashed`: Is Trashed (boolean)
- `timeEntries[].billingType`: Billing Type
- `timeEntries[].requestId`: Request ID
- `timeEntries[].createdTime`: Created Time (datetime)
- `timeEntries[].id`: ID
- `timeEntries[].requestChargeType`: Request Charge Type
- `timeEntries[].layoutDetails`: Layout Details
- `timeEntries[].layoutDetails.id`: ID
- `timeEntries[].layoutDetails.layoutName`: Layout Name
- `timeEntries[].secondsSpent`: Seconds Spent (number)
- `timeEntries[].cf`: Custom Fields (API Names)
- `timeEntries[].fixedCost`: Fixed Cost (number)
- `timeEntries[].minutesSpent`: Minutes Spent (number)
- `timeEntries[].hoursSpent`: Hours Spent (number)
- `timeEntries[].layoutId`: Layout ID
- `timeEntries[].isBillable`: Is Billable (boolean)
- `timeEntries[].createdBy`: Created By
- `timeEntries[].invoiceId`: Invoice ID
- `timeEntries[].additionalCost`: Additional Cost (number)
- `timeEntries[].totalCost`: Total Cost (number)
- `timeEntries[].taskId`: Task ID
- `count`: Count (number)

### `zoho_desk_add_ticket_time_entry`

**Add Ticket Time Entry.** Logs time spent on one ticket (hours, minutes, seconds and when it was done). Not idempotent: each call adds another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `executedTime` | ISO date-time string | yes |  | Executed Time. When the work was done, ISO 8601. |
| `hoursSpent` | number | no |  | Hours Spent. Whole hours spent. |
| `minutesSpent` | number | no |  | Minutes Spent. Minutes spent (0-59). |
| `secondsSpent` | number | no |  | Seconds Spent. Seconds spent (0-59). |
| `description` | string | no |  | Description. What the time was spent on. |
| `ownerId` | string | no |  | Owner ID. Agent ID who did the work (from List Agents). Defaults to the connected agent. |
| `isBillable` | string | no |  | Is Billable. Yes marks the entry billable. One of `true`, `false`. |
| `requestChargeType` | string | no |  | Charge Type. Kind of work. One of `"Customer Service"`, `"Upgrade Request"`, `"Product Consultation"`, `"Support and Maintenance"`. |
| `additionalCost` | number | no |  | Additional Cost. Extra cost added to the entry. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_get_ticket_time_entry`

**Get Ticket Time Entry.** Gets one time entry on a ticket with its duration, owner, billing and cost. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_update_ticket_time_entry`

**Update Ticket Time Entry.** Updates only the fields you set on one ticket time entry; the rest keep their current values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |
| `executedTime` | ISO date-time string | no |  | Executed Time. When the work was done, ISO 8601. |
| `hoursSpent` | number | no |  | Hours Spent. Whole hours spent. |
| `minutesSpent` | number | no |  | Minutes Spent. Minutes spent (0-59). |
| `secondsSpent` | number | no |  | Seconds Spent. Seconds spent (0-59). |
| `description` | string | no |  | Description. What the time was spent on. |
| `ownerId` | string | no |  | Owner ID. Agent ID who did the work (from List Agents). Defaults to the connected agent. |
| `isBillable` | string | no |  | Is Billable. Yes marks the entry billable. One of `true`, `false`. |
| `requestChargeType` | string | no |  | Charge Type. Kind of work. One of `"Customer Service"`, `"Upgrade Request"`, `"Product Consultation"`, `"Support and Maintenance"`. |
| `additionalCost` | number | no |  | Additional Cost. Extra cost added to the entry. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_delete_ticket_time_entry`

**Delete Ticket Time Entry.** Permanently deletes one time entry from a ticket. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |

Output fields:

- `success`: Success (boolean)
- `ticketId`: Ticket ID
- `timeEntryId`: Time Entry ID

### `zoho_desk_list_ticket_time_entries_by_billing_type`

**List Ticket Time Entries By Billing Type.** Lists one ticket's time entries priced under one billing model. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `billingType` | string | yes |  | Billing Type. Billing model to list entries for. One of `"FIXED_COST_FOR_TICKETS"`, `"FIXED_COST_FOR_AGENTS"`, `"SPECIFIC_COST_PER_PROFILE"`, `"SPECIFIC_COST_PER_AGENT"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `count`: Count (number)

### `zoho_desk_get_ticket_time_summary`

**Get Ticket Time Summary.** Returns the total time (hours, minutes, seconds) and cost logged on one ticket. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |

Output fields:

- `totalMins`: Total Mins (number)
- `totalHours`: Total Hours (number)
- `totalCosts`: Total Costs (number)
- `totalSeconds`: Total Seconds (number)

### `zoho_desk_get_ticket_timer`

**Get Ticket Timer.** Gets the state (running, paused, stopped) and elapsed time of the connected agent's timer on one ticket. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |

Output fields:

- `hours`: Hours (number)
- `seconds`: Seconds (number)
- `minutes`: Minutes (number)
- `state`: State

### `zoho_desk_control_ticket_timer`

**Control Ticket Timer.** Starts, pauses, resumes or stops the connected agent's timer on one ticket; stopping it logs a time entry. Not idempotent: the result depends on the timer's current state. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `action` | string | yes |  | Action. Timer action. One of `"START"`, `"PAUSE"`, `"RESUME"`, `"STOP"`. |

Output fields:

- `hours`: Hours (number)
- `seconds`: Seconds (number)
- `minutes`: Minutes (number)
- `state`: State

### `zoho_desk_list_ticket_active_timers`

**List Ticket Active Timers.** Lists the timers agents currently have running or paused on one ticket. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `ticketId` | string | yes |  | Ticket ID. Ticket ID (the `id` from List Tickets or Search Tickets, not the ticket number). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timers`: Timers
- `timers[].timer`: Timer
- `timers[].timer.hours`: Hours (number)
- `timers[].timer.seconds`: Seconds (number)
- `timers[].timer.minutes`: Minutes (number)
- `timers[].timer.state`: State
- `timers[].userId`: User ID
- `count`: Count (number)

### `zoho_desk_list_task_time_entries`

**List Task Time Entries.** Lists the time entries logged on one task. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].parent`: Parent
- `timeEntries[].parent.ticketNumber`: Ticket Number
- `timeEntries[].parent.subject`: Subject
- `timeEntries[].parent.associatedTicketId`: Associated Ticket ID
- `timeEntries[].parent.id`: ID
- `timeEntries[].parent.type`: Type
- `timeEntries[].executedTime`: Executed Time (datetime)
- `timeEntries[].customFields`: Custom Fields
- `timeEntries[].departmentId`: Department ID
- `timeEntries[].agentCostPerHour`: Agent Cost Per Hour (number)
- `timeEntries[].description`: Description
- `timeEntries[].ownerId`: Owner ID
- `timeEntries[].mode`: Mode
- `timeEntries[].isTrashed`: Is Trashed (boolean)
- `timeEntries[].billingType`: Billing Type
- `timeEntries[].requestId`: Request ID
- `timeEntries[].createdTime`: Created Time (datetime)
- `timeEntries[].id`: ID
- `timeEntries[].requestChargeType`: Request Charge Type
- `timeEntries[].layoutDetails`: Layout Details
- `timeEntries[].layoutDetails.id`: ID
- `timeEntries[].layoutDetails.layoutName`: Layout Name
- `timeEntries[].secondsSpent`: Seconds Spent (number)
- `timeEntries[].cf`: Custom Fields (API Names)
- `timeEntries[].fixedCost`: Fixed Cost (number)
- `timeEntries[].minutesSpent`: Minutes Spent (number)
- `timeEntries[].hoursSpent`: Hours Spent (number)
- `timeEntries[].layoutId`: Layout ID
- `timeEntries[].isBillable`: Is Billable (boolean)
- `timeEntries[].createdBy`: Created By
- `timeEntries[].invoiceId`: Invoice ID
- `timeEntries[].additionalCost`: Additional Cost (number)
- `timeEntries[].totalCost`: Total Cost (number)
- `timeEntries[].taskId`: Task ID
- `count`: Count (number)

### `zoho_desk_add_task_time_entry`

**Add Task Time Entry.** Logs time spent on one task. Not idempotent: each call adds another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `executedTime` | ISO date-time string | yes |  | Executed Time. When the work was done, ISO 8601. |
| `hoursSpent` | number | no |  | Hours Spent. Whole hours spent. |
| `minutesSpent` | number | no |  | Minutes Spent. Minutes spent (0-59). |
| `secondsSpent` | number | no |  | Seconds Spent. Seconds spent (0-59). |
| `description` | string | no |  | Description. What the time was spent on. |
| `ownerId` | string | no |  | Owner ID. Agent ID who did the work (from List Agents). Defaults to the connected agent. |
| `isBillable` | string | no |  | Is Billable. Yes marks the entry billable. One of `true`, `false`. |
| `requestChargeType` | string | no |  | Charge Type. Kind of work. One of `"Customer Service"`, `"Upgrade Request"`, `"Product Consultation"`, `"Support and Maintenance"`. |
| `additionalCost` | number | no |  | Additional Cost. Extra cost added to the entry. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.associatedTicketId`: Associated Ticket ID
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_get_task_time_entry`

**Get Task Time Entry.** Gets one time entry on a task with its duration, owner, billing and cost. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.associatedTicketId`: Associated Ticket ID
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_update_task_time_entry`

**Update Task Time Entry.** Updates only the fields you set on one task time entry; fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |
| `executedTime` | ISO date-time string | no |  | Executed Time. When the work was done, ISO 8601. |
| `hoursSpent` | number | no |  | Hours Spent. Whole hours spent. |
| `minutesSpent` | number | no |  | Minutes Spent. Minutes spent (0-59). |
| `secondsSpent` | number | no |  | Seconds Spent. Seconds spent (0-59). |
| `description` | string | no |  | Description. What the time was spent on. |
| `ownerId` | string | no |  | Owner ID. Agent ID who did the work (from List Agents). Defaults to the connected agent. |
| `isBillable` | string | no |  | Is Billable. Yes marks the entry billable. One of `true`, `false`. |
| `requestChargeType` | string | no |  | Charge Type. Kind of work. One of `"Customer Service"`, `"Upgrade Request"`, `"Product Consultation"`, `"Support and Maintenance"`. |
| `additionalCost` | number | no |  | Additional Cost. Extra cost added to the entry. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.associatedTicketId`: Associated Ticket ID
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_get_task_time_summary`

**Get Task Time Summary.** Returns the total time and cost logged on one task. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |

Output fields:

- `totalMins`: Total Mins (number)
- `totalHours`: Total Hours (number)
- `totalCosts`: Total Costs (number)
- `totalSeconds`: Total Seconds (number)

### `zoho_desk_get_task_timer`

**Get Task Timer.** Gets the state and elapsed time of the connected agent's timer on one task. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |

Output fields:

- `hours`: Hours (number)
- `seconds`: Seconds (number)
- `minutes`: Minutes (number)
- `state`: State

### `zoho_desk_control_task_timer`

**Control Task Timer.** Starts, pauses, resumes or stops the connected agent's timer on one task; stopping it logs a time entry. Not idempotent: the result depends on the timer's current state. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `action` | string | yes |  | Action. Timer action. One of `"START"`, `"PAUSE"`, `"RESUME"`, `"STOP"`. |

Output fields:

- `hours`: Hours (number)
- `seconds`: Seconds (number)
- `minutes`: Minutes (number)
- `state`: State

### `zoho_desk_list_task_active_timers`

**List Task Active Timers.** Lists the timers agents currently have running or paused on one task. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `taskId` | string | yes |  | Task ID. Task ID (the `id` from List Tasks or Search Tasks). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timers`: Timers
- `timers[].timer`: Timer
- `timers[].timer.hours`: Hours (number)
- `timers[].timer.seconds`: Seconds (number)
- `timers[].timer.minutes`: Minutes (number)
- `timers[].timer.state`: State
- `timers[].userId`: User ID
- `count`: Count (number)

### `zoho_desk_list_contact_time_entries`

**List Contact Time Entries.** Lists the time entries logged on one contact's tickets and tasks. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `module` | string | no |  | Module. Only entries logged on tickets or tasks. One of `"tickets"`, `"tasks"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].parent`: Parent
- `timeEntries[].parent.ticketNumber`: Ticket Number
- `timeEntries[].parent.subject`: Subject
- `timeEntries[].parent.id`: ID
- `timeEntries[].parent.type`: Type
- `timeEntries[].executedTime`: Executed Time (datetime)
- `timeEntries[].customFields`: Custom Fields
- `timeEntries[].departmentId`: Department ID
- `timeEntries[].agentCostPerHour`: Agent Cost Per Hour (number)
- `timeEntries[].description`: Description
- `timeEntries[].ownerId`: Owner ID
- `timeEntries[].mode`: Mode
- `timeEntries[].isTrashed`: Is Trashed (boolean)
- `timeEntries[].billingType`: Billing Type
- `timeEntries[].requestId`: Request ID
- `timeEntries[].createdTime`: Created Time (datetime)
- `timeEntries[].id`: ID
- `timeEntries[].requestChargeType`: Request Charge Type
- `timeEntries[].layoutDetails`: Layout Details
- `timeEntries[].layoutDetails.id`: ID
- `timeEntries[].layoutDetails.layoutName`: Layout Name
- `timeEntries[].secondsSpent`: Seconds Spent (number)
- `timeEntries[].cf`: Custom Fields (API Names)
- `timeEntries[].fixedCost`: Fixed Cost (number)
- `timeEntries[].minutesSpent`: Minutes Spent (number)
- `timeEntries[].hoursSpent`: Hours Spent (number)
- `timeEntries[].layoutId`: Layout ID
- `timeEntries[].isBillable`: Is Billable (boolean)
- `timeEntries[].createdBy`: Created By
- `timeEntries[].invoiceId`: Invoice ID
- `timeEntries[].additionalCost`: Additional Cost (number)
- `timeEntries[].totalCost`: Total Cost (number)
- `timeEntries[].taskId`: Task ID
- `count`: Count (number)

### `zoho_desk_get_contact_time_summary`

**Get Contact Time Summary.** Returns the total time and cost logged on one contact's tickets and tasks. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `module` | string | no |  | Module. Only time logged on tickets or tasks. One of `"tickets"`, `"tasks"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |

Output fields:

- `totalMins`: Total Mins (number)
- `totalHours`: Total Hours (number)
- `totalCosts`: Total Costs (number)
- `totalSeconds`: Total Seconds (number)

### `zoho_desk_list_account_time_entries`

**List Account Time Entries.** Lists the time entries logged on one account's records. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].parent`: Parent
- `timeEntries[].parent.ticketNumber`: Ticket Number
- `timeEntries[].parent.subject`: Subject
- `timeEntries[].parent.id`: ID
- `timeEntries[].parent.type`: Type
- `timeEntries[].executedTime`: Executed Time (datetime)
- `timeEntries[].customFields`: Custom Fields
- `timeEntries[].departmentId`: Department ID
- `timeEntries[].agentCostPerHour`: Agent Cost Per Hour (number)
- `timeEntries[].description`: Description
- `timeEntries[].ownerId`: Owner ID
- `timeEntries[].mode`: Mode
- `timeEntries[].isTrashed`: Is Trashed (boolean)
- `timeEntries[].billingType`: Billing Type
- `timeEntries[].requestId`: Request ID
- `timeEntries[].createdTime`: Created Time (datetime)
- `timeEntries[].id`: ID
- `timeEntries[].requestChargeType`: Request Charge Type
- `timeEntries[].layoutDetails`: Layout Details
- `timeEntries[].layoutDetails.id`: ID
- `timeEntries[].layoutDetails.layoutName`: Layout Name
- `timeEntries[].secondsSpent`: Seconds Spent (number)
- `timeEntries[].cf`: Custom Fields (API Names)
- `timeEntries[].fixedCost`: Fixed Cost (number)
- `timeEntries[].minutesSpent`: Minutes Spent (number)
- `timeEntries[].hoursSpent`: Hours Spent (number)
- `timeEntries[].layoutId`: Layout ID
- `timeEntries[].isBillable`: Is Billable (boolean)
- `timeEntries[].createdBy`: Created By
- `timeEntries[].invoiceId`: Invoice ID
- `timeEntries[].additionalCost`: Additional Cost (number)
- `timeEntries[].totalCost`: Total Cost (number)
- `timeEntries[].taskId`: Task ID
- `count`: Count (number)

### `zoho_desk_get_account_time_summary`

**Get Account Time Summary.** Returns the total time and cost logged on one account's records. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |

Output fields:

- `totalMins`: Total Mins (number)
- `totalHours`: Total Hours (number)
- `totalCosts`: Total Costs (number)
- `totalSeconds`: Total Seconds (number)

### `zoho_desk_list_agent_time_entries`

**List Agent Time Entries.** Lists the time entries one agent has logged. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `agentId` | string | yes |  | Agent ID. Agent ID (the `id` from List Agents). |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `timeEntries`: Time Entries
- `timeEntries[].parent`: Parent
- `timeEntries[].parent.ticketNumber`: Ticket Number
- `timeEntries[].parent.subject`: Subject
- `timeEntries[].parent.id`: ID
- `timeEntries[].parent.type`: Type
- `timeEntries[].executedTime`: Executed Time (datetime)
- `timeEntries[].customFields`: Custom Fields
- `timeEntries[].departmentId`: Department ID
- `timeEntries[].agentCostPerHour`: Agent Cost Per Hour (number)
- `timeEntries[].description`: Description
- `timeEntries[].ownerId`: Owner ID
- `timeEntries[].mode`: Mode
- `timeEntries[].isTrashed`: Is Trashed (boolean)
- `timeEntries[].billingType`: Billing Type
- `timeEntries[].requestId`: Request ID
- `timeEntries[].createdTime`: Created Time (datetime)
- `timeEntries[].id`: ID
- `timeEntries[].requestChargeType`: Request Charge Type
- `timeEntries[].layoutDetails`: Layout Details
- `timeEntries[].layoutDetails.id`: ID
- `timeEntries[].layoutDetails.layoutName`: Layout Name
- `timeEntries[].secondsSpent`: Seconds Spent (number)
- `timeEntries[].cf`: Custom Fields (API Names)
- `timeEntries[].fixedCost`: Fixed Cost (number)
- `timeEntries[].minutesSpent`: Minutes Spent (number)
- `timeEntries[].hoursSpent`: Hours Spent (number)
- `timeEntries[].layoutId`: Layout ID
- `timeEntries[].isBillable`: Is Billable (boolean)
- `timeEntries[].createdBy`: Created By
- `timeEntries[].invoiceId`: Invoice ID
- `timeEntries[].additionalCost`: Additional Cost (number)
- `timeEntries[].totalCost`: Total Cost (number)
- `timeEntries[].taskId`: Task ID
- `count`: Count (number)

### `zoho_desk_get_agent_time_entry`

**Get Agent Time Entry.** Gets one time entry logged by an agent, with its record, duration and cost. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `agentId` | string | yes |  | Agent ID. Agent ID (the `id` from List Agents). |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID (from the matching List Time Entries action). |

Output fields:

- `parent`: Parent
- `parent.ticketNumber`: Ticket Number
- `parent.subject`: Subject
- `parent.id`: ID
- `parent.type`: Type
- `executedTime`: Executed Time (datetime)
- `customFields`: Custom Fields
- `departmentId`: Department ID
- `agentCostPerHour`: Agent Cost Per Hour (number)
- `description`: Description
- `ownerId`: Owner ID
- `mode`: Mode
- `isTrashed`: Is Trashed (boolean)
- `requestId`: Request ID
- `createdTime`: Created Time (datetime)
- `id`: ID
- `requestChargeType`: Request Charge Type
- `layoutDetails`: Layout Details
- `layoutDetails.id`: ID
- `layoutDetails.layoutName`: Layout Name
- `secondsSpent`: Seconds Spent (number)
- `cf`: Custom Fields (API Names)
- `fixedCost`: Fixed Cost (number)
- `minutesSpent`: Minutes Spent (number)
- `hoursSpent`: Hours Spent (number)
- `layoutId`: Layout ID
- `isBillable`: Is Billable (boolean)
- `createdBy`: Created By
- `invoiceId`: Invoice ID
- `additionalCost`: Additional Cost (number)
- `totalCost`: Total Cost (number)
- `taskId`: Task ID

### `zoho_desk_get_agent_time_summary`

**Get Agent Time Summary.** Returns the total time and cost one agent has logged. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `agentId` | string | yes |  | Agent ID. Agent ID (the `id` from List Agents). |
| `module` | string | no |  | Module. Only entries logged on this kind of record. One of `"tickets"`, `"tasks"`, `"calls"`, `"events"`. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `billStatus` | string | no |  | Bill Status. Only entries with this billing status. One of `"billable"`, `"nonBillable"`, `"billed"`. |

Output fields:

- `totalMins`: Total Mins (number)
- `totalHours`: Total Hours (number)
- `totalCosts`: Total Costs (number)
- `totalSeconds`: Total Seconds (number)

### `zoho_desk_list_calls`

**List Calls.** Lists calls, optionally by department, view, assignee or completion. Needs the Desk.calls.ALL scope. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `viewId` | string | no |  | View ID. Call view ID (from List Views, module calls). |
| `assignee` | array | no |  | Assignee. Agent IDs to include. |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed calls, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"startTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `calls`: Calls
- `calls[].id`: ID
- `calls[].layoutId`: Layout ID
- `calls[].departmentId`: Department ID
- `calls[].subject`: Subject
- `calls[].contactId`: Contact ID
- `calls[].startTime`: Start Time (datetime)
- `calls[].direction`: Direction
- `calls[].activityTime`: Activity Time (datetime)
- `calls[].ownerId`: Owner ID
- `calls[].status`: Status
- `calls[].statusType`: Status Type
- `calls[].priority`: Priority
- `calls[].createdTime`: Created Time (datetime)
- `calls[].modifiedTime`: Modified Time (datetime)
- `calls[].creatorId`: Creator ID
- `calls[].callId`: Call ID
- `calls[].completedTime`: Completed Time (datetime)
- `calls[].isCommented`: Is Commented (boolean)
- `calls[].modifiedBy`: Modified By
- `calls[].modifiedBy.emailId`: Email ID (email)
- `calls[].modifiedBy.firstName`: First Name
- `calls[].modifiedBy.lastName`: Last Name
- `calls[].modifiedBy.photoURL`: Photo URL (image)
- `calls[].modifiedBy.id`: ID
- `calls[].ticketId`: Ticket ID
- `calls[].webUrl`: Web URL (url)
- `calls[].isTrashed`: Is Trashed (boolean)
- `calls[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_search_calls`

**Search Calls.** Searches calls by free text, subject, linked ticket number, assignee, status, priority or time range. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across call fields; end with * for a prefix match. |
| `subject` | string | no |  | Subject. Text to match in the subject. |
| `ticketNumber` | string | no |  | Ticket Number. Number of the linked ticket. |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Status. |
| `priority` | string | no |  | Priority. Priority. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `calls`: Calls
- `calls[].modifiedTime`: Modified Time (datetime)
- `calls[].statusType`: Status Type
- `calls[].customFields`: Custom Fields
- `calls[].subject`: Subject
- `calls[].completedTime`: Completed Time (datetime)
- `calls[].departmentId`: Department ID
- `calls[].creatorId`: Creator ID
- `calls[].description`: Description
- `calls[].ownerId`: Owner ID
- `calls[].duration`: Duration (number)
- `calls[].isCommented`: Is Commented (boolean)
- `calls[].contact`: Contact
- `calls[].contact.firstName`: First Name
- `calls[].contact.lastName`: Last Name
- `calls[].contact.accountId`: Account ID
- `calls[].contact.phone`: Phone
- `calls[].contact.mobile`: Mobile
- `calls[].contact.id`: ID
- `calls[].contact.isSpam`: Is Spam (boolean)
- `calls[].contact.email`: Email (email)
- `calls[].contact.secId`: Sec ID
- `calls[].createdTime`: Created Time (datetime)
- `calls[].startTime`: Start Time (datetime)
- `calls[].modifiedBy`: Modified By
- `calls[].modifiedBy.photoURL`: Photo URL (image)
- `calls[].modifiedBy.firstName`: First Name
- `calls[].modifiedBy.lastName`: Last Name
- `calls[].modifiedBy.emailId`: Email ID (email)
- `calls[].modifiedBy.id`: ID
- `calls[].modifiedBy.zuid`: Zuid
- `calls[].id`: ID
- `calls[].department`: Department
- `calls[].department.name`: Name
- `calls[].department.id`: ID
- `calls[].direction`: Direction
- `calls[].callId`: Call ID
- `calls[].cf`: Custom Fields (API Names)
- `calls[].reminder`: Reminder
- `calls[].ticket`: Ticket
- `calls[].ticket.ticketNumber`: Ticket Number
- `calls[].ticket.subject`: Subject
- `calls[].ticket.isArchived`: Is Archived (boolean)
- `calls[].ticket.dueDate`: Due Date (datetime)
- `calls[].ticket.channel`: Channel
- `calls[].ticket.team`: Team
- `calls[].ticket.closedTime`: Closed Time (datetime)
- `calls[].ticket.secId`: Sec ID
- `calls[].ticket.phone`: Phone
- `calls[].ticket.teamId`: Team ID
- `calls[].ticket.contact`: Contact
- `calls[].ticket.contact.firstName`: First Name
- `calls[].ticket.contact.lastName`: Last Name
- `calls[].ticket.contact.accountId`: Account ID
- `calls[].ticket.contact.phone`: Phone
- `calls[].ticket.contact.mobile`: Mobile
- `calls[].ticket.contact.id`: ID
- `calls[].ticket.contact.isSpam`: Is Spam (boolean)
- `calls[].ticket.contact.email`: Email (email)
- `calls[].ticket.contact.secId`: Sec ID
- `calls[].ticket.createdTime`: Created Time (datetime)
- `calls[].ticket.id`: ID
- `calls[].ticket.assignee`: Assignee
- `calls[].ticket.assignee.photoURL`: Photo URL (image)
- `calls[].ticket.assignee.firstName`: First Name
- `calls[].ticket.assignee.lastName`: Last Name
- `calls[].ticket.assignee.emailId`: Email ID (email)
- `calls[].ticket.assignee.id`: ID
- `calls[].ticket.assignee.zuid`: Zuid
- `calls[].ticket.isSpam`: Is Spam (boolean)
- `calls[].ticket.status`: Status
- `calls[].contactId`: Contact ID
- `calls[].activityTime`: Activity Time (datetime)
- `calls[].priority`: Priority
- `calls[].layoutId`: Layout ID
- `calls[].webUrl`: Web URL (url)
- `calls[].assignee`: Assignee
- `calls[].assignee.photoURL`: Photo URL (image)
- `calls[].assignee.firstName`: First Name
- `calls[].assignee.lastName`: Last Name
- `calls[].assignee.emailId`: Email ID (email)
- `calls[].assignee.id`: ID
- `calls[].assignee.zuid`: Zuid
- `calls[].isSpam`: Is Spam (boolean)
- `calls[].activityType`: Activity Type
- `calls[].ticketId`: Ticket ID
- `calls[].status`: Status
- `count`: Count (number)

### `zoho_desk_get_call`

**Get Call.** Gets one call by ID with its subject, status, start time, duration, contact and ticket. Needs the Desk.calls.ALL scope. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `direction`: Direction
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `callId`: Call ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_create_call`

**Create Call.** Logs a call on a ticket, or schedules one (status Scheduled). Needs the Desk.calls.ALL scope. Not idempotent: each call creates a new record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes |  | Subject. Call subject. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | yes |  | Ticket ID. Ticket the call belongs to (from List Tickets). |
| `startTime` | ISO date-time string | yes |  | Start Time. Start time, ISO 8601. |
| `status` | string | yes |  | Status. Call status. A Completed call needs a start time in the past. One of `"Scheduled"`, `"In Progress"`, `"Completed"`, `"Missed"`, `"Canceled"`. |
| `direction` | string | yes |  | Direction. Inbound or outbound call. Scheduled calls must be outbound. One of `"inbound"`, `"outbound"`. |
| `duration` | number | yes |  | Duration. Duration in seconds. |
| `ownerId` | string | yes |  | Owner ID. Agent ID who owns it (from List Agents). |
| `priority` | string | yes |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `description` | string | no |  | Description. Notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `direction`: Direction
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `callId`: Call ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_update_call`

**Update Call.** Updates only the fields you set on one call; the rest keep their current values. Needs the Desk.calls.ALL scope. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `subject` | string | no |  | Subject. Call subject. |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | no |  | Ticket ID. Ticket the call belongs to (from List Tickets). |
| `startTime` | ISO date-time string | no |  | Start Time. Start time, ISO 8601. |
| `status` | string | no |  | Status. Call status. A Completed call needs a start time in the past. One of `"Scheduled"`, `"In Progress"`, `"Completed"`, `"Missed"`, `"Canceled"`. |
| `direction` | string | no |  | Direction. Inbound or outbound call. Scheduled calls must be outbound. One of `"inbound"`, `"outbound"`. |
| `duration` | number | no |  | Duration. Duration in seconds. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns it (from List Agents). |
| `priority` | string | no |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `description` | string | no |  | Description. Notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `direction`: Direction
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `callId`: Call ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_delete_calls`

**Delete Calls.** Moves one or more calls to the recycle bin. Needs the Desk.calls.ALL scope. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callIds` | array | yes |  | Call IDs. Call IDs to delete. |

Output fields:

- `success`: Success (boolean)
- `callIds`: Call IDs

### `zoho_desk_update_many_calls`

**Update Many Calls.** Sets one field (by API name) to the same value on several calls at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callIds` | array | yes |  | Call IDs. Call IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module calls). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_upload_call_attachment`

**Upload Call Attachment.** Uploads a file and attaches it to one call. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_call_attachment`

**Delete Call Attachment.** Permanently deletes one file attached to a call (attachment ID from Upload Call Attachment or Get Call). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from Upload Call Attachment). |

Output fields:

- `success`: Success (boolean)
- `callId`: Call ID
- `attachmentId`: Attachment ID

### `zoho_desk_list_call_comments`

**List Call Comments.** Lists the comments on one call (agent notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `comments[].attachments`: Attachments
- `count`: Count (number)

### `zoho_desk_get_call_comment`

**Get Call Comment.** Gets one comment on a call, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Call Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_create_call_comment`

**Create Call Comment.** Adds an internal comment to one call. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_update_call_comment`

**Update Call Comment.** Replaces the text of one comment on a call. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Call Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_delete_call_comment`

**Delete Call Comment.** Permanently deletes one comment from a call. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call ID. Call ID (from List Calls or Search Calls). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Call Comments). |

Output fields:

- `success`: Success (boolean)
- `callId`: Call ID
- `commentId`: Comment ID

### `zoho_desk_list_events`

**List Events.** Lists events (meetings and appointments), optionally by department, view, assignee or completion. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `viewId` | string | no |  | View ID. Event view ID (from List Views, module events). |
| `assignee` | array | no |  | Assignee. Agent IDs to include. |
| `isCompleted` | string | no |  | Is Completed. Yes returns only completed events, No only open ones. One of `true`, `false`. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"startTime"`, `"createdTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `events`: Events
- `events[].id`: ID
- `events[].layoutId`: Layout ID
- `events[].departmentId`: Department ID
- `events[].subject`: Subject
- `events[].contactId`: Contact ID
- `events[].startTime`: Start Time (datetime)
- `events[].activityTime`: Activity Time (datetime)
- `events[].ownerId`: Owner ID
- `events[].category`: Category
- `events[].status`: Status
- `events[].statusType`: Status Type
- `events[].priority`: Priority
- `events[].createdTime`: Created Time (datetime)
- `events[].modifiedTime`: Modified Time (datetime)
- `events[].creatorId`: Creator ID
- `events[].completedTime`: Completed Time (datetime)
- `events[].modifiedBy`: Modified By
- `events[].modifiedBy.emailId`: Email ID (email)
- `events[].modifiedBy.firstName`: First Name
- `events[].modifiedBy.lastName`: Last Name
- `events[].modifiedBy.photoURL`: Photo URL (image)
- `events[].modifiedBy.id`: ID
- `events[].isCommented`: Is Commented (boolean)
- `events[].ticketId`: Ticket ID
- `events[].webUrl`: Web URL (url)
- `events[].isTrashed`: Is Trashed (boolean)
- `events[].isSpam`: Is Spam (boolean)
- `count`: Count (number)

### `zoho_desk_search_events`

**Search Events.** Searches events by free text, subject, linked ticket number, assignee, status, priority or time range. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across event fields; end with * for a prefix match. |
| `subject` | string | no |  | Subject. Text to match in the subject. |
| `ticketNumber` | string | no |  | Ticket Number. Number of the linked ticket. |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Status. |
| `priority` | string | no |  | Priority. Priority. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `events`: Events
- `events[].modifiedTime`: Modified Time (datetime)
- `events[].statusType`: Status Type
- `events[].customFields`: Custom Fields
- `events[].subject`: Subject
- `events[].completedTime`: Completed Time (datetime)
- `events[].departmentId`: Department ID
- `events[].creatorId`: Creator ID
- `events[].description`: Description
- `events[].ownerId`: Owner ID
- `events[].duration`: Duration (number)
- `events[].isCommented`: Is Commented (boolean)
- `events[].contact`: Contact
- `events[].contact.firstName`: First Name
- `events[].contact.lastName`: Last Name
- `events[].contact.accountId`: Account ID
- `events[].contact.phone`: Phone
- `events[].contact.mobile`: Mobile
- `events[].contact.id`: ID
- `events[].contact.isSpam`: Is Spam (boolean)
- `events[].contact.email`: Email (email)
- `events[].contact.secId`: Sec ID
- `events[].createdTime`: Created Time (datetime)
- `events[].startTime`: Start Time (datetime)
- `events[].modifiedBy`: Modified By
- `events[].modifiedBy.photoURL`: Photo URL (image)
- `events[].modifiedBy.firstName`: First Name
- `events[].modifiedBy.lastName`: Last Name
- `events[].modifiedBy.emailId`: Email ID (email)
- `events[].modifiedBy.id`: ID
- `events[].modifiedBy.zuid`: Zuid
- `events[].id`: ID
- `events[].department`: Department
- `events[].department.name`: Name
- `events[].department.id`: ID
- `events[].cf`: Custom Fields (API Names)
- `events[].reminder`: Reminder
- `events[].ticket`: Ticket
- `events[].contactId`: Contact ID
- `events[].activityTime`: Activity Time (datetime)
- `events[].priority`: Priority
- `events[].layoutId`: Layout ID
- `events[].webUrl`: Web URL (url)
- `events[].isSpam`: Is Spam (boolean)
- `events[].assignee`: Assignee
- `events[].assignee.photoURL`: Photo URL (image)
- `events[].assignee.firstName`: First Name
- `events[].assignee.lastName`: Last Name
- `events[].assignee.emailId`: Email ID (email)
- `events[].assignee.id`: ID
- `events[].assignee.zuid`: Zuid
- `events[].category`: Category
- `events[].activityType`: Activity Type
- `events[].ticketId`: Ticket ID
- `events[].status`: Status
- `count`: Count (number)

### `zoho_desk_get_event`

**Get Event.** Gets one event by ID with its subject, start time, duration, contact and ticket. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_create_event`

**Create Event.** Schedules an event (meeting or appointment) with a contact, optionally on a ticket. Not idempotent: each call creates a new event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes |  | Subject. Event subject. |
| `contactId` | string | yes |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | no |  | Ticket ID. Ticket the event belongs to (from List Tickets). |
| `startTime` | ISO date-time string | yes |  | Start Time. Start time, ISO 8601. |
| `status` | string | no |  | Status. Event status, e.g. "Scheduled" or "Completed". |
| `category` | string | no |  | Category. Event category. |
| `duration` | number | yes |  | Duration. Duration in seconds. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns it (from List Agents). |
| `priority` | string | no |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `description` | string | no |  | Description. Notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_update_event`

**Update Event.** Updates only the fields you set on one event; the rest keep their current values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `subject` | string | no |  | Subject. Event subject. |
| `contactId` | string | no |  | Contact ID. Contact ID (the `id` from List Contacts or Search Contacts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `ticketId` | string | no |  | Ticket ID. Ticket the event belongs to (from List Tickets). |
| `startTime` | ISO date-time string | no |  | Start Time. Start time, ISO 8601. |
| `status` | string | no |  | Status. Event status, e.g. "Scheduled" or "Completed". |
| `category` | string | no |  | Category. Event category. |
| `duration` | number | no |  | Duration. Duration in seconds. |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns it (from List Agents). |
| `priority` | string | no |  | Priority. Priority, e.g. "Low", "Normal" or "High". |
| `description` | string | no |  | Description. Notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name. |

Output fields:

- `id`: ID
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `layoutId`: Layout ID
- `departmentId`: Department ID
- `subject`: Subject
- `contactId`: Contact ID
- `startTime`: Start Time (datetime)
- `duration`: Duration (number)
- `activityTime`: Activity Time (datetime)
- `ownerId`: Owner ID
- `category`: Category
- `status`: Status
- `statusType`: Status Type
- `priority`: Priority
- `reminder`: Reminder
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `creatorId`: Creator ID
- `completedTime`: Completed Time (datetime)
- `modifiedBy`: Modified By
- `modifiedBy.emailId`: Email ID (email)
- `modifiedBy.firstName`: First Name
- `modifiedBy.lastName`: Last Name
- `modifiedBy.photoURL`: Photo URL (image)
- `modifiedBy.id`: ID
- `ticketId`: Ticket ID
- `webUrl`: Web URL (url)
- `isTrashed`: Is Trashed (boolean)
- `isSpam`: Is Spam (boolean)

### `zoho_desk_delete_events`

**Delete Events.** Moves one or more events to the recycle bin. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventIds` | array | yes |  | Event IDs. Event IDs to delete. |

Output fields:

- `success`: Success (boolean)
- `eventIds`: Event IDs

### `zoho_desk_update_many_events`

**Update Many Events.** Sets one field (by API name) to the same value on several events at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventIds` | array | yes |  | Event IDs. Event IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module events). |
| `fieldValue` | string | no |  | Field Value. Value to set. Leave empty to clear the field. |
| `isCustomField` | string | no |  | Is Custom Field. Yes when Field Name is a custom field. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_event_attachments`

**List Event Attachments.** Lists the files attached to one event, with name, size and download link (`href`). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `attachments`: Attachments
- `attachments[].id`: ID
- `attachments[].creatorId`: Creator ID
- `attachments[].name`: Name
- `attachments[].size`: Size (filesize)
- `attachments[].createdTime`: Created Time (datetime)
- `attachments[].previewurl`: Preview URL (url)
- `attachments[].href`: Download URL (url)
- `count`: Count (number)

### `zoho_desk_upload_event_attachment`

**Upload Event Attachment.** Uploads a file and attaches it to one event. Not idempotent: each call adds another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `creatorId`: Creator ID
- `name`: Name
- `size`: Size (filesize)
- `createdTime`: Created Time (datetime)
- `previewurl`: Preview URL (url)
- `href`: Download URL (url)

### `zoho_desk_delete_event_attachment`

**Delete Event Attachment.** Permanently deletes one file attached to a event. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Event Attachments). |

Output fields:

- `success`: Success (boolean)
- `eventId`: Event ID
- `attachmentId`: Attachment ID

### `zoho_desk_download_event_attachment`

**Download Event Attachment.** Downloads one file attached to a event and returns it as a file. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from List Event Attachments). |

Output fields:

- `fileName`: File Name
- `file`: File (url)

### `zoho_desk_list_event_comments`

**List Event Comments.** Lists the comments on one event (agent notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `comments[].attachments`: Attachments
- `count`: Count (number)

### `zoho_desk_get_event_comment`

**Get Event Comment.** Gets one comment on a event, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Event Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_create_event_comment`

**Create Event Comment.** Adds an internal comment to one event. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_update_event_comment`

**Update Event Comment.** Replaces the text of one comment on a event. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `eventId` | string | yes |  | Event ID. Event ID (from List Events or Search Events). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Event Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_search_activities`

**Search Activities.** Searches tasks, calls and events in one query by free text, subject, linked ticket number, assignee, status, priority or time range. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `searchText` | string | no |  | Search Text. Free text matched across activity fields; end with * for a prefix match. |
| `subject` | string | no |  | Subject. Text to match in the subject. |
| `ticketNumber` | string | no |  | Ticket Number. Number of the linked ticket. |
| `assigneeId` | string | no |  | Assignee ID. Agent ID (from List Agents). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Status. |
| `priority` | string | no |  | Priority. Priority. |
| `createdTimeRange` | string | no |  | Created Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `modifiedTimeRange` | string | no |  | Modified Time Range. Two ISO 8601 times separated by a comma, e.g. "2024-01-01T00:00:00.000Z,2024-01-31T23:59:59.000Z". |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `activities`: Activities
- `activities[].modifiedTime`: Modified Time (datetime)
- `activities[].statusType`: Status Type
- `activities[].customFields`: Custom Fields
- `activities[].subject`: Subject
- `activities[].completedTime`: Completed Time (datetime)
- `activities[].departmentId`: Department ID
- `activities[].creatorId`: Creator ID
- `activities[].description`: Description
- `activities[].ownerId`: Owner ID
- `activities[].duration`: Duration (number)
- `activities[].isCommented`: Is Commented (boolean)
- `activities[].contact`: Contact
- `activities[].contact.firstName`: First Name
- `activities[].contact.lastName`: Last Name
- `activities[].contact.accountId`: Account ID
- `activities[].contact.phone`: Phone
- `activities[].contact.mobile`: Mobile
- `activities[].contact.id`: ID
- `activities[].contact.isSpam`: Is Spam (boolean)
- `activities[].contact.email`: Email (email)
- `activities[].contact.secId`: Sec ID
- `activities[].createdTime`: Created Time (datetime)
- `activities[].startTime`: Start Time (datetime)
- `activities[].modifiedBy`: Modified By
- `activities[].modifiedBy.photoURL`: Photo URL (image)
- `activities[].modifiedBy.firstName`: First Name
- `activities[].modifiedBy.lastName`: Last Name
- `activities[].modifiedBy.emailId`: Email ID (email)
- `activities[].modifiedBy.id`: ID
- `activities[].modifiedBy.zuid`: Zuid
- `activities[].id`: ID
- `activities[].department`: Department
- `activities[].department.name`: Name
- `activities[].department.id`: ID
- `activities[].cf`: Custom Fields (API Names)
- `activities[].reminder`: Reminder
- `activities[].ticket`: Ticket
- `activities[].ticket.ticketNumber`: Ticket Number
- `activities[].ticket.subject`: Subject
- `activities[].ticket.isArchived`: Is Archived (boolean)
- `activities[].ticket.dueDate`: Due Date (datetime)
- `activities[].ticket.channel`: Channel
- `activities[].ticket.team`: Team
- `activities[].ticket.closedTime`: Closed Time (datetime)
- `activities[].ticket.secId`: Sec ID
- `activities[].ticket.phone`: Phone
- `activities[].ticket.teamId`: Team ID
- `activities[].ticket.contact`: Contact
- `activities[].ticket.contact.firstName`: First Name
- `activities[].ticket.contact.lastName`: Last Name
- `activities[].ticket.contact.accountId`: Account ID
- `activities[].ticket.contact.phone`: Phone
- `activities[].ticket.contact.mobile`: Mobile
- `activities[].ticket.contact.id`: ID
- `activities[].ticket.contact.isSpam`: Is Spam (boolean)
- `activities[].ticket.contact.email`: Email (email)
- `activities[].ticket.contact.secId`: Sec ID
- `activities[].ticket.createdTime`: Created Time (datetime)
- `activities[].ticket.id`: ID
- `activities[].ticket.assignee`: Assignee
- `activities[].ticket.assignee.photoURL`: Photo URL (image)
- `activities[].ticket.assignee.firstName`: First Name
- `activities[].ticket.assignee.lastName`: Last Name
- `activities[].ticket.assignee.emailId`: Email ID (email)
- `activities[].ticket.assignee.id`: ID
- `activities[].ticket.assignee.zuid`: Zuid
- `activities[].ticket.isSpam`: Is Spam (boolean)
- `activities[].ticket.status`: Status
- `activities[].contactId`: Contact ID
- `activities[].module`: Module
- `activities[].activityTime`: Activity Time (datetime)
- `activities[].priority`: Priority
- `activities[].layoutId`: Layout ID
- `activities[].webUrl`: Web URL (url)
- `activities[].isSpam`: Is Spam (boolean)
- `activities[].assignee`: Assignee
- `activities[].assignee.photoURL`: Photo URL (image)
- `activities[].assignee.firstName`: First Name
- `activities[].assignee.lastName`: Last Name
- `activities[].assignee.emailId`: Email ID (email)
- `activities[].assignee.id`: ID
- `activities[].assignee.zuid`: Zuid
- `activities[].category`: Category
- `activities[].activityType`: Activity Type
- `activities[].ticketId`: Ticket ID
- `activities[].status`: Status
- `activities[].direction`: Direction
- `activities[].callId`: Call ID
- `activities[].dueDate`: Due Date (datetime)
- `count`: Count (number)

### `zoho_desk_list_support_plans`

**List Support Plans.** Lists the support plans of one department with their IDs, names and linked SLAs. Use it to get the support plan ID that Create Contract needs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `status` | string | no |  | Status. Only plans in this status. One of `"ACTIVE"`, `"DISCONTINUED"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `supportPlans`: Support Plans
- `supportPlans[].creditDetails`: Credit Details
- `supportPlans[].id`: ID
- `supportPlans[].name`: Name
- `supportPlans[].status`: Status
- `supportPlans[].supportType`: Support Type
- `supportPlans[].createdTime`: Created Time (datetime)
- `supportPlans[].modifiedTime`: Modified Time (datetime)
- `supportPlans[].sla`: Sla
- `supportPlans[].sla.name`: Name
- `supportPlans[].sla.id`: ID
- `supportPlans[].sla.status`: Status
- `supportPlans[].createdBy`: Created By
- `supportPlans[].createdBy.id`: ID
- `supportPlans[].createdBy.name`: Name
- `supportPlans[].createdBy.photoURL`: Photo URL (image)
- `supportPlans[].modifiedBy`: Modified By
- `supportPlans[].modifiedBy.id`: ID
- `supportPlans[].modifiedBy.name`: Name
- `supportPlans[].modifiedBy.photoURL`: Photo URL (image)
- `supportPlans[].department`: Department
- `supportPlans[].department.name`: Name
- `supportPlans[].department.id`: ID
- `count`: Count (number)

### `zoho_desk_list_contracts`

**List Contracts.** Lists support contracts, optionally for one account, by name, owner or department. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | no |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `contractName` | string | no |  | Contract Name. Only contracts with this name. |
| `departmentIds` | array | no |  | Department IDs. Only contracts in these departments. |
| `ownerIds` | array | no |  | Owner IDs. Only contracts owned by these agents. |
| `viewId` | string | no |  | View ID. Contract view ID (from List Views, module contracts). |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"contractName"`, `"accountName"`, `"contractStartDate"`, `"contractEndDate"`, `"createdTime"`, `"modifiedTime"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `contracts`: Contracts
- `contracts[].id`: ID
- `contracts[].supportPlan`: Support Plan
- `contracts[].supportPlan.id`: ID
- `contracts[].supportPlan.name`: Name
- `contracts[].supportPlan.status`: Status
- `contracts[].supportPlan.supportType`: Support Type
- `contracts[].departmentId`: Department ID
- `contracts[].associatedSupportPlanId`: Associated Support Plan ID
- `contracts[].contractName`: Contract Name
- `contracts[].accountId`: Account ID
- `contracts[].productId`: Product ID
- `contracts[].ownerId`: Owner ID
- `contracts[].startDate`: Start Date (date)
- `contracts[].endDate`: End Date (date)
- `contracts[].contractStatus`: Contract Status
- `contracts[].associatedSLAId`: Associated SLAId
- `count`: Count (number)

### `zoho_desk_count_contracts`

**Count Contracts.** Returns the number of contracts in one contract view and department. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `viewId` | string | yes |  | View ID. Contract view ID (from List Views, module contracts). |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `ownerId` | string | no |  | Owner ID. Only contracts owned by this agent. |

Output fields:

- `count`: Count

### `zoho_desk_get_contract`

**Get Contract.** Gets one support contract by ID with its account, SLA, support plan, dates and status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |

Output fields:

- `id`: ID
- `supportPlan`: Support Plan
- `supportPlan.id`: ID
- `supportPlan.name`: Name
- `supportPlan.status`: Status
- `supportPlan.supportType`: Support Type
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentId`: Department ID
- `layoutId`: Layout ID
- `contractName`: Contract Name
- `contractNumber`: Contract Number
- `accountId`: Account ID
- `productId`: Product ID
- `notifyOn`: Notify On (date)
- `sla`: Sla
- `sla.id`: ID
- `sla.name`: Name
- `account`: Account
- `account.id`: ID
- `account.accountName`: Account Name
- `account.website`: Website
- `product`: Product
- `product.id`: ID
- `product.productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `startDate`: Start Date (date)
- `endDate`: End Date (date)
- `contractStatus`: Contract Status
- `owner`: Owner
- `owner.id`: ID
- `owner.name`: Name
- `owner.photoURL`: Photo URL (image)
- `notificationAgentIds`: Notification Agent IDs
- `notifyBefore`: Notify Before
- `associatedSLAId`: Associated SLAId

### `zoho_desk_create_contract`

**Create Contract.** Creates a support contract for an account, with a support plan, owner, department and start date. Not idempotent: each call creates a new contract. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractName` | string | yes |  | Contract Name. Contract name. |
| `accountId` | string | yes |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | yes |  | Department ID. Department ID (the `id` from List Departments). |
| `ownerId` | string | yes |  | Owner ID. Agent ID who owns the contract (from List Agents). |
| `associatedSupportPlanId` | string | yes |  | Support Plan ID. Support plan the contract covers (from List Support Plans). |
| `startDate` | string | yes |  | Start Date. Start date, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. End date, YYYY-MM-DD. |
| `associatedSLAId` | string | no |  | SLA ID. SLA policy for the contract (from List Account SLAs). |
| `productId` | string | no |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `contractNumber` | string | no |  | Contract Number. Your contract number. |
| `description` | string | no |  | Description. Contract notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module contracts). |

Output fields:

- `id`: ID
- `supportPlan`: Support Plan
- `supportPlan.id`: ID
- `supportPlan.name`: Name
- `supportPlan.status`: Status
- `supportPlan.supportType`: Support Type
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentId`: Department ID
- `layoutId`: Layout ID
- `contractName`: Contract Name
- `contractNumber`: Contract Number
- `accountId`: Account ID
- `productId`: Product ID
- `notifyOn`: Notify On (date)
- `sla`: Sla
- `sla.id`: ID
- `sla.name`: Name
- `account`: Account
- `account.id`: ID
- `account.accountName`: Account Name
- `account.website`: Website
- `product`: Product
- `product.id`: ID
- `product.productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `startDate`: Start Date (date)
- `endDate`: End Date (date)
- `contractStatus`: Contract Status
- `owner`: Owner
- `owner.id`: ID
- `owner.name`: Name
- `owner.photoURL`: Photo URL (image)
- `notificationAgentIds`: Notification Agent IDs
- `notifyBefore`: Notify Before
- `associatedSLAId`: Associated SLAId

### `zoho_desk_update_contract`

**Update Contract.** Updates only the fields you set on one contract; fields left empty are not changed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `contractName` | string | no |  | Contract Name. Contract name. |
| `accountId` | string | no |  | Account ID. Account ID (the `id` from List Accounts or Search Accounts). |
| `departmentId` | string | no |  | Department ID. Department ID (the `id` from List Departments). |
| `ownerId` | string | no |  | Owner ID. Agent ID who owns the contract (from List Agents). |
| `associatedSupportPlanId` | string | no |  | Support Plan ID. Support plan the contract covers (from List Support Plans). |
| `startDate` | string | no |  | Start Date. Start date, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. End date, YYYY-MM-DD. |
| `associatedSLAId` | string | no |  | SLA ID. SLA policy for the contract (from List Account SLAs). |
| `productId` | string | no |  | Product ID. Product ID (the `id` from List Products or Search Products). |
| `contractNumber` | string | no |  | Contract Number. Your contract number. |
| `description` | string | no |  | Description. Contract notes. |
| `customFields` | object | no |  | Custom Fields. Custom field values keyed by API name (from List Fields, module contracts). |

Output fields:

- `id`: ID
- `supportPlan`: Support Plan
- `supportPlan.id`: ID
- `supportPlan.name`: Name
- `supportPlan.status`: Status
- `supportPlan.supportType`: Support Type
- `customFields`: Custom Fields
- `cf`: Custom Fields (API Names)
- `departmentId`: Department ID
- `layoutId`: Layout ID
- `contractName`: Contract Name
- `contractNumber`: Contract Number
- `accountId`: Account ID
- `productId`: Product ID
- `notifyOn`: Notify On (date)
- `sla`: Sla
- `sla.id`: ID
- `sla.name`: Name
- `account`: Account
- `account.id`: ID
- `account.accountName`: Account Name
- `account.website`: Website
- `product`: Product
- `product.id`: ID
- `product.productName`: Product Name
- `ownerId`: Owner ID
- `description`: Description
- `createdTime`: Created Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `createdBy`: Created By
- `modifiedBy`: Modified By
- `associatedSLAId`: Associated SLAId
- `notifyBefore`: Notify Before
- `owner`: Owner
- `owner.id`: ID
- `owner.name`: Name
- `owner.photoURL`: Photo URL (image)
- `notificationAgentIds`: Notification Agent IDs
- `startDate`: Start Date (date)
- `endDate`: End Date (date)
- `contractStatus`: Contract Status

### `zoho_desk_update_many_contracts`

**Update Many Contracts.** Sets one field (by API name) to the same value on several contracts at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractIds` | array | yes |  | Contract IDs. Contract IDs to update. |
| `fieldName` | string | yes |  | Field Name. API name of the field to set (from List Fields, module contracts). |
| `fieldValue` | string | yes |  | Field Value. Value to set. |
| `isCustomField` | string | yes |  | Is Custom Field. Yes when Field Name is a custom field; No for a standard field. One of `true`, `false`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].success`: Success (boolean)
- `results[].errors`: Errors

### `zoho_desk_list_contract_comments`

**List Contract Comments.** Lists the comments on one contract (agent notes). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `comments`: Comments
- `comments[].id`: ID
- `comments[].content`: Content
- `comments[].commenterId`: Commenter ID
- `comments[].commentedTime`: Commented Time (datetime)
- `comments[].modifiedTime`: Modified Time (datetime)
- `comments[].contentType`: Content Type
- `comments[].commenter`: Commenter
- `comments[].commenter.id`: ID
- `comments[].commenter.name`: Name
- `comments[].commenter.email`: Email (email)
- `comments[].commenter.photoURL`: Photo URL (image)
- `comments[].commenter.type`: Type
- `comments[].commenter.firstName`: First Name
- `comments[].commenter.lastName`: Last Name
- `comments[].commenter.roleName`: Role Name
- `comments[].impersonatedUser`: Impersonated User
- `comments[].encodedContent`: Encoded Content
- `comments[].attachments`: Attachments
- `count`: Count (number)

### `zoho_desk_get_contract_comment`

**Get Contract Comment.** Gets one comment on a contract, with its author and content. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contract Comments). |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_create_contract_comment`

**Create Contract Comment.** Adds an internal comment to one contract. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `content` | string | yes |  | Content. Comment text. HTML unless Content Type is plainText. |
| `contentType` | string | no |  | Content Type. Format of Content. Defaults to html. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_update_contract_comment`

**Update Contract Comment.** Replaces the text of one comment on a contract. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contract Comments). |
| `content` | string | yes |  | Content. New comment text. |
| `contentType` | string | no |  | Content Type. Format of Content. One of `"html"`, `"plainText"`. |

Output fields:

- `id`: ID
- `content`: Content
- `commenterId`: Commenter ID
- `commentedTime`: Commented Time (datetime)
- `modifiedTime`: Modified Time (datetime)
- `contentType`: Content Type
- `commenter`: Commenter
- `commenter.id`: ID
- `commenter.name`: Name
- `commenter.email`: Email (email)
- `commenter.photoURL`: Photo URL (image)
- `commenter.type`: Type
- `commenter.firstName`: First Name
- `commenter.lastName`: Last Name
- `commenter.roleName`: Role Name
- `impersonatedUser`: Impersonated User
- `encodedContent`: Encoded Content
- `attachments`: Attachments

### `zoho_desk_delete_contract_comment`

**Delete Contract Comment.** Permanently deletes one comment from a contract. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contract Comments). |

Output fields:

- `success`: Success (boolean)
- `contractId`: Contract ID
- `commentId`: Comment ID

### `zoho_desk_download_contract_comment_attachment`

**Download Contract Comment Attachment.** Downloads one file attached to a contract comment and returns it as a file. Attachment IDs come from Get Contract Comment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `contractId` | string | yes |  | Contract ID. Contract ID (from List Contracts or List Account Contracts). |
| `commentId` | string | yes |  | Comment ID. Comment ID (from List Contract Comments). |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID (from Get Contract Comment). |

Output fields:

- `fileName`: File Name
- `file`: File (url)

### `zoho_desk_list_help_centers`

**List Help Centers.** Lists the help centers of the organization with their IDs, names and URLs. Use it to get the help center ID that user, group, label and invite actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `helpCenters`: Help Centers
- `helpCenters[].isMultilingualEnabled`: Is Multilingual Enabled (boolean)
- `helpCenters[].id`: ID
- `helpCenters[].logoUrl`: Logo URL (image)
- `helpCenters[].departmentIds`: Department IDs
- `helpCenters[].name`: Name
- `helpCenters[].isEncodedPermalinkAllowed`: Is Encoded Permalink Allowed (boolean)
- `helpCenters[].url`: URL (url)
- `helpCenters[].helpCenterLocales`: Help Center Locales
- `helpCenters[].helpCenterLocales[].locale`: Locale
- `helpCenters[].helpCenterLocales[].status`: Status
- `helpCenters[].helpCenterLocales[].type`: Type
- `helpCenters[].helpCenterLocales[].name`: Name
- `helpCenters[].locales`: Locales
- `helpCenters[].primaryLocale`: Primary Locale
- `helpCenters[].status`: Status
- `helpCenters[].isDefault`: Is Default (boolean)
- `count`: Count (number)

### `zoho_desk_list_badges`

**List Badges.** Lists every community badge that can be awarded to help-center users, with its ID and name. Use it to get the badge IDs for Add User Badges. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `type` | string | no |  | Type. Only badges of this type. One of `"custom"`, `"default"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `badges`: Badges
- `badges[].id`: ID
- `badges[].name`: Name
- `badges[].description`: Description
- `badges[].isCustom`: Is Custom (boolean)
- `badges[].iconUrl`: Icon URL (image)
- `count`: Count (number)

### `zoho_desk_list_help_center_groups`

**List Help Center Groups.** Lists the help-center user groups with their IDs and names. Use it to get the group IDs for Add User Groups and Remove User Groups. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `groups`: Groups
- `groups[].creator`: Creator
- `groups[].creator.name`: Name
- `groups[].creator.photoUrl`: Photo URL (image)
- `groups[].creator.id`: ID
- `groups[].modifier`: Modifier
- `groups[].modifier.name`: Name
- `groups[].modifier.photoUrl`: Photo URL (image)
- `groups[].modifier.id`: ID
- `groups[].logoUrl`: Logo URL (image)
- `groups[].helpCenterId`: Help Center ID
- `groups[].isAssociated`: Is Associated (boolean)
- `groups[].count`: Count
- `groups[].name`: Name
- `groups[].description`: Description
- `groups[].status`: Status
- `groups[].id`: ID
- `groups[].modifiedTime`: Modified Time (datetime)
- `groups[].createdTime`: Created Time (datetime)
- `count`: Count (number)

### `zoho_desk_list_labels`

**List Labels.** Lists the labels that can be put on help-center users, with their IDs and names, optionally filtered by name. Use it to get the label IDs for Assign User Labels and Remove User Labels. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `searchBy` | string | no |  | Search By. Only labels with this exact name; end it with * to match a prefix (e.g. `vip*`). |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `labels`: Labels
- `labels[].creator`: Creator
- `labels[].creator.name`: Name
- `labels[].creator.photoUrl`: Photo URL (image)
- `labels[].creator.id`: ID
- `labels[].modifier`: Modifier
- `labels[].modifier.name`: Name
- `labels[].modifier.photoUrl`: Photo URL (image)
- `labels[].modifier.id`: ID
- `labels[].preferences`: Preferences
- `labels[].preferences.textColor`: Text Color
- `labels[].preferences.bgColor`: Bg Color
- `labels[].preferences.shape`: Shape
- `labels[].id`: ID
- `labels[].helpCenterId`: Help Center ID
- `labels[].count`: Count
- `labels[].name`: Name
- `labels[].modifiedTime`: Modified Time (datetime)
- `labels[].createdTime`: Created Time (datetime)
- `labels[].logoUrl`: Logo URL (image)
- `count`: Count (number)

### `zoho_desk_list_users`

**List Users.** Lists the end users of the help center (customer portal), optionally by status or a search term. Page with From and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `status` | string | no |  | Status. Only users with this status. One of `"ACTIVE"`, `"DISABLED"`, `"DELETED"`, `"ALL"`. |
| `searchBy` | string | no |  | Search Text. Text to match in user names or emails. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

Output fields:

- `users`: Users
- `count`: Count (number)

### `zoho_desk_get_user`

**Get User.** Gets one help-center user with name, email, status, label and linked contact ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |

### `zoho_desk_update_user`

**Update User.** Sets one help-center user's status to Active or Disabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `status` | string | yes |  | Status. New status. One of `"ACTIVE"`, `"DISABLED"`. |

### `zoho_desk_list_user_badges`

**List User Badges.** Lists the community badges one help-center user has, optionally only custom or default ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `type` | string | no |  | Type. Only badges of this type. One of `"custom"`, `"default"`. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

### `zoho_desk_add_user_badges`

**Add User Badges.** Awards badges to one help-center user. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `badgeIds` | array | yes |  | Badge IDs. Badge IDs to award (from List Badges). |

### `zoho_desk_remove_user_badges`

**Remove User Badges.** Removes badges from one help-center user. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `badgeIds` | array | yes |  | Badge IDs. Badge IDs to remove. |

### `zoho_desk_list_user_groups`

**List User Groups.** Lists the help-center groups one user belongs to. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

### `zoho_desk_add_user_groups`

**Add User Groups.** Adds one help-center user to groups; groups decide which help-center content they can see. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `groupIds` | array | yes |  | Group IDs. Group IDs to add the user to (from List Help Center Groups). |

### `zoho_desk_remove_user_groups`

**Remove User Groups.** Removes one help-center user from groups. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `groupIds` | array | yes |  | Group IDs. Group IDs to remove the user from. |

### `zoho_desk_list_user_labels`

**List User Labels.** Lists the labels on one help-center user. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `from` | number | no |  | From. Index of the first record to return, starting at 1. Use with Limit to page through results. |
| `limit` | number | no |  | Limit. Maximum number of records to return, from 1 to 100. |

### `zoho_desk_assign_user_labels`

**Assign User Labels.** Assigns labels to one help-center user; Primary Label ID, when set, must be one of Label IDs and becomes the label shown next to their name. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `labelIds` | array | yes |  | Label IDs. Label IDs to assign (from List Labels). |
| `primaryLabelId` | string | no |  | Primary Label ID. One of Label IDs to show as the user's primary label. |

### `zoho_desk_remove_user_labels`

**Remove User Labels.** Removes labels from one help-center user. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `orgId` | string | yes |  | Organization. Zoho Desk organization ID (from List Organizations). A value the product loads from the provider, such as an id; write the value itself. |
| `userId` | string | yes |  | User ID. Help-center user ID (from List Users). |
| `helpCenterId` | string | no |  | Help Center ID. Help center ID (from List Help Centers); needed when there is more than one. |
| `labelIds` | array | yes |  | Label IDs. Label IDs to remove. |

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
| `orgId` | string | no |  | Organization ID. Select organization ID to include in auth headers. A value the product loads from the provider, such as an id; write the value itself. |
