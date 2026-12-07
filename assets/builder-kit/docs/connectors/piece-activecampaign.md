# ActiveCampaign

Email marketing, marketing automation, and CRM tools you need to create incredible customer experiences.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-activecampaign'
```

Categories: MARKETING, SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To obtain your ActiveCampaign API URL and Key, follow these steps:
>
> 1. Log in to your ActiveCampaign account.
> 2. Navigate to **Settings > Developer** section.
> 3. Under **API Access**, you'll find your API URL and Key.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `apiUrl` | string | yes |  | API URL. Your account's API URL, from Settings > Developer. |
| `apiKey` | string | yes |  | API Key. Shown next to the API URL in Settings > Developer. |

## Actions

### `activecampaign_add_contact_to_account`

**Add Contact to Account.** Associates an existing contact with an existing account (CRM organization), optionally recording the contact's job title at that account. Use when linking a person to a company already in the CRM. Requires both the contact ID and account ID. Not idempotent: repeating it for a contact that is already associated is not a no-op and may fail. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | yes |  | Account. Type to search accounts by name. A value the product loads from the provider, such as an id; write the value itself. |
| `jobTitle` | string | no |  | Job Title. The contact's role at this account. |

Output fields:

- `accountContact`: Account Contact
- `accountContact.id`: Association ID
- `accountContact.contact`: Contact ID
- `accountContact.account`: Account ID
- `accountContact.jobTitle`: Job Title
- `accountContact.createdTimestamp`: Created At (datetime)
- `accountContact.updatedTimestamp`: Updated At (datetime)
- `accounts`: Accounts
- `accounts[].id`: Account ID
- `accounts[].name`: Name
- `accounts[].accountUrl`: Account URL (url)
- `accounts[].createdTimestamp`: Created At (datetime)
- `accounts[].updatedTimestamp`: Updated At (datetime)
- `accounts[].owner`: Owner User ID

### `activecampaign_add_tag_to_contact`

**Add Tag to Contact.** Attaches an existing tag to a contact for segmentation or automation triggering. Use when you have the contact ID and tag ID and want to label that contact. Safe to repeat: when the contact already has the tag, ActiveCampaign returns the existing association and changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `tagId` | string | yes |  | Tag. Type to search tags by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `contactTag`: Contact Tag
- `contactTag.id`: Association ID
- `contactTag.contact`: Contact ID
- `contactTag.tag`: Tag ID
- `contactTag.cdate`: Created At (datetime)
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name
- `tags`: Tags
- `tags[].id`: Tag ID
- `tags[].tag`: Name
- `tags[].tagType`: Type
- `tags[].description`: Description
- `tags[].subscriber_count`: Contacts With Tag

### `activecampaign_create_account`

**Create Account.** Creates a new ActiveCampaign account (CRM organization/company record) with a name and optional URL and custom field values. Use when you need to register a company in the CRM before associating contacts or deals with it. Not idempotent: each call creates a separate account even with identical input, so it can produce duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Account Name. |
| `accountUrl` | string | no |  | Website. |
| `accountCustomFields` | object | yes |  | Account Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `account`: Account
- `account.id`: Account ID
- `account.name`: Name
- `account.accountUrl`: Account URL (url)
- `account.createdTimestamp`: Created At (datetime)
- `account.updatedTimestamp`: Updated At (datetime)
- `account.owner`: Owner User ID
- `account.fields`: Custom Fields
- `account.fields[].customFieldId`: Custom Field ID
- `account.fields[].fieldValue`: Value

### `activecampaign_create_contact`

**Create Contact.** Creates a new ActiveCampaign contact from an email (required) plus optional first name, last name, phone, and custom field values. Use when adding a new person to the CRM. Not idempotent: it never updates, and a repeat with an email that already exists fails with ActiveCampaign's 422 duplicate error. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. |
| `contactCustomFields` | object | yes |  | Contact Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.orgid`: Account ID
- `contact.cdate`: Created At (datetime)
- `contact.udate`: Updated At (datetime)
- `contact.orgname`: Account Name
- `contact.links`: Links (an object whose keys vary)
- `fieldValues`: Custom Field Values
- `fieldValues[].id`: Field Value ID
- `fieldValues[].contact`: Contact ID
- `fieldValues[].field`: Field ID
- `fieldValues[].value`: Value
- `fieldValues[].cdate`: Created At (datetime)
- `fieldValues[].udate`: Updated At (datetime)

### `activecampaign_update_account`

**Update Account.** Updates an existing ActiveCampaign account identified by account ID, changing its name, URL, and/or custom field values. Use when you already have the target account ID and want to modify its details. Idempotent: re-running with the same input leaves the account in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account. Type to search accounts by name. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Account Name. |
| `accountUrl` | string | no |  | Website. |
| `accountCustomFields` | object | yes |  | Account Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `account`: Account
- `account.id`: Account ID
- `account.name`: Name
- `account.accountUrl`: Account URL (url)
- `account.createdTimestamp`: Created At (datetime)
- `account.updatedTimestamp`: Updated At (datetime)
- `account.owner`: Owner User ID
- `account.fields`: Custom Fields
- `account.fields[].customFieldId`: Custom Field ID
- `account.fields[].fieldValue`: Value

### `activecampaign_update_contact`

**Update Contact.** Updates an existing ActiveCampaign contact identified by contact ID, changing its email, name, phone, and/or custom field values. Use when you already have the contact ID and want to modify its details. Idempotent: re-running with the same input leaves the contact in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. |
| `contactCustomFields` | object | yes |  | Contact Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.orgid`: Account ID
- `contact.cdate`: Created At (datetime)
- `contact.udate`: Updated At (datetime)
- `contact.orgname`: Account Name
- `contact.links`: Links (an object whose keys vary)
- `fieldValues`: Custom Field Values
- `fieldValues[].id`: Field Value ID
- `fieldValues[].contact`: Contact ID
- `fieldValues[].field`: Field ID
- `fieldValues[].value`: Value
- `fieldValues[].cdate`: Created At (datetime)
- `fieldValues[].udate`: Updated At (datetime)

### `activecampaign_subscribe_or_unsubscribe_contact_from_list`

**Subscribe or Unsubscribe Contact from List.** Sets a contact's subscription status on a mailing list, toggling between Subscribe and Unsubscribe via the Action field. Use to add a contact to a list or remove them from one for email marketing. Requires a list ID and the contact ID; idempotent because re-applying the same status leaves the membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List. Type to search lists by name. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | yes |  | Action. One of `"1"`, `"2"`. |
| `contactId` | string | yes |  | Contact ID. Map the contact's ID from a trigger or Find Contact. |

Output fields:

- `contactList`: List Membership
- `contactList.id`: Membership ID
- `contactList.list`: List ID
- `contactList.contact`: Contact ID
- `contactList.status`: Status (1 subscribed, 2 unsubscribed)
- `contactList.sdate`: Subscribed At (datetime)
- `contactList.udate`: Unsubscribed At (datetime)
- `contactList.sourceid`: Source ID
- `contactList.first_name`: First Name
- `contactList.last_name`: Last Name
- `contactList.unsubreason`: Unsubscribe Reason
- `contactList.campaign`: Campaign ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name

### `activecampaign_find_contact`

**Find Contact.** Looks up one contact by exact email address and reports whether it exists. Read-only and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.orgid`: Account ID
- `contact.cdate`: Created At (datetime)
- `contact.udate`: Updated At (datetime)
- `contact.orgname`: Account Name
- `contact.links`: Links (an object whose keys vary)

### `activecampaign_remove_tag_from_contact_human`

**Remove Tag from Contact.** Removes a tag from a contact. Safe to repeat: when the contact does not have the tag, nothing changes and removed is false. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `tagId` | string | yes |  | Tag. Type to search tags by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `removed`: Removed (boolean)
- `contactId`: Contact ID
- `tagId`: Tag ID

### `activecampaign_add_contact_to_automation_human`

**Add Contact to Automation.** Enrolls a contact in an automation. Not safe to repeat: each call starts another run of the automation for the contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `automationId` | string | yes |  | Automation. Type to search automations by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `contactAutomation`: Automation Run
- `contactAutomation.id`: Run ID
- `contactAutomation.contact`: Contact ID
- `contactAutomation.automation`: Automation ID
- `contactAutomation.status`: Status (1 in progress, 2 completed)
- `contactAutomation.completedElements`: Completed Steps
- `contactAutomation.totalElements`: Total Steps
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name

### `activecampaign_create_deal_human`

**Create Deal.** Creates a deal in a pipeline stage. Each call creates a deal. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. |
| `value` | string | yes |  | Value. A decimal amount. |
| `currency` | string | yes | `"usd"` | Currency. A 3-letter code. |
| `pipelineId` | string | yes |  | Pipeline. Type to search pipelines by name. A value the product loads from the provider, such as an id; write the value itself. |
| `stageId` | string | yes |  | Stage. Pick a pipeline first to load its stages. A value the product loads from the provider, such as an id; write the value itself. |
| `ownerId` | string | no |  | Owner. Needed if the deal has no owner and the pipeline does not assign one. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | no |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | no |  | Account. Type to search accounts by name. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. Defaults to open. One of `"open"`, `"won"`, `"lost"`. |

Output fields:

- `deal`: Deal
- `deal.id`: Deal ID
- `deal.title`: Title
- `deal.description`: Description
- `deal.value`: Value (cents)
- `deal.currency`: Currency
- `deal.status`: Status (0 open, 1 won, 2 lost)
- `deal.group`: Pipeline ID
- `deal.stage`: Stage ID
- `deal.owner`: Owner User ID
- `deal.contact`: Contact ID
- `deal.account`: Account ID
- `deal.cdate`: Created At (datetime)
- `deal.mdate`: Updated At (datetime)
- `deal.isDisabled`: Restricted (boolean)
- `deal.fields`: Custom Field Values
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name
- `dealGroups`: Pipelines
- `dealGroups[].id`: Pipeline ID
- `dealGroups[].title`: Title
- `dealGroups[].currency`: Currency
- `dealGroups[].autoassign`: Auto-assign Owners
- `dealStages`: Stages
- `dealStages[].id`: Stage ID
- `dealStages[].title`: Title
- `dealStages[].group`: Pipeline ID
- `dealStages[].order`: Order

### `activecampaign_update_deal_human`

**Update Deal.** Updates the fields of a deal that are filled in. Safe to repeat with the same input. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealId` | string | yes |  | Deal. Type to search deals by title, contact or organization. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. |
| `value` | string | no |  | Value. A decimal amount. |
| `currency` | string | no |  | Currency. A 3-letter code. |
| `pipelineId` | string | no |  | Pipeline. Type to search pipelines by name. A value the product loads from the provider, such as an id; write the value itself. |
| `stageId` | string | no |  | Stage. Pick a pipeline first to load its stages. A value the product loads from the provider, such as an id; write the value itself. |
| `ownerId` | string | no |  | Owner. Needed if the deal has no owner and the pipeline does not assign one. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | no |  | Contact. Type to search contacts by name or email. A value the product loads from the provider, such as an id; write the value itself. |
| `accountId` | string | no |  | Account. Type to search accounts by name. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. One of `"open"`, `"won"`, `"lost"`. |

Output fields:

- `deal`: Deal
- `deal.id`: Deal ID
- `deal.title`: Title
- `deal.description`: Description
- `deal.value`: Value (cents)
- `deal.currency`: Currency
- `deal.status`: Status (0 open, 1 won, 2 lost)
- `deal.group`: Pipeline ID
- `deal.stage`: Stage ID
- `deal.owner`: Owner User ID
- `deal.contact`: Contact ID
- `deal.account`: Account ID
- `deal.cdate`: Created At (datetime)
- `deal.mdate`: Updated At (datetime)
- `deal.isDisabled`: Restricted (boolean)
- `deal.fields`: Custom Field Values
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name
- `dealGroups`: Pipelines
- `dealGroups[].id`: Pipeline ID
- `dealGroups[].title`: Title
- `dealGroups[].currency`: Currency
- `dealGroups[].autoassign`: Auto-assign Owners
- `dealStages`: Stages
- `dealStages[].id`: Stage ID
- `dealStages[].title`: Title
- `dealStages[].group`: Pipeline ID
- `dealStages[].order`: Order

### `activecampaign_create_note_human`

**Add Note.** Adds a note to a contact, deal or account. Each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordType` | string | yes |  | Add To. One of `"Subscriber"`, `"Deal"`, `"CustomerAccount"`. |
| `recordId` | string | yes |  | Record ID. The contact, deal or account ID, from a trigger or an earlier step. |
| `note` | string | yes |  | Note. |

Output fields:

- `note`: Note
- `note.id`: Note ID
- `note.note`: Note
- `note.reltype`: Related Record Type
- `note.relid`: Related Record ID
- `note.cdate`: Created At (datetime)
- `note.mdate`: Updated At (datetime)
- `note.userid`: Author User ID
- `note.owner`: Attached To
- `note.owner.type`: Type
- `note.owner.id`: ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name

### `activecampaign_create_task_human`

**Create Task.** Creates a task on a contact or deal. Each call creates a task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `ownerType` | string | yes | `"contact"` | Attach To. One of `"contact"`, `"deal"`. |
| `recordId` | string | yes |  | Contact or Deal ID. The contact or deal ID, mapped from a trigger or earlier step. |
| `taskTypeId` | string | yes |  | Task Type. Type to search task types by name. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. |
| `note` | string | no |  | Note. |
| `dueDate` | string | yes |  | Due Date. |
| `endDate` | string | no |  | End Date. Not before the due date. |
| `assigneeId` | string | no |  | Assignee. Type to search users by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `dealTask`: Task
- `dealTask.id`: Task ID
- `dealTask.title`: Title
- `dealTask.note`: Note
- `dealTask.relid`: Related Record ID
- `dealTask.reltype`: Related Record Type
- `dealTask.duedate`: Due At (datetime)
- `dealTask.edate`: Ends At (datetime)
- `dealTask.status`: Status (0 open, 1 complete)
- `dealTask.assignee`: Assignee User ID
- `dealTask.dealTasktype`: Task Type ID
- `dealTask.cdate`: Created At (datetime)
- `dealTask.udate`: Updated At (datetime)
- `dealTask.user`: Created By User ID
- `dealTask.assigned_date`: Assigned At (datetime)
- `dealTask.owner`: Attached To
- `dealTask.owner.type`: Type
- `dealTask.owner.id`: ID
- `dealTasktypes`: Task Types
- `dealTasktypes[].id`: Task Type ID
- `dealTasktypes[].title`: Title
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].phone`: Phone
- `contacts[].orgid`: Account ID
- `contacts[].cdate`: Created At (datetime)
- `contacts[].udate`: Updated At (datetime)
- `contacts[].orgname`: Account Name

### `activecampaign_add_contact_to_automation`

**Add Contact to Automation.** Enrolls an existing contact (ID or email) in an automation from List Automations. An unknown email fails instead of creating a contact. Not safe to repeat: each call starts another run of the automation for the contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `automation_id` | string | yes |  | Automation ID. Use List Automations to find the ID. |

Output fields:

- `contactAutomationId`: Automation Run ID
- `contactId`: Contact ID
- `automationId`: Automation ID
- `status`: Status

### `activecampaign_add_tag_to_contact_ai`

**Add Tag to Contact (AI).** Adds an existing tag to a contact (by contact ID or email). Find the tag ID with List Tags, or make one with Create Tag. Safe to repeat: when the contact already has the tag, nothing changes and created is false. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `tag_id` | string | yes |  | Tag ID. Use List Tags to find the ID. |

Output fields:

- `associationId`: Association ID
- `contactId`: Contact ID
- `tagId`: Tag ID
- `created`: Created (boolean)

### `activecampaign_associate_contact_with_account`

**Associate Contact with Account (AI).** Links a contact (by ID or email) to an account, optionally with the contact's job title there. Find the account ID with List Accounts. A contact can belong to only one account: if it is already linked to any account, including this one, ActiveCampaign rejects the call with a 422, so do not repeat it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `account_id` | string | yes |  | Account ID. Use List Accounts to find the ID. |
| `job_title` | string | no |  | Job Title. |

Output fields:

- `associationId`: Association ID
- `contactId`: Contact ID
- `accountId`: Account ID
- `jobTitle`: Job Title

### `activecampaign_complete_task`

**Complete Task.** Marks a contact or deal task as complete by task ID (returned by Create Task or the task triggers). Safe to repeat: a completed task stays complete. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. |

Output fields:

- `id`: Task ID
- `title`: Title
- `note`: Note
- `relid`: Related Record ID
- `reltype`: Related Record Type
- `duedate`: Due At (datetime)
- `edate`: Ends At (datetime)
- `status`: Status (0 open, 1 complete)
- `assignee`: Assignee User ID
- `dealTasktype`: Task Type ID
- `cdate`: Created At (datetime)

### `activecampaign_create_account_ai`

**Create Account (AI).** Creates an account (CRM company) with a name, optional URL and custom field values. Check List Accounts first to avoid duplicates; to change an existing account use Update Account (AI). Each call creates an account, so do not repeat it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `account_url` | string | no |  | Account URL. The company website. |
| `custom_fields` | JSON | no |  | Custom Fields. Optional JSON object keyed by account custom field ID, such as {"2": "Enterprise"}. Get the IDs and option values from List Account Custom Fields. |

Output fields:

- `id`: Account ID
- `name`: Name
- `accountUrl`: Account URL (url)
- `createdTimestamp`: Created At (datetime)
- `updatedTimestamp`: Updated At (datetime)
- `fields`: Custom Fields
- `fields[].customFieldId`: Custom Field ID
- `fields[].fieldValue`: Value

### `activecampaign_create_deal`

**Create Deal.** Creates a deal in a pipeline or stage, with a value in the given currency, linked to a contact, an account or both (one is required). Get pipeline and stage IDs from List Deal Pipelines and List Deal Stages, owner IDs from List Users. Pipelines that do not auto-assign owners reject a deal without an owner (422), so set Owner User ID when unsure. Each call creates a deal, so do not repeat it; use Update Deal to change one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. |
| `value` | string | yes |  | Value. The amount as a decimal, such as 1500 or 1234.50. |
| `currency` | string | yes |  | Currency. 3-letter currency code, such as usd or eur. |
| `pipeline_id` | string | no |  | Pipeline ID. Give a Pipeline ID, a Stage ID or both. |
| `stage_id` | string | no |  | Stage ID. Give a Pipeline ID, a Stage ID or both. |
| `owner_id` | string | no |  | Owner User ID. Required unless the pipeline auto-assigns owners; without it such a pipeline rejects the deal with a 422. Use List Users to find the ID. |
| `contact_id_or_email` | string | no |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `account_id` | string | no |  | Account ID. Give a Contact ID or Email, an Account ID or both. Use List Accounts to find the ID. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. open, won or lost (the codes 0, 1 and 2 are also accepted). Leave empty to keep the current status (new deals start open). One of `"open"`, `"won"`, `"lost"`. |

Output fields:

- `deal`: Deal
- `deal.id`: Deal ID
- `deal.title`: Title
- `deal.description`: Description
- `deal.value`: Value (cents)
- `deal.valueFormatted`: Value
- `deal.currency`: Currency
- `deal.status`: Status
- `deal.group`: Pipeline ID
- `deal.stage`: Stage ID
- `deal.owner`: Owner User ID
- `deal.contact`: Contact ID
- `deal.account`: Account ID
- `deal.cdate`: Created At (datetime)
- `deal.mdate`: Updated At (datetime)
- `deal.isDisabled`: Restricted

### `activecampaign_create_note`

**Create Note.** Adds a text note to a contact (record ID or email), a deal or an account. ActiveCampaign escapes HTML and strips emoji. Each call adds another note, so do not repeat it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `record_type` | string | yes |  | Record Type. One of `"Subscriber"`, `"Deal"`, `"CustomerAccount"`. |
| `record_id` | string | yes |  | Record ID. The contact ID or email, deal ID (List Deals) or account ID (List Accounts). |
| `note` | string | yes |  | Note. |

Output fields:

- `id`: Note ID
- `note`: Note
- `reltype`: Related Record Type
- `relid`: Related Record ID
- `cdate`: Created At (datetime)

### `activecampaign_create_or_update_contact`

**Create or Update Contact (AI).** Upserts a contact: updates the contact with this Contact ID (when given) or this email, or creates it when none exists. Only the fields you send change. Use it for both creating and editing contacts. Safe to repeat with the same input. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The contact's email address. Also the lookup key when Contact ID is empty. |
| `contact_id` | string | no |  | Contact ID. Optional. Update this contact (and set its email to Email). Use List Contacts to find the ID. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. |
| `custom_fields` | JSON | no |  | Custom Fields. Optional JSON object keyed by contact custom field ID, such as {"3": "Gold", "7": ["Option A", "Option B"]}. Get the IDs and option values from List Contact Custom Fields. Dates use YYYY-MM-DD. |

Output fields:

- `created`: Created (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.orgid`: Account ID
- `contact.cdate`: Created At (datetime)
- `contact.udate`: Updated At (datetime)
- `fieldValues`: Custom Field Values
- `fieldValues[].field`: Field ID
- `fieldValues[].value`: Value

### `activecampaign_create_tag`

**Create Tag.** Creates a contact tag and returns its ID. When a tag with this name already exists, ActiveCampaign returns that tag unchanged (its description is not updated) instead of creating a second one, so it is safe to repeat. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. |

Output fields:

- `id`: Tag ID
- `tag`: Name
- `tagType`: Type
- `description`: Description
- `cdate`: Created At (datetime)

### `activecampaign_create_task`

**Create Task.** Creates a task (call, email, …) on a contact (ID or email) or a deal, due at a given time. Get the task type ID from List Task Types and assignee IDs from List Users. Each call creates a task, so do not repeat it; use Complete Task to close one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `owner_type` | string | yes |  | Attach To. One of `"contact"`, `"deal"`. |
| `record_id` | string | yes |  | Record ID. The contact ID or email, or the deal ID (List Deals). |
| `task_type_id` | string | yes |  | Task Type ID. Use List Task Types to find the ID. |
| `due_date` | string | yes |  | Due Date. ISO 8601, such as 2026-03-01T09:00:00Z. Times are UTC unless you give an offset (2026-03-01T09:00:00-06:00). A date without a time is sent as 12:00 UTC, which keeps the task on that day for accounts between UTC-11 and UTC+11; for other time zones, give a time with an offset. |
| `end_date` | string | no |  | End Date. Optional ISO 8601, not before Due Date. Times are UTC unless you give an offset; a date alone means 12:00 UTC. Defaults to 15 minutes after the due date. |
| `title` | string | no |  | Title. |
| `note` | string | no |  | Note. |
| `assignee_id` | string | no |  | Assignee User ID. Use List Users to find the ID. |

Output fields:

- `id`: Task ID
- `title`: Title
- `note`: Note
- `relid`: Related Record ID
- `reltype`: Related Record Type
- `duedate`: Due At (datetime)
- `edate`: Ends At (datetime)
- `status`: Status (0 open, 1 complete)
- `assignee`: Assignee User ID
- `dealTasktype`: Task Type ID
- `cdate`: Created At (datetime)

### `activecampaign_delete_contact`

**Delete Contact.** Permanently deletes one contact, identified by ID or email, with its history. Cannot be undone; to stop emails instead, use Unsubscribe Contact from List. A repeat fails because the contact no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |

Output fields:

- `deleted`: Deleted (boolean)
- `contactId`: Contact ID

### `activecampaign_get_contact`

**Get Contact.** Reads one contact by ID or email, with its custom field values, tag associations and list memberships. Use it after List Contacts when you need a contact's details. Read-only and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |

Output fields:

- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.phone`: Phone
- `contact.orgid`: Account ID
- `contact.cdate`: Created At (datetime)
- `contact.udate`: Updated At (datetime)
- `fieldValues`: Custom Field Values
- `fieldValues[].id`: Field Value ID
- `fieldValues[].field`: Field ID
- `fieldValues[].value`: Value
- `tags`: Tags
- `tags[].id`: Association ID
- `tags[].tag`: Tag ID
- `lists`: Lists
- `lists[].list`: List ID
- `lists[].status`: Status

### `activecampaign_get_deal`

**Get Deal.** Reads one deal by ID: title, value, currency, status, pipeline, stage, owner, contact and account. Find the ID with List Deals. Read-only and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. Use List Deals to find the ID. |

Output fields:

- `deal`: Deal
- `deal.id`: Deal ID
- `deal.title`: Title
- `deal.description`: Description
- `deal.value`: Value (cents)
- `deal.valueFormatted`: Value
- `deal.currency`: Currency
- `deal.status`: Status
- `deal.group`: Pipeline ID
- `deal.stage`: Stage ID
- `deal.owner`: Owner User ID
- `deal.contact`: Contact ID
- `deal.account`: Account ID
- `deal.cdate`: Created At (datetime)
- `deal.mdate`: Updated At (datetime)
- `deal.isDisabled`: Restricted

### `activecampaign_list_account_custom_fields`

**List Account Custom Fields.** Lists every account custom field with its ID, type and allowed option values. Use it to build the Custom Fields object of Create Account (AI) and Update Account (AI). Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Custom Fields
- `items[].id`: Field ID
- `items[].fieldLabel`: Label
- `items[].fieldType`: Type
- `items[].fieldOptions`: Options
- `total`: Total (number)

### `activecampaign_list_accounts`

**List Accounts.** Searches accounts (CRM companies) by name, one page at a time, with their contact and deal counts. Use it to find the account ID for Update Account (AI), Associate Contact with Account (AI), Create Deal and Create Note. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Part of the account name. |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Accounts
- `items[].id`: Account ID
- `items[].name`: Name
- `items[].accountUrl`: Account URL (url)
- `items[].createdTimestamp`: Created At (datetime)
- `items[].updatedTimestamp`: Updated At (datetime)
- `items[].contactCount`: Contacts (number)
- `items[].dealCount`: Deals (number)
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_automations`

**List Automations.** Lists automations with their ID, name, status and entry counts, one page at a time. Use it to find the automation ID for Add Contact to Automation and Remove Contact from Automation. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Automations
- `items[].id`: Automation ID
- `items[].name`: Name
- `items[].status`: Status (1 active, 2 inactive)
- `items[].entered`: Contacts Entered (number)
- `items[].exited`: Contacts Exited (number)
- `items[].cdate`: Created At (datetime)
- `items[].mdate`: Updated At (datetime)
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_contact_custom_fields`

**List Contact Custom Fields.** Lists every contact custom field with its ID, type and allowed option values. Use it to build the Custom Fields object of Create or Update Contact (AI). Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Custom Fields
- `items[].id`: Field ID
- `items[].title`: Title
- `items[].type`: Type
- `items[].perstag`: Personalization Tag
- `items[].options`: Options
- `items[].options[].value`: Value
- `items[].options[].label`: Label
- `total`: Total (number)

### `activecampaign_list_contacts`

**List Contacts.** Searches ActiveCampaign contacts by free text, exact email, tag, list, status or last update, oldest first, one page at a time. Use it to find a contact ID for the other contact actions; use Get Contact for one contact's tags, lists and custom field values. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Matches name, email, phone or organization. |
| `email` | string | no |  | Email. Exact email address. |
| `tag_id` | string | no |  | Tag ID. Only contacts with this tag. Use List Tags to find the ID. |
| `list_id` | string | no |  | List ID. Only contacts on this list. Use List Lists to find the ID. |
| `status` | string | no |  | List Status. Only contacts with this status on the list. Needs List ID. One of `"-1"`, `"0"`, `"1"`, `"2"`, `"3"`. |
| `updated_after` | string | no |  | Updated After. ISO 8601 date or date-time, such as 2026-03-01 or 2026-03-01T09:00:00Z. |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Contacts
- `items[].id`: Contact ID
- `items[].email`: Email (email)
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].phone`: Phone
- `items[].orgid`: Account ID
- `items[].cdate`: Created At (datetime)
- `items[].udate`: Updated At (datetime)
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_deal_stages`

**List Deal Stages.** Lists deal stages with their ID, title, pipeline and order, optionally only for one pipeline from List Deal Pipelines. Use it to find the stage ID for Create Deal, Update Deal and List Deals. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipeline_id` | string | no |  | Pipeline ID. Use List Deal Pipelines to find the ID. |

Output fields:

- `items`: Stages
- `items[].id`: Stage ID
- `items[].title`: Title
- `items[].group`: Pipeline ID
- `items[].order`: Order
- `total`: Total (number)

### `activecampaign_list_deals`

**List Deals.** Searches deals by text (title, contact or organization), pipeline, stage, status or owner, one page at a time. Values are in cents in value and as a decimal in valueFormatted. Use Get Deal for one deal. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Matches the deal title, contact or organization. |
| `pipeline_id` | string | no |  | Pipeline ID. Use List Deal Pipelines to find the ID. |
| `stage_id` | string | no |  | Stage ID. Use List Deal Stages to find the ID. |
| `status` | string | no |  | Status. One of `"open"`, `"won"`, `"lost"`. |
| `owner_id` | string | no |  | Owner User ID. Use List Users to find the ID. |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Deals
- `items[].id`: Deal ID
- `items[].title`: Title
- `items[].description`: Description
- `items[].value`: Value (cents)
- `items[].valueFormatted`: Value
- `items[].currency`: Currency
- `items[].status`: Status
- `items[].group`: Pipeline ID
- `items[].stage`: Stage ID
- `items[].owner`: Owner User ID
- `items[].contact`: Contact ID
- `items[].account`: Account ID
- `items[].cdate`: Created At (datetime)
- `items[].mdate`: Updated At (datetime)
- `items[].isDisabled`: Restricted
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_lists`

**List Lists.** Lists the mailing lists, optionally filtered by name, one page at a time. Use it to find the list ID that Subscribe Contact to List, Unsubscribe Contact from List and List Contacts need. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Filter by list name. |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Lists
- `items[].id`: List ID
- `items[].name`: Name
- `items[].stringid`: String ID
- `items[].cdate`: Created At (datetime)
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_pipelines`

**List Deal Pipelines.** Lists every deal pipeline with its ID, title and currency. Use it to find the pipeline ID for List Deal Stages, List Deals, Create Deal and Update Deal. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Pipelines
- `items[].id`: Pipeline ID
- `items[].title`: Title
- `items[].currency`: Currency
- `items[].allgroups`: All Groups Have Access
- `items[].autoassign`: Auto-assign Setting
- `total`: Total (number)

### `activecampaign_list_tags`

**List Tags.** Searches tags by name, one page at a time. Use it to find the tag ID that Add Tag to Contact (AI), Remove Tag from Contact and List Contacts need; use Create Tag when no tag matches. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Part of the tag name. |
| `limit` | number | no |  | Limit. How many records to return, 1 to 100. Defaults to 20. |
| `offset` | number | no |  | Offset. How many records to skip, for the next page. Use the previous offset plus limit while hasMore is true. |

Output fields:

- `items`: Tags
- `items[].id`: Tag ID
- `items[].tag`: Name
- `items[].tagType`: Type
- `items[].description`: Description
- `items[].cdate`: Created At (datetime)
- `total`: Total Matches (number)
- `offset`: Offset (number)
- `limit`: Limit (number)
- `hasMore`: Has More (boolean)

### `activecampaign_list_task_types`

**List Task Types.** Lists the task types (such as Call or Email) with their IDs. Create Task needs one. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Task Types
- `items[].id`: Task Type ID
- `items[].title`: Title
- `total`: Total (number)

### `activecampaign_list_users`

**List Users.** Lists the ActiveCampaign users (team members) with their IDs and emails. Use it to find owner and assignee IDs for deals and tasks. Read-only and safe to repeat. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Users
- `items[].id`: User ID
- `items[].username`: Username
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].email`: Email (email)
- `total`: Total (number)

### `activecampaign_remove_contact_from_automation`

**Remove Contact from Automation.** Ends the contact's in-progress runs of one automation (contact by ID or email, automation from List Automations); completed runs are left alone. Safe to repeat: when the contact has no active run, nothing changes and removed is false. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `automation_id` | string | yes |  | Automation ID. Use List Automations to find the ID. |

Output fields:

- `removed`: Removed (boolean)
- `contactId`: Contact ID
- `automationId`: Automation ID
- `contactAutomationIds`: Removed Run IDs

### `activecampaign_remove_tag_from_contact`

**Remove Tag from Contact.** Removes a tag from a contact (by contact ID or email). Find the tag ID with List Tags or Get Contact. Safe to repeat: when the contact does not have the tag, nothing changes and removed is false. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `tag_id` | string | yes |  | Tag ID. Use List Tags or Get Contact to find the ID. |

Output fields:

- `removed`: Removed (boolean)
- `contactId`: Contact ID
- `tagId`: Tag ID

### `activecampaign_subscribe_contact_to_list`

**Subscribe Contact to List.** Subscribes a contact (by ID or email) to a mailing list. A contact who unsubscribed can only be re-subscribed when the account has the resubscribe permission; otherwise ActiveCampaign rejects it. Safe to repeat. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `list_id` | string | yes |  | List ID. Use List Lists to find the ID. |

Output fields:

- `contactId`: Contact ID
- `listId`: List ID
- `status`: Status
- `contactList`: List Membership
- `contactList.id`: Membership ID
- `contactList.list`: List ID
- `contactList.contact`: Contact ID
- `contactList.status`: Status (1 subscribed, 2 unsubscribed)
- `contactList.sdate`: Subscribed At (datetime)
- `contactList.udate`: Unsubscribed At (datetime)
- `contactList.sourceid`: Source ID

### `activecampaign_unsubscribe_contact_from_list`

**Unsubscribe Contact from List.** Unsubscribes a contact (by ID or email) from a mailing list; the contact stays in the account with status unsubscribed on that list. Use Delete Contact only to erase the contact. Safe to repeat. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id_or_email` | string | yes |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `list_id` | string | yes |  | List ID. Use List Lists to find the ID. |

Output fields:

- `contactId`: Contact ID
- `listId`: List ID
- `status`: Status
- `contactList`: List Membership
- `contactList.id`: Membership ID
- `contactList.list`: List ID
- `contactList.contact`: Contact ID
- `contactList.status`: Status (1 subscribed, 2 unsubscribed)
- `contactList.sdate`: Subscribed At (datetime)
- `contactList.udate`: Unsubscribed At (datetime)
- `contactList.sourceid`: Source ID

### `activecampaign_update_account_ai`

**Update Account (AI).** Changes the name, URL or custom field values of an existing account; fields you leave empty are not sent. Find the account ID with List Accounts. Safe to repeat with the same input. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | yes |  | Account ID. Use List Accounts to find the ID. |
| `name` | string | no |  | Name. |
| `account_url` | string | no |  | Account URL. |
| `custom_fields` | JSON | no |  | Custom Fields. Optional JSON object keyed by account custom field ID, such as {"2": "Enterprise"}. Get the IDs and option values from List Account Custom Fields. |

Output fields:

- `id`: Account ID
- `name`: Name
- `accountUrl`: Account URL (url)
- `createdTimestamp`: Created At (datetime)
- `updatedTimestamp`: Updated At (datetime)
- `fields`: Custom Fields
- `fields[].customFieldId`: Custom Field ID
- `fields[].fieldValue`: Value

### `activecampaign_update_deal`

**Update Deal.** Changes a deal's title, value, currency, pipeline, stage, owner, contact, account, description or status (open, won, lost); fields you leave empty are not sent. Find the deal with List Deals. Safe to repeat with the same input. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. Use List Deals to find the ID. |
| `title` | string | no |  | Title. |
| `value` | string | no |  | Value. The amount as a decimal, such as 1500 or 1234.50. |
| `currency` | string | no |  | Currency. 3-letter currency code, such as usd or eur. |
| `pipeline_id` | string | no |  | Pipeline ID. Use List Deal Pipelines to find the ID. |
| `stage_id` | string | no |  | Stage ID. Use List Deal Stages to find the ID. |
| `owner_id` | string | no |  | Owner User ID. Use List Users to find the ID. Needed when moving a deal without an owner into a pipeline that does not auto-assign owners. |
| `contact_id_or_email` | string | no |  | Contact ID or Email. The numeric contact ID, or the contact's email address. Use List Contacts to find an ID. |
| `account_id` | string | no |  | Account ID. Use List Accounts to find the ID. |
| `description` | string | no |  | Description. |
| `status` | string | no |  | Status. open, won or lost (the codes 0, 1 and 2 are also accepted). Leave empty to keep the current status (new deals start open). One of `"open"`, `"won"`, `"lost"`. |

Output fields:

- `deal`: Deal
- `deal.id`: Deal ID
- `deal.title`: Title
- `deal.description`: Description
- `deal.value`: Value (cents)
- `deal.valueFormatted`: Value
- `deal.currency`: Currency
- `deal.status`: Status
- `deal.group`: Pipeline ID
- `deal.stage`: Stage ID
- `deal.owner`: Owner User ID
- `deal.contact`: Contact ID
- `deal.account`: Account ID
- `deal.cdate`: Created At (datetime)
- `deal.mdate`: Updated At (datetime)
- `deal.isDisabled`: Restricted
