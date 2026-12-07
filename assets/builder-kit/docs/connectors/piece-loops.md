# Loops

Loops is an email platform for sending beautiful transactional and marketing emails. Manage contacts, trigger automations with events, and send transactional emails from your workflows.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-loops'
```

Categories: COMMUNICATION, MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Loops API key. Generate one at [Settings → API](https://app.loops.so/settings?page=api) in your Loops dashboard.

## Actions

### `create_contact`

**Create Contact.** Creates a new contact in Loops keyed on email, optionally setting name, internal user ID, marketing subscription status, user group, source, mailing-list memberships, and custom properties. Errors if a contact with that email already exists; use update_contact to change or upsert an existing contact. Returns the new contact ID. Not idempotent: a second call with the same email fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address of the contact. |
| `userId` | string | no |  | User ID. Your internal user ID for this contact. |
| `subscribed` | string | no | `"default"` | Subscribed to Marketing. Marketing subscription status. "Default" lets Loops apply its default (subscribed). One of `"default"`, `"true"`, `"false"`. |
| `firstName` | string | no |  | First Name. The contact's first name. |
| `lastName` | string | no |  | Last Name. The contact's last name. |
| `userGroup` | string | no |  | User Group. A group/segment to assign to this contact. |
| `source` | string | no |  | Source. Where this contact came from (e.g. "signup-form", "import"). |
| `mailingLists` | object | no |  | Mailing Lists. Mailing list IDs as keys with `true` (subscribe) or `false` (unsubscribe) as values. Use "List Mailing Lists" to find the IDs. |
| `customProperties` | object | no |  | Custom Properties. Additional contact properties as key-value pairs. Use "List Contact Properties" to find the keys. Reserved fields (email, firstName, lastName, userId, subscribed, userGroup, source, mailingLists) are ignored here. |

Output fields:

- `success`: Success (boolean)
- `id`: Contact ID

### `update_contact`

**Update Contact.** Upserts a Loops contact matched by email or internal user ID (at least one required). If both are given, Loops matches on either one and overwrites the other on the matched contact. Send only one unless you mean to change the other.. Only the fields you send are changed; omitted fields keep their current values. Use to change subscription status, names, mailing lists or custom properties. Idempotent: repeating the same update converges on the same contact state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. The email address of the contact. Required unless User ID is given. |
| `userId` | string | no |  | User ID. Your internal user ID of the contact. Required unless Email is given. |
| `subscribed` | string | no | `"default"` | Subscribed to Marketing. Marketing subscription status. "Default" leaves the current status unchanged. One of `"default"`, `"true"`, `"false"`. |
| `firstName` | string | no |  | First Name. The contact's first name. |
| `lastName` | string | no |  | Last Name. The contact's last name. |
| `userGroup` | string | no |  | User Group. A group/segment to assign to this contact. |
| `source` | string | no |  | Source. Where this contact came from (e.g. "signup-form", "import"). |
| `mailingLists` | object | no |  | Mailing Lists. Mailing list IDs as keys with `true` (subscribe) or `false` (unsubscribe) as values. Use "List Mailing Lists" to find the IDs. |
| `customProperties` | object | no |  | Custom Properties. Additional contact properties as key-value pairs. Use "List Contact Properties" to find the keys. Reserved fields (email, firstName, lastName, userId, subscribed, userGroup, source, mailingLists) are ignored here. |

Output fields:

- `success`: Success (boolean)
- `id`: Contact ID

### `send_event`

**Send Event.** Sends a named event for a contact to Loops, which can trigger email automations configured in the dashboard. The contact is identified by email or internal user ID (at least one required) and is created if missing. If both are given, Loops matches on either one and overwrites the other on the matched contact. Send only one unless you mean to change the other. Can attach event properties, update mailing-list memberships and set contact properties. Not idempotent: each call records a new event, unless the same idempotencyKey is reused within 24 hours (Loops then rejects it with 409). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. The email address of the contact to send the event for. |
| `userId` | string | no |  | User ID. Your internal user ID of the contact (used if email is not provided). |
| `eventName` | string | yes |  | Event Name. The name of the event to send (e.g. "signup", "purchase", "password-reset"). Must match an event set up in Loops. |
| `eventProperties` | object | no |  | Event Properties. Optional key-value pairs to attach to the event (used in email templates). |
| `mailingLists` | object | no |  | Mailing Lists. Mailing list IDs as keys with `true` (subscribe) or `false` (unsubscribe) as values. Use "List Mailing Lists" to find the IDs. |
| `contactProperties` | object | no |  | Contact Properties. Optional contact property updates to apply when the event is sent. Keys eventName, email, userId, eventProperties and mailingLists are ignored. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (up to 100 characters). Loops rejects a repeat request with the same key within 24 hours, so retries do not send twice. |

Output fields:

- `success`: Success (boolean)

### `send_transactional_email`

**Send Transactional Email.** Sends one transactional email to a single recipient using a published Loops transactional template (get its ID from list_transactional_emails), filling the template data variables and optionally adding the recipient to the audience. Not idempotent: each call delivers another email, unless the same idempotencyKey is reused within 24 hours (Loops then rejects it with 409). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | To Email. The recipient's email address. |
| `transactionalId` | string | yes |  | Transactional Email ID. The ID of the published transactional email in Loops. Use "List Transactional Emails" or copy it from the Loops dashboard. |
| `addToAudience` | boolean | no | `false` | Add to Audience. If true, the recipient will be added to your Loops audience if they are not already a contact. |
| `dataVariables` | object | no |  | Data Variables. Key-value pairs to populate dynamic variables in your email template (e.g. { "name": "Alice", "resetUrl": "https://..." }). |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (up to 100 characters). Loops rejects a repeat request with the same key within 24 hours, so retries do not send twice. |

Output fields:

- `success`: Success (boolean)

### `find_contact`

**Find Contact.** Finds a contact in Loops by their email address or user ID. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | yes |  | Search By. The field to search by. The Loops API only allows one search parameter. One of `"email"`, `"userId"`. |
| `searchValue` | string | yes |  | Value. The email address or user ID to search for. |

Output fields:

- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].email`: Email (email)
- `contacts[].firstName`: First Name
- `contacts[].lastName`: Last Name
- `contacts[].userId`: User ID
- `contacts[].source`: Source
- `contacts[].subscribed`: Subscribed (boolean)
- `contacts[].userGroup`: User Group
- `contacts[].optInStatus`: Opt-in Status
- `contacts[].mailingLists`: Mailing Lists
- `count`: Count (number)

### `find_contact_by_email`

**Find Contact by Email.** Looks up one Loops contact by exact email address. Returns found=false and contact=null when no contact has that email. Returns the contact ID, names, user ID, subscription status, user group, source, mailing-list memberships and custom properties. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The exact email address of the contact. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.userId`: User ID
- `contact.source`: Source
- `contact.subscribed`: Subscribed (boolean)
- `contact.userGroup`: User Group
- `contact.optInStatus`: Opt-in Status
- `contact.mailingLists`: Mailing Lists

### `find_contact_by_user_id`

**Find Contact by User ID.** Looks up one Loops contact by the internal user ID your system stored on it (not the Loops contact ID). Returns found=false and contact=null when no contact has that user ID. Returns the contact ID, email, names, subscription status, user group, source, mailing-list memberships and custom properties. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `userId` | string | yes |  | User ID. Your internal user ID stored on the contact. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.userId`: User ID
- `contact.source`: Source
- `contact.subscribed`: Subscribed (boolean)
- `contact.userGroup`: User Group
- `contact.optInStatus`: Opt-in Status
- `contact.mailingLists`: Mailing Lists

### `delete_contact`

**Delete Contact.** Permanently deletes one Loops contact, identified by exactly one of email or userId (fill one, leave the other empty). Cannot be undone. Not idempotent: deleting a contact that no longer exists fails with 404. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. The email address of the contact to delete. Fill this or User ID, not both. |
| `userId` | string | no |  | User ID. Your internal user ID of the contact to delete. Fill this or Email, not both. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `list_mailing_lists`

**List Mailing Lists.** Lists Loops mailing lists with their ID, name, description and whether they are public. Use the IDs as keys of mailingLists in create_contact, update_contact or send_event. Loops returns every list at once; offset and limit page through that result. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. Number of lists to skip. Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of lists to return. Leave empty to return all. |

Output fields:

- `lists`: Mailing Lists
- `lists[].id`: List ID
- `lists[].name`: Name
- `lists[].description`: Description
- `lists[].isPublic`: Public (boolean)
- `count`: Count (number)

### `list_contact_properties`

**List Contact Properties.** Lists Loops contact properties with their key, label and type (string, number, boolean or date). Set scope to "custom" for only your custom properties or "all" to include the default ones. Use the keys in customProperties of create_contact or update_contact. Loops returns every property at once; offset and limit page through that result. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `scope` | string | yes | `"all"` | Properties. Which properties to list. One of `"all"`, `"custom"`. |
| `offset` | number | no |  | Offset. Number of properties to skip. Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of properties to return. Leave empty to return all. |

Output fields:

- `properties`: Properties
- `properties[].key`: Key
- `properties[].label`: Label
- `properties[].type`: Type
- `count`: Count (number)

### `create_contact_property`

**Create Contact Property.** Creates a custom contact property in Loops with a camelCase name and a type of string, number, boolean or date. Check list_contact_properties first: creating a name that already exists fails. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. The property key in camelCase (e.g. "planName"). |
| `type` | string | yes | `"string"` | Type. The data type of the property. One of `"string"`, `"number"`, `"boolean"`, `"date"`. |

Output fields:

- `success`: Success (boolean)

### `list_transactional_emails`

**List Transactional Emails.** Lists one page of Loops transactional emails, newest first, with ID, name, data variables, published message ID and timestamps. Use the ID as transactionalId and the dataVariables names in send_transactional_email; only emails with a publishedEmailMessageId can be sent. Pass the returned nextCursor as cursor to get the next page; nextCursor is null on the last page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `perPage` | number | no |  | Page Size. Number of emails per page, from 10 to 50. Defaults to 20. |
| `cursor` | string | no |  | Cursor. The nextCursor value from a previous call. Leave empty for the first page. |

Output fields:

- `emails`: Transactional Emails
- `emails[].id`: Transactional ID
- `emails[].name`: Name
- `emails[].dataVariables`: Data Variables
- `emails[].publishedEmailMessageId`: Published Message ID
- `emails[].createdAt`: Created At (datetime)
- `emails[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `check_contact_suppression`

**Check Contact Suppression.** Checks whether one Loops contact, identified by exactly one of email or internal user ID, is suppressed (emails to them are blocked). Returns isSuppressed plus the remaining suppression-removal quota. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `identifyBy` | string | yes | `"email"` | Identify Contact By. Loops accepts exactly one identifier to check suppression. One of `"email"`, `"userId"`. |
| `value` | string | yes |  | Email or User ID. The email address or user ID of the contact, matching "Identify Contact By". |

Output fields:

- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.userId`: User ID
- `isSuppressed`: Suppressed (boolean)
- `removalQuota`: Removal Quota
- `removalQuota.limit`: Limit (number)
- `removalQuota.remaining`: Remaining (number)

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
