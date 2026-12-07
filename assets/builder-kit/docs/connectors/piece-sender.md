# Sender

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-sender'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Token

> To get your API token:
> 1. Sign in to [Sender](https://app.sender.net) and open the [API access tokens](https://app.sender.net/settings/tokens) settings.
> 2. Create a new API token.
> 3. Copy the token and paste it here. It gives full access to your account, so keep it private.

## Actions

### `add_update_subscriber`

**Add / Update Subscriber.** Upserts a subscriber in a Sender account by email: creates the contact if the email is new, otherwise updates its name, phone, group membership, and custom fields. Use to ensure a contact exists with given details before campaigns or grouping. Keyed on email, so repeating the same call is idempotent (no duplicate contact); note the optional flag that triggers automation workflows on the subscriber. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Subscriber email address. |
| `firstname` | string | no |  | First Name. Subscriber first name. |
| `lastname` | string | no |  | Last Name. Subscriber last name. |
| `phone` | string | no |  | Phone. Subscriber phone number. |
| `groups` | array | no |  | Groups. Select one or more groups. Values the product loads from the provider, such as ids; write an array of them. |
| `customFields` | JSON | no |  | Custom Fields. JSON object with custom field keys and values. |
| `triggerAutomation` | boolean | no | `false` | Trigger Automation. Whether to trigger automation workflows. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `message.text`: Text
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.email`: Email (email)
- `data.firstname`: First Name
- `data.lastname`: Last Name
- `data.phone`: Phone
- `data.phone_country`: Phone Country
- `data.phone_country.country_code`: Country Code
- `data.phone_country.phone_code`: Phone Code (number)
- `data.status`: Status
- `data.status.email`: Email Status
- `data.status.temail`: Transactional Email Status
- `data.status.sms`: SMS Status
- `data.status.tsms`: Transactional SMS Status
- `data.subscriber_tags`: Groups
- `data.subscriber_tags[].id`: Group ID
- `data.subscriber_tags[].title`: Group Title
- `data.columns`: Fields
- `data.columns[].id`: Field ID
- `data.columns[].title`: Field Title
- `data.columns[].type`: Field Type
- `data.columns[].value`: Value
- `data.source`: Source
- `data.ip_address`: IP Address
- `data.location`: Location
- `data.created`: Created (datetime)
- `data.created_utc`: Created (UTC) (datetime)
- `data.bounced_at`: Bounced At (datetime)
- `data.bounced_at_utc`: Bounced At (UTC) (datetime)
- `data.unsubscribed_at`: Unsubscribed At (datetime)
- `data.unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `create_campaign`

**Create Campaign.** Creates a new draft email campaign in a Sender account targeting one or more subscriber groups, with subject, sender name, reply-to, and content type. Use to set up a campaign for later sending (it is not sent here). Not idempotent: each call creates a separate draft, so repeating produces duplicates. Content type must be one of "editor", "html", or "text". Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Campaign Name. The name of the campaign. |
| `subject` | string | yes |  | Email Subject. The subject line of the email. |
| `from` | string | yes |  | From Name. Sender name. |
| `reply_to` | string | yes |  | Reply To. Reply-to email address. |
| `content_type` | string | yes |  | Content Type. The value must be one of "editor", "html", or "text". |
| `groups` | array | no |  | Groups. Select one or more groups. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Campaign
- `data.id`: Campaign ID
- `data.title`: Title
- `data.subject`: Subject
- `data.from`: From Name
- `data.reply_to`: Reply To (email)
- `data.preheader`: Preheader
- `data.status`: Status
- `data.editor`: Editor
- `data.language`: Language
- `data.last_action`: Last Action
- `data.schedule_time`: Scheduled For (datetime)
- `data.sent_time`: Sent At (datetime)
- `data.recipient_count`: Recipient Count (number)
- `data.sent_count`: Sent Count (number)
- `data.opens`: Opens (number)
- `data.clicks`: Clicks (number)
- `data.bounces_count`: Bounces (number)
- `data.reports`: Rates
- `data.reports.spam_percentage`: Spam % (number)
- `data.reports.hard_bounce_percentage`: Hard Bounce % (number)
- `data.reports.unsubscribe_percentage`: Unsubscribe % (number)
- `data.campaign_groups`: Group IDs
- `data.segments`: Segment IDs
- `data.send_to_all`: Send to All (number)
- `data.auto_followup_active`: Auto Follow-up Active
- `data.auto_followup_subject`: Auto Follow-up Subject
- `data.auto_followup_delay`: Auto Follow-up Delay (hours)
- `data.ecommerce_tracking_enabled`: Ecommerce Tracking
- `data.experiment_id`: Experiment ID
- `data.domain_id`: Domain ID
- `data.html`: Content
- `data.html.id`: Content ID
- `data.html.html_content`: HTML (html)
- `data.html.html_body`: HTML Body (html)
- `data.html.thumbnail_url`: Thumbnail (image)
- `data.html.has_preview`: Has Preview (boolean)
- `data.html.has_snapshots`: Has Snapshots (boolean)
- `data.html.version`: Version (number)
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `unsubscribe_subscriber`

**Unsubscribe Subscriber.** Marks a subscriber as unsubscribed in a Sender account so they stop receiving campaigns. Use to honor an opt-out or suppress a contact. Identify the subscriber by their Sender subscriber ID. Idempotent: re-running on an already-unsubscribed contact leaves them unsubscribed with no further effect. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber` | string | yes |  | Subscriber. Select a subscriber. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `delete_instance`: Delete Job

### `add_subscriber_to_group`

**Add Subscriber to Group.** Assigns a single subscriber to one or more groups/lists in a Sender account, identified by their subscriber ID. Use to segment a contact for targeted campaigns. Idempotent: adding a contact already in a group leaves membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber` | string | yes |  | Subscriber. Select a subscriber. A value the product loads from the provider, such as an id; write the value itself. |
| `groups` | array | no |  | Groups. Select one or more groups. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `message.text`: Text
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.email`: Email (email)
- `data.firstname`: First Name
- `data.lastname`: Last Name
- `data.phone`: Phone
- `data.phone_country`: Phone Country
- `data.phone_country.country_code`: Country Code
- `data.phone_country.phone_code`: Phone Code (number)
- `data.status`: Status
- `data.status.email`: Email Status
- `data.status.temail`: Transactional Email Status
- `data.status.sms`: SMS Status
- `data.status.tsms`: Transactional SMS Status
- `data.subscriber_tags`: Groups
- `data.subscriber_tags[].id`: Group ID
- `data.subscriber_tags[].title`: Group Title
- `data.columns`: Fields
- `data.columns[].id`: Field ID
- `data.columns[].title`: Field Title
- `data.columns[].type`: Field Type
- `data.columns[].value`: Value
- `data.source`: Source
- `data.ip_address`: IP Address
- `data.location`: Location
- `data.created`: Created (datetime)
- `data.created_utc`: Created (UTC) (datetime)
- `data.bounced_at`: Bounced At (datetime)
- `data.bounced_at_utc`: Bounced At (UTC) (datetime)
- `data.unsubscribed_at`: Unsubscribed At (datetime)
- `data.unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `remove_subscriber_from_group`

**Remove Subscriber from Group.** Removes one or more subscribers from a specific group/list in a Sender account, identified by group ID and subscriber IDs. Use to unsegment contacts without unsubscribing them globally. Idempotent: removing contacts no longer in the group leaves the group unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscribers` | array | yes |  | Subscribers. Select one or more subscribers to delete. Values the product loads from the provider, such as ids; write an array of them. |
| `groupId` | string | no |  | Groups. Select one or more groups. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `subscribers`: Subscribers
- `groupId`: Group ID
- `removedAt`: Removed At (datetime)
- `response`: Response
- `response.success`: Success (boolean)
- `response.message`: Result
- `response.message.subscribers_remove_tag_group`: Removed
- `response.message.subscribers_without_group_already`: Not in Group
- `response.message.non_existing_subscribers`: Not Found
- `response.message.invalid_emails`: Invalid Emails

### `send_campaign`

**Send Campaign.** Sends an existing draft campaign in a Sender account to its configured recipient groups, identified by campaign ID. Use only after a campaign draft is created and ready to deliver. Not idempotent: this dispatches email to recipients, so re-running may re-send or error; call once. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |

### `update_subscriber`

**Update Subscriber.** Updates an existing subscriber's name, phone, or custom fields in a Sender account, identified by subscriber ID. Use when the contact already exists and you only need to change attributes; to create-or-update by email use Add / Update Subscriber instead. Idempotent: applying the same values repeatedly yields the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber` | string | yes |  | Subscriber. Select a subscriber. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. Subscriber email address to update. |
| `firstname` | string | no |  | First Name. New first name. |
| `lastname` | string | no |  | Last Name. New last name. |
| `phone` | string | no |  | Phone. New phone number. |
| `customFields` | JSON | no |  | Custom Fields. JSON object with custom field keys and values to update. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `message.text`: Text
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.email`: Email (email)
- `data.firstname`: First Name
- `data.lastname`: Last Name
- `data.phone`: Phone
- `data.phone_country`: Phone Country
- `data.phone_country.country_code`: Country Code
- `data.phone_country.phone_code`: Phone Code (number)
- `data.status`: Status
- `data.status.email`: Email Status
- `data.status.temail`: Transactional Email Status
- `data.status.sms`: SMS Status
- `data.status.tsms`: Transactional SMS Status
- `data.subscriber_tags`: Groups
- `data.subscriber_tags[].id`: Group ID
- `data.subscriber_tags[].title`: Group Title
- `data.columns`: Fields
- `data.columns[].id`: Field ID
- `data.columns[].title`: Field Title
- `data.columns[].type`: Field Type
- `data.columns[].value`: Value
- `data.source`: Source
- `data.ip_address`: IP Address
- `data.location`: Location
- `data.created`: Created (datetime)
- `data.created_utc`: Created (UTC) (datetime)
- `data.bounced_at`: Bounced At (datetime)
- `data.bounced_at_utc`: Bounced At (UTC) (datetime)
- `data.unsubscribed_at`: Unsubscribed At (datetime)
- `data.unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `sender_list_subscribers`

**List Subscribers.** Lists one page of subscribers in the Sender account with their ID, email, name, phone, status per channel and groups. Use it to find a subscriber ID; to look up one known email use Get Subscriber. Returns 10 subscribers per page; page through with Page using the returned meta.last_page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |

Output fields:

- `data`: Subscribers
- `data[].id`: Subscriber ID
- `data[].email`: Email (email)
- `data[].firstname`: First Name
- `data[].lastname`: Last Name
- `data[].phone`: Phone
- `data[].phone_country`: Phone Country
- `data[].phone_country.country_code`: Country Code
- `data[].phone_country.phone_code`: Phone Code (number)
- `data[].status`: Status
- `data[].status.email`: Email Status
- `data[].status.temail`: Transactional Email Status
- `data[].status.sms`: SMS Status
- `data[].status.tsms`: Transactional SMS Status
- `data[].subscriber_tags`: Groups
- `data[].subscriber_tags[].id`: Group ID
- `data[].subscriber_tags[].title`: Group Title
- `data[].columns`: Fields
- `data[].columns[].id`: Field ID
- `data[].columns[].title`: Field Title
- `data[].columns[].type`: Field Type
- `data[].columns[].value`: Value
- `data[].source`: Source
- `data[].ip_address`: IP Address
- `data[].location`: Location
- `data[].created`: Created (datetime)
- `data[].created_utc`: Created (UTC) (datetime)
- `data[].bounced_at`: Bounced At (datetime)
- `data[].bounced_at_utc`: Bounced At (UTC) (datetime)
- `data[].unsubscribed_at`: Unsubscribed At (datetime)
- `data[].unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_get_subscriber`

**Get Subscriber.** Gets one subscriber's profile (name, phone, statuses, groups and custom field values) by email address, phone number or subscriber ID. Fails with a not-found error when no such subscriber exists. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberId` | string | yes |  | Subscriber. The subscriber's email address, phone number (with country code) or Sender subscriber ID. Use List Subscribers to find it. |

Output fields:

- `id`: Subscriber ID
- `email`: Email (email)
- `firstname`: First Name
- `lastname`: Last Name
- `phone`: Phone
- `phone_country`: Phone Country
- `phone_country.country_code`: Country Code
- `phone_country.phone_code`: Phone Code (number)
- `status`: Status
- `status.email`: Email Status
- `status.temail`: Transactional Email Status
- `status.sms`: SMS Status
- `status.tsms`: Transactional SMS Status
- `subscriber_tags`: Groups
- `subscriber_tags[].id`: Group ID
- `subscriber_tags[].title`: Group Title
- `columns`: Fields
- `columns[].id`: Field ID
- `columns[].title`: Field Title
- `columns[].type`: Field Type
- `columns[].value`: Value
- `source`: Source
- `ip_address`: IP Address
- `location`: Location
- `created`: Created (datetime)
- `created_utc`: Created (UTC) (datetime)
- `bounced_at`: Bounced At (datetime)
- `bounced_at_utc`: Bounced At (UTC) (datetime)
- `unsubscribed_at`: Unsubscribed At (datetime)
- `unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `sender_create_or_update_subscriber`

**Create or Update Subscriber.** Adds a subscriber to the Sender account by email, or updates the existing subscriber with that email (name, phone, groups and custom fields). To change statuses or edit by ID use Update Subscriber. Keyed on email, so repeating the call does not create a duplicate. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Subscriber email address. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. Phone number with country code, e.g. "+37061234567". |
| `groups` | array | no |  | Group IDs. List of Sender group IDs, e.g. ["eZVD4w"]. Use List Groups to find them. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field values keyed as {$<name>} with the field name from List Fields (without its braces), e.g. {"{$company}": "Acme"}. Unknown keys are skipped with a warning in message.warnings. |
| `triggerAutomation` | string | no |  | Trigger Automation. Whether this change starts matching automation workflows. Sender defaults to Yes when empty. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `message.text`: Text
- `message.warnings`: Warnings (an object whose keys vary)
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.email`: Email (email)
- `data.firstname`: First Name
- `data.lastname`: Last Name
- `data.phone`: Phone
- `data.phone_country`: Phone Country
- `data.phone_country.country_code`: Country Code
- `data.phone_country.phone_code`: Phone Code (number)
- `data.status`: Status
- `data.status.email`: Email Status
- `data.status.temail`: Transactional Email Status
- `data.status.sms`: SMS Status
- `data.status.tsms`: Transactional SMS Status
- `data.subscriber_tags`: Groups
- `data.subscriber_tags[].id`: Group ID
- `data.subscriber_tags[].title`: Group Title
- `data.columns`: Fields
- `data.columns[].id`: Field ID
- `data.columns[].title`: Field Title
- `data.columns[].type`: Field Type
- `data.columns[].value`: Value
- `data.source`: Source
- `data.ip_address`: IP Address
- `data.location`: Location
- `data.created`: Created (datetime)
- `data.created_utc`: Created (UTC) (datetime)
- `data.bounced_at`: Bounced At (datetime)
- `data.bounced_at_utc`: Bounced At (UTC) (datetime)
- `data.unsubscribed_at`: Unsubscribed At (datetime)
- `data.unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `sender_update_subscriber`

**Update Subscriber.** Updates an existing subscriber, found by email, phone or ID: name, phone, groups, custom fields, and the email, SMS and transactional-email statuses. Set Email Status to Unsubscribed to unsubscribe someone without deleting them. Only the fields you set change: it reads the subscriber first and re-sends the current first and last name, which Sender would otherwise clear. Not safe against a concurrent edit of the same subscriber. Groups replaces the subscriber's group list; to add or remove single memberships use Add Subscribers to Group or Remove Subscribers from Group. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberId` | string | yes |  | Subscriber. The subscriber's email address, phone number (with country code) or Sender subscriber ID. Use List Subscribers to find it. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. Phone number with country code, e.g. "+37061234567". |
| `groups` | array | no |  | Group IDs. List of Sender group IDs, e.g. ["eZVD4w"]. Use List Groups to find them. |
| `fields` | JSON | no |  | Custom Fields. Object of custom field values keyed as {$<name>} with the field name from List Fields (without its braces), e.g. {"{$company}": "Acme"}. Unknown keys are skipped with a warning in message.warnings. |
| `subscriberStatus` | string | no |  | Email Status. Email campaign status. One of `"ACTIVE"`, `"UNSUBSCRIBED"`, `"BOUNCED"`, `"SPAM_REPORTED"`. |
| `smsStatus` | string | no |  | SMS Status. SMS campaign status. One of `"ACTIVE"`, `"UNSUBSCRIBED"`, `"BOUNCED"`, `"SPAM_REPORTED"`. |
| `transactionalEmailStatus` | string | no |  | Transactional Email Status. Transactional email status. One of `"ACTIVE"`, `"UNSUBSCRIBED"`, `"BOUNCED"`, `"SPAM_REPORTED"`. |
| `triggerAutomation` | string | no |  | Trigger Automation. Whether this change starts matching automation workflows. Sender defaults to Yes when empty. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `message.text`: Text
- `message.warnings`: Warnings (an object whose keys vary)
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.email`: Email (email)
- `data.firstname`: First Name
- `data.lastname`: Last Name
- `data.phone`: Phone
- `data.phone_country`: Phone Country
- `data.phone_country.country_code`: Country Code
- `data.phone_country.phone_code`: Phone Code (number)
- `data.status`: Status
- `data.status.email`: Email Status
- `data.status.temail`: Transactional Email Status
- `data.status.sms`: SMS Status
- `data.status.tsms`: Transactional SMS Status
- `data.subscriber_tags`: Groups
- `data.subscriber_tags[].id`: Group ID
- `data.subscriber_tags[].title`: Group Title
- `data.columns`: Fields
- `data.columns[].id`: Field ID
- `data.columns[].title`: Field Title
- `data.columns[].type`: Field Type
- `data.columns[].value`: Value
- `data.source`: Source
- `data.ip_address`: IP Address
- `data.location`: Location
- `data.created`: Created (datetime)
- `data.created_utc`: Created (UTC) (datetime)
- `data.bounced_at`: Bounced At (datetime)
- `data.bounced_at_utc`: Bounced At (UTC) (datetime)
- `data.unsubscribed_at`: Unsubscribed At (datetime)
- `data.unsubscribed_at_utc`: Unsubscribed At (UTC) (datetime)

### `sender_delete_subscribers`

**Delete Subscribers.** Deletes the listed subscribers from the Sender account, removing them from every group. To stop emails but keep the contact, use Update Subscriber with Email Status set to Unsubscribed instead. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscribers` | array | yes |  | Subscriber Emails. Email addresses of the subscribers to delete, e.g. ["jane@example.com"]. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `delete_instance`: Delete Job

### `sender_list_subscriber_events`

**List Subscriber Events.** Lists the campaign activity of one subscriber, found by email, phone or ID: emails received, opened, clicked, bounced and unsubscribed, with the campaign each came from. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberId` | string | yes |  | Subscriber. The subscriber's email address, phone number (with country code) or Sender subscriber ID. Use List Subscribers to find it. |
| `actions` | array | yes |  | Event Types. Which kinds of activity to return. One of `"got"`, `"opened"`, `"clicked"`, `"bounced"`, `"unsubscribed"`. |

Output fields:

- `email`: Email Campaigns
- `email.got`: Received
- `email.opened`: Opened
- `email.clicked`: Clicked
- `email.bounced`: Bounced
- `email.unsubscribed`: Unsubscribed
- `email.channel_status`: Status Changes
- `email.channel_status[].type`: Change
- `email.channel_status[].source`: Source
- `email.channel_status[].user`: Changed By (email)
- `email.channel_status[].created_at`: Changed At (datetime)
- `temail`: Transactional Email
- `temail.got`: Received
- `temail.opened`: Opened
- `temail.clicked`: Clicked
- `temail.bounced`: Bounced
- `temail.unsubscribed`: Unsubscribed
- `temail.channel_status`: Status Changes
- `temail.channel_status[].type`: Change
- `temail.channel_status[].source`: Source
- `temail.channel_status[].user`: Changed By (email)
- `temail.channel_status[].created_at`: Changed At (datetime)
- `sms`: SMS
- `sms.clicked`: Clicked
- `sms.unsubscribed`: Unsubscribed
- `sms.channel_status`: Status Changes
- `sms.channel_status[].type`: Change
- `sms.channel_status[].source`: Source
- `sms.channel_status[].user`: Changed By (email)
- `sms.channel_status[].created_at`: Changed At (datetime)
- `tsms`: Transactional SMS
- `tsms.clicked`: Clicked
- `tsms.unsubscribed`: Unsubscribed
- `tsms.channel_status`: Status Changes
- `tsms.channel_status[].type`: Change
- `tsms.channel_status[].source`: Source
- `tsms.channel_status[].user`: Changed By (email)
- `tsms.channel_status[].created_at`: Changed At (datetime)
- `email_campaign`: Email Totals
- `email_campaign.sent_count`: Sent (number)
- `email_campaign.opened_count`: Opened (number)
- `email_campaign.clicked_count`: Clicked (number)
- `email_campaign.bounced`: Bounced (number)
- `email_campaign.spam_reported`: Spam Reported (number)
- `email_campaign.unsubscribed`: Unsubscribed (number)
- `email_campaign.unsubscribed_at`: Unsubscribed At (datetime)
- `sms_campaign`: SMS Totals
- `sms_campaign.sent_count`: Sent (number)
- `sms_campaign.delivered_count`: Delivered (number)
- `sms_campaign.failed_count`: Failed (number)
- `sms_campaign.clicked_count`: Clicked (number)
- `sms_campaign.unsubscribed`: Unsubscribed (number)
- `sms_campaign.unsubscribed_at`: Unsubscribed At (datetime)
- `custom_events`: Custom Events
- `store`: Store Activity
- `site_visits`: Site Visits
- `subscriber_changes`: Profile Changes

### `sender_add_subscribers_to_group`

**Add Subscribers to Group.** Adds existing subscribers, by email, to one group without touching their other groups. The response lists emails that were added and emails that do not exist in the account; create those with Create or Update Subscriber first. Repeating it leaves membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |
| `subscribers` | array | yes |  | Subscriber Emails. List of subscriber email addresses, e.g. ["jane@example.com"]. |
| `triggerAutomation` | string | no |  | Trigger Automation. Whether this change starts matching automation workflows. Sender defaults to Yes when empty. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Result
- `message.subscribers_add_tag_group`: Added
- `message.subscribers_with_group_already`: Already in Group
- `message.non_existing_subscribers`: Not Found
- `message.invalid_emails`: Invalid Emails

### `sender_remove_subscribers_from_group`

**Remove Subscribers from Group.** Removes subscribers, by email, from one group. They stay in the account and in their other groups; to unsubscribe them use Update Subscriber. Repeating it leaves membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |
| `subscribers` | array | yes |  | Subscriber Emails. List of subscriber email addresses, e.g. ["jane@example.com"]. |
| `triggerAutomation` | string | no |  | Trigger Automation. Whether this change starts matching automation workflows. Sender defaults to Yes when empty. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Result
- `message.subscribers_remove_tag_group`: Removed
- `message.subscribers_without_group_already`: Not in Group
- `message.non_existing_subscribers`: Not Found
- `message.invalid_emails`: Invalid Emails

### `sender_create_custom_event`

**Create Custom Event.** Records a custom event (e.g. "product_viewed", "order_placed") against a subscriber, identified by at least one of email, phone or subscriber ID, with an optional value and properties. Events can start automation workflows. Each call records a new event. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberEmail` | string | no |  | Subscriber Email. |
| `subscriberPhone` | string | no |  | Subscriber Phone. Phone number with country code. |
| `subscriberId` | string | no |  | Subscriber ID. Sender subscriber ID, from Get Subscriber. |
| `type` | string | yes |  | Event Type. Event name, e.g. "product_viewed". |
| `value` | number | no |  | Value. Optional numeric value, e.g. an order total. |
| `valueCurrency` | string | no |  | Currency. ISO 4217 code for Value, e.g. "USD". |
| `properties` | JSON | no |  | Properties. Flat object of extra event properties (strings, numbers, dates or booleans; 8KB total). |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_list_groups`

**List Groups.** Lists one page of subscriber groups (lists) with their ID, title and subscriber counts. Use it to find a group ID for the group and subscriber actions. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Groups
- `data[].id`: Group ID
- `data[].title`: Title
- `data[].recipient_count`: Recipient Count (number)
- `data[].active_subscribers`: Active Subscribers (number)
- `data[].unsubscribed_count`: Unsubscribed Count (number)
- `data[].bounced_count`: Bounced Count (number)
- `data[].phone_count`: Phone Count (number)
- `data[].active_phone_count`: Active Phone Count (number)
- `data[].is_recalculating_subscribers`: Recalculating Subscribers (boolean)
- `data[].is_favourite`: Favourite (boolean)
- `data[].used_in_integration`: Used in Integration (boolean)
- `data[].account_id`: Account ID
- `data[].user_id`: User ID
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_get_group`

**Get Group.** Gets one subscriber group by ID, with its title and active, unsubscribed, bounced and phone subscriber counts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |

Output fields:

- `id`: Group ID
- `title`: Title
- `recipient_count`: Recipient Count (number)
- `active_subscribers`: Active Subscribers (number)
- `unsubscribed_count`: Unsubscribed Count (number)
- `bounced_count`: Bounced Count (number)
- `phone_count`: Phone Count (number)
- `active_phone_count`: Active Phone Count (number)
- `is_recalculating_subscribers`: Recalculating Subscribers (boolean)
- `is_favourite`: Favourite (boolean)
- `used_in_integration`: Used in Integration (boolean)
- `account_id`: Account ID
- `user_id`: User ID
- `created`: Created (datetime)
- `modified`: Modified (datetime)

### `sender_create_group`

**Create Group.** Creates a new, empty subscriber group with the given title and returns it with its ID. Each call creates a separate group, even with the same title. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Name of the new group. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Group
- `data.id`: Group ID
- `data.title`: Title
- `data.recipient_count`: Recipient Count (number)
- `data.active_subscribers`: Active Subscribers (number)
- `data.unsubscribed_count`: Unsubscribed Count (number)
- `data.bounced_count`: Bounced Count (number)
- `data.phone_count`: Phone Count (number)
- `data.active_phone_count`: Active Phone Count (number)
- `data.is_recalculating_subscribers`: Recalculating Subscribers (boolean)
- `data.is_favourite`: Favourite (boolean)
- `data.used_in_integration`: Used in Integration (boolean)
- `data.account_id`: Account ID
- `data.user_id`: User ID
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_rename_group`

**Rename Group.** Changes the title of an existing subscriber group. Membership is not affected. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |
| `title` | string | yes |  | Title. New name for the group. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_delete_group`

**Delete Group.** Deletes a subscriber group. Its subscribers stay in the account unless Delete Subscribers is Yes, which also deletes every subscriber in the group. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |
| `deleteSubscribers` | string | no |  | Delete Subscribers. Also delete the subscribers in this group. Defaults to No. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_list_group_subscribers`

**List Group Subscribers.** Lists one page of the subscribers in one group, with their ID, email, name and statuses. Page through with Page and Limit using the returned meta. Sender answers an empty group with the error "This group has no active subscribers". Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Sender group ID, e.g. "eZVD4w". Use List Groups to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Subscribers
- `data[].id`: Subscriber ID
- `data[].email`: Email (email)
- `data[].firstname`: First Name
- `data[].lastname`: Last Name
- `data[].phone`: Phone
- `data[].phone_country`: Phone Country
- `data[].phone_country.code`: Country Code
- `data[].phone_country.name`: Country
- `data[].phone_country.phone_code`: Phone Code (number)
- `data[].status`: Status
- `data[].status.email`: Email Status
- `data[].status.temail`: Transactional Email Status
- `data[].status.sms`: SMS Status
- `data[].status.tsms`: Transactional SMS Status
- `data[].subscriber_tags`: Groups
- `data[].subscriber_tags[].id`: Group ID
- `data[].subscriber_tags[].title`: Group Title
- `data[].columns`: Fields
- `data[].columns[].id`: Field ID
- `data[].columns[].title`: Field Title
- `data[].columns[].type`: Field Type
- `data[].columns[].default`: Default Field (boolean)
- `data[].columns[].value`: Value
- `data[].source`: Source
- `data[].ip_address`: IP Address
- `data[].location`: Location
- `data[].created`: Created (datetime)
- `data[].bounced_at`: Bounced At (datetime)
- `data[].unsubscribed_at`: Unsubscribed At (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_fields`

**List Fields.** Lists the subscriber fields in the account, default and custom, with their ID, title, type and name. To set a value with Create or Update Subscriber or Update Subscriber, key it as {$<name>}: a field named "{{company}}" takes the key "{$company}". Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Fields
- `data[].id`: Field ID
- `data[].title`: Title
- `data[].name`: Name
- `data[].type`: Type
- `data[].show`: Shown in Dashboard (boolean)
- `data[].default`: Default Field (boolean)
- `data[].default_value`: Default Value
- `data[].position`: Position (number)
- `data[].options`: Options
- `data[].account_id`: Account ID
- `data[].user_id`: User ID
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_create_field`

**Create Field.** Creates a custom subscriber field of type text, number or datetime and returns it with its ID and field_name. Each call creates a separate field. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Name of the new field. |
| `type` | string | yes |  | Type. Value type of the field. One of `"text"`, `"number"`, `"datetime"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Field
- `data.id`: Field ID
- `data.title`: Title
- `data.name`: Name
- `data.type`: Type
- `data.show`: Shown in Dashboard (boolean)
- `data.default`: Default Field (boolean)
- `data.default_value`: Default Value
- `data.position`: Position (number)
- `data.options`: Options
- `data.account_id`: Account ID
- `data.user_id`: User ID
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_update_field`

**Update Field.** Renames a custom subscriber field and/or sets whether it shows as a filter in the subscribers dashboard. Only the values you set change; the field type cannot be changed. Renaming also changes the key used to write values ("Company size" becomes "{$company_size}"), so read it again with List Fields before writing values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. Sender custom field ID. Use List Fields to find it. |
| `title` | string | no |  | Title. New field name. |
| `show` | string | no |  | Show in Dashboard. Show the field as a filter in the subscribers dashboard. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_delete_field`

**Delete Field.** Deletes a custom subscriber field and the values stored in it. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. Sender custom field ID. Use List Fields to find it. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_list_segments`

**List Segments.** Lists one page of segments (saved subscriber filters) with their ID, name, conditions and subscriber counts. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Segments
- `data[].id`: Segment ID
- `data[].name`: Name
- `data[].conditions`: Conditions
- `data[].conditions.match`: Match
- `data[].conditions.condition_sets`: Condition Sets
- `data[].conditions.condition_sets[].match`: Match
- `data[].conditions.condition_sets[].conditions`: Conditions
- `data[].conditions.condition_sets[].conditions[].type`: Type
- `data[].conditions.condition_sets[].conditions[].operator`: Operator
- `data[].conditions.condition_sets[].conditions[].value`: Value
- `data[].recipient_count`: Recipient Count (number)
- `data[].active_subscribers`: Active Subscribers (number)
- `data[].unsubscribed_count`: Unsubscribed Count (number)
- `data[].bounced_count`: Bounced Count (number)
- `data[].phone_count`: Phone Count (number)
- `data[].active_phone_count`: Active Phone Count (number)
- `data[].subscribers`: Subscribers
- `data[].counter_calculated_at`: Counts Calculated At (datetime)
- `data[].is_recalculating_subscribers`: Recalculating Subscribers (boolean)
- `data[].is_favourite`: Favourite (boolean)
- `data[].account_id`: Account ID
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_get_segment`

**Get Segment.** Gets one segment by ID, with its conditions and subscriber counts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segmentId` | string | yes |  | Segment ID. Sender segment ID. Use List Segments to find it. |

Output fields:

- `id`: Segment ID
- `name`: Name
- `conditions`: Conditions
- `conditions.match`: Match
- `conditions.condition_sets`: Condition Sets
- `conditions.condition_sets[].match`: Match
- `conditions.condition_sets[].conditions`: Conditions
- `conditions.condition_sets[].conditions[].type`: Type
- `conditions.condition_sets[].conditions[].operator`: Operator
- `conditions.condition_sets[].conditions[].value`: Value
- `recipient_count`: Recipient Count (number)
- `active_subscribers`: Active Subscribers (number)
- `unsubscribed_count`: Unsubscribed Count (number)
- `bounced_count`: Bounced Count (number)
- `phone_count`: Phone Count (number)
- `active_phone_count`: Active Phone Count (number)
- `subscribers`: Subscribers
- `counter_calculated_at`: Counts Calculated At (datetime)
- `is_recalculating_subscribers`: Recalculating Subscribers (boolean)
- `is_favourite`: Favourite (boolean)
- `account_id`: Account ID
- `created`: Created (datetime)
- `modified`: Modified (datetime)

### `sender_list_segment_subscribers`

**List Segment Subscribers.** Lists one page of the subscribers matching one segment, with their ID, email, name and statuses. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `segmentId` | string | yes |  | Segment ID. Sender segment ID. Use List Segments to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Subscribers
- `data[].id`: Subscriber ID
- `data[].email`: Email (email)
- `data[].firstname`: First Name
- `data[].lastname`: Last Name
- `data[].phone`: Phone
- `data[].phone_country`: Phone Country
- `data[].phone_country.code`: Country Code
- `data[].phone_country.name`: Country
- `data[].phone_country.phone_code`: Phone Code (number)
- `data[].status`: Status
- `data[].status.email`: Email Status
- `data[].status.temail`: Transactional Email Status
- `data[].status.sms`: SMS Status
- `data[].status.tsms`: Transactional SMS Status
- `data[].subscriber_tags`: Groups
- `data[].subscriber_tags[].id`: Group ID
- `data[].subscriber_tags[].title`: Group Title
- `data[].columns`: Fields
- `data[].columns[].id`: Field ID
- `data[].columns[].title`: Field Title
- `data[].columns[].type`: Field Type
- `data[].columns[].default`: Default Field (boolean)
- `data[].columns[].value`: Value
- `data[].source`: Source
- `data[].ip_address`: IP Address
- `data[].location`: Location
- `data[].created`: Created (datetime)
- `data[].bounced_at`: Bounced At (datetime)
- `data[].unsubscribed_at`: Unsubscribed At (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaigns`

**List Campaigns.** Lists one page of email campaigns with their ID, title, subject, status, schedule and send stats, optionally filtered by status. Use it to find a campaign ID. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `status` | string | no |  | Status. Only return campaigns with this status. One of `"DRAFT"`, `"SCHEDULED"`, `"SENDING"`, `"SENT"`. |

Output fields:

- `data`: Campaigns
- `data[].id`: Campaign ID
- `data[].title`: Title
- `data[].subject`: Subject
- `data[].from`: From Name
- `data[].reply_to`: Reply To (email)
- `data[].preheader`: Preheader
- `data[].status`: Status
- `data[].editor`: Editor
- `data[].language`: Language
- `data[].last_action`: Last Action
- `data[].schedule_time`: Scheduled For (datetime)
- `data[].sent_time`: Sent At (datetime)
- `data[].recipient_count`: Recipient Count (number)
- `data[].sent_count`: Sent Count (number)
- `data[].opens`: Opens (number)
- `data[].clicks`: Clicks (number)
- `data[].bounces_count`: Bounces (number)
- `data[].reports`: Rates
- `data[].reports.spam_percentage`: Spam % (number)
- `data[].reports.hard_bounce_percentage`: Hard Bounce % (number)
- `data[].reports.unsubscribe_percentage`: Unsubscribe % (number)
- `data[].campaign_groups`: Group IDs
- `data[].segments`: Segment IDs
- `data[].send_to_all`: Send to All (number)
- `data[].auto_followup_active`: Auto Follow-up Active
- `data[].auto_followup_subject`: Auto Follow-up Subject
- `data[].auto_followup_delay`: Auto Follow-up Delay (hours)
- `data[].ecommerce_tracking_enabled`: Ecommerce Tracking
- `data[].experiment_id`: Experiment ID
- `data[].domain_id`: Domain ID
- `data[].html`: Content
- `data[].html.id`: Content ID
- `data[].html.html_content`: HTML (html)
- `data[].html.html_body`: HTML Body (html)
- `data[].html.thumbnail_url`: Thumbnail (image)
- `data[].html.has_preview`: Has Preview (boolean)
- `data[].html.has_snapshots`: Has Snapshots (boolean)
- `data[].html.version`: Version (number)
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)
- `has_more_resources`: Has More Pages (boolean)

### `sender_get_campaign`

**Get Campaign.** Gets one email campaign by ID: subject, sender, status, schedule, content and open, click and bounce counts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |

Output fields:

- `id`: Campaign ID
- `title`: Title
- `subject`: Subject
- `from`: From Name
- `reply_to`: Reply To (email)
- `preheader`: Preheader
- `status`: Status
- `editor`: Editor
- `language`: Language
- `last_action`: Last Action
- `schedule_time`: Scheduled For (datetime)
- `sent_time`: Sent At (datetime)
- `recipient_count`: Recipient Count (number)
- `sent_count`: Sent Count (number)
- `opens`: Opens (number)
- `clicks`: Clicks (number)
- `bounces_count`: Bounces (number)
- `reports`: Rates
- `reports.spam_percentage`: Spam % (number)
- `reports.hard_bounce_percentage`: Hard Bounce % (number)
- `reports.unsubscribe_percentage`: Unsubscribe % (number)
- `campaign_groups`: Group IDs
- `segments`: Segment IDs
- `send_to_all`: Send to All (number)
- `auto_followup_active`: Auto Follow-up Active
- `auto_followup_subject`: Auto Follow-up Subject
- `auto_followup_delay`: Auto Follow-up Delay (hours)
- `ecommerce_tracking_enabled`: Ecommerce Tracking
- `experiment_id`: Experiment ID
- `domain_id`: Domain ID
- `html`: Content
- `html.id`: Content ID
- `html.html_content`: HTML (html)
- `html.html_body`: HTML Body (html)
- `html.thumbnail_url`: Thumbnail (image)
- `html.has_preview`: Has Preview (boolean)
- `html.has_snapshots`: Has Snapshots (boolean)
- `html.version`: Version (number)
- `created`: Created (datetime)
- `modified`: Modified (datetime)

### `sender_create_campaign`

**Create Campaign.** Creates a draft email campaign for the given groups and/or segments, with subject, sender name, reply-to email and HTML or plain-text content. Nothing is sent: follow with Send Campaign. Reply To must be on a sending domain with SPF and DKIM set up in Sender. HTML content gets the unsubscribe link Sender requires appended automatically. Each call creates a separate draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Campaign Name. Internal name shown in reports. |
| `subject` | string | yes |  | Subject. |
| `from` | string | yes |  | From Name. Sender name shown to subscribers. |
| `replyTo` | string | yes |  | Reply To. Sender email address, on a verified domain in the account. |
| `contentType` | string | yes |  | Content Type. html or text to pass Content here; editor creates a drag-and-drop draft to finish in Sender. One of `"html"`, `"text"`, `"editor"`. |
| `content` | string | no |  | Content. Email body as HTML or plain text, matching Content Type. |
| `preheader` | string | no |  | Preheader. Preview text shown after the subject in inboxes. |
| `groups` | array | no |  | Group IDs. Group IDs to send to, e.g. ["eZVD4w"]. Use List Groups. |
| `segments` | array | no |  | Segment IDs. Segment IDs to send to. Use List Segments. |
| `googleAnalytics` | string | no |  | Google Analytics. Add Google Analytics tracking to links. One of `"yes"`, `"no"`. |
| `autoFollowupActive` | string | no |  | Auto Follow-up. Resend automatically to subscribers who did not open. One of `"yes"`, `"no"`. |
| `autoFollowupSubject` | string | no |  | Follow-up Subject. |
| `autoFollowupDelay` | string | no |  | Follow-up Delay (hours). Hours to wait before the follow-up. One of `12`, `24`, `48`, `72`, `96`, `120`, `144`, `168`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Campaign
- `data.id`: Campaign ID
- `data.title`: Title
- `data.subject`: Subject
- `data.from`: From Name
- `data.reply_to`: Reply To (email)
- `data.preheader`: Preheader
- `data.status`: Status
- `data.editor`: Editor
- `data.language`: Language
- `data.last_action`: Last Action
- `data.schedule_time`: Scheduled For (datetime)
- `data.sent_time`: Sent At (datetime)
- `data.recipient_count`: Recipient Count (number)
- `data.sent_count`: Sent Count (number)
- `data.opens`: Opens (number)
- `data.clicks`: Clicks (number)
- `data.bounces_count`: Bounces (number)
- `data.reports`: Rates
- `data.reports.spam_percentage`: Spam % (number)
- `data.reports.hard_bounce_percentage`: Hard Bounce % (number)
- `data.reports.unsubscribe_percentage`: Unsubscribe % (number)
- `data.campaign_groups`: Group IDs
- `data.segments`: Segment IDs
- `data.send_to_all`: Send to All (number)
- `data.auto_followup_active`: Auto Follow-up Active
- `data.auto_followup_subject`: Auto Follow-up Subject
- `data.auto_followup_delay`: Auto Follow-up Delay (hours)
- `data.ecommerce_tracking_enabled`: Ecommerce Tracking
- `data.experiment_id`: Experiment ID
- `data.domain_id`: Domain ID
- `data.html`: Content
- `data.html.id`: Content ID
- `data.html.html_content`: HTML (html)
- `data.html.html_body`: HTML Body (html)
- `data.html.thumbnail_url`: Thumbnail (image)
- `data.html.has_preview`: Has Preview (boolean)
- `data.html.has_snapshots`: Has Snapshots (boolean)
- `data.html.version`: Version (number)
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_delete_campaigns`

**Delete Campaigns.** Deletes the listed email campaigns, with their reports. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignIds` | array | yes |  | Campaign IDs. IDs of the campaigns to delete. Use List Campaigns. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_copy_campaign`

**Copy Campaign.** Creates a new draft that copies an existing campaign, and returns the copy with its new ID. Each call makes another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `data`: Campaign
- `data.id`: Campaign ID
- `data.title`: Title
- `data.subject`: Subject
- `data.from`: From Name
- `data.reply_to`: Reply To (email)
- `data.preheader`: Preheader
- `data.status`: Status
- `data.editor`: Editor
- `data.language`: Language
- `data.last_action`: Last Action
- `data.schedule_time`: Scheduled For (datetime)
- `data.sent_time`: Sent At (datetime)
- `data.recipient_count`: Recipient Count (number)
- `data.sent_count`: Sent Count (number)
- `data.opens`: Opens (number)
- `data.clicks`: Clicks (number)
- `data.bounces_count`: Bounces (number)
- `data.reports`: Rates
- `data.reports.spam_percentage`: Spam % (number)
- `data.reports.hard_bounce_percentage`: Hard Bounce % (number)
- `data.reports.unsubscribe_percentage`: Unsubscribe % (number)
- `data.campaign_groups`: Group IDs
- `data.segments`: Segment IDs
- `data.send_to_all`: Send to All (number)
- `data.auto_followup_active`: Auto Follow-up Active
- `data.auto_followup_subject`: Auto Follow-up Subject
- `data.auto_followup_delay`: Auto Follow-up Delay (hours)
- `data.ecommerce_tracking_enabled`: Ecommerce Tracking
- `data.experiment_id`: Experiment ID
- `data.domain_id`: Domain ID
- `data.html`: Content
- `data.html.id`: Content ID
- `data.html.html_content`: HTML (html)
- `data.html.html_body`: HTML Body (html)
- `data.html.thumbnail_url`: Thumbnail (image)
- `data.html.has_preview`: Has Preview (boolean)
- `data.html.has_snapshots`: Has Snapshots (boolean)
- `data.html.version`: Version (number)
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_cancel_scheduled_campaign`

**Cancel Scheduled Campaign.** Cancels the schedule of a campaign that has not sent yet, returning it to draft. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_cancel_campaign_followup`

**Cancel Campaign Follow-up.** Cancels the automatic follow-up email (resent to subscribers who did not open) of a sent campaign that has auto follow-up turned on. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_list_campaign_errors`

**List Campaign Errors.** Lists the errors and warnings that stop a campaign from being sent, such as a missing subject, unverified sender domain or empty recipient list. Check it when Send Campaign fails. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |

Output fields:

- `errors`: Errors
- `errors[].title`: Title
- `errors[].details`: Details
- `errors[].route`: Where to Fix
- `warnings`: Warnings

### `sender_list_campaign_opens`

**List Campaign Opens.** Lists one page of the subscribers who opened the campaign, with the time. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_clicks`

**List Campaign Clicks.** Lists one page of the subscribers who clicked a link in the campaign, with the link URL and time. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_unsubscribes`

**List Campaign Unsubscribes.** Lists one page of the subscribers who unsubscribed from the campaign. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_hard_bounces`

**List Campaign Hard Bounces.** Lists one page of the subscribers who hard-bounced (permanent delivery failure), with the reason. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_soft_bounces`

**List Campaign Soft Bounces.** Lists one page of the subscribers who soft-bounced (temporary delivery failure), with the reason. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_complaints`

**List Campaign Complaints.** Lists one page of the subscribers who reported the campaign as spam. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_campaign_sent_emails`

**List Campaign Sent Emails.** Lists one page of the subscribers who were sent the campaign. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. Sender campaign ID, e.g. "eE0x14". Use List Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_transactional_campaigns`

**List Transactional Campaigns.** Lists one page of transactional campaigns (reusable email templates sent one recipient at a time) with their ID, subject, sender and send stats. Use it to find a transactional campaign ID. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |

Output fields:

- `data`: Transactional Campaigns
- `data[].id`: Transactional Campaign ID
- `data[].title`: Title
- `data[].subject`: Subject
- `data[].from`: From Name
- `data[].reply_to`: Reply To (email)
- `data[].preheader`: Preheader
- `data[].type`: Type
- `data[].editor`: Editor
- `data[].last_action`: Last Action
- `data[].disable_click_tracking`: Click Tracking Disabled (boolean)
- `data[].html`: Content
- `data[].html.id`: Content ID
- `data[].html.thumbnail_url`: Thumbnail (image)
- `data[].html.has_preview`: Has Preview (boolean)
- `data[].html.has_snapshots`: Has Snapshots (boolean)
- `data[].html.styles`: Styles
- `data[].domain_id`: Domain ID
- `data[].account_id`: Account ID
- `data[].user_id`: User ID
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `data[].sent`: Sent (number)
- `data[].opens`: Opens (number)
- `data[].clicks`: Clicks (number)
- `data[].bounced`: Bounced (number)
- `data[].unsubscribeCount`: Unsubscribes (number)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)
- `has_more_resources`: Has More Pages (boolean)

### `sender_get_transactional_campaign`

**Get Transactional Campaign.** Gets one transactional campaign by ID: subject, sender, editor type, HTML and send stats. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |

Output fields:

- `id`: Transactional Campaign ID
- `title`: Title
- `subject`: Subject
- `from`: From Name
- `reply_to`: Reply To (email)
- `preheader`: Preheader
- `type`: Type
- `editor`: Editor
- `last_action`: Last Action
- `disable_click_tracking`: Click Tracking Disabled (boolean)
- `html`: Content
- `html.id`: Content ID
- `html.thumbnail_url`: Thumbnail (image)
- `html.has_preview`: Has Preview (boolean)
- `html.has_snapshots`: Has Snapshots (boolean)
- `html.styles`: Styles
- `domain_id`: Domain ID
- `account_id`: Account ID
- `user_id`: User ID
- `created`: Created (datetime)
- `modified`: Modified (datetime)
- `sent`: Sent (number)
- `opens`: Opens (number)
- `clicks`: Clicks (number)
- `bounced`: Bounced (number)
- `unsubscribeCount`: Unsubscribes (number)

### `sender_create_transactional_campaign`

**Create Transactional Campaign.** Creates a transactional campaign: a reusable email template with subject, sender and HTML or plain-text content. Reply To must be on a verified sending domain. Each call creates a separate template. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | no |  | Title. Internal name shown in reports. |
| `subject` | string | yes |  | Subject. |
| `from` | string | yes |  | From Name. Sender name shown to recipients. |
| `replyTo` | string | yes |  | Reply To. Sender email address, on a verified domain in the account. |
| `editor` | string | yes |  | Editor. html or plain to pass Content; builder creates a drag-and-drop template to finish in Sender. One of `"html"`, `"plain"`, `"builder"`. |
| `content` | string | no |  | Content. Email body as HTML or plain text, matching Editor. |
| `preheader` | string | no |  | Preheader. Preview text shown after the subject in inboxes. |

Output fields:

- `data`: Transactional Campaign
- `data.id`: Transactional Campaign ID
- `data.title`: Title
- `data.subject`: Subject
- `data.from`: From Name
- `data.reply_to`: Reply To (email)
- `data.preheader`: Preheader
- `data.type`: Type
- `data.editor`: Editor
- `data.last_action`: Last Action
- `data.disable_click_tracking`: Click Tracking Disabled (boolean)
- `data.html`: Content
- `data.html.id`: Content ID
- `data.html.thumbnail_url`: Thumbnail (image)
- `data.html.has_preview`: Has Preview (boolean)
- `data.html.has_snapshots`: Has Snapshots (boolean)
- `data.html.styles`: Styles
- `data.domain_id`: Domain ID
- `data.account_id`: Account ID
- `data.user_id`: User ID
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_update_transactional_campaign`

**Update Transactional Campaign.** Updates the title, subject, sender, reply-to, editor type or preheader of a transactional campaign. Only the values you set change. Reply To must be on a verified sending domain. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `title` | string | no |  | Title. |
| `subject` | string | no |  | Subject. |
| `from` | string | no |  | From Name. |
| `replyTo` | string | no |  | Reply To. Sender email address, on a verified domain in the account. |
| `editor` | string | no |  | Editor. html or plain to pass Content; builder creates a drag-and-drop template to finish in Sender. One of `"html"`, `"plain"`, `"builder"`. |
| `preheader` | string | no |  | Preheader. |

Output fields:

- `data`: Transactional Campaign
- `data.id`: Transactional Campaign ID
- `data.title`: Title
- `data.subject`: Subject
- `data.from`: From Name
- `data.reply_to`: Reply To (email)
- `data.preheader`: Preheader
- `data.type`: Type
- `data.editor`: Editor
- `data.last_action`: Last Action
- `data.disable_click_tracking`: Click Tracking Disabled (boolean)
- `data.html`: Content
- `data.html.id`: Content ID
- `data.html.thumbnail_url`: Thumbnail (image)
- `data.html.has_preview`: Has Preview (boolean)
- `data.html.has_snapshots`: Has Snapshots (boolean)
- `data.html.styles`: Styles
- `data.domain_id`: Domain ID
- `data.account_id`: Account ID
- `data.user_id`: User ID
- `data.created`: Created (datetime)
- `data.modified`: Modified (datetime)

### `sender_delete_transactional_campaigns`

**Delete Transactional Campaigns.** Deletes the listed transactional campaigns. Integrations that still send them will fail. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignIds` | array | yes |  | Transactional Campaign IDs. IDs of the transactional campaigns to delete. Use List Transactional Campaigns. |

Output fields:

- `success`: Success (boolean)
- `message`: Message

### `sender_get_transactional_campaign_report`

**Get Transactional Campaign Report.** Gets a transactional campaign's sent, open, click, bounce, complaint and unsubscribe totals between two dates, broken down by day, week, month or year. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `from` | string | yes |  | From Date. Start date, YYYY-MM-DD. |
| `to` | string | yes |  | To Date. End date, YYYY-MM-DD. |
| `period` | string | yes |  | Period. How to group the totals. One of `"day"`, `"week"`, `"month"`, `"year"`. |

Output fields:

- `totals`: Totals
- `totals.sent_total`: Sent (number)
- `totals.opens_total`: Opens (number)
- `totals.clicks_total`: Clicks (number)
- `totals.bounces_total`: Bounces (number)
- `totals.soft_bounces_total`: Soft Bounces (number)
- `totals.hard_bounces_total`: Hard Bounces (number)
- `totals.unsubscribes_total`: Unsubscribes (number)
- `totals.complaints_total`: Complaints (number)
- `sent`: Sent per Period
- `opens`: Opens per Period
- `clicks`: Clicks per Period
- `bounces`: Bounces per Period
- `soft_bounces`: Soft Bounces per Period
- `hard_bounces`: Hard Bounces per Period
- `unsubscribes`: Unsubscribes per Period
- `complaints`: Complaints per Period

### `sender_list_transactional_sent_emails`

**List Transactional Sent Emails.** Lists one page of emails sent from the campaign, with recipient and email ID. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `direction` | string | no |  | Sort Direction. Sort by date, newest first (desc) or oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_transactional_opens`

**List Transactional Opens.** Lists one page of opens of emails sent from the campaign. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `direction` | string | no |  | Sort Direction. Sort by date, newest first (desc) or oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_transactional_clicks`

**List Transactional Clicks.** Lists one page of link clicks in emails sent from the campaign, with the URL. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `direction` | string | no |  | Sort Direction. Sort by date, newest first (desc) or oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_transactional_bounces`

**List Transactional Bounces.** Lists one page of bounced emails sent from the campaign, with the bounce type and reason. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `direction` | string | no |  | Sort Direction. Sort by date, newest first (desc) or oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_transactional_complaints`

**List Transactional Complaints.** Lists one page of spam complaints about emails sent from the campaign. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Transactional Campaign ID. Sender transactional campaign ID. Use List Transactional Campaigns to find it. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. How many records to return per page. Sender applies its own default when empty. |
| `direction` | string | no |  | Sort Direction. Sort by date, newest first (desc) or oldest first (asc). One of `"desc"`, `"asc"`. |

Output fields:

- `data`: Records
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)

### `sender_list_workflows`

**List Workflows.** Lists one page of automation workflows with their ID, title, status and email stats, optionally filtered by status or an exact title (the title filter matches the full title only, not part of it). Use it to find a workflow ID. Page through with Page and Limit using the returned meta. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. Use the returned `meta.last_page` or `links.next` to know if more pages exist. |
| `limit` | number | no |  | Limit. Workflows per page, 1 to 100. Defaults to 10. |
| `status` | string | no |  | Status. Only return workflows with this status. One of `"DRAFT"`, `"ACTIVE"`, `"PAUSED"`. |
| `title` | string | no |  | Title. Only return the workflow with exactly this title, e.g. "Welcome (Ecommerce)". |

Output fields:

- `data`: Workflows
- `data[].id`: Workflow ID
- `data[].title`: Title
- `data[].description`: Description
- `data[].status`: Status
- `data[].type`: Type
- `data[].emails_sent`: Emails Sent (number)
- `data[].index_report`: Summary
- `data[].index_report.emails_sent`: Emails Sent (number)
- `data[].index_report.opens`: Opens (number)
- `data[].index_report.clicks`: Clicks (number)
- `data[].report`: Report
- `data[].thumbnail`: Thumbnail (image)
- `data[].workflow_category_id`: Category ID
- `data[].account_id`: Account ID
- `data[].user_id`: User ID
- `data[].created`: Created (datetime)
- `data[].modified`: Modified (datetime)
- `links`: Page Links
- `links.first`: First Page URL (url)
- `links.last`: Last Page URL (url)
- `links.prev`: Previous Page URL (url)
- `links.next`: Next Page URL (url)
- `meta`: Pagination
- `meta.current_page`: Current Page (number)
- `meta.last_page`: Last Page (number)
- `meta.per_page`: Per Page (number)
- `meta.from`: From Item (number)
- `meta.to`: To Item (number)
- `meta.total`: Total (number)
- `has_more_resources`: Has More Pages (boolean)

### `sender_get_workflow`

**Get Workflow.** Gets one automation workflow by ID, with its status, description and email performance. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workflowId` | string | yes |  | Workflow ID. Sender workflow ID. Use List Workflows to find it. |

Output fields:

- `id`: Workflow ID
- `title`: Title
- `description`: Description
- `status`: Status
- `type`: Type
- `emails_sent`: Emails Sent (number)
- `report`: Report
- `report.sent_count`: Sent (number)
- `report.finished_recipient_count`: Finished Recipients (number)
- `index_report`: Summary
- `thumbnail`: Thumbnail (image)
- `workflow_category_id`: Category ID
- `account_id`: Account ID
- `user_id`: User ID
- `created`: Created (datetime)
- `modified`: Modified (datetime)

### `sender_list_workflow_steps`

**List Workflow Steps.** Lists the steps of an automation workflow (trigger, delays, conditions, emails) as a tree. Large workflows come in batches: when the response includes next_batch, pass it as Batch Number to get the next one. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workflowId` | string | yes |  | Workflow ID. Sender workflow ID. Use List Workflows to find it. |
| `batchNo` | number | no |  | Batch Number. Zero-based batch to return. Defaults to 0. |

Output fields:

- `data`: Steps
- `data[].id`: Step ID
- `data[].parent_id`: Parent Step ID
- `data[].workflow_id`: Workflow ID
- `data[].title`: Title
- `data[].type`: Type
- `data[].trigger_type`: Trigger Type
- `data[].trigger_time`: Trigger Time
- `data[].trigger_definition`: Trigger
- `data[].trigger_definition.triggerType`: Trigger Type
- `data[].trigger_definition.listId`: Group ID
- `data[].trigger_definition.listTitle`: Group Title
- `data[].delay_amount`: Delay Amount (number)
- `data[].delay_type`: Delay Unit
- `data[].delay_definition`: Delay
- `data[].condition_definition`: Condition
- `data[].condition_path`: Condition Path
- `data[].action_definition`: Action
- `data[].transactional_campaign_id`: Email ID
- `data[].transactional_campaign`: Email
- `data[].transactional_campaign.id`: Email ID
- `data[].transactional_campaign.title`: Title
- `data[].transactional_campaign.subject`: Subject
- `data[].transactional_campaign.from`: From Name
- `data[].transactional_campaign.reply_to`: Reply To (email)
- `data[].transactional_campaign.preheader`: Preheader
- `data[].transactional_campaign.editor`: Editor
- `data[].transactional_campaign.type`: Type
- `data[].transactional_campaign.language`: Language
- `data[].transactional_campaign.used_variables`: Used Variables
- `data[].sms_campaign_id`: SMS ID
- `data[].sms_campaign`: SMS
- `data[].emails_sent`: Emails Sent (number)
- `data[].active_subscribers_count`: Active Subscribers (number)
- `data[].complete`: Complete (number)
- `data[].thumbnail_url`: Thumbnail (image)
- `data[].created_at_utc`: Created (UTC) (datetime)
- `data[].updated_at_utc`: Updated (UTC) (datetime)

### `sender_get_workflow_statistics`

**Get Workflow Statistics.** Gets an automation workflow's average email performance: sent, opened, clicked, bounced and unsubscribed counts and rates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workflowId` | string | yes |  | Workflow ID. Sender workflow ID. Use List Workflows to find it. |

Output fields:

- `subscribers_in_workflow`: Subscribers in Workflow (number)
- `completed_count`: Completed (number)
- `total_emails_sent`: Emails Sent (number)
- `average_open_rate`: Average Open Rate (number)
- `average_click_rate`: Average Click Rate (number)
- `average_unsub_rate`: Average Unsubscribe Rate (number)
- `average_bounce_rate`: Average Bounce Rate (number)
- `average_complaints_rate`: Average Complaint Rate (number)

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
