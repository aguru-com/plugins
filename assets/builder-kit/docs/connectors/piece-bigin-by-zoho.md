# Bigin by Zoho CRM

Bigin by Zoho CRM is a lightweight CRM designed for small businesses to manage contacts, companies, deals (pipeline records), tasks, calls, and events.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-bigin-by-zoho'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | yes | `"https://accounts.zoho.com"` | Your Data Center Region. Select your Zoho data center region for your account. One of `"https://accounts.zoho.com"`, `"https://accounts.zoho.com"`, `"https://accounts.zoho.com"`, `"https://accounts.zoho.com"`, `"https://accounts.zoho.com.cn"`, `"https://accounts.zoho.com"`, `"https://accounts.zoho.com"`, `"https://accounts.zoho.com"`. |

## Actions

### `createCompany`

**Create Company.** Creates a new company (account) record in Bigin CRM with a name plus optional phone, website, billing address, owner, tags, and description. Use to add an organization the business deals with. Not idempotent: each call creates a new company even if one with the same name already exists, so search first if you need to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountName` | string | yes |  | Account Name. Provide the name of the company. |
| `phone` | string | no |  | Phone. Provide a phone number for the company. |
| `website` | string | no |  | Website. Provide a website URL for the company. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Accounts". Values the product loads from the provider, such as ids; write an array of them. |
| `description` | string | no |  | Description. Provide additional descriptions or notes related to the company. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `billingStreet` | string | no |  | Billing Street. The street address of the company. |
| `billingCity` | string | no |  | Billing City. The city where the company is located. |
| `billingState` | string | no |  | Billing State. The state or province where the company is located. |
| `billingCountry` | string | no |  | Billing Country. The country of the company. |
| `billingCode` | string | no |  | Billing Code. The ZIP or postal code of the company. |

Output fields:

- `message`: Message
- `data`: Result
- `data.code`: Result Code
- `data.status`: Status
- `data.message`: Message
- `data.details`: Details
- `data.details.id`: Record ID
- `data.details.Created_Time`: Created Time (datetime)
- `data.details.Modified_Time`: Modified Time (datetime)
- `data.details.Created_By`: Created By
- `data.details.Created_By.id`: User ID
- `data.details.Created_By.name`: Name
- `data.details.Created_By.email`: Email (email)
- `data.details.Modified_By`: Modified By
- `data.details.Modified_By.id`: User ID
- `data.details.Modified_By.name`: Name
- `data.details.Modified_By.email`: Email (email)

### `updateCompany`

**Update Company.** Updates an existing company (account) record in Bigin CRM, identified by selecting the company; its current fields are prepopulated and any you set are overwritten (owner, tags, billing address, and module-defined fields). Use to modify an organization that already exists. Idempotent: re-sending the same field values leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Select Company. Choose a company to update. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `companyDetails` | object | yes |  | Company Details. These fields will be prepopulated with company data. An object whose fields depend on other inputs; the product shows them. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Accounts". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `message`: Message
- `data`: Result
- `data.code`: Result Code
- `data.status`: Status
- `data.message`: Message
- `data.details`: Details
- `data.details.id`: Record ID
- `data.details.Created_Time`: Created Time (datetime)
- `data.details.Modified_Time`: Modified Time (datetime)
- `data.details.Created_By`: Created By
- `data.details.Created_By.id`: User ID
- `data.details.Created_By.name`: Name
- `data.details.Created_By.email`: Email (email)
- `data.details.Modified_By`: Modified By
- `data.details.Modified_By.id`: User ID
- `data.details.Modified_By.name`: Name
- `data.details.Modified_By.email`: Email (email)

### `createContact`

**Create Contact.** Creates a new contact (person) record in Bigin CRM. Last name is required; optionally set email, mobile, title, owner, associated company, tags, mailing address, and description. Use to add a person to the CRM. Not idempotent: each call creates a new contact even with identical details, so search first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | no |  | First Name. First name of the contact. |
| `lastName` | string | yes |  | Last Name. Last name of the contact. |
| `title` | string | no |  | Title. Job title of the contact. |
| `email` | string | no |  | Email. Email address of the contact. |
| `mobile` | string | no |  | Mobile. Mobile phone number. |
| `emailOptOut` | boolean | no | `false` | Email Opt Out. Whether the contact has opted out of emails. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `accountName` | string | no |  | Company. The ID of the company to which the record will be associated. If not provided, the record will not be associated with any company. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Contacts". Values the product loads from the provider, such as ids; write an array of them. |
| `description` | string | no |  | Description. Provide additional descriptions or notes related to the contact. |
| `mailingStreet` | string | no |  | Mailing Street. Street address for mailing. |
| `mailingCity` | string | no |  | Mailing City. City for mailing address. |
| `mailingState` | string | no |  | Mailing State. State for mailing address. |
| `mailingCountry` | string | no |  | Mailing Country. Country for mailing address. |
| `mailingZip` | string | no |  | Mailing Zip. ZIP/postal code. |

Output fields:

- `message`: Message
- `data`: Result
- `data.code`: Result Code
- `data.status`: Status
- `data.message`: Message
- `data.details`: Details
- `data.details.id`: Record ID
- `data.details.Created_Time`: Created Time (datetime)
- `data.details.Modified_Time`: Modified Time (datetime)
- `data.details.Created_By`: Created By
- `data.details.Created_By.id`: User ID
- `data.details.Created_By.name`: Name
- `data.details.Created_By.email`: Email (email)
- `data.details.Modified_By`: Modified By
- `data.details.Modified_By.id`: User ID
- `data.details.Modified_By.name`: Name
- `data.details.Modified_By.email`: Email (email)

### `updateContact`

**Update Contact.** Updates an existing contact (person) record in Bigin CRM, identified by selecting the contact; its current fields are prepopulated and any you set are overwritten (owner, associated company, tags, and module-defined fields). Use to modify a person who already exists. Idempotent: re-sending the same field values leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Select Contact. Choose a contact to update. A value the product loads from the provider, such as an id; write the value itself. |
| `contactDetails` | object | yes |  | Contact Fields. Edit any of these fields. An object whose fields depend on other inputs; the product shows them. |
| `accountName` | string | no |  | Company. The ID of the company to which the record will be associated. If not provided, the record will not be associated with any company. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Contacts". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `message`: Message
- `data`: Result
- `data.code`: Result Code
- `data.status`: Status
- `data.message`: Message
- `data.details`: Details
- `data.details.id`: Record ID
- `data.details.Created_Time`: Created Time (datetime)
- `data.details.Modified_Time`: Modified Time (datetime)
- `data.details.Created_By`: Created By
- `data.details.Created_By.id`: User ID
- `data.details.Created_By.name`: Name
- `data.details.Created_By.email`: Email (email)
- `data.details.Modified_By`: Modified By
- `data.details.Modified_By.id`: User ID
- `data.details.Modified_By.name`: Name
- `data.details.Modified_By.email`: Email (email)

### `createTask`

**Create Task.** Creates a new task in Bigin CRM with a subject plus optional due date, owner, priority, status, description, and tags. Supports optional recurrence (daily/weekly/monthly/yearly RRULE) and reminders, and can be linked to a related Contact, Pipeline, or Company record. Use to schedule follow-up work. Not idempotent: each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. Provide the subject or title of the task. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `dueDate` | ISO date-time string | no |  | Due Date. Provide the due date of the task (YYYY-MM-DD format) |
| `enableRecurring` | boolean | no |  | Make Task Recurring. make this task recurring. |
| `recurringInfo` | object | no |  | Recurring Info. Please note: Due Date must be set above for recurring tasks. An object whose fields depend on other inputs; the product shows them. |
| `enableReminder` | boolean | no |  | Enable Reminder. Enable reminder for this task. |
| `reminderInfo` | object | no |  | Reminder Information. An object whose fields depend on other inputs; the product shows them. |
| `relatedModule` | string | no | `"Contacts"` | Related Module. Select the type of entity the task is related to. Options: Contacts, Pipelines, Companies. One of `"Contacts"`, `"Pipelines"`, `"Companies"`. |
| `relatedTo` | string | no | `{}` | Related To. Select the specific record the task is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Description. Provide additional descriptions or notes related to the task. |
| `priority` | string | no |  | Priority. Provide the priority level of the task. One of `"High"`, `"Normal"`, `"Low"`, `"Lowest"`, `"Highest"`. |
| `status` | string | no |  | Status. Provide the current status of the task. One of `"In Progress"`, `"Completed"`, `"Deferred"`, `"Waiting on someone else"`, `"Not Started"`. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Tasks". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `code`: Result Code
- `status`: Status
- `message`: Message
- `details`: Details
- `details.id`: Record ID
- `details.Created_Time`: Created Time (datetime)
- `details.Modified_Time`: Modified Time (datetime)
- `details.Created_By`: Created By
- `details.Created_By.id`: User ID
- `details.Created_By.name`: Name
- `details.Created_By.email`: Email (email)
- `details.Modified_By`: Modified By
- `details.Modified_By.id`: User ID
- `details.Modified_By.name`: Name
- `details.Modified_By.email`: Email (email)

### `updateTask`

**Update Task.** Updates an existing task in Bigin CRM, identified by selecting the task; its current fields are prepopulated and any you set are overwritten (subject, owner, due date, priority, status, description, tags), with optional recurrence and reminder settings and a related Contact/Pipeline/Company link. Use to modify a task that already exists. Idempotent: re-sending the same field values leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Select Task. Choose a task to update. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `taskDetails` | object | yes |  | Task Details. These fields will be prepopulated with task data. An object whose fields depend on other inputs; the product shows them. |
| `enableRecurring` | boolean | no |  | Make Task Recurring. make this task recurring. |
| `recurringInfo` | object | no |  | Recurring Info. Please note: Due Date must be set above for recurring tasks. An object whose fields depend on other inputs; the product shows them. |
| `enableReminder` | boolean | no |  | Enable Reminder. Enable reminder for this task. |
| `reminderInfo` | object | no |  | Reminder Information. An object whose fields depend on other inputs; the product shows them. |
| `relatedModule` | string | no | `"Contacts"` | Related Module. Select the type of entity the task is related to. Options: Contacts, Pipelines, Companies. A value the product loads from the provider, such as an id; write the value itself. |
| `relatedTo` | string | no |  | Related To. Select the specific record the task is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Tasks". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `code`: Result Code
- `status`: Status
- `message`: Message
- `details`: Details
- `details.id`: Record ID
- `details.Created_Time`: Created Time (datetime)
- `details.Modified_Time`: Modified Time (datetime)
- `details.Created_By`: Created By
- `details.Created_By.id`: User ID
- `details.Created_By.name`: Name
- `details.Created_By.email`: Email (email)
- `details.Modified_By`: Modified By
- `details.Modified_By.id`: User ID
- `details.Modified_By.name`: Name
- `details.Modified_By.email`: Email (email)

### `createCall`

**Create Call.** Logs a call in Bigin CRM with a required start time, duration in minutes, and type (Outbound, Inbound, or Missed), plus optional subject, description, agenda, reminder, dialed number, owner, contact, and a related Pipeline or Company record. Use to record a completed phone interaction; the start time must be in the past. Not idempotent: each call creates a new call log entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `callStartTime` | ISO date-time string | yes |  | Call Start Time. Start time of the completed call in ISO8601 format. Must be in the past: Bigin rejects a future start time with a duration. |
| `callDuration` | number | yes |  | Call Duration (minutes). Provide the duration of the call in minutes (numeric). For example, 30 for a 30-minute call. |
| `callType` | string | yes |  | Call Type. Type of call. One of `"Outbound"`, `"Inbound"`, `"Missed"`. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `contactName` | string | no |  | Contacts. The ID of the contact to which the record will be associated. If not provided, the record will not be associated with any contact. A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | no |  | Subject. Subject of the call. |
| `description` | string | no |  | Description. Description or notes about the call. |
| `callAgenda` | string | no |  | Call Agenda. Agenda or purpose of the call. |
| `reminder` | ISO date-time string | no |  | Reminder. Reminder date and time for the call. |
| `dialledNumber` | string | no |  | Dialed Number. Provide the number dialed for the call. |
| `relatedModule` | string | no | `"Pipelines"` | Related Module. Select the type of entity the call is related to. One of `"Pipelines"`, `"Companies"`. |
| `relatedTo` | string | no |  | Related To. Select the specific record the call is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Calls". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `message`: Message
- `data`: Result
- `data.code`: Result Code
- `data.status`: Status
- `data.message`: Message
- `data.details`: Details
- `data.details.id`: Record ID
- `data.details.Created_Time`: Created Time (datetime)
- `data.details.Modified_Time`: Modified Time (datetime)
- `data.details.Created_By`: Created By
- `data.details.Created_By.id`: User ID
- `data.details.Created_By.name`: Name
- `data.details.Created_By.email`: Email (email)
- `data.details.Modified_By`: Modified By
- `data.details.Modified_By.id`: User ID
- `data.details.Modified_By.name`: Name
- `data.details.Modified_By.email`: Email (email)

### `createEvent`

**Create Event.** Creates a calendar event in Bigin CRM with a title, start and end date/time (end must be after start), plus optional all-day flag, venue, participants, description, and tags. Supports optional recurrence (daily/weekly/monthly/yearly RRULE) and reminders, and can be linked to a related Contact, Pipeline, or Company record. Use to schedule a meeting or appointment. Not idempotent: each call creates a new event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventTitle` | string | yes |  | Event Title. Provide the title or name of the event. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `startDateTime` | ISO date-time string | yes |  | Start Date & Time. Start date and time of the event. |
| `endDateTime` | ISO date-time string | yes |  | End Date & Time. End date and time of the event. |
| `allDay` | boolean | no |  | All Day Event. Mark this as an all-day event. |
| `enableRecurring` | boolean | no |  | Make Event Recurring. Make this event recurring. |
| `recurringInfo` | object | no |  | Recurring Info. An object whose fields depend on other inputs; the product shows them. |
| `enableReminder` | boolean | no |  | Enable Reminder. Enable reminder for this event. |
| `reminderInfo` | object | no |  | Reminder Information. An object whose fields depend on other inputs; the product shows them. |
| `venue` | string | no |  | Venue. Location or venue of the event. |
| `relatedModule` | string | no | `"Contacts"` | Related Module. Select the type of entity the event is related to. One of `"Contacts"`, `"Pipelines"`, `"Companies"`. |
| `relatedTo` | string | no | `{}` | Related To. Select the specific record the event is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `participants` | array | no |  | Participants. Add participants to the event. Each item: { `type`, `participant` }. |
| `description` | string | no |  | Description. Additional descriptions or notes related to the event. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Events". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `code`: Result Code
- `status`: Status
- `message`: Message
- `details`: Details
- `details.id`: Record ID
- `details.Created_Time`: Created Time (datetime)
- `details.Modified_Time`: Modified Time (datetime)
- `details.Created_By`: Created By
- `details.Created_By.id`: User ID
- `details.Created_By.name`: Name
- `details.Created_By.email`: Email (email)
- `details.Modified_By`: Modified By
- `details.Modified_By.id`: User ID
- `details.Modified_By.name`: Name
- `details.Modified_By.email`: Email (email)

### `updateEvent`

**Update Event.** Updates an existing calendar event in Bigin CRM, identified by selecting the event; its current fields are prepopulated and any you set are overwritten (title, start/end time, all-day, venue, participants, owner, tags), with optional recurrence and reminder settings. Use to modify an event that already exists. Idempotent: re-sending the same field values leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `eventId` | string | yes |  | Select Event. Choose the event to update. A value the product loads from the provider, such as an id; write the value itself. |
| `eventFields` | object | no |  | Event Fields. An object whose fields depend on other inputs; the product shows them. |
| `enableRecurring` | boolean | no |  | Make Event Recurring. Make this event recurring. |
| `recurringInfo` | object | no |  | Recurring Info. An object whose fields depend on other inputs; the product shows them. |
| `enableReminder` | boolean | no |  | Enable Reminder. Enable reminder for this event. |
| `reminderInfo` | object | no |  | Reminder Information. An object whose fields depend on other inputs; the product shows them. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `relatedModule` | string | no |  | Related Module. Select the type of entity the event is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `relatedTo` | string | no |  | Related To. Select the specific record the event is related to. A value the product loads from the provider, such as an id; write the value itself. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Events". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `code`: Result Code
- `status`: Status
- `message`: Message
- `details`: Details
- `details.id`: Record ID
- `details.Created_Time`: Created Time (datetime)
- `details.Modified_Time`: Modified Time (datetime)
- `details.Created_By`: Created By
- `details.Created_By.id`: User ID
- `details.Created_By.name`: Name
- `details.Created_By.email`: Email (email)
- `details.Modified_By`: Modified By
- `details.Modified_By.id`: User ID
- `details.Modified_By.name`: Name
- `details.Modified_By.email`: Email (email)

### `createPipeline`

**Create Pipeline.** Creates a new pipeline record (deal) in Bigin CRM with a deal name, pipeline, sub-pipeline, stage, and closing date, plus optional amount, owner, company, contact, secondary contacts, associated products, tags, and module-defined fields. Use to open a new sales opportunity. Not idempotent: each call creates a new deal. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealName` | string | yes |  | Deal Name. Provide the name for the pipeline record (deal) |
| `pipeline` | string | no |  | Pipelines. Provide the Team Pipeline to which the pipeline record (deal) belongs. A value the product loads from the provider, such as an id; write the value itself. |
| `subPipeline` | string | yes |  | Sub Pipeline. Pick one of the configured sub-pipelines. A value the product loads from the provider, such as an id; write the value itself. |
| `stage` | string | yes |  | Stage. Provide the current stage of the pipeline record (deal) within the Sub-Pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `amount` | number | no |  | Amount. The amount of the pipeline record (deal) |
| `secondaryContacts` | array | no |  | Secondary Contacts. Provide a list of additional contacts associated with the record. Values the product loads from the provider, such as ids; write an array of them. |
| `closingDate` | ISO date-time string | yes |  | Closing Date. Provide the expected or actual closing date of the pipeline record (deal) in YYYY-MM-DD format. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `accountName` | string | no |  | Company. The ID of the company to which the record will be associated. If not provided, the record will not be associated with any company. A value the product loads from the provider, such as an id; write the value itself. |
| `contactName` | string | no |  | Contacts. The ID of the contact to which the record will be associated. If not provided, the record will not be associated with any contact. A value the product loads from the provider, such as an id; write the value itself. |
| `associatedProducts` | array | no |  | Associated Products. Provide a list of products associated with the record. Values the product loads from the provider, such as ids; write an array of them. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Pipelines". Values the product loads from the provider, such as ids; write an array of them. |
| `additionalFields` | object | no |  | Additional Fields. Optional fields from the Pipelines module. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `code`: Result Code
- `status`: Status
- `message`: Message
- `details`: Details
- `details.id`: Record ID
- `details.Created_Time`: Created Time (datetime)
- `details.Modified_Time`: Modified Time (datetime)
- `details.Created_By`: Created By
- `details.Created_By.id`: User ID
- `details.Created_By.name`: Name
- `details.Created_By.email`: Email (email)
- `details.Modified_By`: Modified By
- `details.Modified_By.id`: User ID
- `details.Modified_By.name`: Name
- `details.Modified_By.email`: Email (email)

### `updatePipeline`

**Update Pipeline.** Updates an existing pipeline record (deal) in Bigin CRM, identified by selecting the record; any fields you set are overwritten (deal name, sub-pipeline, stage, amount, closing date, owner, company, contact, secondary contacts, associated products, tags). Use to advance a deal stage or revise its details. Idempotent: re-sending the same field values leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pipelineRecordId` | string | no |  | Pipeline Record. Select a pipeline record. A value the product loads from the provider, such as an id; write the value itself. |
| `pipelineDetails` | object | yes |  | Pipeline Details. These fields will be prepopulated with pipeline data. An object whose fields depend on other inputs; the product shows them. |
| `pipeline` | string | no |  | Pipelines. Provide the Team Pipeline to which the pipeline record (deal) belongs. A value the product loads from the provider, such as an id; write the value itself. |
| `subPipeline` | string | yes |  | Sub Pipeline. Pick one of the configured sub-pipelines. A value the product loads from the provider, such as an id; write the value itself. |
| `stage` | string | yes |  | Stage. Provide the current stage of the pipeline record (deal) within the Sub-Pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `owner` | string | no |  | Owner. Select the owner to which the record will be assigned. A value the product loads from the provider, such as an id; write the value itself. |
| `accountName` | string | no |  | Company. The ID of the company to which the record will be associated. If not provided, the record will not be associated with any company. A value the product loads from the provider, such as an id; write the value itself. |
| `contactName` | string | no |  | Contacts. The ID of the contact to which the record will be associated. If not provided, the record will not be associated with any contact. A value the product loads from the provider, such as an id; write the value itself. |
| `secondaryContacts` | array | no |  | Secondary Contacts. Provide a list of additional contacts associated with the record. Values the product loads from the provider, such as ids; write an array of them. |
| `associatedProducts` | array | no |  | Associated Products. Provide a list of products associated with the record. Values the product loads from the provider, such as ids; write an array of them. |
| `tag` | array | no | `[]` | Tags. Select tags to associate with this module, "Pipelines". Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `message`: Message
- `pipelineRecord`: Result
- `pipelineRecord.code`: Result Code
- `pipelineRecord.status`: Status
- `pipelineRecord.message`: Message
- `pipelineRecord.details`: Details
- `pipelineRecord.details.id`: Record ID
- `pipelineRecord.details.Created_Time`: Created Time (datetime)
- `pipelineRecord.details.Modified_Time`: Modified Time (datetime)
- `pipelineRecord.details.Created_By`: Created By
- `pipelineRecord.details.Created_By.id`: User ID
- `pipelineRecord.details.Created_By.name`: Name
- `pipelineRecord.details.Created_By.email`: Email (email)
- `pipelineRecord.details.Modified_By`: Modified By
- `pipelineRecord.details.Modified_By.id`: User ID
- `pipelineRecord.details.Modified_By.name`: Name
- `pipelineRecord.details.Modified_By.email`: Email (email)

### `searchPipelineRecord`

**Search Pipeline Record.** Searches pipeline records (deals) in Bigin CRM and returns matches. Choose between Criteria mode (matches the Deal Name with equals or starts-with) and Word mode (a free-text word search across the module). Use to find a deal by name before referencing or updating it. Idempotent: read-only, repeating the search returns the same matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | string | yes | `"criteria"` | Search Mode. One of `"criteria"`, `"word"`. |
| `dealName` | string | yes |  | Search Term. Deal Name (criteria) or word. |

Output fields:

- `message`: Message
- `data`: Records
- `data[].id`: Pipeline Record ID
- `data[].Deal_Name`: Deal Name
- `data[].Stage`: Stage
- `data[].Sub_Pipeline`: Sub-Pipeline
- `data[].Amount`: Amount (number)
- `data[].Closing_Date`: Closing Date (date)
- `data[].Owner`: Owner
- `data[].Owner.id`: User ID
- `data[].Owner.name`: Name
- `data[].Owner.email`: Email (email)
- `data[].Created_Time`: Created Time (datetime)
- `data[].Modified_Time`: Modified Time (datetime)

### `searchCompanyRecord`

**Search Company Record.** Searches company (account) records in Bigin CRM and returns matches. Choose between Criteria mode (matches the Account Name with equals or starts-with) and Word mode (a free-text word search across the module). Use to find a company by name before referencing or updating it. Idempotent: read-only, repeating the search returns the same matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | string | yes | `"criteria"` | Search Mode. One of `"criteria"`, `"word"`. |
| `companyName` | string | yes |  | Search Term. Company full name (criteria) or word. |

Output fields:

- `message`: Message
- `data`: Records
- `data[].id`: Company ID
- `data[].Account_Name`: Company Name
- `data[].Phone`: Phone
- `data[].Website`: Website (url)
- `data[].Billing_Street`: Billing Street
- `data[].Billing_City`: Billing City
- `data[].Billing_State`: Billing State
- `data[].Billing_Country`: Billing Country
- `data[].Billing_Code`: Billing Code
- `data[].Owner`: Owner
- `data[].Owner.id`: User ID
- `data[].Owner.name`: Name
- `data[].Owner.email`: Email (email)
- `data[].Created_Time`: Created Time (datetime)
- `data[].Modified_Time`: Modified Time (datetime)

### `searchContactRecord`

**Search Contact Record.** Searches contact (person) records in Bigin CRM and returns matches. The search mode selects what the term is matched against: Criteria (name/email/mobile with equals or starts-with), a dedicated Email lookup, a dedicated Phone lookup, or a free-text Word search. Use to find a person by name, email, or phone before referencing or updating them. Idempotent: read-only, repeating the search returns the same matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | string | yes | `"criteria"` | Search Mode. Choose how to search Contacts. One of `"criteria"`, `"email"`, `"phone"`, `"word"`. |
| `searchTerm` | string | yes |  | Search Term. Text, email, phone, or word based on the selected mode. |

Output fields:

- `message`: Message
- `data`: Records
- `data[].id`: Contact ID
- `data[].First_Name`: First Name
- `data[].Last_Name`: Last Name
- `data[].Email`: Email (email)
- `data[].Mobile`: Mobile
- `data[].Phone`: Phone
- `data[].Title`: Title
- `data[].Account_Name`: Company
- `data[].Account_Name.id`: Company ID
- `data[].Account_Name.name`: Company Name
- `data[].Owner`: Owner
- `data[].Owner.id`: User ID
- `data[].Owner.name`: Name
- `data[].Owner.email`: Email (email)
- `data[].Created_Time`: Created Time (datetime)
- `data[].Modified_Time`: Modified Time (datetime)

### `searchProductRecord`

**Search Product Record.** Searches product records in Bigin CRM and returns matches. Choose between Criteria mode (matches Product Name or Product Code with equals or starts-with) and Word mode (a free-text word search across the module). Use to find a product by name or code before associating it with a deal. Idempotent: read-only, repeating the search returns the same matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | string | yes | `"criteria"` | Search Mode. One of `"criteria"`, `"word"`. |
| `searchTerm` | string | yes |  | Search Term. Product name/code (criteria) or word. |

Output fields:

- `message`: Message
- `data`: Records
- `data[].id`: Product ID
- `data[].Product_Name`: Product Name
- `data[].Product_Code`: Product Code
- `data[].Unit_Price`: Unit Price (number)
- `data[].Product_Active`: Active (boolean)
- `data[].Owner`: Owner
- `data[].Owner.id`: User ID
- `data[].Owner.name`: Name
- `data[].Owner.email`: Email (email)

### `searchUser`

**Search User.** Finds Bigin CRM org users whose email contains the given term (case-insensitive substring match), filtering client-side over the user list; an optional user-type filter (e.g. active, admin, current user) and pagination narrow the fetched set. Use to resolve a user id for assigning records as owner. Idempotent: read-only, repeating the search returns the same matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. User email address (full or partial, case-insensitive match) |
| `type` | string | no |  | User Type (optional). One of `"AllUsers"`, `"ActiveUsers"`, `"DeactiveUsers"`, `"ConfirmedUsers"`, `"NotConfirmedUsers"`, `"DeletedUsers"`, `"ActiveConfirmedUsers"`, `"AdminUsers"`, `"ActiveConfirmedAdmins"`, `"CurrentUser"`. |
| `page` | number | no |  | Page. Page index (default 1) |
| `per_page` | number | no |  | Per Page. Records per page (max 200, default 200) |

Output fields:

- `message`: Message
- `count`: Count (number)
- `data`: Users
- `data[].id`: User ID
- `data[].full_name`: Full Name
- `data[].email`: Email (email)
- `data[].status`: Status
- `data[].role`: Role
- `data[].role.id`: Role ID
- `data[].role.name`: Role Name
- `data[].profile`: Profile
- `data[].profile.id`: Profile ID
- `data[].profile.name`: Profile Name

### `addNote`

**Add Note.** Adds a note to an existing Bigin record (contact, company, deal, product, task, event or call) by module and record id. Not idempotent: each call adds another note. Returns the new note id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `module` | string | yes |  | Module. The module of the record to add the note to. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`, `"Products"`, `"Tasks"`, `"Events"`, `"Calls"`. |
| `recordId` | string | yes |  | Record ID. Id of the record to add the note to. |
| `title` | string | no |  | Note Title. Optional title of the note. |
| `content` | string | yes |  | Note Content. The note text. |

Output fields:

- `id`: Note ID
- `created_time`: Created Time (datetime)
- `parent_id`: Parent Record ID
- `module`: Module

### `deleteRecord`

**Delete Record.** Deletes one Bigin record (moves it to the recycle bin) by module and record id. Not idempotent: deleting the same id again fails with an error from Bigin. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `module` | string | yes |  | Module. The module of the record to delete. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`, `"Products"`, `"Tasks"`, `"Events"`, `"Calls"`. |
| `recordId` | string | yes |  | Record ID. Id of the record to delete. |

Output fields:

- `id`: Deleted Record ID
- `deleted`: Deleted (boolean)

### `bigin_search_records`

**Search Records (Agent).** Searches one Bigin module and returns matching records with their ids. Modes: email or phone lookup, free-text word search, a single field equals/starts-with match (special characters are escaped for you), or a raw Bigin criteria expression such as ((Last_Name:equals:Smith)and(Email:starts_with:j)). Returns an empty records list when nothing matches. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `module` | string | yes |  | Module. The Bigin module to search. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`, `"Products"`, `"Tasks"`, `"Events"`, `"Calls"`. |
| `mode` | string | yes |  | Search Mode. How the search term is matched. One of `"email"`, `"phone"`, `"word"`, `"equals"`, `"starts_with"`, `"raw_criteria"`. |
| `term` | string | yes |  | Search Term. The value to search for, or the full criteria expression in Raw criteria mode. |
| `field` | string | no |  | Field. Field API name for the "Field equals"/"Field starts with" modes, e.g. Last_Name, Account_Name, Deal_Name. |
| `page` | number | no |  | Page. Page number, starting at 1. |
| `perPage` | number | no |  | Per Page. Records per page, 1 to 200 (default 200). |

Output fields:

- `records`: Records
- `more_records`: More Records (boolean)
- `page`: Page (number)
- `per_page`: Per Page (number)
- `count`: Count (number)

### `bigin_get_record`

**Get Record (Agent).** Returns every field of one Bigin record (contact, company, deal, product, task, event or call) by its id. Use when you already know the id; to find an id use Search Records (Agent) or List Records (Agent). Fails with a not-found error when no record has that id. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `module` | string | yes |  | Module. The Bigin module the record belongs to. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`, `"Products"`, `"Tasks"`, `"Events"`, `"Calls"`. |
| `recordId` | string | yes |  | Record ID. The Bigin record id. |

Output fields:

- `record`: Record

### `bigin_list_records`

**List Records (Agent).** Lists one page (up to 200) of records from a Bigin module, optionally sorted. Returns more_records and, past 2000 records, a next_page_token to pass back as Page Token. Use to browse records or pick ids when you have no search term; use Search Records (Agent) to find records by name, email or phone. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `module` | string | yes |  | Module. The Bigin module to list records from. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`, `"Products"`, `"Tasks"`, `"Events"`, `"Calls"`. |
| `fields` | string | no |  | Fields. Comma-separated field API names to return (max 50). Leave empty for a sensible default per module. |
| `sortBy` | string | no |  | Sort By. Field to sort by. One of `"Created_Time"`, `"Modified_Time"`, `"id"`. |
| `sortOrder` | string | no |  | Sort Order. Sort direction. One of `"desc"`, `"asc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. |
| `perPage` | number | no |  | Per Page. Records per page, 1 to 200 (default 200). |
| `pageToken` | string | no |  | Page Token. next_page_token from a previous call, needed to go past the first 2000 records. Overrides Page. |

Output fields:

- `records`: Records
- `more_records`: More Records (boolean)
- `page`: Page (number)
- `per_page`: Per Page (number)
- `next_page_token`: Next Page Token

### `bigin_list_users`

**List Users (Agent).** Lists users of the Bigin org with id, name, email, role, profile and status. Use to resolve an Owner ID before creating or updating records. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | User Type. Which users to return (default: all users). One of `"AllUsers"`, `"ActiveUsers"`, `"AdminUsers"`, `"CurrentUser"`. |
| `page` | number | no |  | Page. Page number, starting at 1. |

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].full_name`: Full Name
- `users[].email`: Email (email)
- `users[].status`: Status
- `users[].role`: Role
- `users[].role.id`: Role ID
- `users[].role.name`: Role Name
- `users[].profile`: Profile
- `users[].profile.id`: Profile ID
- `users[].profile.name`: Profile Name
- `more_records`: More Records (boolean)

### `bigin_list_pipelines`

**List Pipelines (Agent).** Lists the Bigin pipelines (layouts of the Pipelines module) with their id, name, sub-pipeline names and stage names. Use before creating or moving a deal to get valid Pipeline ID, Sub-Pipeline and Stage values. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `pipelines`: Pipelines
- `pipelines[].layout_id`: Pipeline (Layout) ID
- `pipelines[].name`: Pipeline Name
- `pipelines[].sub_pipelines`: Sub-Pipelines
- `pipelines[].stages`: Stages

### `bigin_create_contact`

**Create Contact (Agent).** Creates a new contact (person) in Bigin. Last Name is required. Not idempotent: each call creates a new contact even if one with the same email exists, so search first to avoid duplicates. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lastName` | string | yes |  | Last Name. Last name of the contact. |
| `firstName` | string | no |  | First Name. First name of the contact. |
| `email` | string | no |  | Email. Email address. |
| `mobile` | string | no |  | Mobile. Mobile phone number. |
| `title` | string | no |  | Title. Job title. |
| `companyId` | string | no |  | Company ID. Id of the company (Accounts record) the contact belongs to. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `tags` | array | no |  | Tags. Tag names to add. On update, existing tags are kept. |
| `description` | string | no |  | Description. Notes about the contact. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record

### `bigin_update_contact`

**Update Contact (Agent).** Updates an existing Bigin contact by id. Only the fields you provide are changed; omitted fields keep their values. Tags are added to the existing tags of the record (it reads the record first), never replacing them. Idempotent: repeating the same update leaves the contact in the same state. Returns the saved record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Contact ID. Contact id. Resolve it with Search Records (Agent) on Contacts. |
| `lastName` | string | no |  | Last Name. Last name of the contact. |
| `firstName` | string | no |  | First Name. First name of the contact. |
| `email` | string | no |  | Email. Email address. |
| `mobile` | string | no |  | Mobile. Mobile phone number. |
| `title` | string | no |  | Title. Job title. |
| `companyId` | string | no |  | Company ID. Id of the company (Accounts record) the contact belongs to. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `tags` | array | no |  | Tags. Tag names to add. On update, existing tags are kept. |
| `description` | string | no |  | Description. Notes about the contact. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `modified_time`: Modified Time (datetime)
- `record`: Record

### `bigin_create_company`

**Create Company (Agent).** Creates a new company (Accounts record) in Bigin. Company Name is required. Not idempotent: each call creates a new company, so search first to avoid duplicates. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountName` | string | yes |  | Company Name. Name of the company. |
| `phone` | string | no |  | Phone. Phone number. |
| `website` | string | no |  | Website. Website URL. |
| `billingStreet` | string | no |  | Billing Street. Street address. |
| `billingCity` | string | no |  | Billing City. City. |
| `billingState` | string | no |  | Billing State. State or province. |
| `billingCountry` | string | no |  | Billing Country. Country. |
| `billingCode` | string | no |  | Billing Code. ZIP or postal code. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `tags` | array | no |  | Tags. Tag names to add. On update, existing tags are kept. |
| `description` | string | no |  | Description. Notes about the company. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record

### `bigin_update_company`

**Update Company (Agent).** Updates an existing Bigin company by id. Only the fields you provide are changed. Tags are added to the existing tags of the record (it reads the record first), never replacing them. Idempotent: repeating the same update leaves the company in the same state. Returns the saved record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Company ID. Company (Accounts) id. Resolve it with Search Records (Agent) on Accounts. |
| `accountName` | string | no |  | Company Name. Name of the company. |
| `phone` | string | no |  | Phone. Phone number. |
| `website` | string | no |  | Website. Website URL. |
| `billingStreet` | string | no |  | Billing Street. Street address. |
| `billingCity` | string | no |  | Billing City. City. |
| `billingState` | string | no |  | Billing State. State or province. |
| `billingCountry` | string | no |  | Billing Country. Country. |
| `billingCode` | string | no |  | Billing Code. ZIP or postal code. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `tags` | array | no |  | Tags. Tag names to add. On update, existing tags are kept. |
| `description` | string | no |  | Description. Notes about the company. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `modified_time`: Modified Time (datetime)
- `record`: Record

### `bigin_create_deal`

**Create Deal (Agent).** Creates a new deal (Pipelines record) in Bigin. Deal Name, Sub-Pipeline, Stage and Closing Date are required; get valid Pipeline ID, Sub-Pipeline and Stage values from List Pipelines (Agent). Not idempotent: each call creates a new deal. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `dealName` | string | yes |  | Deal Name. Name of the deal. |
| `pipelineId` | string | no |  | Pipeline ID. Pipeline (layout) id from List Pipelines (Agent). Needed when the org has more than one pipeline. |
| `subPipeline` | string | yes |  | Sub-Pipeline. Sub-pipeline name from List Pipelines (Agent). |
| `stage` | string | yes |  | Stage. Stage name from List Pipelines (Agent). |
| `closingDate` | string | yes |  | Closing Date. Expected closing date (YYYY-MM-DD). |
| `amount` | number | no |  | Amount. Deal amount. |
| `contactId` | string | no |  | Contact ID. Id of the primary contact. |
| `companyId` | string | no |  | Company ID. Id of the company (Accounts record). |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `description` | string | no |  | Description. Notes about the deal. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record

### `bigin_update_deal`

**Update Deal (Agent).** Updates an existing Bigin deal by id; set Stage to move it through the pipeline. Only the fields you provide are changed. Idempotent: repeating the same update leaves the deal in the same state. Returns the saved record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Deal ID. Pipeline record (deal) id. Resolve it with Search Records (Agent) on Pipelines. |
| `dealName` | string | no |  | Deal Name. Name of the deal. |
| `pipelineId` | string | no |  | Pipeline ID. Pipeline (layout) id from List Pipelines (Agent). Needed when the org has more than one pipeline. |
| `subPipeline` | string | no |  | Sub-Pipeline. Sub-pipeline name from List Pipelines (Agent). |
| `stage` | string | no |  | Stage. Stage name from List Pipelines (Agent). |
| `closingDate` | string | no |  | Closing Date. Expected closing date (YYYY-MM-DD). |
| `amount` | number | no |  | Amount. Deal amount. |
| `contactId` | string | no |  | Contact ID. Id of the primary contact. |
| `companyId` | string | no |  | Company ID. Id of the company (Accounts record). |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `description` | string | no |  | Description. Notes about the deal. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `modified_time`: Modified Time (datetime)
- `record`: Record

### `bigin_create_task`

**Create Task (Agent).** Creates a new task in Bigin, optionally linked to a contact, company or deal. Subject is required. Not idempotent: each call creates a new task. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. Task subject. |
| `dueDate` | string | no |  | Due Date. Due date (YYYY-MM-DD). |
| `status` | string | no |  | Status. Task status. One of `"Not Started"`, `"Deferred"`, `"In Progress"`, `"Completed"`, `"Waiting on someone else"`. |
| `priority` | string | no |  | Priority. Task priority. One of `"High"`, `"Highest"`, `"Low"`, `"Lowest"`, `"Normal"`. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `relatedModule` | string | no |  | Related Module. Module of the record this activity is linked to. Set together with Related Record ID. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`. |
| `relatedId` | string | no |  | Related Record ID. Id of the Contact, Company or Pipeline record this activity is linked to. |
| `description` | string | no |  | Description. Task details. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record

### `bigin_update_task`

**Update Task (Agent).** Updates an existing Bigin task by id; set Status to Completed to close it. Only the fields you provide are changed. Idempotent. Returns the saved record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Task ID. Task id. Resolve it with Search Records (Agent) or List Records (Agent) on Tasks. |
| `subject` | string | no |  | Subject. Task subject. |
| `dueDate` | string | no |  | Due Date. Due date (YYYY-MM-DD). |
| `status` | string | no |  | Status. Task status. One of `"Not Started"`, `"Deferred"`, `"In Progress"`, `"Completed"`, `"Waiting on someone else"`. |
| `priority` | string | no |  | Priority. Task priority. One of `"High"`, `"Highest"`, `"Low"`, `"Lowest"`, `"Normal"`. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `relatedModule` | string | no |  | Related Module. Module of the record this activity is linked to. Set together with Related Record ID. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`. |
| `relatedId` | string | no |  | Related Record ID. Id of the Contact, Company or Pipeline record this activity is linked to. |
| `description` | string | no |  | Description. Task details. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `modified_time`: Modified Time (datetime)
- `record`: Record

### `bigin_create_event`

**Create Event (Agent).** Creates a calendar event in Bigin, optionally linked to a contact, company or deal and with contact participants. Title, Start and End are required. Not idempotent: each call creates a new event. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Event title. |
| `start` | string | yes |  | Start. Start date and time (ISO 8601). |
| `end` | string | yes |  | End. End date and time (ISO 8601), after Start. |
| `allDay` | string | no |  | All Day. Whether the event lasts all day. One of `"yes"`, `"no"`. |
| `venue` | string | no |  | Venue. Location of the event. |
| `relatedModule` | string | no |  | Related Module. Module of the record this activity is linked to. Set together with Related Record ID. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`. |
| `relatedId` | string | no |  | Related Record ID. Id of the Contact, Company or Pipeline record this activity is linked to. |
| `participantIds` | array | no |  | Participant Contact IDs. Contact ids to invite. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `description` | string | no |  | Description. Event details. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record

### `bigin_update_event`

**Update Event (Agent).** Updates an existing Bigin event by id (e.g. reschedule). Only the fields you provide are changed. Idempotent. Returns the saved record. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Event ID. Event id. Resolve it with Search Records (Agent) or List Records (Agent) on Events. |
| `title` | string | no |  | Title. Event title. |
| `start` | string | no |  | Start. Start date and time (ISO 8601). |
| `end` | string | no |  | End. End date and time (ISO 8601), after Start. |
| `allDay` | string | no |  | All Day. Whether the event lasts all day. One of `"yes"`, `"no"`. |
| `venue` | string | no |  | Venue. Location of the event. |
| `relatedModule` | string | no |  | Related Module. Module of the record this activity is linked to. Set together with Related Record ID. One of `"Contacts"`, `"Accounts"`, `"Pipelines"`. |
| `relatedId` | string | no |  | Related Record ID. Id of the Contact, Company or Pipeline record this activity is linked to. |
| `participantIds` | array | no |  | Participant Contact IDs. Contact ids to invite. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `description` | string | no |  | Description. Event details. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `modified_time`: Modified Time (datetime)
- `record`: Record

### `bigin_log_call`

**Log Call (Agent).** Logs a completed phone call in Bigin (the start time must be in the past) with start time, duration in minutes and call type, optionally linked to a contact and to a company or deal. Not idempotent: each call creates a new call log entry. Returns the new id and the saved record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `callStartTime` | ISO date-time string | yes |  | Call Start Time. When the completed call started (ISO 8601). Must be in the past. |
| `callDuration` | number | yes |  | Duration (minutes). Call length in minutes (fractions allowed); sent to Bigin as mm:ss. |
| `callType` | string | yes |  | Call Type. Direction of the call. One of `"Outbound"`, `"Inbound"`, `"Missed"`. |
| `subject` | string | no |  | Subject. Call subject. |
| `contactId` | string | no |  | Contact ID. Id of the contact who was called. |
| `relatedModule` | string | no |  | Related Module. Module of the company or deal the call is about. Set together with Related Record ID. One of `"Accounts"`, `"Pipelines"`. |
| `relatedId` | string | no |  | Related Record ID. Id of the Contact, Company or Pipeline record this activity is linked to. |
| `ownerId` | string | no |  | Owner ID. Bigin user id to own the record. Resolve it with List Users (Agent). |
| `description` | string | no |  | Description. Call notes. |
| `additionalFields` | JSON | no |  | Additional Fields. Extra Bigin fields as a JSON object of field API names to values (e.g. custom fields). Merged last, so these override the fields above. |

Output fields:

- `id`: Record ID
- `created_time`: Created Time (datetime)
- `record`: Record
