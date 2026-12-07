# ConnectUC

Business phone system for calls, texts and contacts.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-connectuc'
```

Categories: COMMUNICATION. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

## Actions

### `create-contact`

**Create Contact.** Creates a new contact in a ConnectUC user's address book under the given domain and subscriber. Use when an agent needs to add a person (name, phone numbers, optional email, company, and tags) to a user's contacts. Not idempotent: each call adds another contact record, so calling it repeatedly with the same input creates duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Pick a domain to list its users. A value the product loads from the provider, such as an id; write the value itself. |
| `user` | string | yes |  | User. The user whose address book gets the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `first_name` | string | yes |  | First Name. |
| `last_name` | string | yes |  | Last Name. |
| `email` | string | no |  | Email. |
| `phones` | array | yes |  | Phone Numbers. Add one number per entry. |
| `company` | string | no |  | Company. |
| `tags` | array | no |  | Tags. Add one tag per entry. |

### `do-not-disturb`

**Set Do Not Disturb.** Sets a ConnectUC user's Do Not Disturb (DND) state to on or off via the DND checkbox, for the given domain and subscriber. Use when an agent needs to silence or re-enable a user's incoming calls. Idempotent: it sets DND to an absolute on/off value, so repeating the same call leaves the user in the same final state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Pick a domain to list its users. A value the product loads from the provider, such as an id; write the value itself. |
| `user` | string | yes |  | User. The user whose status changes. A value the product loads from the provider, such as an id; write the value itself. |
| `dnd` | boolean | yes | `false` | Do Not Disturb. On turns Do Not Disturb on; off turns it off. |

### `find-cdr`

**Find Call Record.** Looks up a single Call Detail Record (CDR) for the authenticated user by its original call ID (origCallid). Use when an agent has a call ID and needs that call's details, such as before updating its notes. Idempotent: it is a read-only lookup that does not modify anything. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `origCallid` | string | yes |  | Original Call ID. The Original Call ID from a New Call Record trigger. |

### `initiate-call`

**Initiate Call.** Places an outbound (click-to-call) phone call from a specific ConnectUC device/extension to a destination number, under the given domain and subscriber. Use when an agent needs to ring a user's device and connect it to a phone number. Not idempotent: each call starts a new outbound call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Pick a domain to list its users. A value the product loads from the provider, such as an id; write the value itself. |
| `user` | string | yes |  | User. The user placing the call. A value the product loads from the provider, such as an id; write the value itself. |
| `device` | string | yes |  | Device. The user's phone or app that places the call. A value the product loads from the provider, such as an id; write the value itself. |
| `toNumber` | string | yes |  | Number to Call. |

### `send-sms`

**Send SMS.** Sends an SMS/MMS text message from a ConnectUC sender number to one or more recipient phone numbers, optionally with media attachment URLs. Use when an agent needs to text a person or group. Not idempotent: each call sends a new message (a fresh reference ID is generated per call), so repeating it delivers duplicate texts. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sender` | string | yes |  | From Number. Your ConnectUC number the text is sent from. A value the product loads from the provider, such as an id; write the value itself. |
| `recipients` | array | yes |  | To. Phone numbers to text, one per entry. |
| `content` | string | yes |  | Message. |
| `attachment_urls` | array | no |  | Media URLs. Public links to images or files to send with the text. |

### `update-cdr`

**Update Call Record.** Updates the notes on an existing Call Detail Record (CDR) for the authenticated user, setting a required note plus optional disposition and reason. Use when an agent needs to annotate a known call with an outcome or comment; requires the CDR ID. Idempotent: it overwrites the same fields on the identified CDR, so repeating the call with the same input yields the same final state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cdrId` | string | yes |  | Call Record ID. The ID from a New Call Record trigger. |
| `note` | string | yes |  | Note. |
| `disposition` | string | no |  | Disposition. |
| `reason` | string | no |  | Reason. |
