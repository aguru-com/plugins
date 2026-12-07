# VBOUT

Marketing automation platform for agencies

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-vbout'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
>
> 1. In VBOUT, click your profile picture (top right) and open **Settings**.
> 2. Open **API Integrations**.
> 3. Copy the key under **API USER KEY**.

## Actions

### `vbout_add_contact`

**Add Contact to List.** Adds a new contact (by email) to a specific VBOUT email list, with an initial subscription status and optional custom field values. Use to subscribe or import someone into a list. Requires the target list ID and email; not idempotent, as each call adds the contact again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `status` | string | yes |  | Contact Status. One of `"0"`, `"1"`, `"2"`, `"3"`. |
| `ipaddress` | string | no |  | IP Address. Where the contact signed up from. |
| `listid` | string | yes |  | Email List. The list's custom fields appear below once you pick it. A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | List Fields. An object whose fields depend on other inputs; the product shows them. |

### `vbout_add_tag`

**Add Tags to Contact.** Adds one or more tags to an existing VBOUT contact identified by email. Use to label or segment a contact. Accepts a list of tag names; not idempotent, as it appends tags on each call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `tagname` | array | yes |  | Tags. |

### `vbout_create_email_list`

**Create Email List.** Creates a new VBOUT email list with optional subscription settings (sender, reply-to, confirmation and notification emails/messages). Use to set up a new audience before adding contacts or sending campaigns. Only the list name is required; not idempotent, as each call creates a new list. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `email_subject` | string | no |  | Email Subject. Default subject of this list's subscription emails. |
| `reply_to` | string | no |  | Reply To. |
| `fromemail` | string | no |  | From Email. |
| `from_name` | string | no |  | From Name. |
| `notify_email` | string | no |  | Notify Email. Receives a notification when someone subscribes. |
| `success_email` | string | no |  | Success Email. Email sent when someone subscribes. |
| `success_message` | string | no |  | Success Message. Shown after someone subscribes. |
| `error_message` | string | no |  | Error Message. Shown when a subscription fails. |
| `confirmation_email` | string | no |  | Confirmation Email. Email asking new subscribers to confirm. |
| `confirmation_message` | string | no |  | Confirmation Message. Shown after someone confirms their subscription. |

### `vbout_add_email_marketing_campaign`

**Create Email Marketing Campaign.** Creates a new VBOUT email marketing campaign targeting one or more email lists, either standard or automated type. Use to set up an email send to existing recipients. Requires recipient list(s), name, subject, sender details, and message body; not idempotent, as each call creates a separate campaign. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lists` | array | yes |  | Email Lists. Everyone on these lists receives the campaign. Values the product loads from the provider, such as ids; write an array of them. |
| `name` | string | yes |  | Name. |
| `subject` | string | yes |  | Subject. |
| `type` | string | yes | `"standard"` | Type. One of `"standard"`, `"automated"`. |
| `fromemail` | string | yes |  | From Email. |
| `from_name` | string | yes |  | From Name. |
| `reply_to` | string | yes |  | Reply To. |
| `body` | string | yes |  | Body. |

### `vbout_create_social_media_message`

**Create Social Media Message.** Publishes a message to one connected VBOUT social media account on a chosen channel (Twitter, LinkedIn, or Facebook). Use to post content to social media. Requires the message text, the channel, and the specific account/profile ID on that channel; not idempotent, as each call creates a new post. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `channel` | string | yes |  | Network. One of `"twitter"`, `"linkedin"`, `"facebook"`. |
| `channelid` | string | yes |  | Account. A value the product loads from the provider, such as an id; write the value itself. |
| `message` | string | yes |  | Message. |

### `vbout_get_contact_by_email`

**Get Contact by Email.** Looks up a VBOUT contact by email address, optionally scoped to a specific email list. Use to fetch a contact record or resolve its ID before updating, tagging, or unsubscribing. The email is required; this is a read-only lookup and is idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `listid` | string | no |  | Email List. Leave empty to search all your lists. A value the product loads from the provider, such as an id; write the value itself. |

### `vbout_get_email_list`

**Get Email List.** Retrieves details of a specific VBOUT email list, including its configured custom fields. Use to inspect a list or discover its custom field names before adding or updating contacts. Requires the list ID; this is a read-only lookup and is idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listid` | string | yes |  | Email List. A value the product loads from the provider, such as an id; write the value itself. |

### `vbout_remove_tag`

**Remove Tags from Contact.** Removes one or more tags from an existing VBOUT contact identified by email. Use to unlabel or re-segment a contact. Tag names are passed as a comma-separated string; idempotent, since removing already-absent tags yields the same end state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `tagname` | string | yes |  | Tags. Separate several tags with commas. |

### `vbout_unsubscribe_contact`

**Unsubscribe Contact.** Sets an existing VBOUT contact to unsubscribed status within a given email list, looking the contact up by email first. Use to opt a contact out of a list. Requires the contact email and list ID; idempotent, since re-running leaves the contact in the same unsubscribed state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `listid` | string | yes |  | Email List. The contact is unsubscribed from this list. A value the product loads from the provider, such as an id; write the value itself. |

### `vbout_update_contact`

**Update Contact.** Updates an existing VBOUT contact (found by email) with a new status, IP address, and custom field values for a given list. Use to modify an already-subscribed contact rather than add a new one. Requires the contact email and list ID; idempotent, since re-applying the same values yields the same record state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The contact is found by this email in the list below. |
| `listid` | string | yes |  | Email List. The list's custom fields appear below once you pick it. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Contact Status. One of `"0"`, `"1"`, `"2"`, `"3"`. |
| `ipaddress` | string | no |  | IP Address. Where the contact signed up from. |
| `fields` | object | yes |  | List Fields. An object whose fields depend on other inputs; the product shows them. |
