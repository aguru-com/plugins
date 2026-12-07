# OpenPhone

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-open-phone'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Enter your OpenPhone API key. You can generate one from the API tab in your workspace settings.

## Actions

### `send_message`

**Send Message.** Sends an SMS/MMS text message from one of the workspace's OpenPhone numbers to a recipient. Choose this to programmatically text a contact or phone number. Requires the sending OpenPhone number (E.164 like +15555555555 or a phone-number ID) and exactly one recipient number in E.164 format; content must be 1-1600 characters. Not idempotent — each call sends a new message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `from` | string | yes |  | From. Your OpenPhone number with country code, or its ID (PN…). |
| `to` | array | yes |  | To. Each item: { `phoneNumber` }. |
| `content` | string | yes |  | Message. Plain text, up to 1,600 characters. |
| `userId` | string | no |  | User ID. OpenPhone user to send as. Empty: the number's owner. |
| `setInboxStatus` | string | no |  | Inbox Status. Choose Done to mark the conversation done after sending. One of `"done"`. |

### `create_contact`

**Create Contact.** Creates a new contact in the OpenPhone workspace with optional emails, phone numbers, company, role, and custom fields. Choose this when adding a brand-new person; use Update Contact to modify an existing one. First name is required. Not idempotent — each call creates a separate contact even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | yes |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `company` | string | no |  | Company. |
| `role` | string | no |  | Role. |
| `emails` | array | no |  | Email Addresses. Each email needs a label, such as work or personal. Each item: { `name`, `value` }. |
| `phoneNumbers` | array | no |  | Phone Numbers. Each number needs a label, such as mobile or work. Each item: { `name`, `value` }. |
| `customFields` | array | no |  | Custom Fields. Values for custom fields set up in OpenPhone. Each item: { `key`, `value` }. |
| `createdByUserId` | string | no |  | Created By User ID. OpenPhone user shown as the creator. |
| `source` | string | no | `"public-api"` | Source. Where the contact came from. Defaults to public-api. |
| `sourceUrl` | string | no |  | Source URL. A link to the contact in the system it came from. |
| `externalId` | string | no |  | External ID. The contact's ID in another system, up to 75 characters. |

### `update_contact`

**Update Contact.** Updates an existing OpenPhone contact identified by its contact ID, changing any of name, company, role, emails, phone numbers, custom fields, or source. Choose this to modify a contact that already exists rather than create one. Requires a valid contact ID and at least one field to change; supplied email/phone arrays replace the existing ones. Idempotent — re-applying the same field values leaves the contact in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact. Shows up to 2,000 contacts, sorted by name. A value the product loads from the provider, such as an id; write the value itself. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `company` | string | no |  | Company. |
| `role` | string | no |  | Role. |
| `emails` | array | no |  | Email Addresses. Each email needs a label, such as work or personal. Each item: { `name`, `value`?, `id`? }. |
| `phoneNumbers` | array | no |  | Phone Numbers. Each number needs a label, such as mobile or work. Each item: { `name`, `value`?, `id`? }. |
| `customFields` | array | no |  | Custom Fields. Values for custom fields set up in OpenPhone. Each item: { `key`, `value`?, `id`? }. |
| `source` | string | no |  | Source. Where the contact came from. |
| `sourceUrl` | string | no |  | Source URL. A link to the contact in the system it came from. |
| `externalId` | string | no |  | External ID. The contact's ID in another system, up to 75 characters. |

### `get_call_summary`

**Get Call Summary.** Retrieves the AI-generated summary of a single call identified by its call ID (format AC...). Choose this to fetch the post-call summary text for a known call. Requires a valid call ID and an OpenPhone Business plan (summaries are unavailable otherwise). Idempotent read-only lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | string | yes |  | OpenPhone Number. The OpenPhone number the call was on. A value the product loads from the provider, such as an id; write the value itself. |
| `participantNumber` | string | yes |  | Participant Phone Number. The other person's number, from your contacts. A value the product loads from the provider, such as an id; write the value itself. |
| `callId` | string | yes |  | Call. The call to summarize. A value the product loads from the provider, such as an id; write the value itself. |
