# Close

Sales automation and CRM integration for Close

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-close'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Close API key. In Close go to Settings → Developer → API Keys and create a key.

## Actions

### `create_lead`

**Create Lead.** Creates a new lead (company/account) in Close CRM, optionally with an inline list of contacts, custom fields, and an initial status. Use to add a prospect or account to the CRM. Each call creates a separate lead, so it is not idempotent; repeated calls produce duplicates. Lead name is required. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Lead Name. The name of the lead/company. |
| `url` | string | no |  | URL. |
| `description` | string | no |  | Description. |
| `contacts` | array | no |  | Contacts. Array of contact details for this lead. Each item: { `name`, `title`?, `officePhone`?, `mobilePhone`?, `homePhone`?, `directPhone`?, `faxPhone`?, `otherPhone`?, `officeEmail`?, `homeEmail`?, `directEmail`?, `otherEmail`?, `url`? }. |
| `statusId` | string | no |  | Status. A value the product loads from the provider, such as an id; write the value itself. |
| `customFields` | object | no |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Lead ID
- `name`: Name
- `display_name`: Display Name
- `description`: Description
- `url`: Website (url)
- `status_id`: Status ID
- `status_label`: Status
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].lead_id`: Lead ID
- `contacts[].name`: Name
- `contacts[].display_name`: Display Name
- `contacts[].title`: Title
- `contacts[].emails`: Emails
- `contacts[].emails[].email`: Email (email)
- `contacts[].emails[].type`: Type
- `contacts[].emails[].is_unsubscribed`: Unsubscribed (boolean)
- `contacts[].phones`: Phones
- `contacts[].phones[].phone`: Phone
- `contacts[].phones[].phone_formatted`: Formatted
- `contacts[].phones[].country`: Country
- `contacts[].phones[].type`: Type
- `contacts[].urls`: URLs
- `contacts[].urls[].url`: URL (url)
- `contacts[].urls[].type`: Type
- `contacts[].custom`: Custom Fields (an object whose keys vary)
- `contacts[].integration_links`: Integration Links
- `contacts[].integration_links[].name`: Name
- `contacts[].integration_links[].url`: URL (url)
- `contacts[].organization_id`: Organization ID
- `contacts[].created_by`: Created By (user ID)
- `contacts[].updated_by`: Updated By (user ID)
- `contacts[].date_created`: Created (datetime)
- `contacts[].date_updated`: Updated (datetime)
- `opportunities`: Opportunities
- `tasks`: Tasks
- `addresses`: Addresses
- `custom`: Custom Fields (an object whose keys vary)
- `integration_links`: Integration Links
- `integration_links[].name`: Name
- `integration_links[].url`: URL (url)
- `created_by_name`: Created By
- `updated_by_name`: Updated By
- `organization_id`: Organization ID
- `created_by`: Created By (user ID)
- `updated_by`: Updated By (user ID)
- `date_created`: Created (datetime)
- `date_updated`: Updated (datetime)

### `create_contact`

**Create Contact.** Creates a new contact attached to an existing lead in Close CRM, with optional phones, emails, URL, and custom fields. Use to add a person to a known lead. Requires the target lead ID and a contact name. Not idempotent; each call creates a new contact and repeating produces duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | no |  | Lead. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Name. |
| `title` | string | no |  | Title. |
| `officePhone` | string | no |  | Office Phone. |
| `mobilePhone` | string | no |  | Mobile Phone. |
| `homePhone` | string | no |  | Home Phone. |
| `directPhone` | string | no |  | Direct Phone. |
| `faxPhone` | string | no |  | Fax Phone. |
| `otherPhone` | string | no |  | Other Phone. |
| `officeEmail` | string | no |  | Office Email. |
| `homeEmail` | string | no |  | Home Email. |
| `directEmail` | string | no |  | Direct Email. |
| `otherEmail` | string | no |  | Other Email. |
| `url` | string | no |  | URL. |
| `customFields` | object | no |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Contact ID
- `lead_id`: Lead ID
- `name`: Name
- `display_name`: Display Name
- `title`: Title
- `emails`: Emails
- `emails[].email`: Email (email)
- `emails[].type`: Type
- `emails[].is_unsubscribed`: Unsubscribed (boolean)
- `phones`: Phones
- `phones[].phone`: Phone
- `phones[].phone_formatted`: Formatted
- `phones[].country`: Country
- `phones[].type`: Type
- `urls`: URLs
- `urls[].url`: URL (url)
- `urls[].type`: Type
- `custom`: Custom Fields (an object whose keys vary)
- `integration_links`: Integration Links
- `integration_links[].name`: Name
- `integration_links[].url`: URL (url)
- `organization_id`: Organization ID
- `created_by`: Created By (user ID)
- `updated_by`: Updated By (user ID)
- `date_created`: Created (datetime)
- `date_updated`: Updated (datetime)

### `find_lead`

**Find Lead.** Searches leads in Close CRM and returns all matching records (auto-paginated). The search type selects which field to match on — lead name, a related contact email, or status label — and the match mode controls how the query string is compared. Use to look up leads by a known attribute before creating or updating related records. Read-only and idempotent. Requires a search query value. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_type` | string | yes |  | Search Type. One of `"name"`, `"contact_email"`, `"status"`. |
| `search_query` | string | yes |  | Search Query. |
| `match_type` | string | no | `"contains"` | Match Type. One of `"contains"`, `"exact"`. |

Output fields:

- `found`: Found (boolean)
- `result`: Results
- `result[].id`: Lead ID
- `result[].name`: Name
- `result[].status_label`: Status
- `result[].contacts`: Contacts
- `result[].contacts[].id`: Contact ID
- `result[].contacts[].name`: Name
- `result[].contacts[].emails`: Emails
- `result[].contacts[].emails[].email`: Email (email)
- `result[].contacts[].emails[].type`: Type
- `result[].contacts[].emails[].is_unsubscribed`: Unsubscribed (boolean)
- `result[].contacts[].phones`: Phones
- `result[].contacts[].phones[].phone`: Phone
- `result[].contacts[].phones[].phone_formatted`: Formatted
- `result[].contacts[].phones[].country`: Country
- `result[].contacts[].phones[].type`: Type

### `create_opportunity`

**Create Opportunity.** Creates a new opportunity (deal) on an existing lead in Close CRM, with optional value, value period, confidence, status, contact, and custom fields. Use to log a sales deal against a lead. Requires the lead ID and an opportunity status. Not idempotent; each call creates a separate opportunity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | no |  | Lead. A value the product loads from the provider, such as an id; write the value itself. |
| `status_id` | string | yes |  | Status. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Opportunity Name. A descriptive name for the opportunity. |
| `note` | string | no |  | Notes. Additional details about the opportunity. |
| `confidence` | number | no |  | Confidence %. The probability of winning this opportunity (0-100). |
| `value` | number | no |  | Value (cents). Monetary value in cents of your organization currency, e.g. 340000 for $3,400.00. |
| `value_period` | string | no | `"one_time"` | Value Period. The period for the opportunity value. One of `"one_time"`, `"monthly"`, `"annual"`. |
| `contact_id` | string | no |  | Contact ID. The ID of the contact associated with this opportunity. |
| `user_id` | string | no |  | User. A value the product loads from the provider, such as an id; write the value itself. |
| `custom_fields` | object | no |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Opportunity ID
- `lead_id`: Lead ID
- `lead_name`: Lead Name
- `contact_id`: Contact ID
- `contact_name`: Contact Name
- `user_id`: Owner User ID
- `user_name`: Owner
- `status_id`: Status ID
- `status_label`: Status
- `status_display_name`: Status Display Name
- `status_type`: Status Type
- `pipeline_id`: Pipeline ID
- `pipeline_name`: Pipeline
- `value`: Value (cents) (number)
- `value_currency`: Currency
- `value_formatted`: Value (formatted)
- `value_period`: Value Period
- `expected_value`: Expected Value (number)
- `annualized_value`: Annualized Value (number)
- `annualized_expected_value`: Annualized Expected Value (number)
- `confidence`: Confidence % (number)
- `note`: Note
- `date_won`: Won Date (date)
- `date_lost`: Lost Date (date)
- `attachments`: Attachments
- `custom`: Custom Fields (an object whose keys vary)
- `integration_links`: Integration Links
- `integration_links[].name`: Name
- `integration_links[].url`: URL (url)
- `created_by_name`: Created By
- `updated_by_name`: Updated By
- `organization_id`: Organization ID
- `created_by`: Created By (user ID)
- `updated_by`: Updated By (user ID)
- `date_created`: Created (datetime)
- `date_updated`: Updated (datetime)

### `find_contact`

**Find Contact.** Searches contacts in Close CRM and returns all matching records (auto-paginated). The search type selects which field to match on — contact name, email, phone, or parent lead ID — and the match mode controls comparison. Use to resolve a contact by a known attribute (e.g. find a contact ID before attaching an opportunity). Read-only and idempotent. Requires a search query value. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_type` | string | yes |  | Search Type. One of `"name"`, `"email"`, `"phone"`, `"lead_id"`. |
| `search_query` | string | yes |  | Search Query. |
| `match_type` | string | no | `"contains"` | Match Type. One of `"contains"`, `"exact"`. |

Output fields:

- `found`: Found (boolean)
- `result`: Results
- `result[].id`: Contact ID
- `result[].lead_id`: Lead ID
- `result[].name`: Name
- `result[].title`: Title
- `result[].emails`: Emails
- `result[].emails[].email`: Email (email)
- `result[].emails[].type`: Type
- `result[].emails[].is_unsubscribed`: Unsubscribed (boolean)
- `result[].phones`: Phones
- `result[].phones[].phone`: Phone
- `result[].phones[].phone_formatted`: Formatted
- `result[].phones[].country`: Country
- `result[].phones[].type`: Type

### `create_contact_ai`

**Create Contact.** Creates a Close contact (a person) on an existing lead given its lead id (lead_...), with optional title, email, phone and website. If no lead id is passed, Close creates a new lead named after the contact. Custom fields take cf_ ids from List Custom Fields. Calling it twice creates two contacts, so check with Search Contacts first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | no |  | Lead ID. lead_... the contact belongs to. Leave empty to create a new lead. |
| `name` | string | yes |  | Name. |
| `title` | string | no |  | Title. |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. |
| `url` | string | no |  | Website. |
| `customFields` | JSON | no |  | Custom Fields. Object of cf_... id to value. |

Output fields:

- `id`: Contact ID
- `leadId`: Lead ID
- `name`: Name
- `title`: Title
- `primaryEmail`: Primary Email (email)
- `primaryPhone`: Primary Phone
- `emails`: Emails
- `emails[].email`: Email (email)
- `emails[].type`: Type
- `phones`: Phones
- `phones[].phone`: Phone
- `phones[].phoneFormatted`: Formatted
- `phones[].type`: Type
- `urls`: URLs
- `urls[].url`: URL (url)
- `urls[].type`: Type
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `create_lead_ai`

**Create Lead.** Creates a new Close lead (a company or account) and returns it with its lead_ id. Optionally adds one contact person with email and phone in the same call. Status uses a lead status id from List Lead Statuses; omit it for the default status. Custom fields take cf_ ids from List Custom Fields. Calling it twice creates two leads, so search first with Search Leads. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Lead Name. Company or lead name. |
| `description` | string | no |  | Description. |
| `url` | string | no |  | Website. |
| `statusId` | string | no |  | Lead Status ID. stat_... from List Lead Statuses. |
| `contactName` | string | no |  | Contact Name. |
| `contactTitle` | string | no |  | Contact Title. |
| `contactEmail` | string | no |  | Contact Email. |
| `contactPhone` | string | no |  | Contact Phone. |
| `customFields` | JSON | no |  | Custom Fields. Object of cf_... id to value. |

Output fields:

- `id`: Lead ID
- `name`: Name
- `description`: Description
- `url`: Website (url)
- `statusId`: Status ID
- `statusLabel`: Status
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].leadId`: Lead ID
- `contacts[].name`: Name
- `contacts[].title`: Title
- `contacts[].primaryEmail`: Primary Email (email)
- `contacts[].primaryPhone`: Primary Phone
- `contacts[].emails`: Emails
- `contacts[].emails[].email`: Email (email)
- `contacts[].emails[].type`: Type
- `contacts[].phones`: Phones
- `contacts[].phones[].phone`: Phone
- `contacts[].phones[].phoneFormatted`: Formatted
- `contacts[].phones[].type`: Type
- `contacts[].urls`: URLs
- `contacts[].urls[].url`: URL (url)
- `contacts[].urls[].type`: Type
- `contacts[].custom`: Custom Fields (an object whose keys vary)
- `contacts[].dateCreated`: Created (datetime)
- `contacts[].dateUpdated`: Updated (datetime)
- `opportunityIds`: Opportunity IDs
- `addresses`: Addresses
- `custom`: Custom Fields (an object whose keys vary)
- `createdBy`: Created By (user ID)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)
- `appUrl`: Open in Close (url)

### `create_note`

**Create Note.** Adds a plain-text note activity to one Close lead (leadId, lead_...). Optional contactId (cont_...) ties it to a contact on that lead; optional activityAt (ISO 8601) backdates it. Creates a new note on every call. Returns the note activity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. |
| `note` | string | yes |  | Note. |
| `contactId` | string | no |  | Contact ID. |
| `activityAt` | ISO date-time string | no |  | Activity At. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `create_opportunity_ai`

**Create Opportunity.** Creates a Close opportunity (deal) on an existing lead (lead_...). Value is a whole number of cents, e.g. 340000 for 3,400.00. Status ID (stat_...) comes from List Pipelines; when omitted Close uses the first active status. Each call creates a new opportunity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. Lead to attach the opportunity to (lead_...). |
| `statusId` | string | no |  | Status ID. Opportunity status ID (stat_...). Use List Pipelines to find IDs. |
| `contactId` | string | no |  | Contact ID. Contact on the lead (cont_...). |
| `userId` | string | no |  | Owner User ID. User who owns the opportunity (user_...). |
| `valueCents` | number | no |  | Value (cents). Whole number of cents, e.g. 340000 for 3,400.00. |
| `valuePeriod` | string | no |  | Value Period. one_time, monthly or annual. |
| `confidence` | number | no |  | Confidence %. 0 to 100. |
| `note` | string | no |  | Note. |
| `expectedCloseDate` | string | no |  | Close Date. Expected (or won) close date, e.g. 2026-11-30. |
| `customFields` | JSON | no |  | Custom Fields. Object of custom field ID (cf_...) to value. |

Output fields:

- `id`: Opportunity ID
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `userId`: Owner User ID
- `userName`: Owner
- `statusId`: Status ID
- `statusLabel`: Status
- `statusType`: Status Type
- `pipelineId`: Pipeline ID
- `pipelineName`: Pipeline
- `valueCents`: Value (cents) (number)
- `valueCurrency`: Currency
- `valueFormatted`: Value (formatted)
- `valuePeriod`: Value Period
- `confidence`: Confidence % (number)
- `note`: Note
- `dateWon`: Close Date (date)
- `dateLost`: Lost Date (date)
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `create_task`

**Create Task.** Creates a Close to-do task on a lead (lead_...). Assignee (user_...) defaults to the API key user. Due date is a date (YYYY-MM-DD) or an ISO 8601 date-time; omit it for a task due today. Each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. lead_... |
| `text` | string | yes |  | Text. |
| `assignedTo` | string | no |  | Assigned To (user ID). user_... |
| `date` | string | no |  | Due. YYYY-MM-DD or ISO 8601 date-time. |
| `isComplete` | boolean | no |  | Complete. |

Output fields:

- `id`: Task ID
- `type`: Task Type
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `assignedTo`: Assigned To (user ID)
- `assignedToName`: Assigned To
- `text`: Text
- `date`: Due (datetime)
- `isComplete`: Complete (boolean)
- `isDateless`: No Due Date (boolean)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `delete_activity`

**Delete Activity.** Permanently deletes one Close activity by activityId (acti_...) and its type: note, call, email, sms or meeting. It cannot be undone and does not unsend an email or SMS that already went out. Repeating it on a deleted activity returns not found. Returns deleted true and the ID. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `activityType` | string | yes |  | Activity Type. One of `"note"`, `"call"`, `"email"`, `"sms"`, `"meeting"`. |
| `activityId` | string | yes |  | Activity ID. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `delete_contact`

**Delete Contact.** Permanently deletes one Close contact by contact id (cont_...). The lead and its other contacts stay. This cannot be undone. Repeating it on an already-deleted contact returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. cont_... |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `delete_lead`

**Delete Lead.** Permanently deletes a Close lead by lead id (lead_...), together with all its contacts, opportunities, tasks and activities. This cannot be undone. Repeating it on an already-deleted lead returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. lead_... |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `delete_opportunity`

**Delete Opportunity.** Permanently deletes a Close opportunity by ID (oppo_...). This cannot be undone. Repeating it on a deleted opportunity returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity ID. oppo_... |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `delete_task`

**Delete Task.** Permanently deletes a Close task by ID (task_...). This cannot be undone. Repeating it on a deleted task returns not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. task_... |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: ID

### `get_activity`

**Get Activity.** Gets one Close activity by activityId (acti_...) and its type: note, call, email, sms or meeting (the type field from List Activities, lowercased). Throws if the ID does not exist for that type. Returns the activity. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `activityType` | string | yes |  | Activity Type. One of `"note"`, `"call"`, `"email"`, `"sms"`, `"meeting"`. |
| `activityId` | string | yes |  | Activity ID. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `get_contact`

**Get Contact.** Returns one Close contact by contact id (cont_...): name, title, lead id, all emails, phones and URLs, primary email and phone, and custom fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. cont_... |

Output fields:

- `id`: Contact ID
- `leadId`: Lead ID
- `name`: Name
- `title`: Title
- `primaryEmail`: Primary Email (email)
- `primaryPhone`: Primary Phone
- `emails`: Emails
- `emails[].email`: Email (email)
- `emails[].type`: Type
- `phones`: Phones
- `phones[].phone`: Phone
- `phones[].phoneFormatted`: Formatted
- `phones[].type`: Type
- `urls`: URLs
- `urls[].url`: URL (url)
- `urls[].type`: Type
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `get_current_user`

**Get Current User.** Returns the Close user that owns the connection API key: id (user_...), email, first/last name, organization IDs and the connected email accounts (emailacct_... IDs with their sender emails, needed by Subscribe Contact to Sequence). Never returns API keys or tokens. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `name`: Name
- `organizationIds`: Organization IDs
- `dateCreated`: Created (datetime)
- `emailAccounts`: Email Accounts
- `emailAccounts[].id`: Email Account ID
- `emailAccounts[].type`: Type
- `emailAccounts[].emails`: Sender Emails

### `get_lead`

**Get Lead.** Returns one Close lead by lead id (lead_...): name, status, website, description, its contacts with emails and phones, opportunity ids, addresses, custom fields and an app link. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. lead_... |

Output fields:

- `id`: Lead ID
- `name`: Name
- `description`: Description
- `url`: Website (url)
- `statusId`: Status ID
- `statusLabel`: Status
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].leadId`: Lead ID
- `contacts[].name`: Name
- `contacts[].title`: Title
- `contacts[].primaryEmail`: Primary Email (email)
- `contacts[].primaryPhone`: Primary Phone
- `contacts[].emails`: Emails
- `contacts[].emails[].email`: Email (email)
- `contacts[].emails[].type`: Type
- `contacts[].phones`: Phones
- `contacts[].phones[].phone`: Phone
- `contacts[].phones[].phoneFormatted`: Formatted
- `contacts[].phones[].type`: Type
- `contacts[].urls`: URLs
- `contacts[].urls[].url`: URL (url)
- `contacts[].urls[].type`: Type
- `contacts[].custom`: Custom Fields (an object whose keys vary)
- `contacts[].dateCreated`: Created (datetime)
- `contacts[].dateUpdated`: Updated (datetime)
- `opportunityIds`: Opportunity IDs
- `addresses`: Addresses
- `custom`: Custom Fields (an object whose keys vary)
- `createdBy`: Created By (user ID)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)
- `appUrl`: Open in Close (url)

### `get_opportunity`

**Get Opportunity.** Returns one Close opportunity by ID (oppo_...), including lead, status, owner, value in cents, confidence and close date. Use List Opportunities to find IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity ID. oppo_... |

Output fields:

- `id`: Opportunity ID
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `userId`: Owner User ID
- `userName`: Owner
- `statusId`: Status ID
- `statusLabel`: Status
- `statusType`: Status Type
- `pipelineId`: Pipeline ID
- `pipelineName`: Pipeline
- `valueCents`: Value (cents) (number)
- `valueCurrency`: Currency
- `valueFormatted`: Value (formatted)
- `valuePeriod`: Value Period
- `confidence`: Confidence % (number)
- `note`: Note
- `dateWon`: Close Date (date)
- `dateLost`: Lost Date (date)
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `get_task`

**Get Task.** Returns one Close task by ID (task_...), including lead, assignee, text, due date and completion state. Use List Tasks to find IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. task_... |

Output fields:

- `id`: Task ID
- `type`: Task Type
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `assignedTo`: Assigned To (user ID)
- `assignedToName`: Assigned To
- `text`: Text
- `date`: Due (datetime)
- `isComplete`: Complete (boolean)
- `isDateless`: No Due Date (boolean)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `list_activities`

**List Activities.** Lists Close activities newest first, one page at a time. Filter by leadId (lead_...); type (note, call, email, sms, meeting), contactId and userId only work together with leadId. createdAfter/createdBefore (ISO 8601) filter by creation time. limit 1-100 (default 25); pass nextSkip from the result as skip for the next page. Returns items, count, hasMore, nextSkip. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | no |  | Lead ID. |
| `type` | string | no |  | Activity Type. One of `"note"`, `"call"`, `"email"`, `"sms"`, `"meeting"`. |
| `contactId` | string | no |  | Contact ID. |
| `userId` | string | no |  | User ID. |
| `createdAfter` | ISO date-time string | no |  | Created After. |
| `createdBefore` | ISO date-time string | no |  | Created Before. |
| `limit` | number | no | `25` | Limit. |
| `skip` | number | no |  | Skip. |

Output fields:

- `items`: Activities
- `items[].id`: Activity ID
- `items[].type`: Activity Type
- `items[].leadId`: Lead ID
- `items[].contactId`: Contact ID
- `items[].userId`: User ID
- `items[].userName`: User
- `items[].direction`: Direction
- `items[].status`: Status
- `items[].subject`: Subject / Title
- `items[].text`: Text
- `items[].durationSeconds`: Duration (s) (number)
- `items[].phone`: Phone
- `items[].activityAt`: Activity At (datetime)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_custom_activity_types`

**List Custom Activity Types.** Lists every custom activity type in the Close organization with id (actitype_...), name, description, whether it is archived or API-only, and its custom fields (id cf_..., name, type, required, choices). Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Custom Activity Types
- `items[].id`: Type ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].apiCreateOnly`: API Only (boolean)
- `items[].isArchived`: Archived (boolean)
- `items[].fields`: Fields
- `items[].fields[].id`: Field ID
- `items[].fields[].name`: Name
- `items[].fields[].type`: Type
- `items[].fields[].description`: Description
- `items[].fields[].acceptsMultipleValues`: Multiple Values (boolean)
- `items[].fields[].choices`: Choices
- `items[].fields[].required`: Required (boolean)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_custom_fields`

**List Custom Fields.** Lists the custom fields defined for one Close object type (lead, contact, opportunity, activity, or shared fields used across types). Returns id (cf_...), name, type, description, whether it accepts multiple values and its choices. Pass the ids as keys in Custom Fields on create/update actions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectType` | string | yes | `"lead"` | Object Type. One of `"lead"`, `"contact"`, `"opportunity"`, `"activity"`, `"shared"`. |

Output fields:

- `items`: Custom Fields
- `items[].id`: Field ID
- `items[].name`: Name
- `items[].type`: Type
- `items[].description`: Description
- `items[].acceptsMultipleValues`: Multiple Values (boolean)
- `items[].choices`: Choices
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_lead_statuses`

**List Lead Statuses.** Lists every lead status in the Close organization with id (stat_...) and label. Use the id as the status when creating or updating a lead. Returns all statuses in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Statuses
- `items[].id`: Status ID
- `items[].label`: Label
- `items[].type`: Type
- `items[].pipelineId`: Pipeline ID
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_opportunities`

**List Opportunities.** Lists Close opportunities one page at a time, newest first. Filter by lead (lead_...), owner (user_...), status (stat_...), status type (active, won or lost) and close date range (YYYY-MM-DD). Values are in cents. When hasMore is true, call again with skip set to nextSkip. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | no |  | Lead ID. |
| `userId` | string | no |  | Owner User ID. |
| `statusId` | string | no |  | Status ID. |
| `statusType` | string | no |  | Status Type. active, won or lost. |
| `closeDateFrom` | string | no |  | Close Date From. YYYY-MM-DD, inclusive. |
| `closeDateTo` | string | no |  | Close Date To. YYYY-MM-DD, inclusive. |
| `limit` | number | no |  | Limit. 1 to 100, default 100. |
| `skip` | number | no |  | Skip. nextSkip from the previous page. |

Output fields:

- `items`: Opportunities
- `items[].id`: Opportunity ID
- `items[].leadId`: Lead ID
- `items[].leadName`: Lead Name
- `items[].contactId`: Contact ID
- `items[].userId`: Owner User ID
- `items[].userName`: Owner
- `items[].statusId`: Status ID
- `items[].statusLabel`: Status
- `items[].statusType`: Status Type
- `items[].pipelineId`: Pipeline ID
- `items[].pipelineName`: Pipeline
- `items[].valueCents`: Value (cents) (number)
- `items[].valueCurrency`: Currency
- `items[].valueFormatted`: Value (formatted)
- `items[].valuePeriod`: Value Period
- `items[].confidence`: Confidence % (number)
- `items[].note`: Note
- `items[].dateWon`: Close Date (date)
- `items[].dateLost`: Lost Date (date)
- `items[].custom`: Custom Fields (an object whose keys vary)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_pipelines`

**List Pipelines.** Lists every opportunity pipeline in the Close organization with id (pipe_...), name and its ordered opportunity statuses (id stat_..., label, type active/won/lost). Use a status id when creating or updating an opportunity. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Pipelines
- `items[].id`: Pipeline ID
- `items[].name`: Name
- `items[].statuses`: Statuses
- `items[].statuses[].id`: Status ID
- `items[].statuses[].label`: Label
- `items[].statuses[].type`: Type
- `items[].statuses[].pipelineId`: Pipeline ID
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_sequence_subscriptions`

**List Sequence Subscriptions.** Lists Close sequence subscriptions filtered by at least one of sequence id (seq_...), contact id (cont_...) or lead id (lead_...). Returns subscription id (sub_...), sequence, contact, lead, sender and status (active, paused, finished, ...). Use the id with Pause Sequence Subscription. Paged with limit (1-100) and skip (use nextSkip). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sequenceId` | string | no |  | Sequence ID. |
| `contactId` | string | no |  | Contact ID. |
| `leadId` | string | no |  | Lead ID. |
| `limit` | number | no |  | Limit. 1-100, default 100. |
| `skip` | number | no |  | Skip. Use nextSkip from the previous call. |

Output fields:

- `items`: Subscriptions
- `items[].id`: Subscription ID
- `items[].sequenceId`: Sequence ID
- `items[].contactId`: Contact ID
- `items[].leadId`: Lead ID
- `items[].contactEmail`: Contact Email (email)
- `items[].senderAccountId`: Sender Account ID
- `items[].senderName`: Sender Name
- `items[].senderEmail`: Sender Email (email)
- `items[].status`: Status
- `items[].statusReason`: Status Reason
- `items[].callsAssignedTo`: Calls Assigned To (user IDs)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_sequences`

**List Sequences.** Lists Close sequences (workflows) with id (seq_...), name, status (active/paused), timezone and their steps (type email/call, delay in seconds, email template id). Use the id with Subscribe Contact to Sequence. Paged with limit (1-100) and skip (use nextSkip). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. 1-100, default 100. |
| `skip` | number | no |  | Skip. Use nextSkip from the previous call. |

Output fields:

- `items`: Sequences
- `items[].id`: Sequence ID
- `items[].name`: Name
- `items[].status`: Status
- `items[].timezone`: Timezone
- `items[].stepCount`: Steps (number)
- `items[].steps`: Step Details
- `items[].steps[].id`: Step ID
- `items[].steps[].stepType`: Type
- `items[].steps[].delaySeconds`: Delay (s) (number)
- `items[].steps[].emailTemplateId`: Email Template ID
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_smart_views`

**List Smart Views.** Lists Close Smart Views (saved searches) of one type, lead by default (also contact, opportunity, call, email, sms, meeting, note, whatsapp_message, custom_activity, form_submission). Returns id (save_...), name, type, description, whether it is shared and the owner user id. Paged with limit (1-100) and skip (use nextSkip). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no | `"lead"` | Type. One of `"lead"`, `"contact"`, `"opportunity"`, `"call"`, `"email"`, `"sms"`, `"meeting"`, `"note"`, `"whatsapp_message"`, `"custom_activity"`, `"form_submission"`. |
| `limit` | number | no |  | Limit. 1-100, default 100. |
| `skip` | number | no |  | Skip. Use nextSkip from the previous call. |

Output fields:

- `items`: Smart Views
- `items[].id`: Smart View ID
- `items[].name`: Name
- `items[].type`: Type
- `items[].description`: Description
- `items[].isShared`: Shared (boolean)
- `items[].userId`: Owner User ID
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_tasks`

**List Tasks.** Lists Close lead tasks one page at a time (set includeNotifications to true to also get inbox items such as opportunity_due or missed_call), ordered by due date. Filter by lead (lead_...), assignee (user_...), completion, due date range (ISO 8601) or view (inbox = due now, future = due later, archive = completed). When hasMore is true, call again with skip set to nextSkip. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | no |  | Lead ID. |
| `assignedTo` | string | no |  | Assigned To (user ID). |
| `isComplete` | string | no |  | Complete. true or false; leave empty for both. |
| `dueFrom` | string | no |  | Due From. ISO 8601 date or date-time, inclusive. |
| `dueTo` | string | no |  | Due To. ISO 8601 date or date-time, inclusive. |
| `includeNotifications` | boolean | no | `false` | Include Inbox Notifications. Also return inbox items like opportunity_due or missed_call. |
| `view` | string | no |  | View. inbox, future or archive. |
| `limit` | number | no |  | Limit. 1 to 100, default 100. |
| `skip` | number | no |  | Skip. nextSkip from the previous page. |

Output fields:

- `items`: Tasks
- `items[].id`: Task ID
- `items[].type`: Task Type
- `items[].leadId`: Lead ID
- `items[].leadName`: Lead Name
- `items[].contactId`: Contact ID
- `items[].assignedTo`: Assigned To (user ID)
- `items[].assignedToName`: Assigned To
- `items[].text`: Text
- `items[].date`: Due (datetime)
- `items[].isComplete`: Complete (boolean)
- `items[].isDateless`: No Due Date (boolean)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `list_users`

**List Users.** Lists the users (sales reps) in the Close organization with id (user_...), email, name and organization IDs. Use the ids to assign tasks or opportunities. Paged with limit (1-100) and skip (use nextSkip). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. 1-100, default 100. |
| `skip` | number | no |  | Skip. Use nextSkip from the previous call. |

Output fields:

- `items`: Users
- `items[].id`: User ID
- `items[].email`: Email (email)
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].name`: Name
- `items[].organizationIds`: Organization IDs
- `items[].dateCreated`: Created (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextSkip`: Next Skip (number)

### `log_call`

**Log Call.** Logs a phone call that already happened outside Close as a completed call activity on one lead (leadId, lead_...). It does not place a call. Optional: contactId (cont_...), direction (outbound or inbound), durationSeconds (whole seconds), phone (E.164, e.g. +16505551234), note, activityAt (ISO 8601). Creates a new call activity on every call. Returns the call activity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. |
| `contactId` | string | no |  | Contact ID. |
| `direction` | string | no |  | Direction. One of `"outbound"`, `"inbound"`. |
| `durationSeconds` | number | no |  | Duration (seconds). |
| `phone` | string | no |  | Phone. |
| `note` | string | no |  | Note. |
| `activityAt` | ISO date-time string | no |  | Activity At. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `log_email`

**Log Email.** Records an email that already happened as an email activity on one Close lead (leadId, lead_...). It never sends an email. direction: sent (the user emailed the lead, status sent) or received (the lead emailed the user, status inbox; sender is then required). Pass subject and bodyText; optional to (list of addresses), sender ("Name <a@b.com>"), contactId (cont_...), activityAt (ISO 8601). Creates a new activity on every call. Returns the email activity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. |
| `direction` | string | yes |  | Direction. One of `"sent"`, `"received"`. |
| `subject` | string | yes |  | Subject. |
| `bodyText` | string | yes |  | Body. |
| `to` | array | no |  | To. |
| `sender` | string | no |  | Sender. |
| `contactId` | string | no |  | Contact ID. |
| `activityAt` | ISO date-time string | no |  | Activity At. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `merge_leads`

**Merge Leads.** Merges a duplicate Close lead (source, lead_...) into another lead (destination, lead_...). Contacts, opportunities, tasks and activities move to the destination and the source lead is deleted; this cannot be undone. Returns the destination lead after the merge. Repeating it fails because the source no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sourceLeadId` | string | yes |  | Source Lead ID. lead_... to merge away (it is deleted). |
| `destinationLeadId` | string | yes |  | Destination Lead ID. lead_... that is kept. |

Output fields:

- `mergedSourceId`: Merged Source Lead ID
- `id`: Lead ID
- `name`: Name
- `description`: Description
- `url`: Website (url)
- `statusId`: Status ID
- `statusLabel`: Status
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].leadId`: Lead ID
- `contacts[].name`: Name
- `contacts[].title`: Title
- `contacts[].primaryEmail`: Primary Email (email)
- `contacts[].primaryPhone`: Primary Phone
- `contacts[].emails`: Emails
- `contacts[].emails[].email`: Email (email)
- `contacts[].emails[].type`: Type
- `contacts[].phones`: Phones
- `contacts[].phones[].phone`: Phone
- `contacts[].phones[].phoneFormatted`: Formatted
- `contacts[].phones[].type`: Type
- `contacts[].urls`: URLs
- `contacts[].urls[].url`: URL (url)
- `contacts[].urls[].type`: Type
- `contacts[].custom`: Custom Fields (an object whose keys vary)
- `contacts[].dateCreated`: Created (datetime)
- `contacts[].dateUpdated`: Updated (datetime)
- `opportunityIds`: Opportunity IDs
- `addresses`: Addresses
- `custom`: Custom Fields (an object whose keys vary)
- `createdBy`: Created By (user ID)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)
- `appUrl`: Open in Close (url)

### `pause_sequence_subscription`

**Pause Sequence Subscription.** Pauses one Close sequence subscription (sub_..., from List Sequence Subscriptions or Subscribe Contact to Sequence) so no further sequence steps run for that contact. Works on every Close plan. Returns the updated subscription with status paused. Pausing an already paused subscription leaves it paused. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriptionId` | string | yes |  | Subscription ID. |

Output fields:

- `id`: Subscription ID
- `sequenceId`: Sequence ID
- `contactId`: Contact ID
- `leadId`: Lead ID
- `contactEmail`: Contact Email (email)
- `senderAccountId`: Sender Account ID
- `senderName`: Sender Name
- `senderEmail`: Sender Email (email)
- `status`: Status
- `statusReason`: Status Reason
- `callsAssignedTo`: Calls Assigned To (user IDs)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `search_contacts`

**Search Contacts.** Searches Close contacts (people), newest first. Text matches all words (or the exact phrase) across contact names, titles, emails, phones and other text fields. Optionally limit to one lead by lead id (lead_...). Returns up to Limit contacts (max 100); pass nextCursor back as Cursor within 30 seconds for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | no |  | Text. Words to find, e.g. a name or email. |
| `exactPhrase` | boolean | no | `false` | Exact Phrase. Match the words in order next to each other. |
| `leadId` | string | no |  | Lead ID. Only contacts of this lead_... |
| `limit` | number | no |  | Limit. 1 to 100, default 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Contacts
- `items[].id`: Contact ID
- `items[].leadId`: Lead ID
- `items[].name`: Name
- `items[].title`: Title
- `items[].primaryEmail`: Primary Email (email)
- `items[].primaryPhone`: Primary Phone
- `items[].emails`: Emails
- `items[].emails[].email`: Email (email)
- `items[].emails[].type`: Type
- `items[].phones`: Phones
- `items[].phones[].phone`: Phone
- `items[].phones[].phoneFormatted`: Formatted
- `items[].phones[].type`: Type
- `items[].urls`: URLs
- `items[].urls[].url`: URL (url)
- `items[].urls[].type`: Type
- `items[].custom`: Custom Fields (an object whose keys vary)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `search_leads`

**Search Leads.** Searches Close leads, newest first. Text matches all words (or the exact phrase) across lead names, contacts, emails, phones and other text fields. Optionally filter by a stat_ lead status id from List Lead Statuses. Returns up to Limit leads (max 100) with contacts; pass nextCursor back as Cursor within 30 seconds for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | string | no |  | Text. Words to find, e.g. company name or email. |
| `exactPhrase` | boolean | no | `false` | Exact Phrase. Match the words in order next to each other. |
| `statusId` | string | no |  | Lead Status ID. stat_... from List Lead Statuses. |
| `limit` | number | no |  | Limit. 1 to 100, default 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Leads
- `items[].id`: Lead ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].url`: Website (url)
- `items[].statusId`: Status ID
- `items[].statusLabel`: Status
- `items[].contacts`: Contacts
- `items[].contacts[].id`: Contact ID
- `items[].contacts[].leadId`: Lead ID
- `items[].contacts[].name`: Name
- `items[].contacts[].title`: Title
- `items[].contacts[].primaryEmail`: Primary Email (email)
- `items[].contacts[].primaryPhone`: Primary Phone
- `items[].contacts[].emails`: Emails
- `items[].contacts[].emails[].email`: Email (email)
- `items[].contacts[].emails[].type`: Type
- `items[].contacts[].phones`: Phones
- `items[].contacts[].phones[].phone`: Phone
- `items[].contacts[].phones[].phoneFormatted`: Formatted
- `items[].contacts[].phones[].type`: Type
- `items[].contacts[].urls`: URLs
- `items[].contacts[].urls[].url`: URL (url)
- `items[].contacts[].urls[].type`: Type
- `items[].contacts[].custom`: Custom Fields (an object whose keys vary)
- `items[].contacts[].dateCreated`: Created (datetime)
- `items[].contacts[].dateUpdated`: Updated (datetime)
- `items[].opportunityIds`: Opportunity IDs
- `items[].addresses`: Addresses
- `items[].custom`: Custom Fields (an object whose keys vary)
- `items[].createdBy`: Created By (user ID)
- `items[].dateCreated`: Created (datetime)
- `items[].dateUpdated`: Updated (datetime)
- `items[].appUrl`: Open in Close (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `send_sms`

**Send SMS.** Sends a real SMS right away (Close status outbox) from one of your Close phone numbers to a lead or contact, and records it on lead leadId (lead_...). The message reaches the recipient and costs Close SMS credit; it cannot be recalled. localPhone must be an internal Close number in E.164 (e.g. +16505551234); remotePhone is the recipient in E.164; text is the message. Optional contactId (cont_...). Each call sends another SMS. Returns the SMS activity (status outbox until delivered). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. |
| `localPhone` | string | yes |  | From (Close number). |
| `remotePhone` | string | yes |  | To (phone). |
| `text` | string | yes |  | Message. |
| `contactId` | string | no |  | Contact ID. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `subscribe_contact_to_sequence`

**Subscribe Contact to Sequence.** Subscribes one Close contact (cont_...) to a sequence (seq_..., from List Sequences) so the sequence starts emailing/calling them. Needs the contact email to send to and a sender: email account id (emailacct_...), sender name and sender email, all available from Get Current User. Optional calls assigned to user ids. Returns the new subscription (sub_...). Calling it twice creates a second enrollment or fails, so it is not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sequenceId` | string | yes |  | Sequence ID. |
| `contactId` | string | yes |  | Contact ID. |
| `contactEmail` | string | yes |  | Contact Email. |
| `senderAccountId` | string | yes |  | Sender Email Account ID. emailacct_... from Get Current User. |
| `senderName` | string | yes |  | Sender Name. |
| `senderEmail` | string | yes |  | Sender Email. |
| `callsAssignedTo` | array | no |  | Calls Assigned To (user IDs). |

Output fields:

- `id`: Subscription ID
- `sequenceId`: Sequence ID
- `contactId`: Contact ID
- `leadId`: Lead ID
- `contactEmail`: Contact Email (email)
- `senderAccountId`: Sender Account ID
- `senderName`: Sender Name
- `senderEmail`: Sender Email (email)
- `status`: Status
- `statusReason`: Status Reason
- `callsAssignedTo`: Calls Assigned To (user IDs)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `update_contact`

**Update Contact.** Updates an existing Close contact by contact id (cont_...). Only the fields you pass change; an empty Title clears it. Passing an email, phone or website replaces all of that kind on the contact with the single value given. Custom fields take cf_ ids from List Custom Fields; a null value clears that field. Returns the updated contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. cont_... |
| `name` | string | no |  | Name. |
| `title` | string | no |  | Title. Pass an empty string to clear it. |
| `email` | string | no |  | Email. Replaces all emails on the contact. |
| `phone` | string | no |  | Phone. Replaces all phones on the contact. |
| `url` | string | no |  | Website. Replaces all URLs on the contact. |
| `customFields` | JSON | no |  | Custom Fields. Object of cf_... id to value; null clears a field. |

Output fields:

- `id`: Contact ID
- `leadId`: Lead ID
- `name`: Name
- `title`: Title
- `primaryEmail`: Primary Email (email)
- `primaryPhone`: Primary Phone
- `emails`: Emails
- `emails[].email`: Email (email)
- `emails[].type`: Type
- `phones`: Phones
- `phones[].phone`: Phone
- `phones[].phoneFormatted`: Formatted
- `phones[].type`: Type
- `urls`: URLs
- `urls[].url`: URL (url)
- `urls[].type`: Type
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `update_lead`

**Update Lead.** Updates fields on an existing Close lead by lead id (lead_...). Only the fields you pass change; others are left as they are. An empty string clears Description or Website. Status takes a stat_ id from List Lead Statuses. Custom fields take cf_ ids from List Custom Fields; a null value clears that field. Contacts are not changed here; use Update Contact. Returns the updated lead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. lead_... |
| `name` | string | no |  | Lead Name. |
| `description` | string | no |  | Description. Pass an empty string to clear it. |
| `url` | string | no |  | Website. Pass an empty string to clear it. |
| `statusId` | string | no |  | Lead Status ID. stat_... from List Lead Statuses. |
| `customFields` | JSON | no |  | Custom Fields. Object of cf_... id to value; null clears a field. |

Output fields:

- `id`: Lead ID
- `name`: Name
- `description`: Description
- `url`: Website (url)
- `statusId`: Status ID
- `statusLabel`: Status
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].leadId`: Lead ID
- `contacts[].name`: Name
- `contacts[].title`: Title
- `contacts[].primaryEmail`: Primary Email (email)
- `contacts[].primaryPhone`: Primary Phone
- `contacts[].emails`: Emails
- `contacts[].emails[].email`: Email (email)
- `contacts[].emails[].type`: Type
- `contacts[].phones`: Phones
- `contacts[].phones[].phone`: Phone
- `contacts[].phones[].phoneFormatted`: Formatted
- `contacts[].phones[].type`: Type
- `contacts[].urls`: URLs
- `contacts[].urls[].url`: URL (url)
- `contacts[].urls[].type`: Type
- `contacts[].custom`: Custom Fields (an object whose keys vary)
- `contacts[].dateCreated`: Created (datetime)
- `contacts[].dateUpdated`: Updated (datetime)
- `opportunityIds`: Opportunity IDs
- `addresses`: Addresses
- `custom`: Custom Fields (an object whose keys vary)
- `createdBy`: Created By (user ID)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)
- `appUrl`: Open in Close (url)

### `update_note`

**Update Note.** Replaces the text of one existing Close note activity by noteId (acti_..., from Create Note or List Activities with type Note). Only notes can be edited with this tool. Returns the updated note activity. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `noteId` | string | yes |  | Note ID. |
| `note` | string | yes |  | Note. |

Output fields:

- `id`: Activity ID
- `type`: Activity Type
- `leadId`: Lead ID
- `contactId`: Contact ID
- `userId`: User ID
- `userName`: User
- `direction`: Direction
- `status`: Status
- `subject`: Subject / Title
- `text`: Text
- `durationSeconds`: Duration (s) (number)
- `phone`: Phone
- `activityAt`: Activity At (datetime)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `update_opportunity`

**Update Opportunity.** Updates a Close opportunity (oppo_...). Only the fields you pass change; an empty Note clears it. Value is a whole number of cents. Set Status ID to a won or lost status (from List Pipelines) to close the deal. Repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity ID. oppo_... |
| `statusId` | string | no |  | Status ID. Opportunity status ID (stat_...). Use List Pipelines to find IDs. |
| `contactId` | string | no |  | Contact ID. Contact on the lead (cont_...). |
| `userId` | string | no |  | Owner User ID. User who owns the opportunity (user_...). |
| `valueCents` | number | no |  | Value (cents). Whole number of cents, e.g. 340000 for 3,400.00. |
| `valuePeriod` | string | no |  | Value Period. one_time, monthly or annual. |
| `confidence` | number | no |  | Confidence %. 0 to 100. |
| `note` | string | no |  | Note. Pass an empty string to clear it. |
| `expectedCloseDate` | string | no |  | Close Date. Expected (or won) close date, e.g. 2026-11-30. |
| `customFields` | JSON | no |  | Custom Fields. Object of custom field ID (cf_...) to value. |

Output fields:

- `id`: Opportunity ID
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `userId`: Owner User ID
- `userName`: Owner
- `statusId`: Status ID
- `statusLabel`: Status
- `statusType`: Status Type
- `pipelineId`: Pipeline ID
- `pipelineName`: Pipeline
- `valueCents`: Value (cents) (number)
- `valueCurrency`: Currency
- `valueFormatted`: Value (formatted)
- `valuePeriod`: Value Period
- `confidence`: Confidence % (number)
- `note`: Note
- `dateWon`: Close Date (date)
- `dateLost`: Lost Date (date)
- `custom`: Custom Fields (an object whose keys vary)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

### `update_task`

**Update Task.** Updates a Close task (task_...). Only the fields you pass change: text, assignee (user_...), due date (YYYY-MM-DD or ISO 8601 date-time) and complete (true or false). Use complete=true to mark it done. Repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. task_... |
| `text` | string | no |  | Text. |
| `assignedTo` | string | no |  | Assigned To (user ID). user_... |
| `date` | string | no |  | Due. YYYY-MM-DD or ISO 8601 date-time. |
| `isComplete` | string | no |  | Complete. true or false; leave empty to keep. |

Output fields:

- `id`: Task ID
- `type`: Task Type
- `leadId`: Lead ID
- `leadName`: Lead Name
- `contactId`: Contact ID
- `assignedTo`: Assigned To (user ID)
- `assignedToName`: Assigned To
- `text`: Text
- `date`: Due (datetime)
- `isComplete`: Complete (boolean)
- `isDateless`: No Due Date (boolean)
- `dateCreated`: Created (datetime)
- `dateUpdated`: Updated (datetime)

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
