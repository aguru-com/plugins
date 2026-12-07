# Manychat

Automations for Instagram, WhatsApp, TikTok, and Messenger marketing.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-manychat'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> The ManyChat API needs a **Pro** plan. To get your API key:
> 1. Sign in to ManyChat and open the account you want to automate.
> 2. Go to **Settings -> API** and click **Generate your token**.
> 3. Copy the token. It looks like `<page_id>:<hash>`. Generating a new token revokes the old one.

## Actions

### `addTagToUser`

**Add Tag to User.** Assigns an existing tag to a ManyChat subscriber by subscriber ID and tag ID, then returns the updated subscriber. Use to label or segment a known contact; get tag IDs from "List Tags" and create new ones with "Create Tag". Re-adding a tag the subscriber already has leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberId` | number | yes |  | User ID. The ManyChat subscriber (contact) ID. Please refer [Manychat Guide](https://help.manychat.com/hc/en-us/articles/14959510331420-How-to-generate-a-token-for-the-Manychat-API-and-where-to-get-parameters#h_01JCR55RJ0B0PQW6HDW6RW0A42) to obtain user/contact ID. |
| `tagId` | string | yes |  | Tag. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Subscriber ID
- `status`: Status
- `page_id`: Page ID
- `name`: Full Name
- `first_name`: First Name
- `last_name`: Last Name
- `gender`: Gender
- `profile_pic`: Profile Picture (image)
- `locale`: Locale
- `language`: Language
- `timezone`: Timezone
- `live_chat_url`: Live Chat URL (url)
- `last_input_text`: Last Input Text
- `email`: Email (email)
- `optin_email`: Email Opt-in (boolean)
- `phone`: Phone
- `optin_phone`: SMS Opt-in (boolean)
- `whatsapp_phone`: WhatsApp Phone
- `optin_whatsapp`: WhatsApp Opt-in (boolean)
- `whatsapp_username`: WhatsApp Username
- `ig_username`: Instagram Username
- `ig_id`: Instagram ID
- `subscribed`: Subscribed At (datetime)
- `last_interaction`: Last Interaction (datetime)
- `ig_last_interaction`: Instagram Last Interaction (datetime)
- `last_seen`: Last Seen (datetime)
- `ig_last_seen`: Instagram Last Seen (datetime)
- `is_followup_enabled`: Follow-up Enabled (boolean)
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `custom_fields[].value`: Value

### `createSubscriber`

**Create Subscriber.** Creates a new Manychat subscriber from contact details such as name, email, phone, or WhatsApp phone. Use when onboarding a new contact into Manychat. At least one of phone, email, or WhatsApp phone must be provided. ManyChat decides the opt-in and consent rules; its error is shown as is. Not idempotent: each call creates another subscriber. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `first_name` | string | yes |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone Number. Fill in at least one field: phone or email or whatsapp phone. |
| `whatsapp_phone` | string | no |  | WhatsApp Phone. Fill in at least one field: phone or email or whatsapp phone. |
| `email` | string | no |  | Email. Fill in at least one field: phone or email or whatsapp phone. |
| `gender` | string | no |  | Gender. |
| `has_opt_in_sms` | boolean | no |  | SMS Opt-in. |
| `has_opt_in_email` | boolean | no |  | Email Opt-in. |
| `consent_phrase` | string | no |  | Consent Phrase. The consent phrase provided by the subscriber. |

Output fields:

- `status`: Status
- `data`: Subscriber
- `data.id`: Subscriber ID
- `data.status`: Status
- `data.page_id`: Page ID
- `data.name`: Full Name
- `data.first_name`: First Name
- `data.last_name`: Last Name
- `data.gender`: Gender
- `data.profile_pic`: Profile Picture (image)
- `data.locale`: Locale
- `data.language`: Language
- `data.timezone`: Timezone
- `data.live_chat_url`: Live Chat URL (url)
- `data.last_input_text`: Last Input Text
- `data.email`: Email (email)
- `data.optin_email`: Email Opt-in (boolean)
- `data.phone`: Phone
- `data.optin_phone`: SMS Opt-in (boolean)
- `data.whatsapp_phone`: WhatsApp Phone
- `data.optin_whatsapp`: WhatsApp Opt-in (boolean)
- `data.whatsapp_username`: WhatsApp Username
- `data.ig_username`: Instagram Username
- `data.ig_id`: Instagram ID
- `data.subscribed`: Subscribed At (datetime)
- `data.last_interaction`: Last Interaction (datetime)
- `data.ig_last_interaction`: Instagram Last Interaction (datetime)
- `data.last_seen`: Last Seen (datetime)
- `data.ig_last_seen`: Instagram Last Seen (datetime)
- `data.is_followup_enabled`: Follow-up Enabled (boolean)
- `data.tags`: Tags
- `data.tags[].id`: Tag ID (number)
- `data.tags[].name`: Name
- `data.custom_fields`: Custom Fields
- `data.custom_fields[].id`: Custom Field ID (number)
- `data.custom_fields[].name`: Name
- `data.custom_fields[].type`: Type
- `data.custom_fields[].description`: Description
- `data.custom_fields[].value`: Value

### `findUserByCustomField`

**Find User by Custom Field.** Searches ManyChat subscribers whose text or number custom field equals a value and returns whether any matched plus up to 100 matches (ManyChat limit, no paging). Use when you know a stored attribute but not the subscriber ID; for email or phone use "Find Subscriber by Email or Phone". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Custom Field. A value the product loads from the provider, such as an id; write the value itself. |
| `value` | string | yes |  | Value. The value to search for. |

Output fields:

- `found`: Found (boolean)
- `result`: Subscribers
- `result[].id`: Subscriber ID
- `result[].status`: Status
- `result[].page_id`: Page ID
- `result[].name`: Full Name
- `result[].first_name`: First Name
- `result[].last_name`: Last Name
- `result[].gender`: Gender
- `result[].profile_pic`: Profile Picture (image)
- `result[].locale`: Locale
- `result[].language`: Language
- `result[].timezone`: Timezone
- `result[].live_chat_url`: Live Chat URL (url)
- `result[].last_input_text`: Last Input Text
- `result[].email`: Email (email)
- `result[].optin_email`: Email Opt-in (boolean)
- `result[].phone`: Phone
- `result[].optin_phone`: SMS Opt-in (boolean)
- `result[].whatsapp_phone`: WhatsApp Phone
- `result[].optin_whatsapp`: WhatsApp Opt-in (boolean)
- `result[].whatsapp_username`: WhatsApp Username
- `result[].ig_username`: Instagram Username
- `result[].ig_id`: Instagram ID
- `result[].subscribed`: Subscribed At (datetime)
- `result[].last_interaction`: Last Interaction (datetime)
- `result[].ig_last_interaction`: Instagram Last Interaction (datetime)
- `result[].last_seen`: Last Seen (datetime)
- `result[].ig_last_seen`: Instagram Last Seen (datetime)
- `result[].is_followup_enabled`: Follow-up Enabled (boolean)
- `result[].tags`: Tags
- `result[].tags[].id`: Tag ID (number)
- `result[].tags[].name`: Name
- `result[].custom_fields`: Custom Fields
- `result[].custom_fields[].id`: Custom Field ID (number)
- `result[].custom_fields[].name`: Name
- `result[].custom_fields[].type`: Type
- `result[].custom_fields[].description`: Description
- `result[].custom_fields[].value`: Value

### `findUserByName`

**Find User by Name.** Searches ManyChat subscribers by full name and returns whether any matched plus up to 100 matches (ManyChat limit, no paging). Use when you only know the contact name; for email or phone use "Find Subscriber by Email or Phone". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Provide user's full name to search. |

Output fields:

- `found`: Found (boolean)
- `result`: Subscribers
- `result[].id`: Subscriber ID
- `result[].status`: Status
- `result[].page_id`: Page ID
- `result[].name`: Full Name
- `result[].first_name`: First Name
- `result[].last_name`: Last Name
- `result[].gender`: Gender
- `result[].profile_pic`: Profile Picture (image)
- `result[].locale`: Locale
- `result[].language`: Language
- `result[].timezone`: Timezone
- `result[].live_chat_url`: Live Chat URL (url)
- `result[].last_input_text`: Last Input Text
- `result[].email`: Email (email)
- `result[].optin_email`: Email Opt-in (boolean)
- `result[].phone`: Phone
- `result[].optin_phone`: SMS Opt-in (boolean)
- `result[].whatsapp_phone`: WhatsApp Phone
- `result[].optin_whatsapp`: WhatsApp Opt-in (boolean)
- `result[].whatsapp_username`: WhatsApp Username
- `result[].ig_username`: Instagram Username
- `result[].ig_id`: Instagram ID
- `result[].subscribed`: Subscribed At (datetime)
- `result[].last_interaction`: Last Interaction (datetime)
- `result[].ig_last_interaction`: Instagram Last Interaction (datetime)
- `result[].last_seen`: Last Seen (datetime)
- `result[].ig_last_seen`: Instagram Last Seen (datetime)
- `result[].is_followup_enabled`: Follow-up Enabled (boolean)
- `result[].tags`: Tags
- `result[].tags[].id`: Tag ID (number)
- `result[].tags[].name`: Name
- `result[].custom_fields`: Custom Fields
- `result[].custom_fields[].id`: Custom Field ID (number)
- `result[].custom_fields[].name`: Name
- `result[].custom_fields[].type`: Type
- `result[].custom_fields[].description`: Description
- `result[].custom_fields[].value`: Value

### `removeTagFromUser`

**Remove Tag from User.** Removes a tag from a ManyChat subscriber by subscriber ID and tag ID, then returns the updated subscriber. Use to unlabel or de-segment a known contact; get tag IDs from "List Tags". If the subscriber already lacks the tag, ManyChat refuses the removal; the action then re-reads the subscriber and succeeds, so repeating it is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriberId` | number | yes |  | User ID. The ManyChat subscriber (contact) ID. Please refer [Manychat Guide](https://help.manychat.com/hc/en-us/articles/14959510331420-How-to-generate-a-token-for-the-Manychat-API-and-where-to-get-parameters#h_01JCR55RJ0B0PQW6HDW6RW0A42) to obtain user/contact ID. |
| `tagId` | string | yes |  | Tag. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Subscriber ID
- `status`: Status
- `page_id`: Page ID
- `name`: Full Name
- `first_name`: First Name
- `last_name`: Last Name
- `gender`: Gender
- `profile_pic`: Profile Picture (image)
- `locale`: Locale
- `language`: Language
- `timezone`: Timezone
- `live_chat_url`: Live Chat URL (url)
- `last_input_text`: Last Input Text
- `email`: Email (email)
- `optin_email`: Email Opt-in (boolean)
- `phone`: Phone
- `optin_phone`: SMS Opt-in (boolean)
- `whatsapp_phone`: WhatsApp Phone
- `optin_whatsapp`: WhatsApp Opt-in (boolean)
- `whatsapp_username`: WhatsApp Username
- `ig_username`: Instagram Username
- `ig_id`: Instagram ID
- `subscribed`: Subscribed At (datetime)
- `last_interaction`: Last Interaction (datetime)
- `ig_last_interaction`: Instagram Last Interaction (datetime)
- `last_seen`: Last Seen (datetime)
- `ig_last_seen`: Instagram Last Seen (datetime)
- `is_followup_enabled`: Follow-up Enabled (boolean)
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `custom_fields[].value`: Value

### `sendContentToUser`

**Send Content to User.** Sends one message to a ManyChat subscriber by subscriber ID: text, or an image, video, audio or file by public URL. Use for a single ad-hoc message; to run a prepared ManyChat flow use "Send Flow to Subscriber". The subscriber must have interacted in the last 24 hours unless a Message Tag applies (Messenger only), otherwise ManyChat rejects it with code 3011. Each call sends another message. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | number | yes |  | User ID. The ManyChat subscriber (contact) ID. Please refer [Manychat Guide](https://help.manychat.com/hc/en-us/articles/14959510331420-How-to-generate-a-token-for-the-Manychat-API-and-where-to-get-parameters#h_01JCR55RJ0B0PQW6HDW6RW0A42) to obtain user/contact ID. |
| `platform` | string | no |  | Platform. The platform to send the content to. One of `"facebook"`, `"instagram"`, `"whatsapp"`, `"telegram"`. |
| `content_type` | string | yes |  | Content Type. The type of content to send. One of `"text"`, `"image"`, `"video"`, `"audio"`, `"file"`. |
| `text_content` | string | no | `""` | Text Content. The text content to send. Required when content type is Text. |
| `media_url` | string | no |  | Media URL. URL of the media to send (image, video, audio, or file). Required for media content types. |
| `message_tag` | string | no |  | Message Tag. Messenger message tag that allows sending outside the 24-hour window. Instagram and WhatsApp ignore it. Meta no longer accepts Business Productivity; it is kept only for existing flows. One of `"ACCOUNT_UPDATE"`, `"CONFIRMED_EVENT_UPDATE"`, `"HUMAN_AGENT"`, `"POST_PURCHASE_UPDATE"`, `"BUSINESS_PRODUCTIVITY"`. |

Output fields:

- `status`: Status

### `setCustomField`

**Set Custom Field.** Sets one custom field value on a ManyChat subscriber, then returns the updated subscriber. Date fields are sent as YYYY-MM-DD and date-time fields with an explicit UTC offset. Setting the same value again leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | number | yes |  | User ID. The ManyChat subscriber (contact) ID. Please refer [Manychat Guide](https://help.manychat.com/hc/en-us/articles/14959510331420-How-to-generate-a-token-for-the-Manychat-API-and-where-to-get-parameters#h_01JCR55RJ0B0PQW6HDW6RW0A42) to obtain user/contact ID. |
| `field_id` | string | yes |  | Custom Field. A value the product loads from the provider, such as an id; write the value itself. |
| `field_value` | object | yes |  | Field Value. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Subscriber ID
- `status`: Status
- `page_id`: Page ID
- `name`: Full Name
- `first_name`: First Name
- `last_name`: Last Name
- `gender`: Gender
- `profile_pic`: Profile Picture (image)
- `locale`: Locale
- `language`: Language
- `timezone`: Timezone
- `live_chat_url`: Live Chat URL (url)
- `last_input_text`: Last Input Text
- `email`: Email (email)
- `optin_email`: Email Opt-in (boolean)
- `phone`: Phone
- `optin_phone`: SMS Opt-in (boolean)
- `whatsapp_phone`: WhatsApp Phone
- `optin_whatsapp`: WhatsApp Opt-in (boolean)
- `whatsapp_username`: WhatsApp Username
- `ig_username`: Instagram Username
- `ig_id`: Instagram ID
- `subscribed`: Subscribed At (datetime)
- `last_interaction`: Last Interaction (datetime)
- `ig_last_interaction`: Instagram Last Interaction (datetime)
- `last_seen`: Last Seen (datetime)
- `ig_last_seen`: Instagram Last Seen (datetime)
- `is_followup_enabled`: Follow-up Enabled (boolean)
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `custom_fields[].value`: Value

### `get_subscriber`

**Get Subscriber.** Gets one ManyChat subscriber by subscriber ID, including contact details, opt-ins, last interaction, tags and custom field values. Use when you already have the ID; to look one up by email or phone use "Find Subscriber by Email or Phone". Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | string | yes |  | Subscriber ID. The numeric ManyChat subscriber (contact) ID, for example from "Find Subscriber by Email or Phone" or a contact profile. |

Output fields:

- `id`: Subscriber ID
- `status`: Status
- `page_id`: Page ID
- `name`: Full Name
- `first_name`: First Name
- `last_name`: Last Name
- `gender`: Gender
- `profile_pic`: Profile Picture (image)
- `locale`: Locale
- `language`: Language
- `timezone`: Timezone
- `live_chat_url`: Live Chat URL (url)
- `last_input_text`: Last Input Text
- `email`: Email (email)
- `optin_email`: Email Opt-in (boolean)
- `phone`: Phone
- `optin_phone`: SMS Opt-in (boolean)
- `whatsapp_phone`: WhatsApp Phone
- `optin_whatsapp`: WhatsApp Opt-in (boolean)
- `whatsapp_username`: WhatsApp Username
- `ig_username`: Instagram Username
- `ig_id`: Instagram ID
- `subscribed`: Subscribed At (datetime)
- `last_interaction`: Last Interaction (datetime)
- `ig_last_interaction`: Instagram Last Interaction (datetime)
- `last_seen`: Last Seen (datetime)
- `ig_last_seen`: Instagram Last Seen (datetime)
- `is_followup_enabled`: Follow-up Enabled (boolean)
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `custom_fields[].value`: Value

### `find_subscriber_by_email_or_phone`

**Find Subscriber by Email or Phone.** Finds the one ManyChat subscriber whose email (case-insensitive) or phone (exact) matches; give exactly one of Email or Phone. Returns found false and an empty subscriber when nobody matches. Use before "Create Subscriber" to avoid duplicates, or to get a subscriber ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. Full email address, matched case-insensitively. Provide this OR Phone, not both. |
| `phone` | string | no |  | Phone. Exact phone number in international format, for example +14155550123. Provide this OR Email, not both. |

Output fields:

- `found`: Found (boolean)
- `subscriber`: Subscriber
- `subscriber.id`: Subscriber ID
- `subscriber.status`: Status
- `subscriber.page_id`: Page ID
- `subscriber.name`: Full Name
- `subscriber.first_name`: First Name
- `subscriber.last_name`: Last Name
- `subscriber.gender`: Gender
- `subscriber.profile_pic`: Profile Picture (image)
- `subscriber.locale`: Locale
- `subscriber.language`: Language
- `subscriber.timezone`: Timezone
- `subscriber.live_chat_url`: Live Chat URL (url)
- `subscriber.last_input_text`: Last Input Text
- `subscriber.email`: Email (email)
- `subscriber.optin_email`: Email Opt-in (boolean)
- `subscriber.phone`: Phone
- `subscriber.optin_phone`: SMS Opt-in (boolean)
- `subscriber.whatsapp_phone`: WhatsApp Phone
- `subscriber.optin_whatsapp`: WhatsApp Opt-in (boolean)
- `subscriber.whatsapp_username`: WhatsApp Username
- `subscriber.ig_username`: Instagram Username
- `subscriber.ig_id`: Instagram ID
- `subscriber.subscribed`: Subscribed At (datetime)
- `subscriber.last_interaction`: Last Interaction (datetime)
- `subscriber.ig_last_interaction`: Instagram Last Interaction (datetime)
- `subscriber.last_seen`: Last Seen (datetime)
- `subscriber.ig_last_seen`: Instagram Last Seen (datetime)
- `subscriber.is_followup_enabled`: Follow-up Enabled (boolean)
- `subscriber.tags`: Tags
- `subscriber.tags[].id`: Tag ID (number)
- `subscriber.tags[].name`: Name
- `subscriber.custom_fields`: Custom Fields
- `subscriber.custom_fields[].id`: Custom Field ID (number)
- `subscriber.custom_fields[].name`: Name
- `subscriber.custom_fields[].type`: Type
- `subscriber.custom_fields[].description`: Description
- `subscriber.custom_fields[].value`: Value

### `update_subscriber`

**Update Subscriber.** Updates the system fields of an existing ManyChat subscriber by subscriber ID: first and last name, phone, email, gender and SMS/email opt-in. Only the fields you give are sent. Phone needs SMS Opt-in, email needs Email Opt-in (No stores the address without opting in; an address cannot be removed), and SMS Opt-in yes needs a Consent Phrase. For custom fields use "Set Subscriber Custom Fields"; for tags use "Add Tag to User". Repeating the same update leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | string | yes |  | Subscriber ID. The numeric ManyChat subscriber (contact) ID, for example from "Find Subscriber by Email or Phone" or a contact profile. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone Number. International format, for example +14155550123. Requires SMS Opt-in. |
| `email` | string | no |  | Email. Requires Email Opt-in. Choosing No stores the address without opting in. An address cannot be removed through the API. |
| `gender` | string | no |  | Gender. |
| `has_opt_in_sms` | string | no |  | SMS Opt-in. Whether the subscriber agreed to receive SMS. Required when Phone is set. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `has_opt_in_email` | string | no |  | Email Opt-in. Whether the subscriber agreed to receive email. Required when Email is set. Leave empty to keep the current value. One of `"yes"`, `"no"`. |
| `consent_phrase` | string | no |  | Consent Phrase. The consent phrase the subscriber accepted. Required when SMS Opt-in is Yes. |

Output fields:

- `id`: Subscriber ID
- `status`: Status
- `page_id`: Page ID
- `name`: Full Name
- `first_name`: First Name
- `last_name`: Last Name
- `gender`: Gender
- `profile_pic`: Profile Picture (image)
- `locale`: Locale
- `language`: Language
- `timezone`: Timezone
- `live_chat_url`: Live Chat URL (url)
- `last_input_text`: Last Input Text
- `email`: Email (email)
- `optin_email`: Email Opt-in (boolean)
- `phone`: Phone
- `optin_phone`: SMS Opt-in (boolean)
- `whatsapp_phone`: WhatsApp Phone
- `optin_whatsapp`: WhatsApp Opt-in (boolean)
- `whatsapp_username`: WhatsApp Username
- `ig_username`: Instagram Username
- `ig_id`: Instagram ID
- `subscribed`: Subscribed At (datetime)
- `last_interaction`: Last Interaction (datetime)
- `ig_last_interaction`: Instagram Last Interaction (datetime)
- `last_seen`: Last Seen (datetime)
- `ig_last_seen`: Instagram Last Seen (datetime)
- `is_followup_enabled`: Follow-up Enabled (boolean)
- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `custom_fields[].value`: Value

### `send_flow`

**Send Flow to Subscriber.** Starts a published ManyChat flow for one subscriber by subscriber ID and flow namespace (ns from "List Flows"). Use to run a prepared multi-step conversation; for a single ad-hoc message use "Send Content to User". The subscriber must be inside the 24-hour messaging window, and ManyChat caps sends at 100 per subscriber per hour. The flow must be published in ManyChat; drafts appear in the list but can't be sent. Each call starts the flow again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | string | yes |  | Subscriber ID. The numeric ManyChat subscriber (contact) ID, for example from "Find Subscriber by Email or Phone" or a contact profile. |
| `flow_ns` | string | yes |  | Flow. The flow to start. Its namespace (ns) is sent to ManyChat. The flow must be published in ManyChat; drafts appear in the list but can't be sent. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Status
- `flow_ns`: Flow Namespace
- `subscriber_id`: Subscriber ID

### `create_tag`

**Create Tag.** Creates a new tag in the ManyChat account and returns its ID and name. Check "List Tags" first, since the tag may already exist; then assign it with "Add Tag to User". Each call tries to create another tag. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Tag Name. |

Output fields:

- `id`: Tag ID (number)
- `name`: Name

### `create_custom_field`

**Create Custom Field.** Creates a new subscriber custom field (text, number, date, datetime or boolean) and returns its ID, name and type. Check "List Custom Fields" first, since the field may already exist; then write values with "Set Subscriber Custom Fields". Each call tries to create another field. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `caption` | string | yes |  | Field Name. |
| `type` | string | yes |  | Type. One of `"text"`, `"number"`, `"date"`, `"datetime"`, `"boolean"`. |
| `description` | string | no |  | Description. |

Output fields:

- `id`: Custom Field ID (number)
- `name`: Name
- `type`: Type
- `description`: Description

### `set_subscriber_custom_fields`

**Set Subscriber Custom Fields.** Sets 1 to 20 custom field values on one ManyChat subscriber by subscriber ID; each item names the field by ID or exact name (from "List Custom Fields") and gives the value. Values are checked against the field type: text, number, boolean (true/false), date (YYYY-MM-DD) or datetime (ISO 8601 with offset, for example 2026-11-11T14:30:00+02:00; no offset means UTC; ManyChat reads it back in the account timezone). Values must not be empty, because the API cannot clear a field. Returns the updated subscriber and what was sent. Setting the same values again leaves the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subscriber_id` | string | yes |  | Subscriber ID. The numeric ManyChat subscriber (contact) ID, for example from "Find Subscriber by Email or Phone" or a contact profile. |
| `fields` | array | yes |  | Fields. Up to 20 items. Field is a custom field ID or exact name; Value is the new value. Each item: { `field`, `value` }. |

Output fields:

- `subscriber`: Subscriber
- `subscriber.id`: Subscriber ID
- `subscriber.status`: Status
- `subscriber.page_id`: Page ID
- `subscriber.name`: Full Name
- `subscriber.first_name`: First Name
- `subscriber.last_name`: Last Name
- `subscriber.gender`: Gender
- `subscriber.profile_pic`: Profile Picture (image)
- `subscriber.locale`: Locale
- `subscriber.language`: Language
- `subscriber.timezone`: Timezone
- `subscriber.live_chat_url`: Live Chat URL (url)
- `subscriber.last_input_text`: Last Input Text
- `subscriber.email`: Email (email)
- `subscriber.optin_email`: Email Opt-in (boolean)
- `subscriber.phone`: Phone
- `subscriber.optin_phone`: SMS Opt-in (boolean)
- `subscriber.whatsapp_phone`: WhatsApp Phone
- `subscriber.optin_whatsapp`: WhatsApp Opt-in (boolean)
- `subscriber.whatsapp_username`: WhatsApp Username
- `subscriber.ig_username`: Instagram Username
- `subscriber.ig_id`: Instagram ID
- `subscriber.subscribed`: Subscribed At (datetime)
- `subscriber.last_interaction`: Last Interaction (datetime)
- `subscriber.ig_last_interaction`: Instagram Last Interaction (datetime)
- `subscriber.last_seen`: Last Seen (datetime)
- `subscriber.ig_last_seen`: Instagram Last Seen (datetime)
- `subscriber.is_followup_enabled`: Follow-up Enabled (boolean)
- `subscriber.tags`: Tags
- `subscriber.tags[].id`: Tag ID (number)
- `subscriber.tags[].name`: Name
- `subscriber.custom_fields`: Custom Fields
- `subscriber.custom_fields[].id`: Custom Field ID (number)
- `subscriber.custom_fields[].name`: Name
- `subscriber.custom_fields[].type`: Type
- `subscriber.custom_fields[].description`: Description
- `subscriber.custom_fields[].value`: Value
- `updated_fields`: Updated Fields
- `updated_fields[].id`: Custom Field ID (number)
- `updated_fields[].name`: Name
- `updated_fields[].type`: Type
- `updated_fields[].value`: Value Sent

### `list_tags`

**List Tags.** Lists every tag in the ManyChat account (ID and name), optionally filtered by a case-insensitive name fragment. Use it to find the tag ID for "Add Tag to User" or "Remove Tag from User", or to check a tag exists before "Create Tag". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name_contains` | string | no |  | Name Contains. Only tags whose name contains this text (case-insensitive). Leave empty for all. |

Output fields:

- `tags`: Tags
- `tags[].id`: Tag ID (number)
- `tags[].name`: Name
- `count`: Count (number)

### `list_custom_fields`

**List Custom Fields.** Lists every subscriber custom field in the ManyChat account with its ID, name, type and description, optionally only one type. Use it to pick field IDs or names for "Set Subscriber Custom Fields" and "Find User by Custom Field", and to learn each field type before writing a value. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. Only fields of this type: text, number, date, datetime, boolean, array. Leave empty for all. |

Output fields:

- `custom_fields`: Custom Fields
- `custom_fields[].id`: Custom Field ID (number)
- `custom_fields[].name`: Name
- `custom_fields[].type`: Type
- `custom_fields[].description`: Description
- `count`: Count (number)

### `list_flows`

**List Flows.** Lists every flow in the ManyChat account with its namespace (ns), name and folder path, plus the folder tree. Use it to find the ns for "Send Flow to Subscriber". The list includes unpublished drafts, which cannot be sent. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `flows`: Flows
- `flows[].ns`: Flow Namespace
- `flows[].name`: Name
- `flows[].folder_id`: Folder ID (number)
- `flows[].folder_name`: Folder Path
- `folders`: Folders
- `folders[].id`: Folder ID (number)
- `folders[].name`: Name
- `folders[].parent_id`: Parent Folder ID (number)
- `count`: Flow Count (number)

### `get_page_info`

**Get Account Info.** Gets the connected ManyChat account: name, whether it is on Pro, its timezone, and the Facebook page ID, username and details (empty when the account has no Facebook page, for example Telegram-only). Use the timezone to choose the UTC offset for datetime values in "Set Subscriber Custom Fields". Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: Page ID (number)
- `name`: Name
- `category`: Category
- `avatar_link`: Avatar (image)
- `username`: Username
- `about`: About
- `description`: Description
- `is_pro`: Pro Plan (boolean)
- `timezone`: Timezone
