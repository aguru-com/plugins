# Tarvent

Tarvent is an email marketing, automation, and email API platform that allows you to send campaigns, manage contacts, automate your marketing, and more.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-tarvent'
```

Categories: MARKETING, FORMS_AND_SURVEYS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To obtain your Tarvent Account ID and API Key, follow these steps:
>
> 1. Log in to your Tarvent account.
> 2. Go to **Account->API Keys** section.
> 3. **Create an API key** and copy it. Give it permission for everything your flows use (contacts, audiences, campaigns, journeys, webhooks, transactions). A key limited to some areas (for example transactional email only) still connects; actions outside its permissions fail with a permission error.
> 4. The **Account ID** is available to copy at the top right.
>
> Note: the Transactional Email API (Send A Transactional Email) is a paid Tarvent add-on that uses email API credits.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account ID. |
| `apiKey` | string | yes |  | API Key. |

## Actions

### `tarvent_create_contact`

**Create/Update Contact.** Upserts a contact into a Tarvent audience by email: creates it, or (when Update existing contact is "Update") updates the existing contact with that email; with "Return duplicate error" an existing email fails the step. Group and tag assignments either replace or add to the current ones. Use this to add a subscriber or to set profile fields by email; to change a known contact by ID (for example its email address) use Update Contact. Empty text fields are not sent, so they never blank existing values. Returns the full contact record including its ID. Not idempotent: in add-only mode repeated calls keep adding groups and tags. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience to add the contact to. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The contact's email. NOTE: If the audience uses a custom contact identifier and overwrite is enabled, then this will update the FIRST contact that matches the email. |
| `updateAction` | string | yes | `"Update"` | Update existing contact. Update the contact's profile if it already exists. Otherwise, return the "Duplicate" error. One of `"Update"`, `"ReturnError"`. |
| `groupAction` | string | no |  | Replace existing groups. Add only adds the contact to the selected groups they are not already in. Replace removes the contact from all existing groups and adds them to the selected groups. One of `"Replace"`, `"Add"`. |
| `groupIds` | array | no |  | Audience group. Groups to put the contact in. Values the product loads from the provider, such as ids; write an array of them. |
| `tagAction` | string | no |  | Replace existing tags. Add only adds the tags the contact does not already have. Replace replaces all contact tags with the entered tags. One of `"Replace"`, `"Add"`. |
| `tagIds` | array | no |  | Tags. Tags to add to the contact. Values the product loads from the provider, such as ids; write an array of them. |
| `firstName` | string | no |  | First name. |
| `lastName` | string | no |  | Last name. |
| `streetAddress` | string | no |  | Street address. |
| `streetAddress2` | string | no |  | Street address 2. |
| `addressLocality` | string | no |  | City (Locality). |
| `addressRegion` | string | no |  | State (Region). |
| `postalCode` | string | no |  | Zip code (Postal code). |
| `addressCountry` | string | no |  | Country. |
| `audienceDataFields` | object | no |  | Data fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `status`: Status
- `tags`: Tags
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `rating`: Rating (number)
- `streetAddress`: Street Address
- `streetAddress2`: Street Address 2
- `addressLocality`: City
- `addressRegion`: State / Region
- `postalCode`: Postal Code
- `addressCountry`: Country
- `timeZone`: Time Zone
- `language`: Language
- `sendFormat`: Send Format
- `optInUtc`: Opted In At (datetime)
- `confirmedUtc`: Confirmed At (datetime)
- `optOutUtc`: Opted Out At (datetime)
- `profileFields`: Profile Fields
- `profileFields[].id`: Profile Field ID
- `profileFields[].dataField`: Data Field
- `profileFields[].dataField.id`: Data Field ID
- `profileFields[].dataField.labelText`: Label
- `profileFields[].value`: Value
- `createdUtc`: Created At (datetime)
- `modifiedUtc`: Modified At (datetime)

### `tarvent_update_contact`

**Update Contact.** Partially updates an existing Tarvent contact identified by audience ID and contact ID: only the fields you pass change; Tarvent cannot blank a field through this API, so empty values are ignored. Can change the contact's email address. Use this when you already have the contact ID; to create a contact or upsert by email use Create/Update Contact, and use the tag, group and status actions for those. Fails if the contact does not exist. Returns the updated contact. Idempotent: the same input sets the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience the contact belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `email` | string | no |  | New email. Change the contact's email address. |
| `firstName` | string | no |  | First name. |
| `lastName` | string | no |  | Last name. |
| `streetAddress` | string | no |  | Street address. |
| `streetAddress2` | string | no |  | Street address 2. |
| `addressLocality` | string | no |  | City (Locality). |
| `addressRegion` | string | no |  | State (Region). |
| `postalCode` | string | no |  | Zip code (Postal code). |
| `addressCountry` | string | no |  | Country. |
| `language` | string | no |  | Language. A culture code such as en or en-US, or Auto. |
| `timeZone` | string | no |  | Time zone. An IANA time zone such as America/Denver, or Auto. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `status`: Status
- `tags`: Tags
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `rating`: Rating (number)
- `streetAddress`: Street Address
- `streetAddress2`: Street Address 2
- `addressLocality`: City
- `addressRegion`: State / Region
- `postalCode`: Postal Code
- `addressCountry`: Country
- `timeZone`: Time Zone
- `language`: Language
- `sendFormat`: Send Format
- `optInUtc`: Opted In At (datetime)
- `confirmedUtc`: Confirmed At (datetime)
- `optOutUtc`: Opted Out At (datetime)
- `profileFields`: Profile Fields
- `profileFields[].id`: Profile Field ID
- `profileFields[].dataField`: Data Field
- `profileFields[].dataField.id`: Data Field ID
- `profileFields[].dataField.labelText`: Label
- `profileFields[].value`: Value
- `createdUtc`: Created At (datetime)
- `modifiedUtc`: Modified At (datetime)

### `tarvent_get_contact`

**Find Contact.** Looks up a single Tarvent contact in an audience by email address or by contact ID (give exactly one). Returns found=false with contact=null when there is no match, instead of failing. If the audience uses a custom identifier, an email lookup returns the first contact with that email, so use the ID when precision matters. To list many contacts use List Contacts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience to search. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Contact email. Find the contact by email. A value without @ is treated as a contact ID, as in earlier versions. |
| `contactId` | string | no |  | Contact ID. Find the contact by ID. Leave empty when using email. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.status`: Status
- `contact.tags`: Tags
- `contact.groups`: Groups
- `contact.groups[].id`: Group ID
- `contact.groups[].name`: Group Name
- `contact.rating`: Rating (number)
- `contact.streetAddress`: Street Address
- `contact.streetAddress2`: Street Address 2
- `contact.addressLocality`: City
- `contact.addressRegion`: State / Region
- `contact.postalCode`: Postal Code
- `contact.addressCountry`: Country
- `contact.timeZone`: Time Zone
- `contact.language`: Language
- `contact.sendFormat`: Send Format
- `contact.optInUtc`: Opted In At (datetime)
- `contact.confirmedUtc`: Confirmed At (datetime)
- `contact.optOutUtc`: Opted Out At (datetime)
- `contact.profileFields`: Profile Fields
- `contact.profileFields[].id`: Profile Field ID
- `contact.profileFields[].dataField`: Data Field
- `contact.profileFields[].dataField.id`: Data Field ID
- `contact.profileFields[].dataField.labelText`: Label
- `contact.profileFields[].value`: Value
- `contact.createdUtc`: Created At (datetime)
- `contact.modifiedUtc`: Modified At (datetime)

### `tarvent_list_contacts`

**List Contacts.** Lists contacts in a Tarvent audience one page at a time (up to 50 per call), optionally limited to one audience group or segment ID. Returns items plus hasMore and nextCursor; pass nextCursor back as Cursor to get the next page. To fetch one known contact use Find Contact. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience to list. A value the product loads from the provider, such as an id; write the value itself. |
| `groupId` | string | no |  | Audience group. Only list contacts in this group. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Contacts
- `items[].id`: Contact ID
- `items[].email`: Email (email)
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].status`: Status
- `items[].tags`: Tags
- `items[].groups`: Groups
- `items[].groups[].id`: Group ID
- `items[].groups[].name`: Group Name
- `items[].rating`: Rating (number)
- `items[].streetAddress`: Street Address
- `items[].streetAddress2`: Street Address 2
- `items[].addressLocality`: City
- `items[].addressRegion`: State / Region
- `items[].postalCode`: Postal Code
- `items[].addressCountry`: Country
- `items[].timeZone`: Time Zone
- `items[].language`: Language
- `items[].sendFormat`: Send Format
- `items[].optInUtc`: Opted In At (datetime)
- `items[].confirmedUtc`: Confirmed At (datetime)
- `items[].optOutUtc`: Opted Out At (datetime)
- `items[].profileFields`: Profile Fields
- `items[].profileFields[].id`: Profile Field ID
- `items[].profileFields[].dataField`: Data Field
- `items[].profileFields[].dataField.id`: Data Field ID
- `items[].profileFields[].dataField.labelText`: Label
- `items[].profileFields[].value`: Value
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `tarvent_delete_contact`

**Delete Contact.** Permanently deletes one Tarvent contact (by audience ID and contact ID) including its history; this cannot be undone. To stop emailing someone without deleting them use Subscribe/Unsubscribe Contact or Add Contact To Suppression List. Fails if the contact does not exist, so a second call with the same ID fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience the contact belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `audienceId`: Audience ID

### `tarvent_update_contact_tag`

**Add/Remove Contact Tag.** Adds tags to, or removes tags from, one Tarvent contact (by audience ID and contact ID). Tags are free text; up to 100 per call. Use to label or unlabel a contact for segmentation. Returns the contact ID, the action and the tags sent. Idempotent: tags behave as a set, so repeating the same call leaves the same tags. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience the contact belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `action` | string | yes | `"Add"` | Tag action. Select whether to add or remove tags. One of `"Add"`, `"Remove"`. |
| `tagIds` | array | yes |  | Tags. Tags to add or remove. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `action`: Action
- `tags`: Tags

### `tarvent_update_contact_group`

**Add/Remove Contact From Audience Group.** Adds one Tarvent contact to, or removes it from, one audience group (by audience ID, group ID and contact ID). Use to manage group membership for segmentation. Returns the contact ID, group ID and action. Not marked idempotent: Tarvent may reject adding a contact that is already in the group. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience the contact and group belong to. A value the product loads from the provider, such as an id; write the value itself. |
| `groupId` | string | yes |  | Audience group. Group to add the contact to or remove it from. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `action` | string | yes |  | Add or remove. Select whether to add or remove the contact from the group. One of `"Add"`, `"Remove"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `groupId`: Group ID
- `audienceId`: Audience ID
- `action`: Action

### `tarvent_create_contact_note`

**Add Note To Contact.** Adds a free-text note (up to 255 characters) to one Tarvent contact by contact ID. Use to log context or activity against a contact. Returns the contact ID and the note text; Tarvent does not return the new note ID (use List Contact Notes). Not idempotent: each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `note` | string | yes |  | Note. The note to add to the contact (255 character limit). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `message`: Note

### `tarvent_list_contact_notes`

**List Contact Notes.** Lists the notes on one Tarvent contact by contact ID, newest first, up to 50 per call. Returns items plus hasMore and nextCursor; pass nextCursor back as Cursor for the next page. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Notes
- `items[].id`: Note ID
- `items[].message`: Note
- `items[].status`: Status
- `items[].createdBy`: Created By
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `tarvent_update_contact_journey`

**Add/Remove A Contact From A Journey.** Enters one Tarvent contact into an automation journey, or removes it, by contact ID and journey ID. Entering can start the journey's emails for that contact. Returns the contact ID, journey ID and action. Not idempotent on add: re-entering can re-run journey steps, depending on the journey's re-entry setting. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `journeyId` | string | yes |  | Journey. Journey to add the contact to or remove it from. A value the product loads from the provider, such as an id; write the value itself. |
| `action` | string | yes |  | Add or remove. Select whether to add or remove the contact from the journey. One of `"Add"`, `"Remove"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `journeyId`: Journey ID
- `action`: Action

### `tarvent_update_contact_status`

**Subscribe/Unsubscribe Contact From Audience.** Sets one Tarvent contact's subscription status to subscribed (ACTIVE) or unsubscribed (OPT_OUT) by contact ID. Unsubscribing stops campaign email to the contact but keeps the record and can be reversed. Use for consent changes; to block an address account-wide use Add Contact To Suppression List. Idempotent: it sets an absolute status. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |
| `action` | string | yes |  | Status. Select whether to subscribe or unsubscribe the contact. One of `"ACTIVE"`, `"OPT_OUT"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `status`: Status

### `tarvent_create_audience_group`

**Create An Audience Group.** Creates a new static group in a Tarvent audience (name up to 100 characters, optional description up to 255), optionally public so it appears as a question on forms. Use to set up a segment before assigning contacts. Returns the new group with its ID. Not idempotent: each call creates another group, even with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience to create the group in. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Group name. Enter the group name. (100 character limit) |
| `description` | string | no |  | Group description. What the group is for (255 character limit). If the group is public this description shows in forms that have the groups question. |
| `isPublic` | string | yes | `"false"` | Public group. Public groups are shown in forms with the groups question. One of `"true"`, `"false"`. |

Output fields:

- `id`: Group ID
- `name`: Name
- `description`: Description
- `isPublic`: Public (boolean)
- `isDynamic`: Dynamic (boolean)

### `tarvent_update_journey_status`

**Start/Stop Journey.** Starts or stops a whole Tarvent automation journey by journey ID (not one contact; use Add/Remove A Contact From A Journey for that). Starting a journey can begin sending its emails to every contact it targets. Returns the journey ID and action. Not marked idempotent: Tarvent may reject starting a journey that is already running. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `journeyId` | string | yes |  | Journey. Journey to start or stop. A value the product loads from the provider, such as an id; write the value itself. |
| `action` | string | yes |  | Action. Select whether to start or stop the journey. One of `"Start"`, `"Stop"`. |

Output fields:

- `success`: Success (boolean)
- `journeyId`: Journey ID
- `action`: Action

### `tarvent_create_transaction`

**Send A Transactional Email.** Sends one transactional email through Tarvent, optionally ignoring the account suppression filters. Human-only; agents use the AI variant, which always respects suppression filters. Not idempotent: every call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupName` | string | no |  | Transaction group name. Choose an existing group name or use "Custom" to enter a new group name. This name is used for reporting. A value the product loads from the provider, such as an id; write the value itself. |
| `fromEmail` | string | yes |  | From email. Enter who this transaction is from. |
| `fromName` | string | no |  | From name. Enter a friendly name for who this transaction is from. |
| `toEmail` | string | yes |  | To email. Enter the email that the transaction should be sent to. |
| `ccEmail` | array | no | `[]` | CC Emails. Enter emails that this transaction should be CC'd to. Each item: { `email`? }. |
| `bccEmail` | array | no | `[]` | BCC Emails. Enter emails that this transaction should be BCC'd to. Each item: { `email`? }. |
| `subject` | string | yes |  | Subject line. Enter a subject line for the transaction. |
| `replyToEmail` | string | yes |  | Reply to email. Enter the email that the replies should go to. |
| `replyToName` | string | no |  | Reply to name. Enter a friendly name the replies should go to. |
| `variables` | object | no |  | Variables. NOTE: Variable names (first column) keep only letters and numbers; any other characters are removed. |
| `templateId` | string | no |  | Template. Select which template you'd like to used for this transaction. A value the product loads from the provider, such as an id; write the value itself. |
| `mimeType` | string | no |  | Message type. If "Template" is specified, this will be ignored.. One of `"HTML"`, `"TEXT"`. |
| `content` | string | no |  | Content. To merge in variables, you must use the syntax [[Tx.VariableData.VariableName]] (ex. Variable name is FirstName, merge syntax would be [[Tx.VariableData.FirstName]]) If "Template" is specified, this will be ignored. |
| `ignoreSuppressCheck` | string | no | `"false"` | Ignore suppression filters. Select if the suppression filters on your account should be ignored for this transaction. Leave as "Do not ignore" unless you are sure the recipient wants this email. One of `"true"`, `"false"`. |

Output fields:

- `requestId`: Request ID
- `transactionId`: Transaction ID
- `recipients`: Recipients
- `recipients[].emailAddress`: Email (email)
- `recipients[].transactionId`: Transaction ID
- `recipients[].sent`: Accepted (boolean)
- `recipients[].errorCode`: Error Code
- `recipients[].errorMsg`: Error Message

### `tarvent_create_transaction_ai`

**Send A Transactional Email (AI).** Sends one transactional email through Tarvent to one TO recipient (with optional CC/BCC), using either an existing template ID or inline HTML/plain-text content with merge variables. Use for individual triggered messages such as receipts or confirmations, never for bulk marketing. Requires the paid Transactional Email API add-on and uses credits. Always respects the account suppression filters. Fails if Tarvent rejects the TO recipient; CC/BCC rejections are reported per recipient in the output. Not idempotent: every call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromEmail` | string | yes |  | From email. Enter who this transaction is from. |
| `fromName` | string | no |  | From name. Enter a friendly name for who this transaction is from. |
| `toEmail` | string | yes |  | To email. Enter the email that the transaction should be sent to. |
| `ccEmail` | array | no | `[]` | CC Emails. Enter emails that this transaction should be CC'd to. Each item: { `email`? }. |
| `bccEmail` | array | no | `[]` | BCC Emails. Enter emails that this transaction should be BCC'd to. Each item: { `email`? }. |
| `subject` | string | yes |  | Subject line. Enter a subject line for the transaction. |
| `replyToEmail` | string | yes |  | Reply to email. Enter the email that the replies should go to. |
| `replyToName` | string | no |  | Reply to name. Enter a friendly name the replies should go to. |
| `variables` | object | no |  | Variables. NOTE: Variable names (first column) keep only letters and numbers; any other characters are removed. |
| `mimeType` | string | no |  | Message type. If "Template" is specified, this will be ignored.. One of `"HTML"`, `"TEXT"`. |
| `content` | string | no |  | Content. To merge in variables, you must use the syntax [[Tx.VariableData.VariableName]] (ex. Variable name is FirstName, merge syntax would be [[Tx.VariableData.FirstName]]) If "Template" is specified, this will be ignored. |
| `groupName` | string | no |  | Transaction group name. Optional reporting group name. |
| `templateId` | string | no |  | Template ID. Tarvent template ID. Leave empty to send Content instead. |

Output fields:

- `requestId`: Request ID
- `transactionId`: Transaction ID
- `recipients`: Recipients
- `recipients[].emailAddress`: Email (email)
- `recipients[].transactionId`: Transaction ID
- `recipients[].sent`: Accepted (boolean)
- `recipients[].errorCode`: Error Code
- `recipients[].errorMsg`: Error Message

### `tarvent_get_transaction`

**Get Transaction.** Gets the processing and engagement status of a Tarvent transactional email by the transaction ID returned from Send A Transactional Email: one record per recipient with status, error, bounce category, open and click counts. Returns found=false with no items when the ID is unknown. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transactionId` | string | yes |  | Transaction ID. The transaction ID from Send A Transactional Email. |

Output fields:

- `found`: Found (boolean)
- `transactionId`: Transaction ID
- `items`: Recipients
- `items[].id`: Transaction ID
- `items[].requestId`: Request ID
- `items[].status`: Status
- `items[].recipient`: Recipient (email)
- `items[].recipientName`: Recipient Name
- `items[].recipientType`: Recipient Type
- `items[].from`: From (email)
- `items[].fromName`: From Name
- `items[].replyTo`: Reply To (email)
- `items[].subject`: Subject
- `items[].groupName`: Group Name
- `items[].tags`: Tags
- `items[].error`: Error
- `items[].bounceCategory`: Bounce Category
- `items[].openCount`: Opens (number)
- `items[].clickCount`: Clicks (number)
- `items[].sendCount`: Send Count (number)
- `items[].complaint`: Spam Complaint (boolean)
- `items[].unsubscribe`: Unsubscribed (boolean)
- `items[].contactId`: Contact ID
- `items[].sendAtUtc`: Send At (datetime)
- `items[].processedUtc`: Processed At (datetime)
- `items[].createdUtc`: Created At (datetime)

### `tarvent_send_campaign`

**Send Campaign.** Sends a copy of an existing, fully configured Tarvent campaign to its whole audience immediately. Every run emails the audience again. Not available to AI agents. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select which campaign to send. **NOTE:** Make sure all campaign settings are correct (from, subject, content) before configuring this automation. Every run sends the campaign to its audience again. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `campaignId`: Campaign ID
- `sendUtc`: Send Time (datetime)

### `tarvent_get_campaign_stats`

**Get Campaign Stats.** Gets the totals for one Tarvent campaign by campaign ID: sent, delivered, opens, clicks, replies, bounces, opt-outs and spam complaints, with unique counts and percentages. Use Find Campaign to get the ID. Fails if the campaign does not exist. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. The campaign ID (from Find Campaign). |

Output fields:

- `campaignId`: Campaign ID
- `totalSent`: Sent (number)
- `totalDelivered`: Delivered (number)
- `totalDeliveredPct`: Delivered % (number)
- `totalOpens`: Opens (number)
- `uniqueOpens`: Unique Opens (number)
- `uniqueOpensPct`: Unique Opens % (number)
- `totalClicks`: Clicks (number)
- `uniqueClicks`: Unique Clicks (number)
- `uniqueClicksPct`: Unique Clicks % (number)
- `clickToOpenPct`: Click-to-Open % (number)
- `totalReplies`: Replies (number)
- `uniqueReplies`: Unique Replies (number)
- `uniqueRepliesPct`: Unique Replies % (number)
- `totalBounce`: Bounces (number)
- `totalBouncePct`: Bounces % (number)
- `uniqueHardBounce`: Hard Bounces (number)
- `uniqueHardBouncePct`: Hard Bounces % (number)
- `uniqueSoftBounce`: Soft Bounces (number)
- `uniqueSoftBouncePct`: Soft Bounces % (number)
- `uniqueOptOut`: Opt-outs (number)
- `uniqueOptOutPct`: Opt-outs % (number)
- `uniqueSpam`: Spam Complaints (number)
- `uniqueSpamPct`: Spam Complaints % (number)
- `uniqueSuppressed`: Suppressed (number)
- `engagementScore`: Engagement Score (number)
- `engagementScoreAvg`: Average Engagement Score (number)
- `senderReputation`: Sender Reputation (number)
- `sendDomain`: Send Domain

### `tarvent_generate_custom_event`

**Generate A Custom Event.** Records a predefined Tarvent custom event (by its event key) for one contact (by contact ID); journeys and automations listening for that event can then run. Use Find Custom Event to get the key. Not idempotent: each call records another event occurrence. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customEventId` | string | yes |  | Custom event. The custom event to record (its key is sent). A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID. Find it in the edit contact dialog on the details page, or from Find Contact. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `eventKey`: Event Key

### `tarvent_get_audiences`

**Find Audience.** Searches Tarvent audiences whose name contains the given text and/or that have any of the given comma-separated tags; empty filters return all audiences. Returns up to 50 per call with totalCount, hasMore and nextCursor (pass it back as Cursor for more). Use to get an audience ID. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Audience name. Find audiences whose name contains this text. |
| `tags` | string | no |  | Audience tags. Find audiences with any of these tags. Separate multiple tags with a comma. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Audiences
- `items[].id`: Audience ID
- `items[].name`: Name
- `items[].companyName`: Company Name
- `items[].streetAddress`: Street Address
- `items[].streetAddress2`: Street Address 2
- `items[].addressLocality`: City
- `items[].addressRegion`: State / Region
- `items[].postalCode`: Postal Code
- `items[].addressCountry`: Country
- `items[].phone`: Phone
- `items[].website`: Website (url)
- `items[].totalContacts`: Total Contacts (number)
- `items[].totalActiveContacts`: Active Contacts (number)
- `items[].totalUnconfirmedContacts`: Unconfirmed Contacts (number)
- `items[].totalUndeliverableContacts`: Undeliverable Contacts (number)
- `items[].totalUnsubscribedContacts`: Unsubscribed Contacts (number)
- `items[].totalComplaintContacts`: Complaint Contacts (number)
- `items[].totalSuppressedContacts`: Suppressed Contacts (number)
- `items[].tags`: Tags
- `items[].customKeyDataField`: Custom Key Field
- `items[].customKeyDataField.id`: Data Field ID
- `items[].customKeyDataField.labelText`: Label
- `items[].createdUtc`: Created At (datetime)
- `items[].lastModifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `totalCount`: Total Count (number)

### `tarvent_get_audience_groups`

**Find Audience Group.** Searches the static (non-dynamic) groups of one Tarvent audience whose name contains the given text; an empty name returns all groups. Returns up to 50 per call with totalCount, hasMore and nextCursor (pass it back as Cursor for more). Use to get a group ID before adding contacts to it. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience. Audience to search. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Group name. Find groups whose name contains this text. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Groups
- `items[].id`: Group ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].isPublic`: Public (boolean)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `totalCount`: Total Count (number)

### `tarvent_create_suppression_filter`

**Add Contact To Suppression List.** Adds one email address to the Tarvent account-level suppression list (with an optional reason up to 255 characters) so no campaign or transactional email is sent to it from any audience. Reversible with Remove From Suppression List. Returns the filter ID. Not idempotent: each call creates another suppression filter record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email address. The email to add to the suppression list. |
| `reason` | string | no |  | Suppression reason. Why this contact is being suppressed (255 character limit). |

Output fields:

- `id`: Suppression Filter ID
- `localPart`: Local Part
- `domain`: Domain
- `reason`: Reason
- `createdUtc`: Created At (datetime)

### `tarvent_remove_suppression_filter`

**Remove From Suppression List.** Removes an email address from the Tarvent account-level suppression list so it can receive email again. Give the email address (every filter that exactly matches it is removed) or a suppression filter ID. Returns the removed filter IDs; removed=0 means nothing matched. Idempotent: a second call finds nothing left to remove. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email address. Remove filters for this exact email address. |
| `filterId` | string | no |  | Suppression filter ID. Or remove one filter by its ID. |

Output fields:

- `removed`: Filters Removed (number)
- `filterIds`: Removed Filter IDs

### `tarvent_get_campaigns`

**Find Campaign.** Searches Tarvent campaigns whose name contains the given text, that have any of the given comma-separated tags, and/or that are in a status (COMPLETED = sent, READY_TO_SEND, NOT_SCHEDULED = draft, PENDING = scheduled, Paused, STOPPED, SENDING_PENDING_AB_WINNER), newest first; empty filters return all campaigns. Returns up to 50 per call with totalCount, hasMore and nextCursor. Use to get a campaign ID for Get Campaign Stats. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Campaign name. Find campaigns whose name contains this text. |
| `tags` | string | no |  | Campaign tags. Find campaigns with any of these tags. Separate multiple tags with a comma. |
| `status` | string | no |  | Campaign status. One of `"COMPLETED"`, `"READY_TO_SEND"`, `"NOT_SCHEDULED"`, `"PENDING"`, `"Paused"`, `"STOPPED"`, `"SENDING_PENDING_AB_WINNER"`. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Campaigns
- `items[].id`: Campaign ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].audienceId`: Audience ID
- `items[].sendStatus`: Send Status
- `items[].tags`: Tags
- `items[].mvWinType`: Multivariate Win Type
- `items[].timeJumper`: Time Jumper (boolean)
- `items[].scheduledToSendUtc`: Scheduled To Send At (datetime)
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `totalCount`: Total Count (number)

### `tarvent_get_custom_event`

**Find Custom Event.** Searches the custom event definitions in a Tarvent account whose name contains the given text; an empty name returns all. Returns up to 50 per call with hasMore and nextCursor. The key field is what Generate A Custom Event needs. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Custom event name. Find custom events whose name contains this text. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Custom Events
- `items[].id`: Custom Event ID
- `items[].key`: Event Key
- `items[].name`: Name
- `items[].description`: Description
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `tarvent_get_journey`

**Find Journey.** Searches Tarvent automation journeys whose name contains the given text, that have any of the given comma-separated tags, and/or with run status RUNNING or NOT_RUNNING; empty filters return all journeys. Returns up to 50 per call with hasMore and nextCursor (pass it back as Cursor for more). Use to get a journey ID. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Journey name. Find journeys whose name contains this text. |
| `tags` | string | no |  | Journey tags. Find journeys with any of these tags. Separate multiple tags with a comma. |
| `status` | string | no |  | Journey status. One of `"RUNNING"`, `"NOT_RUNNING"`. |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Journeys
- `items[].id`: Journey ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].audienceId`: Audience ID
- `items[].status`: Status
- `items[].reEntryType`: Re-entry Type
- `items[].tags`: Tags
- `items[].totalEmailNodes`: Email Steps (number)
- `items[].totalNotificationEmailNodes`: Notification Email Steps (number)
- `items[].totalSiteNotificationNodes`: Site Notification Steps (number)
- `items[].totalSMSNodes`: SMS Steps (number)
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `tarvent_list_tags`

**List Tags.** Lists the tag names used in the Tarvent account with how often each is used, up to 50 per call with hasMore and nextCursor. Use to pick existing tag names before tagging contacts. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `50` | Limit. Maximum number of results to return (1-50). Use the returned Next Cursor to get more. |
| `cursor` | string | no |  | Cursor. Next Cursor from a previous run, to get the next page of results. |

Output fields:

- `items`: Tags
- `items[].name`: Tag
- `items[].count`: Times Used (number)
- `items[].type`: Entity Type
- `items[].isSystem`: System Tag (boolean)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `custom_api_call`

**Custom API Call.** Sends any request to the Tarvent API at https://api.tarvent.com (normally POST /graphql with a query and variables) using the connection API key and account ID, for operations the other actions do not cover. Returns the status, headers and body; GraphQL errors appear in body.errors with HTTP 200. Can change data when the query is a mutation. Needs authentication.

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body

### `tarvent_create_audience_group_ai`

**Create Audience Group (AI).** Creates a static group in a Tarvent audience: audience ID, name (up to 100 characters), optional description (up to 255) and whether it is public (shown on forms). Returns the group with its ID. Not idempotent: each call creates another group, so check Find Audience Groups first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `name` | string | yes |  | Name. Group name (100 character limit). |
| `description` | string | no |  | Description. What the group is for (255 character limit). |
| `isPublic` | boolean | no | `false` | Public. Show the group on forms with the groups question. |

Output fields:

- `id`: Group ID
- `name`: Name
- `description`: Description
- `isPublic`: Public (boolean)
- `isDynamic`: Dynamic (boolean)

### `tarvent_delete_contact_ai`

**Delete Contact (AI).** Permanently deletes one Tarvent contact (audience ID + contact ID) with its history; this cannot be undone, so only do it when the user asked to delete. To stop emailing someone use Subscribe/Unsubscribe Contact instead. Fails if the contact does not exist. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact or List Contacts). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `audienceId`: Audience ID

### `tarvent_find_audience_groups_ai`

**Find Audience Groups (AI).** Searches the static groups of one Tarvent audience whose name contains the given text (empty returns all), up to 50 per call with totalCount, hasMore and nextCursor. Use to get a group ID. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `name` | string | no |  | Name contains. Text the group name contains. |
| `limit` | number | no |  | Limit. Results per page, 1-50 (default 50). |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Groups
- `items[].id`: Group ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].isPublic`: Public (boolean)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `totalCount`: Total Count (number)

### `tarvent_find_contact_ai`

**Find Contact (AI).** Looks up one Tarvent contact in an audience by email or by contact ID (give exactly one). Returns found=false and contact=null when nothing matches. With a custom identifier the email lookup returns the first match. To list many contacts use List Contacts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `email` | string | no |  | Email. Find by email. Leave empty when using Contact ID. |
| `contactId` | string | no |  | Contact ID. Find by contact ID. Leave empty when using email. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.status`: Status
- `contact.tags`: Tags
- `contact.groups`: Groups
- `contact.groups[].id`: Group ID
- `contact.groups[].name`: Group Name
- `contact.rating`: Rating (number)
- `contact.streetAddress`: Street Address
- `contact.streetAddress2`: Street Address 2
- `contact.addressLocality`: City
- `contact.addressRegion`: State / Region
- `contact.postalCode`: Postal Code
- `contact.addressCountry`: Country
- `contact.timeZone`: Time Zone
- `contact.language`: Language
- `contact.sendFormat`: Send Format
- `contact.optInUtc`: Opted In At (datetime)
- `contact.confirmedUtc`: Confirmed At (datetime)
- `contact.optOutUtc`: Opted Out At (datetime)
- `contact.profileFields`: Profile Fields
- `contact.profileFields[].id`: Profile Field ID
- `contact.profileFields[].dataField`: Data Field
- `contact.profileFields[].dataField.id`: Data Field ID
- `contact.profileFields[].dataField.labelText`: Label
- `contact.profileFields[].value`: Value
- `contact.createdUtc`: Created At (datetime)
- `contact.modifiedUtc`: Modified At (datetime)

### `tarvent_list_contacts_ai`

**List Contacts (AI).** Lists contacts in a Tarvent audience, optionally only one group or segment ID, up to 50 per call. Returns items, hasMore and nextCursor; pass nextCursor as cursor for the next page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `groupId` | string | no |  | Group ID. Only contacts in this group or segment. |
| `limit` | number | no |  | Limit. Results per page, 1-50 (default 50). |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Contacts
- `items[].id`: Contact ID
- `items[].email`: Email (email)
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].status`: Status
- `items[].tags`: Tags
- `items[].groups`: Groups
- `items[].groups[].id`: Group ID
- `items[].groups[].name`: Group Name
- `items[].rating`: Rating (number)
- `items[].streetAddress`: Street Address
- `items[].streetAddress2`: Street Address 2
- `items[].addressLocality`: City
- `items[].addressRegion`: State / Region
- `items[].postalCode`: Postal Code
- `items[].addressCountry`: Country
- `items[].timeZone`: Time Zone
- `items[].language`: Language
- `items[].sendFormat`: Send Format
- `items[].optInUtc`: Opted In At (datetime)
- `items[].confirmedUtc`: Confirmed At (datetime)
- `items[].optOutUtc`: Opted Out At (datetime)
- `items[].profileFields`: Profile Fields
- `items[].profileFields[].id`: Profile Field ID
- `items[].profileFields[].dataField`: Data Field
- `items[].profileFields[].dataField.id`: Data Field ID
- `items[].profileFields[].dataField.labelText`: Label
- `items[].profileFields[].value`: Value
- `items[].createdUtc`: Created At (datetime)
- `items[].modifiedUtc`: Modified At (datetime)
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `tarvent_record_custom_event_ai`

**Record Custom Event (AI).** Records a predefined Tarvent custom event for one contact; journeys listening for it can then run. Give the contact ID and the event key (the key field from Find Custom Event, not its ID). Not idempotent: each call records another occurrence. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact or List Contacts). |
| `eventKey` | string | yes |  | Event key. The custom event key (from Find Custom Event). |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `eventKey`: Event Key

### `tarvent_set_contact_group_membership_ai`

**Add or Remove Contact From Group (AI).** Adds one Tarvent contact to, or removes it from, one static audience group. Give the audience ID, group ID (from Find Audience Groups), contact ID and action ADD or REMOVE. Not idempotent: Tarvent may reject adding a contact that is already in the group. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `groupId` | string | yes |  | Group ID. The audience group ID (from Find Audience Groups). |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact or List Contacts). |
| `action` | string | yes |  | Action. ADD to or REMOVE from the group. One of `"ADD"`, `"REMOVE"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `groupId`: Group ID
- `audienceId`: Audience ID
- `action`: Action

### `tarvent_set_contact_journey_ai`

**Enter or Exit Contact From Journey (AI).** Enters one Tarvent contact into an automation journey (ENTER), which can start the journey emails for that contact, or removes it (EXIT). Give the contact ID and journey ID (from Find Journey). Not idempotent: entering again can re-run journey steps. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact or List Contacts). |
| `journeyId` | string | yes |  | Journey ID. The journey ID (from Find Journey). |
| `action` | string | yes |  | Action. ENTER or EXIT the journey. One of `"ENTER"`, `"EXIT"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `journeyId`: Journey ID
- `action`: Action

### `tarvent_set_contact_tags_ai`

**Add or Remove Contact Tags (AI).** Adds tags to, or removes tags from, one Tarvent contact. Give the audience ID, contact ID, the tag names (1-100, free text) and action ADD or REMOVE. Existing tags not listed are kept. Idempotent: tags behave as a set. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact or List Contacts). |
| `tags` | array | yes |  | Tags. Tag names to add or remove. |
| `action` | string | yes |  | Action. ADD or REMOVE the tags. One of `"ADD"`, `"REMOVE"`. |

Output fields:

- `success`: Success (boolean)
- `contactId`: Contact ID
- `action`: Action
- `tags`: Tags

### `tarvent_set_journey_status_ai`

**Start or Stop Journey (AI).** Starts (START) or stops (STOP) a whole Tarvent automation journey by journey ID; starting can begin sending its emails to every contact it targets, so only start when the user asked for it. To move one contact use Enter or Exit Contact From Journey. Not idempotent: Tarvent may reject starting a running journey. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `journeyId` | string | yes |  | Journey ID. The journey ID (from Find Journey). |
| `action` | string | yes |  | Action. START or STOP the journey. One of `"START"`, `"STOP"`. |

Output fields:

- `success`: Success (boolean)
- `journeyId`: Journey ID
- `action`: Action

### `tarvent_update_contact_ai`

**Update Contact (AI).** Changes fields of an existing Tarvent contact given its audience ID and contact ID; only the fields you pass change, nothing is cleared. Can change the email address, names, address, language (culture code or Auto) and time zone (IANA name or Auto). Use Add or Remove Contact Tags and Add or Remove Contact From Group for tags and groups, and Create or Update Contact to add a contact by email. Fails if the contact does not exist. Idempotent: the same input sets the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID. |
| `contactId` | string | yes |  | Contact ID. The Tarvent contact ID (from Find Contact). |
| `email` | string | no |  | New email. |
| `firstName` | string | no |  | First name. |
| `lastName` | string | no |  | Last name. |
| `streetAddress` | string | no |  | Street address. |
| `streetAddress2` | string | no |  | Street address 2. |
| `addressLocality` | string | no |  | City. |
| `addressRegion` | string | no |  | State / Region. |
| `postalCode` | string | no |  | Postal code. |
| `addressCountry` | string | no |  | Country. |
| `language` | string | no |  | Language. |
| `timeZone` | string | no |  | Time zone. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `status`: Status
- `tags`: Tags
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `rating`: Rating (number)
- `streetAddress`: Street Address
- `streetAddress2`: Street Address 2
- `addressLocality`: City
- `addressRegion`: State / Region
- `postalCode`: Postal Code
- `addressCountry`: Country
- `timeZone`: Time Zone
- `language`: Language
- `sendFormat`: Send Format
- `optInUtc`: Opted In At (datetime)
- `confirmedUtc`: Confirmed At (datetime)
- `optOutUtc`: Opted Out At (datetime)
- `profileFields`: Profile Fields
- `profileFields[].id`: Profile Field ID
- `profileFields[].dataField`: Data Field
- `profileFields[].dataField.id`: Data Field ID
- `profileFields[].dataField.labelText`: Label
- `profileFields[].value`: Value
- `createdUtc`: Created At (datetime)
- `modifiedUtc`: Modified At (datetime)

### `tarvent_upsert_contact_ai`

**Create or Update Contact (AI).** Creates a Tarvent contact in an audience by email, or updates the contact that already has that email (set ifExists=FAIL to fail instead). Optional name and address fields are set, and comma-separated group IDs and tag names are added; existing groups and tags are never removed. customFields maps data field IDs to values (GDPR fields take 1 or 0). Empty fields are not sent. Returns the contact with its ID. To change a known contact by ID, for example its email, use Update Contact. Repeating the same call leaves the same contact, but groups and tags only ever grow. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `audienceId` | string | yes |  | Audience ID. The Tarvent audience ID (from Find Audience). |
| `email` | string | yes |  | Email. The contact email. |
| `ifExists` | string | no |  | If the email exists. What to do when a contact with this email already exists (default: update it). One of `"UPDATE"`, `"FAIL"`. |
| `firstName` | string | no |  | First name. |
| `lastName` | string | no |  | Last name. |
| `streetAddress` | string | no |  | Street address. |
| `streetAddress2` | string | no |  | Street address 2. |
| `addressLocality` | string | no |  | City. |
| `addressRegion` | string | no |  | State / Region. |
| `postalCode` | string | no |  | Postal code. |
| `addressCountry` | string | no |  | Country. |
| `groupIds` | string | no |  | Group IDs. Audience group IDs to add the contact to. Separate multiple IDs with a comma. |
| `tags` | string | no |  | Tags. Tag names to add. Separate multiple tags with a comma. |
| `customFields` | object | no |  | Custom fields. Data field ID to value. |

Output fields:

- `id`: Contact ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `status`: Status
- `tags`: Tags
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `rating`: Rating (number)
- `streetAddress`: Street Address
- `streetAddress2`: Street Address 2
- `addressLocality`: City
- `addressRegion`: State / Region
- `postalCode`: Postal Code
- `addressCountry`: Country
- `timeZone`: Time Zone
- `language`: Language
- `sendFormat`: Send Format
- `optInUtc`: Opted In At (datetime)
- `confirmedUtc`: Confirmed At (datetime)
- `optOutUtc`: Opted Out At (datetime)
- `profileFields`: Profile Fields
- `profileFields[].id`: Profile Field ID
- `profileFields[].dataField`: Data Field
- `profileFields[].dataField.id`: Data Field ID
- `profileFields[].dataField.labelText`: Label
- `profileFields[].value`: Value
- `createdUtc`: Created At (datetime)
- `modifiedUtc`: Modified At (datetime)
