# SendFox

Email marketing made simple

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-sendfox'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: Personal Access Token

> To get your personal access token:
> 1. In SendFox, open **Settings → Connections → API tokens**, or go to [sendfox.com/account/oauth](https://sendfox.com/account/oauth).
> 2. Under **Personal Access Tokens**, click **Create New Token**.
> 3. Enter a name for the token and click **Create**.
> 4. Copy the token right away (SendFox shows it only once) and paste it here.

## Actions

### `create-list`

**Create List.** Creates a new contact list in SendFox with the given name. Use to set up a list before adding subscribers to it. Not idempotent: each call creates a new list even if one with the same name already exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_name` | string | yes |  | List Name. |

Output fields:

- `[].id`: List ID (number)
- `[].name`: Name
- `[].public_description`: Public Description
- `[].subscribed_contacts_count`: Subscribed Contacts (number)
- `[].unsubscribed_contacts_count`: Unsubscribed Contacts (number)
- `[].confirmation_campaign_id`: Confirmation Campaign ID (number)
- `[].created_at`: Created At (datetime)
- `[].user_id`: User ID (number)
- `[].average_email_open_percent`: Average Open Rate (%) (number)
- `[].average_email_click_percent`: Average Click Rate (%) (number)
- `[].updated_at`: Updated At (datetime)

### `unsubscribe`

**Unsubscribe Contact.** Unsubscribes a contact from SendFox by email so they stop receiving emails. Use to honor an opt-out or remove someone from sends. Effectively idempotent in outcome (the contact ends up unsubscribed), but flagged not idempotent because each call issues a state-changing request. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |

Output fields:

- `[].id`: Contact ID (number)
- `[].email`: Email (email)
- `[].first_name`: First Name
- `[].last_name`: Last Name
- `[].ip_address`: IP Address
- `[].unsubscribed_at`: Unsubscribed At (datetime)
- `[].created_at`: Created At (datetime)
- `[].updated_at`: Updated At (datetime)

### `create-contact`

**Create Contact.** Adds a new contact (subscriber) to SendFox by email, optionally setting first/last name and assigning the contact to a list. Use to add or onboard a subscriber. Not idempotent: each call posts the contact, so repeating may create or re-add the entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `list` | string | no |  | List. Leave empty to add the contact without a list. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Contact ID (number)
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `ip_address`: IP Address
- `via_api`: Added via API (boolean)
- `confirmation_sent_count`: Confirmation Emails Sent (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `created_ago`: Created Ago

### `sendfox_create_contact`

**Create Contact.** Adds a contact by email, with optional first and last name, IP address, custom field values and lists to join. Returns the contact with its ID. Use Add Contact to List for a contact that already exists. List IDs come from List Lists; custom field names from List Contact Fields. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Email address of the contact, e.g. "jane@example.com". |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `ipAddress` | string | no |  | IP Address. IP address the contact signed up from, e.g. "203.0.113.7". |
| `listIds` | array | no |  | List IDs. IDs of lists to add the contact to, e.g. ["123456"]. Use List Lists to find them. Leave empty to add the contact to no list. |
| `contactFields` | array | no |  | Custom Fields. Values for custom contact fields. Each item has the field `name` (from List Contact Fields) and its `value`. Each item: { `name`, `value` }. |

Output fields:

- `id`: Contact ID (number)
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `ip_address`: IP Address
- `via_api`: Added via API (boolean)
- `confirmation_sent_count`: Confirmation Emails Sent (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `created_ago`: Created Ago

### `sendfox_add_tag_to_contact`

**Add Tag to Contact.** Attaches an existing tag to a contact and returns all of the contact's tags. Tagging a contact that already has the tag leaves it unchanged. Tag IDs come from List Tags; contact IDs from Create Contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. ID of a SendFox contact, e.g. "98765432". Create Contact returns it. |
| `tagId` | string | yes |  | Tag ID. ID of a SendFox contact tag, e.g. "4321". Use List Tags to find it. |

Output fields:

- `tags`: Contact Tags
- `tags[].id`: Tag ID (number)
- `tags[].user_id`: User ID (number)
- `tags[].name`: Name
- `tags[].color`: Color
- `tags[].created_at`: Created At (datetime)
- `tags[].updated_at`: Updated At (datetime)
- `tags[].pivot`: Tag Assignment
- `tags[].pivot.contact_id`: Contact ID (number)
- `tags[].pivot.contact_tag_id`: Tag ID (number)
- `count`: Tag Count (number)

### `sendfox_get_tag`

**Get Tag.** Returns one contact tag by ID with its name, color and contact count. Tag IDs come from List Tags. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagId` | string | yes |  | Tag ID. ID of a SendFox contact tag, e.g. "4321". Use List Tags to find it. |

Output fields:

- `id`: Tag ID (number)
- `user_id`: User ID (number)
- `name`: Name
- `color`: Color
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `contacts_count`: Contacts (number)

### `sendfox_list_tags`

**List Tags.** Returns one page of contact tags with their IDs, names, colors and contact counts. Use it to find a tag ID for Get Tag or Add Tag to Contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Tags
- `data[].id`: Tag ID (number)
- `data[].user_id`: User ID (number)
- `data[].name`: Name
- `data[].color`: Color
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].contacts_count`: Contacts (number)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_get_campaign_stats`

**Get Campaign Stats.** Returns one campaign's sent, open, click, unsubscribe, bounce and spam counts and rates, and optionally clicks per link. Use List Campaign Stats for several campaigns at once. Campaign IDs come from List Campaigns. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. ID of a SendFox campaign, e.g. "1234567". Use List Campaigns to find it. |
| `includeLinkStats` | string | no |  | Include Link Stats. "true" adds clicks per link. Leave empty for SendFox's default. One of `"true"`, `"false"`. |
| `linkLimit` | number | no |  | Link Limit. Most links to include in the link stats. |

Output fields:

- `sent_count`: Sent (number)
- `unique_open_count`: Unique Opens (number)
- `unique_click_count`: Unique Clicks (number)
- `unsubscribe_count`: Unsubscribes (number)
- `bounce_count`: Bounces (number)
- `spam_count`: Spam Reports (number)
- `open_rate`: Open Rate (number)
- `click_rate`: Click Rate (number)
- `unsubscribe_rate`: Unsubscribe Rate (number)
- `bounce_rate`: Bounce Rate (number)
- `spam_rate`: Spam Rate (number)
- `link_stats`: Link Clicks
- `link_stats[].url`: URL (url)
- `link_stats[].clicks`: Clicks (number)

### `sendfox_get_campaign`

**Get Campaign.** Returns one campaign by ID with its title, subject, preview text, HTML, sender and scheduled and sent times. Campaign IDs come from List Campaigns. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. ID of a SendFox campaign, e.g. "1234567". Use List Campaigns to find it. |

Output fields:

- `id`: Campaign ID (number)
- `title`: Title
- `subject`: Subject
- `slugged_subject`: Subject Slug
- `preview_text`: Preview Text
- `preview_text_auto`: Auto Preview Text
- `html`: HTML
- `from_name`: From Name
- `from_email`: From Email (email)
- `user_id`: User ID (number)
- `automation_item_id`: Automation Item ID (number)
- `campaign_layout_id`: Campaign Layout ID (number)
- `smart_campaign_id`: Smart Campaign ID (number)
- `campaign_category_id`: Campaign Category ID (number)
- `timezone`: Timezone
- `scheduled_at`: Scheduled At (datetime)
- `sent_at`: Sent At (datetime)
- `throttled_at`: Throttled At (datetime)
- `cancelled_at`: Cancelled At (datetime)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `is_web_gated`: Web Gated (boolean)
- `active_contacts_only`: Active Contacts Only (number)
- `attempted_send_count`: Attempted Sends (number)
- `sent_count`: Sent (number)
- `unique_open_count`: Unique Opens (number)
- `unique_click_count`: Unique Clicks (number)
- `unsubscribe_count`: Unsubscribes (number)
- `bounce_count`: Bounces (number)
- `spam_count`: Spam Reports (number)
- `subject_tester_results`: Subject Line Test
- `subject_tester_results.subject`: Subject
- `subject_tester_results.words`: Word Count
- `subject_tester_results.score`: Score (number)
- `subject_tester_results.letterGrade`: Letter Grade
- `subject_tester_results.badWords`: Bad Words Found
- `subject_tester_results.spamWords`: Spam Words Found
- `subject_tester_results.testMethods`: Test Weights
- `subject_tester_results.testMethods.exclamationTest`: Exclamation (number)
- `subject_tester_results.testMethods.tooShortTest`: Too Short (number)
- `subject_tester_results.testMethods.tooLongTest`: Too Long (number)
- `subject_tester_results.testMethods.fwdReTest`: Fwd/Re Prefix (number)
- `subject_tester_results.testMethods.freeTest`: Uses "Free" (number)
- `subject_tester_results.testMethods.capsWordsTest`: All-Caps Words (number)
- `subject_tester_results.testMethods.lowercaseTest`: All Lowercase (number)
- `subject_tester_results.testMethods.questionTest`: Question (number)
- `subject_tester_results.testMethods.punctuationTest`: Punctuation (number)
- `subject_tester_results.testMethods.personalizationTest`: Personalization (number)
- `subject_tester_results.testMethods.emojiTest`: Emoji (number)
- `subject_tester_results.testMethods.badWordTest`: Bad Words (number)
- `subject_tester_results.testMethods.spamWordTest`: Spam Words (number)
- `subject_tester_results.testResults`: Test Results
- `subject_tester_results.testResults.exclamationTest`: Exclamation (boolean)
- `subject_tester_results.testResults.tooShortTest`: Too Short (boolean)
- `subject_tester_results.testResults.tooLongTest`: Too Long (boolean)
- `subject_tester_results.testResults.fwdReTest`: Fwd/Re Prefix (boolean)
- `subject_tester_results.testResults.freeTest`: Uses "Free" (boolean)
- `subject_tester_results.testResults.capsWordsTest`: All-Caps Words (boolean)
- `subject_tester_results.testResults.lowercaseTest`: All Lowercase (boolean)
- `subject_tester_results.testResults.questionTest`: Question (boolean)
- `subject_tester_results.testResults.punctuationTest`: Punctuation (boolean)
- `subject_tester_results.testResults.personalizationTest`: Personalization (boolean)
- `subject_tester_results.testResults.emojiTest`: Emoji (boolean)
- `subject_tester_results.testResults.badWordTest`: Bad Words (boolean)
- `subject_tester_results.testResults.spamWordTest`: Spam Words (boolean)
- `lists`: Lists
- `excluded_lists`: Excluded Lists
- `contact_tags`: Tags
- `excluded_contact_tags`: Excluded Tags

### `sendfox_list_campaign_stats`

**List Campaign Stats.** Returns sent, open, click, unsubscribe, bounce and spam counts and rates for 1 to 100 campaigns in one call. Use Get Campaign Stats for one campaign with its per-link clicks. Campaign IDs come from List Campaigns. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignIds` | array | yes |  | Campaign IDs. 1 to 100 campaign IDs, e.g. ["1234567"]. Use List Campaigns to find them. |

Output fields:

- `data`: Campaign Stats
- `data[].id`: Campaign ID (number)
- `data[].sent_count`: Sent (number)
- `data[].unique_open_count`: Unique Opens (number)
- `data[].unique_click_count`: Unique Clicks (number)
- `data[].unsubscribe_count`: Unsubscribes (number)
- `data[].bounce_count`: Bounces (number)
- `data[].spam_count`: Spam Reports (number)
- `data[].open_rate`: Open Rate (number)
- `data[].click_rate`: Click Rate (number)
- `data[].unsubscribe_rate`: Unsubscribe Rate (number)
- `data[].bounce_rate`: Bounce Rate (number)
- `data[].spam_rate`: Spam Rate (number)

### `sendfox_list_campaigns`

**List Campaigns.** Returns one page of campaigns with their IDs, titles, subjects, senders and scheduled and sent times. Use it to find a campaign ID for Get Campaign or Get Campaign Stats. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Campaigns
- `data[].id`: Campaign ID (number)
- `data[].title`: Title
- `data[].subject`: Subject
- `data[].slugged_subject`: Subject Slug
- `data[].preview_text`: Preview Text
- `data[].preview_text_auto`: Auto Preview Text
- `data[].html`: HTML
- `data[].from_name`: From Name
- `data[].from_email`: From Email (email)
- `data[].user_id`: User ID (number)
- `data[].automation_item_id`: Automation Item ID (number)
- `data[].campaign_layout_id`: Campaign Layout ID (number)
- `data[].smart_campaign_id`: Smart Campaign ID (number)
- `data[].campaign_category_id`: Campaign Category ID (number)
- `data[].timezone`: Timezone
- `data[].scheduled_at`: Scheduled At (datetime)
- `data[].sent_at`: Sent At (datetime)
- `data[].throttled_at`: Throttled At (datetime)
- `data[].cancelled_at`: Cancelled At (datetime)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].is_web_gated`: Web Gated (boolean)
- `data[].active_contacts_only`: Active Contacts Only (number)
- `data[].attempted_send_count`: Attempted Sends (number)
- `data[].sent_count`: Sent (number)
- `data[].unique_open_count`: Unique Opens (number)
- `data[].unique_click_count`: Unique Clicks (number)
- `data[].unsubscribe_count`: Unsubscribes (number)
- `data[].bounce_count`: Bounces (number)
- `data[].spam_count`: Spam Reports (number)
- `data[].subject_tester_results`: Subject Line Test
- `data[].subject_tester_results.subject`: Subject
- `data[].subject_tester_results.words`: Word Count
- `data[].subject_tester_results.score`: Score (number)
- `data[].subject_tester_results.letterGrade`: Letter Grade
- `data[].subject_tester_results.badWords`: Bad Words Found
- `data[].subject_tester_results.spamWords`: Spam Words Found
- `data[].subject_tester_results.testMethods`: Test Weights
- `data[].subject_tester_results.testMethods.exclamationTest`: Exclamation (number)
- `data[].subject_tester_results.testMethods.tooShortTest`: Too Short (number)
- `data[].subject_tester_results.testMethods.tooLongTest`: Too Long (number)
- `data[].subject_tester_results.testMethods.fwdReTest`: Fwd/Re Prefix (number)
- `data[].subject_tester_results.testMethods.freeTest`: Uses "Free" (number)
- `data[].subject_tester_results.testMethods.capsWordsTest`: All-Caps Words (number)
- `data[].subject_tester_results.testMethods.lowercaseTest`: All Lowercase (number)
- `data[].subject_tester_results.testMethods.questionTest`: Question (number)
- `data[].subject_tester_results.testMethods.punctuationTest`: Punctuation (number)
- `data[].subject_tester_results.testMethods.personalizationTest`: Personalization (number)
- `data[].subject_tester_results.testMethods.emojiTest`: Emoji (number)
- `data[].subject_tester_results.testMethods.badWordTest`: Bad Words (number)
- `data[].subject_tester_results.testMethods.spamWordTest`: Spam Words (number)
- `data[].subject_tester_results.testResults`: Test Results
- `data[].subject_tester_results.testResults.exclamationTest`: Exclamation (boolean)
- `data[].subject_tester_results.testResults.tooShortTest`: Too Short (boolean)
- `data[].subject_tester_results.testResults.tooLongTest`: Too Long (boolean)
- `data[].subject_tester_results.testResults.fwdReTest`: Fwd/Re Prefix (boolean)
- `data[].subject_tester_results.testResults.freeTest`: Uses "Free" (boolean)
- `data[].subject_tester_results.testResults.capsWordsTest`: All-Caps Words (boolean)
- `data[].subject_tester_results.testResults.lowercaseTest`: All Lowercase (boolean)
- `data[].subject_tester_results.testResults.questionTest`: Question (boolean)
- `data[].subject_tester_results.testResults.punctuationTest`: Punctuation (boolean)
- `data[].subject_tester_results.testResults.personalizationTest`: Personalization (boolean)
- `data[].subject_tester_results.testResults.emojiTest`: Emoji (boolean)
- `data[].subject_tester_results.testResults.badWordTest`: Bad Words (boolean)
- `data[].subject_tester_results.testResults.spamWordTest`: Spam Words (boolean)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_get_form`

**Get Form.** Returns one signup form by ID with its title, URL, redirect URL, GDPR setting and the lists it adds contacts to. Form IDs come from List Forms. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. ID of a signup form, e.g. "54321". Use List Forms to find it. |

Output fields:

- `id`: Form ID (number)
- `title`: Title
- `user_id`: User ID (number)
- `url`: Form URL (url)
- `redirect_url`: Redirect URL (url)
- `landing_page_id`: Landing Page ID (number)
- `gdpr_required`: GDPR Consent Required (number)
- `gdpr_text`: GDPR Text
- `json_params`: Form Settings
- `recaptcha_enabled_at`: reCAPTCHA Enabled At (datetime)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `lists`: Lists
- `lists[].id`: List ID (number)
- `lists[].name`: Name
- `lists[].public_description`: Public Description
- `lists[].subscribed_contacts_count`: Subscribed Contacts (number)
- `lists[].unsubscribed_contacts_count`: Unsubscribed Contacts (number)
- `lists[].confirmation_campaign_id`: Confirmation Campaign ID (number)
- `lists[].created_at`: Created At (datetime)

### `sendfox_list_forms`

**List Forms.** Returns one page of signup forms with their IDs, titles, URLs and redirect URLs. Optionally filters by a search term. Use it to find a form ID for Get Form. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Text to filter forms by title. Leave empty to return all forms. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Forms
- `data[].id`: Form ID (number)
- `data[].title`: Title
- `data[].user_id`: User ID (number)
- `data[].url`: Form URL (url)
- `data[].redirect_url`: Redirect URL (url)
- `data[].landing_page_id`: Landing Page ID (number)
- `data[].gdpr_required`: GDPR Consent Required (number)
- `data[].gdpr_text`: GDPR Text
- `data[].json_params`: Form Settings
- `data[].recaptcha_enabled_at`: reCAPTCHA Enabled At (datetime)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_get_current_user`

**Get Current User.** Returns the SendFox account behind this connection: its ID, name, email, country, timezone and language. Use it to check which account is connected. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID (number)
- `name`: Name
- `email`: Email (email)
- `country`: Country
- `timezone`: Timezone
- `language`: Language
- `vanity_path`: Vanity Path
- `disabled_at`: Disabled At (datetime)
- `device_verification_enabled`: Device Verification Enabled (boolean)
- `disable_optimization`: Optimization Disabled (number)
- `opt_out_product_updates_at`: Opted Out of Product Updates At (datetime)
- `contact_referrals_enabled_at`: Contact Referrals Enabled At (datetime)
- `transactional_enabled_at`: Transactional Enabled At (datetime)
- `transactional_paused_at`: Transactional Paused At (datetime)
- `transactional_pause_reason`: Transactional Pause Reason
- `transactional_digest_enabled`: Transactional Digest Enabled
- `transactional_first_live_at`: First Live Transactional Email At (datetime)
- `user_agent`: User Agent
- `google_id`: Google ID

### `sendfox_list_campaign_sections`

**List Campaign Sections.** Returns one page (20 per page) of saved campaign sections with their IDs, names and HTML. Optionally filters by name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to filter sections by name; SQL LIKE wildcards (%) work. Leave empty to return all. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Sections
- `data[].id`: ID (number)
- `data[].name`: Name
- `data[].html`: HTML
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_list_campaign_templates`

**List Campaign Templates.** Returns one page (20 per page) of saved campaign templates with their IDs, names and HTML. Optionally filters by name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Text to filter templates by name; SQL LIKE wildcards (%) work. Leave empty to return all. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Templates
- `data[].id`: ID (number)
- `data[].name`: Name
- `data[].html`: HTML
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].subject`: Subject
- `data[].preview_text`: Preview Text
- `data[].campaign_layout_id`: Campaign Layout ID
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_get_contact_field`

**Get Contact Field.** Returns one custom contact field by ID with its label, name and type. Field IDs come from List Contact Fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldId` | string | yes |  | Field ID. ID of a custom contact field, e.g. "123". Use List Contact Fields to find it. |

Output fields:

- `id`: Field ID (number)
- `label`: Label
- `name`: Name
- `type`: Type

### `sendfox_list_contact_fields`

**List Contact Fields.** Returns one page of custom contact fields with their IDs, labels, names and types (text, number or date). Use the names as `contactFields` in Create Contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Contact Fields
- `data[].id`: Field ID (number)
- `data[].label`: Label
- `data[].name`: Name
- `data[].type`: Type
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_add_contact_to_list`

**Add Contact to List.** Adds an existing contact to a list by contact ID and list ID. Use it for a contact that already exists; to add a new email, use Create Contact with its lists. Contact IDs come from Create Contact; list IDs from List Lists. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. ID of a SendFox list, e.g. "123456". Use List Lists to find it. |
| `contactId` | string | yes |  | Contact ID. ID of a SendFox contact, e.g. "98765432". Create Contact returns it. |

Output fields:

- `id`: Contact ID (number)
- `email`: Email (email)
- `first_name`: First Name
- `last_name`: Last Name
- `ip_address`: IP Address
- `via_api`: Added via API (boolean)
- `confirmation_sent_count`: Confirmation Emails Sent (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `form_id`: Form ID (number)
- `contact_import_id`: Contact Import ID (number)
- `social_platform_id`: Social Platform ID
- `unsubscribed_at`: Unsubscribed At (datetime)
- `bounced_at`: Bounced At (datetime)
- `invalid_at`: Invalid At (datetime)
- `inactive_at`: Inactive At (datetime)
- `confirmed_at`: Confirmed At (datetime)
- `confirmation_sent_at`: Confirmation Sent At (datetime)
- `first_sent_at`: First Email Sent At (datetime)
- `last_sent_at`: Last Email Sent At (datetime)
- `last_opened_at`: Last Opened At (datetime)
- `last_clicked_at`: Last Clicked At (datetime)
- `contact_fields`: Custom Fields
- `created_ago`: Created Ago

### `sendfox_get_list`

**Get List.** Returns one contact list by ID with its name, subscriber and unsubscriber counts and average open and click rates. List IDs come from List Lists. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. ID of a SendFox list, e.g. "123456". Use List Lists to find it. |

Output fields:

- `id`: List ID (number)
- `name`: Name
- `public_description`: Public Description
- `subscribed_contacts_count`: Subscribed Contacts (number)
- `unsubscribed_contacts_count`: Unsubscribed Contacts (number)
- `confirmation_campaign_id`: Confirmation Campaign ID (number)
- `created_at`: Created At (datetime)
- `average_email_open_percent`: Average Open Rate (%) (number)
- `average_email_click_percent`: Average Click Rate (%) (number)

### `sendfox_list_lists`

**List Lists.** Returns one page of contact lists with their IDs, names and subscriber counts. Use it to find a list ID for Get List or Add Contact to List. Optionally filters by a search term. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Text to filter lists by name. Leave empty to return all lists. |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Lists
- `data[].id`: List ID (number)
- `data[].name`: Name
- `data[].public_description`: Public Description
- `data[].subscribed_contacts_count`: Subscribed Contacts (number)
- `data[].unsubscribed_contacts_count`: Unsubscribed Contacts (number)
- `data[].confirmation_campaign_id`: Confirmation Campaign ID (number)
- `data[].created_at`: Created At (datetime)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

### `sendfox_get_automation`

**Get Automation.** Returns one automation by ID with its title, active state, triggers and steps. Automation IDs come from List Automations. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `automationId` | string | yes |  | Automation ID. ID of an automation, e.g. "9876". Use List Automations to find it. |

Output fields:

- `id`: Automation ID (number)
- `user_id`: User ID (number)
- `title`: Title
- `active`: Active (number)
- `template`: Is Template (number)
- `automation_template_id`: Automation Template ID (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `deleted_at`: Deleted At (datetime)
- `automation_triggers`: Triggers
- `automation_triggers[].id`: Trigger ID (number)
- `automation_triggers[].automation_id`: Automation ID (number)
- `automation_triggers[].type`: Type
- `automation_triggers[].list_id`: List ID (number)
- `automation_triggers[].contact_tag_id`: Tag ID (number)
- `automation_triggers[].campaign_id`: Campaign ID (number)
- `automation_triggers[].created_at`: Created At (datetime)
- `automation_triggers[].updated_at`: Updated At (datetime)
- `automation_items`: Steps

### `sendfox_list_automations`

**List Automations.** Returns one page of automations with their IDs, titles and active state. Use it to find an automation ID for Get Automation. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number to return, starting at 1. Defaults to 1. The response has `current_page` and `total`; request the next page while more results remain. |

Output fields:

- `data`: Automations
- `data[].id`: Automation ID (number)
- `data[].user_id`: User ID (number)
- `data[].title`: Title
- `data[].active`: Active (number)
- `data[].template`: Is Template (number)
- `data[].automation_template_id`: Automation Template ID (number)
- `data[].created_at`: Created At (datetime)
- `data[].updated_at`: Updated At (datetime)
- `data[].deleted_at`: Deleted At (datetime)
- `current_page`: Current Page (number)
- `last_page`: Last Page (number)
- `per_page`: Per Page (number)
- `from`: First Item Number (number)
- `to`: Last Item Number (number)
- `total`: Total (number)
- `path`: Path (url)
- `first_page_url`: First Page URL (url)
- `last_page_url`: Last Page URL (url)
- `next_page_url`: Next Page URL (url)
- `prev_page_url`: Previous Page URL (url)
- `links`: Page Links
- `links[].url`: URL (url)
- `links[].label`: Label
- `links[].active`: Active (boolean)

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
