# Help Scout

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-help-scout'
```

Categories: CUSTOMER_SUPPORT. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> 1. Click on your profile icon at the top right and select **Your Profile**.
> 2. Go to **My Apps** and click on **Create App**.
> 3. Provide **App Name** and use below redirect URL.
> 4. Copy the **App ID** and **App Secret**, and provide them as the **Client ID** and **Client Secret**, respectively.

## Actions

### `create_conversation`

**Create Conversation.** Start a new conversation. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | string | yes |  | Mailbox. A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes |  | Subject. |
| `customerEmail` | string | yes |  | Customer Email. |
| `conversationType` | string | no | `"chat"` | Conversation Type. Defaults to Chat, which is what earlier versions of this step always created. One of `"email"`, `"chat"`, `"phone"`. |
| `fromUser` | string | no |  | From User. A value the product loads from the provider, such as an id; write the value itself. |
| `threadType` | string | yes |  | Thread Type. One of `"chat"`, `"phone"`, `"reply"`, `"customer"`. |
| `status` | string | yes |  | Conversation Status. One of `"active"`, `"closed"`, `"pending"`. |
| `body` | string | yes |  | Body. |
| `assignTo` | string | no |  | Assigned User. A value the product loads from the provider, such as an id; write the value itself. |
| `tags` | array | no |  | Tags. |
| `cc` | array | no |  | CC. |
| `bcc` | array | no |  | BCC. |
| `imported` | boolean | no |  | Imported. |

Output fields:

- `id`: ID

### `send_reply`

**Send Reply.** Sends a reply in an existing conversation. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | no |  | Conversation. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Reply Text. |
| `customerEmail` | string | yes |  | Customer Email. |
| `draft` | boolean | no |  | Draft. |
| `status` | string | no |  | Conversation Status. One of `"active"`, `"pending"`, `"closed"`, `"spam"`. |
| `userId` | string | no |  | User (who adds the reply). A value the product loads from the provider, such as an id; write the value itself. |
| `cc` | array | no |  | CC (emails). |
| `bcc` | array | no |  | BCC (emails). |

Output fields:

- `id`: ID

### `add_note`

**Add Note.** Adds a note to a conversation. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | string | no |  | Conversation. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | yes |  | Note Text. |
| `userId` | string | no |  | User. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID

### `create_customer`

**Create Customer.** Creates a new customer record in Help Scout from an email plus optional profile details (name, phone, organization, social profiles, etc.). Use to register a contact before associating conversations. Email is required and must be valid; not idempotent — each call creates a new customer even if one already exists for that email, so look the customer up first if duplicates matter. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. |
| `photoUrl` | string | no |  | Photo URL. |
| `jobTitle` | string | no |  | Job Title. |
| `location` | string | no |  | Location. |
| `background` | string | no |  | Background. |
| `age` | string | no |  | Age. Customer’s age (string, e.g. "30-35") |
| `gender` | string | no |  | Gender. One of `"male"`, `"female"`, `"unknown"`. |
| `organization` | string | no |  | Organization. |
| `socialProfiles` | array | no |  | Social Profile URLs. URLs for social profiles (type will be set to "other") |

Output fields:

- `id`: ID

### `update_customer_properties`

**Update Customer Properties.** Updates customer's properties. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer. A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | Customer Properties. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `success`: Success (boolean)
- `customerId`: Customer ID
- `updated`: Updated Property Slugs

### `find_conversation`

**Find Conversation.** Finds an existing conversation using provided filter. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | no |  | Subject. |
| `mailboxId` | string | no |  | Mailbox. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Status. Leave empty to search every status. One of `"active"`, `"open"`, `"closed"`, `"pending"`, `"spam"`, `"all"`. |
| `assignTo` | string | no |  | Assigned User. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. |
| `tags` | array | no |  | Tags. |
| `query` | string | no |  | Custom Query. |

Output fields:

- `found`: Found (boolean)
- `data`: Conversation
- `data.id`: Conversation ID (number)
- `data.number`: Conversation Number (number)
- `data.threads`: Thread Count (number)
- `data.type`: Type
- `data.folderId`: Folder ID (number)
- `data.status`: Status
- `data.state`: State
- `data.subject`: Subject
- `data.preview`: Preview
- `data.mailboxId`: Mailbox ID (number)
- `data.assignee`: Assignee
- `data.assignee.id`: ID (number)
- `data.assignee.type`: Type
- `data.assignee.first`: First Name
- `data.assignee.last`: Last Name
- `data.assignee.email`: Email (email)
- `data.assignee.photoUrl`: Photo URL (url)
- `data.createdBy`: Created By
- `data.createdBy.id`: ID (number)
- `data.createdBy.type`: Type
- `data.createdBy.first`: First Name
- `data.createdBy.last`: Last Name
- `data.createdBy.email`: Email (email)
- `data.createdBy.photoUrl`: Photo URL (url)
- `data.createdAt`: Created At (datetime)
- `data.closedAt`: Closed At (datetime)
- `data.closedByUser`: Closed By User
- `data.closedByUser.id`: ID (number)
- `data.closedByUser.type`: Type
- `data.closedByUser.first`: First Name
- `data.closedByUser.last`: Last Name
- `data.closedByUser.email`: Email (email)
- `data.closedByUser.photoUrl`: Photo URL (url)
- `data.closedBy`: Closed By User ID (number)
- `data.userUpdatedAt`: User Updated At (datetime)
- `data.customerWaitingSince`: Customer Waiting Since
- `data.customerWaitingSince.time`: Time (datetime)
- `data.customerWaitingSince.friendly`: Friendly
- `data.source`: Source
- `data.source.type`: Type
- `data.source.via`: Via
- `data.tags`: Tags
- `data.tags[].id`: Tag ID (number)
- `data.tags[].tag`: Tag
- `data.tags[].color`: Color
- `data.tags[].updatedAt`: Updated At (datetime)
- `data.cc`: CC
- `data.bcc`: BCC
- `data.primaryCustomer`: Primary Customer
- `data.primaryCustomer.id`: ID (number)
- `data.primaryCustomer.type`: Type
- `data.primaryCustomer.first`: First Name
- `data.primaryCustomer.last`: Last Name
- `data.primaryCustomer.email`: Email (email)
- `data.primaryCustomer.photoUrl`: Photo URL (url)
- `data.customFields`: Custom Fields
- `data.customFields[].id`: ID (number)
- `data.customFields[].name`: Name
- `data.customFields[].value`: Value
- `data.customFields[].text`: Text

### `find_customer`

**Find Customer.** Looks up a Help Scout customer by exact email and returns the first match with a found flag (found=false and empty data when none). Use to resolve a customer ID before creating a customer, reading it with Get Customer, or creating a conversation. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The customer email address, for example jane@example.com. |

Output fields:

- `found`: Found (boolean)
- `data`: Customer
- `data.id`: Customer ID (number)
- `data.firstName`: First Name
- `data.lastName`: Last Name
- `data.gender`: Gender
- `data.jobTitle`: Job Title
- `data.location`: Location
- `data.organization`: Organization
- `data.photoUrl`: Photo URL (url)
- `data.photoType`: Photo Type
- `data.organizationId`: Organization ID (number)
- `data.conversationCount`: Conversation Count (number)
- `data.draft`: Draft (boolean)
- `data.background`: Background
- `data.age`: Age
- `data.createdAt`: Created At (datetime)
- `data.updatedAt`: Updated At (datetime)
- `data._embedded`: Embedded
- `data._embedded.emails`: Emails
- `data._embedded.emails[].id`: ID (number)
- `data._embedded.emails[].value`: Email (email)
- `data._embedded.emails[].type`: Type
- `data._embedded.phones`: Phones
- `data._embedded.phones[].id`: ID (number)
- `data._embedded.phones[].value`: Phone
- `data._embedded.phones[].type`: Type
- `data._embedded.chats`: Chats
- `data._embedded.chats[].id`: ID (number)
- `data._embedded.chats[].value`: Handle
- `data._embedded.chats[].type`: Type
- `data._embedded.websites`: Websites
- `data._embedded.websites[].id`: ID (number)
- `data._embedded.websites[].value`: URL (url)
- `data._embedded.properties`: Properties
- `data._embedded.properties[].slug`: Slug
- `data._embedded.properties[].name`: Name
- `data._embedded.properties[].value`: Value
- `data._embedded.properties[].text`: Text
- `data._embedded.address`: Address
- `data._embedded.address.city`: City
- `data._embedded.address.state`: State
- `data._embedded.address.postalCode`: Postal Code
- `data._embedded.address.country`: Country
- `data._embedded.address.lines`: Lines
- `data._embedded.social_profiles`: Social Profiles
- `data._embedded.social_profiles[].value`: URL (url)
- `data._embedded.social_profiles[].type`: Type

### `find_user`

**Find User.** Looks up a Help Scout user (a teammate/agent, not a customer) by email and returns the first match with a found flag. Use to resolve a user ID for assignment or reply attribution; use List Users to browse instead. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The teammate email address, for example agent@yourcompany.com. |

Output fields:

- `found`: Found (boolean)
- `data`: User
- `data.id`: User ID (number)
- `data.firstName`: First Name
- `data.lastName`: Last Name
- `data.email`: Email (email)
- `data.role`: Role
- `data.timezone`: Timezone
- `data.type`: Type
- `data.jobTitle`: Job Title
- `data.mention`: Mention Handle
- `data.initials`: Initials
- `data.phone`: Phone
- `data.alternateEmails`: Alternate Emails
- `data.lastVisit`: Last Visit (datetime)
- `data.photoUrl`: Photo URL (url)
- `data.createdAt`: Created At (datetime)
- `data.updatedAt`: Updated At (datetime)

### `ai_create_conversation`

**Create Conversation (by ID).** Creates a new Help Scout conversation in a mailbox with one initial thread. Identify the customer by customerId (from Find Customer) or customerEmail (a new customer is created if unknown). Get mailboxId from List Mailboxes and user IDs from List Users. Thread type "customer" records a message from the customer; "reply" sends an email to the customer. Not idempotent: every call creates a separate conversation, so search first if a duplicate would matter. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | number | yes |  | Mailbox ID. Numeric mailbox ID from List Mailboxes. |
| `subject` | string | yes |  | Subject. |
| `customerEmail` | string | no |  | Customer Email. Required unless Customer ID is given. |
| `customerId` | number | no |  | Customer ID. Existing customer ID; takes precedence over Customer Email. |
| `type` | string | no | `"email"` | Conversation Type. One of `"email"`, `"chat"`, `"phone"`. |
| `threadType` | string | yes |  | Thread Type. One of `"customer"`, `"reply"`, `"chat"`, `"phone"`. |
| `text` | string | yes |  | Text. Body of the first thread. HTML is allowed. |
| `status` | string | yes | `"active"` | Status. One of `"active"`, `"pending"`, `"closed"`. |
| `assignTo` | number | no |  | Assign To User ID. |
| `userId` | number | no |  | Created By User ID. Required by Help Scout for reply, chat and phone threads. |
| `tags` | array | no |  | Tags. |
| `cc` | array | no |  | CC Emails. |
| `bcc` | array | no |  | BCC Emails. |

Output fields:

- `id`: ID

### `ai_send_reply`

**Send Reply (by ID).** Adds a customer-facing reply to an existing Help Scout conversation; unless draft is "yes" Help Scout emails it to the customer. Identify the recipient by customerId or customerEmail (use the conversation primaryCustomer from Get Conversation). Use Add Note instead for internal-only text. Not idempotent: each call sends another reply. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `text` | string | yes |  | Reply Text. HTML is allowed. |
| `customerId` | number | no |  | Customer ID. Takes precedence over Customer Email. |
| `customerEmail` | string | no |  | Customer Email. |
| `draft` | string | no |  | Save As Draft. yes saves a draft without sending; leave empty to send. One of `"yes"`, `"no"`. |
| `status` | string | no |  | Conversation Status After Reply. One of `"active"`, `"pending"`, `"closed"`, `"spam"`. |
| `userId` | number | no |  | Sent By User ID. Defaults to the connected user. |
| `cc` | array | no |  | CC Emails. |
| `bcc` | array | no |  | BCC Emails. |

Output fields:

- `id`: ID

### `ai_add_note`

**Add Note (by ID).** Adds an internal note, visible only to teammates and never emailed to the customer, to a Help Scout conversation. Use for agent-only context; use Send Reply to answer the customer. Not idempotent: each call appends another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `text` | string | yes |  | Note Text. HTML is allowed. |
| `userId` | number | no |  | Author User ID. Defaults to the connected user. |

Output fields:

- `id`: ID

### `ai_update_customer_properties`

**Update Customer Properties (by ID).** Sets values of custom customer properties (account-defined fields, not name or email) on one Help Scout customer. Keys are property slugs from List Customer Properties; dropdown properties take the option label, dates use YYYY-MM-DD. Only the given slugs change. Idempotent: repeating with the same values leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | number | yes |  | Customer ID. |
| `properties` | JSON | yes |  | Properties. Object of property slug to value, for example {"plan": "Pro", "seats": 12}. |

Output fields:

- `success`: Success (boolean)
- `customerId`: Customer ID
- `updated`: Updated Property Slugs

### `search_conversations`

**Search Conversations.** Lists Help Scout conversations matching optional filters (mailbox, status, tag, assigned user, modified since, or Help Scout search query syntax such as email:"a@b.com" or subject:"refund"), newest activity first. Status defaults to all. Returns up to limit items and truncated=true when more exist. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | number | no |  | Mailbox ID. |
| `status` | string | no | `"all"` | Status. One of `"all"`, `"active"`, `"open"`, `"pending"`, `"closed"`, `"spam"`. |
| `tag` | string | no |  | Tag. Comma-separated tag names; matches conversations with any of them. |
| `assignedTo` | number | no |  | Assigned To User ID. |
| `query` | string | no |  | Search Query. Help Scout search syntax, for example (email:"jane@example.com"). |
| `modifiedSince` | string | no |  | Modified Since. ISO 8601 UTC timestamp, for example 2026-01-31T00:00:00Z. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (default 50, max 500). Help Scout pages are fetched until this is reached. |

Output fields:

- `conversations`: Conversations
- `conversations[].id`: Conversation ID (number)
- `conversations[].number`: Conversation Number (number)
- `conversations[].threads`: Thread Count (number)
- `conversations[].type`: Type
- `conversations[].folderId`: Folder ID (number)
- `conversations[].status`: Status
- `conversations[].state`: State
- `conversations[].subject`: Subject
- `conversations[].preview`: Preview
- `conversations[].mailboxId`: Mailbox ID (number)
- `conversations[].assignee`: Assignee
- `conversations[].assignee.id`: ID (number)
- `conversations[].assignee.type`: Type
- `conversations[].assignee.first`: First Name
- `conversations[].assignee.last`: Last Name
- `conversations[].assignee.email`: Email (email)
- `conversations[].assignee.photoUrl`: Photo URL (url)
- `conversations[].createdBy`: Created By
- `conversations[].createdBy.id`: ID (number)
- `conversations[].createdBy.type`: Type
- `conversations[].createdBy.first`: First Name
- `conversations[].createdBy.last`: Last Name
- `conversations[].createdBy.email`: Email (email)
- `conversations[].createdBy.photoUrl`: Photo URL (url)
- `conversations[].createdAt`: Created At (datetime)
- `conversations[].closedAt`: Closed At (datetime)
- `conversations[].closedByUser`: Closed By User
- `conversations[].closedByUser.id`: ID (number)
- `conversations[].closedByUser.type`: Type
- `conversations[].closedByUser.first`: First Name
- `conversations[].closedByUser.last`: Last Name
- `conversations[].closedByUser.email`: Email (email)
- `conversations[].closedByUser.photoUrl`: Photo URL (url)
- `conversations[].closedBy`: Closed By User ID (number)
- `conversations[].userUpdatedAt`: User Updated At (datetime)
- `conversations[].customerWaitingSince`: Customer Waiting Since
- `conversations[].customerWaitingSince.time`: Time (datetime)
- `conversations[].customerWaitingSince.friendly`: Friendly
- `conversations[].source`: Source
- `conversations[].source.type`: Type
- `conversations[].source.via`: Via
- `conversations[].tags`: Tags
- `conversations[].tags[].id`: Tag ID (number)
- `conversations[].tags[].tag`: Tag
- `conversations[].tags[].color`: Color
- `conversations[].tags[].updatedAt`: Updated At (datetime)
- `conversations[].cc`: CC
- `conversations[].bcc`: BCC
- `conversations[].primaryCustomer`: Primary Customer
- `conversations[].primaryCustomer.id`: ID (number)
- `conversations[].primaryCustomer.type`: Type
- `conversations[].primaryCustomer.first`: First Name
- `conversations[].primaryCustomer.last`: Last Name
- `conversations[].primaryCustomer.email`: Email (email)
- `conversations[].primaryCustomer.photoUrl`: Photo URL (url)
- `conversations[].customFields`: Custom Fields
- `conversations[].customFields[].id`: ID (number)
- `conversations[].customFields[].name`: Name
- `conversations[].customFields[].value`: Value
- `conversations[].customFields[].text`: Text
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `get_conversation`

**Get Conversation.** Fetches one Help Scout conversation by numeric ID: subject, status, mailbox, assignee, tags, primary customer and custom fields, plus its threads (messages, replies, notes) when includeThreads is "yes". Use before replying or updating. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `includeThreads` | string | no | `"yes"` | Include Threads. One of `"yes"`, `"no"`. |

Output fields:

- `id`: Conversation ID (number)
- `number`: Conversation Number (number)
- `threads`: Thread Count (number)
- `type`: Type
- `folderId`: Folder ID (number)
- `status`: Status
- `state`: State
- `subject`: Subject
- `preview`: Preview
- `mailboxId`: Mailbox ID (number)
- `assignee`: Assignee
- `assignee.id`: ID (number)
- `assignee.type`: Type
- `assignee.first`: First Name
- `assignee.last`: Last Name
- `assignee.email`: Email (email)
- `assignee.photoUrl`: Photo URL (url)
- `createdBy`: Created By
- `createdBy.id`: ID (number)
- `createdBy.type`: Type
- `createdBy.first`: First Name
- `createdBy.last`: Last Name
- `createdBy.email`: Email (email)
- `createdBy.photoUrl`: Photo URL (url)
- `createdAt`: Created At (datetime)
- `closedAt`: Closed At (datetime)
- `closedByUser`: Closed By User
- `closedByUser.id`: ID (number)
- `closedByUser.type`: Type
- `closedByUser.first`: First Name
- `closedByUser.last`: Last Name
- `closedByUser.email`: Email (email)
- `closedByUser.photoUrl`: Photo URL (url)
- `closedBy`: Closed By User ID (number)
- `userUpdatedAt`: User Updated At (datetime)
- `customerWaitingSince`: Customer Waiting Since
- `customerWaitingSince.time`: Time (datetime)
- `customerWaitingSince.friendly`: Friendly
- `source`: Source
- `source.type`: Type
- `source.via`: Via
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].tag`: Tag
- `tags[].color`: Color
- `tags[].updatedAt`: Updated At (datetime)
- `cc`: CC
- `bcc`: BCC
- `primaryCustomer`: Primary Customer
- `primaryCustomer.id`: ID (number)
- `primaryCustomer.type`: Type
- `primaryCustomer.first`: First Name
- `primaryCustomer.last`: Last Name
- `primaryCustomer.email`: Email (email)
- `primaryCustomer.photoUrl`: Photo URL (url)
- `customFields`: Custom Fields
- `customFields[].id`: ID (number)
- `customFields[].name`: Name
- `customFields[].value`: Value
- `customFields[].text`: Text
- `_embedded`: Embedded
- `_embedded.threads`: Threads
- `_embedded.threads[].id`: Thread ID (number)
- `_embedded.threads[].type`: Type
- `_embedded.threads[].status`: Status
- `_embedded.threads[].state`: State
- `_embedded.threads[].body`: Body (html)
- `_embedded.threads[].source`: Source
- `_embedded.threads[].source.type`: Type
- `_embedded.threads[].source.via`: Via
- `_embedded.threads[].customer`: Customer
- `_embedded.threads[].customer.id`: ID (number)
- `_embedded.threads[].customer.type`: Type
- `_embedded.threads[].customer.first`: First Name
- `_embedded.threads[].customer.last`: Last Name
- `_embedded.threads[].customer.email`: Email (email)
- `_embedded.threads[].customer.photoUrl`: Photo URL (url)
- `_embedded.threads[].createdBy`: Created By
- `_embedded.threads[].createdBy.id`: ID (number)
- `_embedded.threads[].createdBy.type`: Type
- `_embedded.threads[].createdBy.first`: First Name
- `_embedded.threads[].createdBy.last`: Last Name
- `_embedded.threads[].createdBy.email`: Email (email)
- `_embedded.threads[].createdBy.photoUrl`: Photo URL (url)
- `_embedded.threads[].assignedTo`: Assigned To
- `_embedded.threads[].assignedTo.id`: ID (number)
- `_embedded.threads[].assignedTo.type`: Type
- `_embedded.threads[].assignedTo.first`: First Name
- `_embedded.threads[].assignedTo.last`: Last Name
- `_embedded.threads[].assignedTo.email`: Email (email)
- `_embedded.threads[].assignedTo.photoUrl`: Photo URL (url)
- `_embedded.threads[].to`: To
- `_embedded.threads[].cc`: CC
- `_embedded.threads[].bcc`: BCC
- `_embedded.threads[].createdAt`: Created At (datetime)
- `_embedded.threads[].openedAt`: Opened At (datetime)
- `_embedded.threads[].action`: Action
- `_embedded.threads[].action.type`: Type
- `_embedded.threads[].action.text`: Text
- `_embedded.threads[].action.associatedEntities`: Associated Entities
- `_embedded.threads[]._embedded`: Embedded
- `_embedded.threads[]._embedded.attachments`: Attachments
- `_embedded.threads[]._embedded.attachments[].id`: ID (number)
- `_embedded.threads[]._embedded.attachments[].filename`: File Name
- `_embedded.threads[]._embedded.attachments[].mimeType`: MIME Type
- `_embedded.threads[]._embedded.attachments[].size`: Size (filesize)

### `list_conversation_threads`

**List Conversation Threads.** Lists the threads of one Help Scout conversation, newest first: customer messages, agent replies, internal notes and system line items, each with type, body and author. Use to read the full history before answering. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (default 50, max 500). Help Scout pages are fetched until this is reached. |

Output fields:

- `threads`: Threads
- `threads[].id`: Thread ID (number)
- `threads[].type`: Type
- `threads[].status`: Status
- `threads[].state`: State
- `threads[].body`: Body (html)
- `threads[].source`: Source
- `threads[].source.type`: Type
- `threads[].source.via`: Via
- `threads[].customer`: Customer
- `threads[].customer.id`: ID (number)
- `threads[].customer.type`: Type
- `threads[].customer.first`: First Name
- `threads[].customer.last`: Last Name
- `threads[].customer.email`: Email (email)
- `threads[].customer.photoUrl`: Photo URL (url)
- `threads[].createdBy`: Created By
- `threads[].createdBy.id`: ID (number)
- `threads[].createdBy.type`: Type
- `threads[].createdBy.first`: First Name
- `threads[].createdBy.last`: Last Name
- `threads[].createdBy.email`: Email (email)
- `threads[].createdBy.photoUrl`: Photo URL (url)
- `threads[].assignedTo`: Assigned To
- `threads[].assignedTo.id`: ID (number)
- `threads[].assignedTo.type`: Type
- `threads[].assignedTo.first`: First Name
- `threads[].assignedTo.last`: Last Name
- `threads[].assignedTo.email`: Email (email)
- `threads[].assignedTo.photoUrl`: Photo URL (url)
- `threads[].to`: To
- `threads[].cc`: CC
- `threads[].bcc`: BCC
- `threads[].createdAt`: Created At (datetime)
- `threads[].openedAt`: Opened At (datetime)
- `threads[].action`: Action
- `threads[].action.type`: Type
- `threads[].action.text`: Text
- `threads[].action.associatedEntities`: Associated Entities
- `threads[]._embedded`: Embedded
- `threads[]._embedded.attachments`: Attachments
- `threads[]._embedded.attachments[].id`: ID (number)
- `threads[]._embedded.attachments[].filename`: File Name
- `threads[]._embedded.attachments[].mimeType`: MIME Type
- `threads[]._embedded.attachments[].size`: Size (filesize)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `update_conversation`

**Update Conversation.** Changes one or more attributes of a Help Scout conversation: status, assignee (user ID, or unassign "yes"), subject, or moves it to another mailbox. Only the supplied fields change, each applied as a separate update. Idempotent: repeating with the same values leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `status` | string | no |  | Status. One of `"active"`, `"pending"`, `"closed"`, `"spam"`. |
| `assignTo` | number | no |  | Assign To User ID. |
| `unassign` | string | no |  | Unassign. yes removes the current assignee. Ignored when Assign To User ID is set. One of `"yes"`, `"no"`. |
| `subject` | string | no |  | Subject. |
| `mailboxId` | number | no |  | Move To Mailbox ID. |

Output fields:

- `conversationId`: Conversation ID
- `applied`: Applied Changes

### `update_conversation_tags`

**Update Conversation Tags.** Adds tags to, removes tags from, or replaces all tags of a Help Scout conversation. add and remove keep the other existing tags; replace sets exactly the given list (empty list clears all tags). Unknown tag names are created. Returns the resulting tag list. Idempotent: repeating converges to the same tags. Help Scout has no conditional tag update, so the action re-reads the tags after writing and re-applies once if a concurrent change was detected; a change made in the same instant can still be lost. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |
| `tags` | array | yes |  | Tags. Tag names, for example ["vip", "billing"]. |
| `mode` | string | yes | `"add"` | Mode. One of `"add"`, `"remove"`, `"replace"`. |

Output fields:

- `conversationId`: Conversation ID
- `tags`: Tags

### `delete_conversation`

**Delete Conversation.** Permanently deletes one Help Scout conversation with all its threads; it cannot be restored. Prefer Update Conversation with status closed or spam unless deletion is explicitly requested. Not idempotent: a repeat call on the same ID fails with 404. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `conversationId` | number | yes |  | Conversation ID. Numeric Help Scout conversation ID (the id field from Search Conversations, not the #number shown in the UI). |

Output fields:

- `conversationId`: Conversation ID
- `deleted`: Deleted (boolean)

### `list_mailboxes`

**List Mailboxes.** Lists Help Scout mailboxes (inboxes) the connected user can access, with id, name and email. Use to get the mailboxId needed by Create Conversation, Search Conversations or Update Conversation. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (default 50, max 500). Help Scout pages are fetched until this is reached. |

Output fields:

- `mailboxes`: Mailboxes
- `mailboxes[].id`: Mailbox ID (number)
- `mailboxes[].name`: Name
- `mailboxes[].slug`: Slug
- `mailboxes[].email`: Email (email)
- `mailboxes[].createdAt`: Created At (datetime)
- `mailboxes[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_users`

**List Users.** Lists Help Scout users (teammates/agents, not customers) with id, name, email and role, optionally only those with access to one mailbox. Use to find the user ID for assigning or attributing replies. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mailboxId` | number | no |  | Mailbox ID. Only users with access to this mailbox. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (default 50, max 500). Help Scout pages are fetched until this is reached. |

Output fields:

- `users`: Users
- `users[].id`: User ID (number)
- `users[].firstName`: First Name
- `users[].lastName`: Last Name
- `users[].email`: Email (email)
- `users[].role`: Role
- `users[].timezone`: Timezone
- `users[].type`: Type
- `users[].jobTitle`: Job Title
- `users[].mention`: Mention Handle
- `users[].initials`: Initials
- `users[].phone`: Phone
- `users[].alternateEmails`: Alternate Emails
- `users[].lastVisit`: Last Visit (datetime)
- `users[].photoUrl`: Photo URL (url)
- `users[].createdAt`: Created At (datetime)
- `users[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_tags`

**List Tags.** Lists the tags defined in the Help Scout account with name, color and usage count. Use to pick existing tag names before Update Conversation Tags or Search Conversations. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (default 50, max 500). Help Scout pages are fetched until this is reached. |

Output fields:

- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `tags[].slug`: Slug
- `tags[].color`: Color
- `tags[].ticketCount`: Conversation Count (number)
- `tags[].createdAt`: Created At (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `get_customer`

**Get Customer.** Fetches one Help Scout customer by numeric ID with profile fields plus emails, phones, social profiles and address. Use after Find Customer or a conversation primaryCustomer.id. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | number | yes |  | Customer ID. |

Output fields:

- `id`: Customer ID (number)
- `firstName`: First Name
- `lastName`: Last Name
- `gender`: Gender
- `jobTitle`: Job Title
- `location`: Location
- `organization`: Organization
- `photoUrl`: Photo URL (url)
- `photoType`: Photo Type
- `organizationId`: Organization ID (number)
- `conversationCount`: Conversation Count (number)
- `draft`: Draft (boolean)
- `background`: Background
- `age`: Age
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `_embedded`: Embedded
- `_embedded.emails`: Emails
- `_embedded.emails[].id`: ID (number)
- `_embedded.emails[].value`: Email (email)
- `_embedded.emails[].type`: Type
- `_embedded.phones`: Phones
- `_embedded.phones[].id`: ID (number)
- `_embedded.phones[].value`: Phone
- `_embedded.phones[].type`: Type
- `_embedded.chats`: Chats
- `_embedded.chats[].id`: ID (number)
- `_embedded.chats[].value`: Handle
- `_embedded.chats[].type`: Type
- `_embedded.websites`: Websites
- `_embedded.websites[].id`: ID (number)
- `_embedded.websites[].value`: URL (url)
- `_embedded.properties`: Properties
- `_embedded.properties[].slug`: Slug
- `_embedded.properties[].name`: Name
- `_embedded.properties[].value`: Value
- `_embedded.properties[].text`: Text
- `_embedded.address`: Address
- `_embedded.address.city`: City
- `_embedded.address.state`: State
- `_embedded.address.postalCode`: Postal Code
- `_embedded.address.country`: Country
- `_embedded.address.lines`: Lines
- `_embedded.social_profiles`: Social Profiles
- `_embedded.social_profiles[].value`: URL (url)
- `_embedded.social_profiles[].type`: Type

### `list_customer_properties`

**List Customer Properties.** Lists the custom customer property definitions of the Help Scout account: slug, name, type (text, number, url, date, dropdown) and dropdown options. Use to learn valid slugs and values before Update Customer Properties. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `properties`: Properties
- `properties[].slug`: Slug
- `properties[].name`: Name
- `properties[].type`: Type
- `properties[].options`: Options
- `properties[].options[].id`: ID
- `properties[].options[].label`: Label
- `count`: Count (number)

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
