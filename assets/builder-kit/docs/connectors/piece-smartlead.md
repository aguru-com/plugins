# SmartLead

Powerful cold email outreach platform with multi-account rotation, email warmup, unified inbox, and advanced analytics.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-smartlead'
```

Categories: MARKETING, SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To obtain your API key:
> 1. Log in to your SmartLead account
> 2. Go to **Settings → API Key**
> 3. Copy your API key
>
> The API key is passed as a query parameter to all API requests.

## Actions

### `create_campaign`

**Create Campaign.** Create a new cold email campaign in SmartLead. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Campaign Name. Name of the new campaign. |
| `client_id` | number | no |  | Client ID. Associate the campaign with a specific client (for agency/white-label accounts). Leave empty to use your default. |

Output fields:

- `ok`: Success (boolean)
- `id`: Campaign ID (number)
- `name`: Name
- `created_at`: Created (datetime)

### `add_leads_to_campaign`

**Add Leads to Campaign.** Add one or more leads to a campaign with validation and deduplication. Maximum 400 leads per request. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. The ID of the campaign to add leads to. |
| `lead_list` | JSON | yes |  | Lead List. Array of lead objects. Each lead must have an "email" field. Optional fields: first_name, last_name, phone_number, company_name, website, location, linkedin_profile, company_url, custom_fields (object). Example: ```json [ { "email": "john@example.com", "first_name": "John", "last_name": "Doe", "com… |
| `ignore_global_block_list` | boolean | no | `false` | Ignore Global Block List. Skip global block list validation. |
| `ignore_unsubscribe_list` | boolean | no | `false` | Ignore Unsubscribe List. Include previously unsubscribed leads. |
| `ignore_duplicate_leads_in_other_campaign` | boolean | no | `false` | Ignore Duplicates in Other Campaigns. Allow the same lead in multiple campaigns. |
| `ignore_community_bounce_list` | boolean | no | `false` | Ignore Community Bounce List. Skip community bounce list check. |

Output fields:

- `ok`: Success (boolean)
- `upload_count`: Uploaded (number)
- `total_leads`: Total Leads Sent (number)
- `already_added_to_campaign`: Already in Campaign (number)
- `duplicate_count`: Duplicates (number)
- `invalid_email_count`: Invalid Emails (number)
- `unsubscribed_leads`: Unsubscribed Leads
- `block_count`: Blocked (number)

### `get_campaign_statistics`

**Get Campaign Statistics.** Retrieve comprehensive analytics for a campaign including open rates, click rates, reply rates, and engagement statistics. Needs authentication.

Kind: read.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign. The campaign to get statistics for. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Campaign ID (number)
- `name`: Name
- `status`: Status
- `created_at`: Created (datetime)
- `sent_count`: Sent
- `unique_sent_count`: Unique Sent
- `open_count`: Opens
- `unique_open_count`: Unique Opens
- `click_count`: Clicks
- `unique_click_count`: Unique Clicks
- `reply_count`: Replies
- `bounce_count`: Bounces
- `unsubscribed_count`: Unsubscribed
- `total_count`: Total Leads
- `campaign_lead_stats`: Lead Stats (an object whose keys vary)

### `update_campaign_settings`

**Update Campaign Settings.** Update campaign settings including tracking, stop conditions, and deliverability options. Settings left empty are not changed. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. The ID of the campaign to update. |
| `track_open` | string | no |  | Track Opens. Email open tracking. Leave empty to keep the current value. One of `true`, `false`. |
| `track_click` | string | no |  | Track Clicks. Link click tracking. Leave empty to keep the current value. One of `true`, `false`. |
| `stop_lead_settings` | string | no |  | Stop Lead Condition. When to stop emailing a lead. One of `"REPLY_TO_AN_EMAIL"`, `"OPEN_AN_EMAIL"`, `"CLICK_ON_A_LINK"`. |
| `unsubscribe_text` | string | no |  | Unsubscribe Text. Custom unsubscribe text added to campaign emails. |
| `enable_ai_esp_matching` | string | no |  | Enable AI ESP Matching. Use AI to pair leads with the best-matching email accounts. Leave empty to keep the current value. One of `true`, `false`. |
| `send_as_plain_text` | string | no |  | Send as Plain Text. Send emails as plain text. Leave empty to keep the current value. One of `true`, `false`. |
| `follow_up_percentage` | number | no |  | Follow Up Percentage. Percentage of leads to follow up with (0-100) |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `updated`: Settings Sent (an object whose keys vary)

### `update_campaign_status`

**Update Campaign Status.** Sets the status of a SmartLead campaign by numeric campaign_id: START begins sending real emails to its leads, PAUSED halts sending and can be started again, STOPPED ends the campaign permanently. Confirm with the user before START or STOPPED. Idempotent: repeating the same status leaves the campaign unchanged. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign. The campaign to update. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | yes |  | Status. One of `"START"`, `"PAUSED"`, `"STOPPED"`. |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `status`: Status

### `update_lead_status_in_campaign`

**Update Lead Status in Campaign.** Changes how a SmartLead campaign treats one lead, by numeric campaign_id and lead_id: pause stops sending to the lead for now, resume continues its sequence, unsubscribe permanently stops emailing it in this campaign. Find the lead id with Find Lead by Email or List Campaign Leads. Idempotent: repeating the same action leaves the lead in the same state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign. The campaign the lead belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_id` | number | yes |  | Lead ID. Numeric SmartLead lead ID, e.g. from a previous step that found the lead by email. |
| `action` | string | yes |  | Action. One of `"pause"`, `"resume"`, `"unsubscribe"`. |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `lead_id`: Lead ID (number)
- `action`: Action

### `ai_create_campaign`

**Create Campaign.** Creates a new, empty (drafted) SmartLead cold email campaign with the given name and returns its numeric id. On agency accounts pass client_id to assign it to a client. Not idempotent: each call creates another campaign even with the same name, so check List Campaigns first. Next steps: Add Leads to Campaign, Update Campaign Settings, Update Campaign Status. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Campaign Name. |
| `client_id` | number | no |  | Client ID. Agency client id. Omit for your own account. |

Output fields:

- `ok`: Success (boolean)
- `id`: Campaign ID (number)
- `name`: Name
- `created_at`: Created (datetime)

### `ai_add_leads_to_campaign`

**Add Leads to Campaign.** Adds 1-400 leads to a SmartLead campaign by numeric campaign_id. Each lead is an object with a required email and optional first_name, last_name, company_name, phone_number, website, location, linkedin_profile, company_url and custom_fields (object of string values). SmartLead skips leads already in the campaign and reports counts (upload_count, duplicate_count, invalid_email_count, block_count). The ignore_* flags bypass block, unsubscribe, cross-campaign duplicate and community bounce checks; leave them off unless asked. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `leads` | array | yes |  | Leads. Each item: { `email`, `first_name`?, `last_name`?, `company_name`?, `phone_number`?, `website`?, `location`?, `linkedin_profile`?, `company_url`?, `custom_fields`? }. |
| `ignore_global_block_list` | boolean | no |  | Ignore Global Block List. |
| `ignore_unsubscribe_list` | boolean | no |  | Ignore Unsubscribe List. |
| `ignore_duplicate_leads_in_other_campaign` | boolean | no |  | Ignore Duplicates in Other Campaigns. |
| `ignore_community_bounce_list` | boolean | no |  | Ignore Community Bounce List. |

Output fields:

- `ok`: Success (boolean)
- `upload_count`: Uploaded (number)
- `total_leads`: Total Leads Sent (number)
- `already_added_to_campaign`: Already in Campaign (number)
- `duplicate_count`: Duplicates (number)
- `invalid_email_count`: Invalid Emails (number)
- `unsubscribed_leads`: Unsubscribed Leads
- `block_count`: Blocked (number)

### `ai_get_campaign_statistics`

**Get Campaign Statistics.** Returns aggregate analytics for one SmartLead campaign by numeric campaign_id: sent, open, click, reply, bounce and unsubscribe counts plus lead status counts. Use List Campaigns to find the id. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |

Output fields:

- `id`: Campaign ID (number)
- `name`: Name
- `status`: Status
- `created_at`: Created (datetime)
- `sent_count`: Sent
- `unique_sent_count`: Unique Sent
- `open_count`: Opens
- `unique_open_count`: Unique Opens
- `click_count`: Clicks
- `unique_click_count`: Unique Clicks
- `reply_count`: Replies
- `bounce_count`: Bounces
- `unsubscribed_count`: Unsubscribed
- `total_count`: Total Leads
- `campaign_lead_stats`: Lead Stats (an object whose keys vary)

### `ai_update_campaign_settings`

**Update Campaign Settings.** Updates settings of a SmartLead campaign by numeric campaign_id. Only the fields you pass change; omitted fields stay as they are. track_opens, track_clicks, enable_ai_esp_matching and send_as_plain_text take "on" or "off"; omit them to leave them unchanged. stop_lead_settings is one of REPLY_TO_AN_EMAIL, OPEN_AN_EMAIL, CLICK_ON_A_LINK. follow_up_percentage is 0-100. At least one setting is required. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `track_opens` | string | no |  | Track Opens. "on" or "off". Omit to keep the current value. |
| `track_clicks` | string | no |  | Track Clicks. "on" or "off". Omit to keep the current value. |
| `stop_lead_settings` | string | no |  | Stop Lead Condition. REPLY_TO_AN_EMAIL, OPEN_AN_EMAIL or CLICK_ON_A_LINK. |
| `unsubscribe_text` | string | no |  | Unsubscribe Text. |
| `enable_ai_esp_matching` | string | no |  | Enable AI ESP Matching. "on" or "off". Omit to keep the current value. |
| `send_as_plain_text` | string | no |  | Send as Plain Text. "on" or "off". Omit to keep the current value. |
| `follow_up_percentage` | number | no |  | Follow Up Percentage. 0-100. |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `updated`: Settings Sent (an object whose keys vary)

### `ai_list_campaigns`

**List Campaigns.** Lists every SmartLead campaign in the account with id, name, status (DRAFTED, ACTIVE, PAUSED, STOPPED, COMPLETED), created_at, updated_at and client_id. Use it to find the numeric campaign_id other tools need. Optional client_id filters to one agency client. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | number | no |  | Client ID. Only campaigns of this agency client. |

Output fields:

- `campaigns`: Campaigns
- `campaigns[].id`: Campaign ID (number)
- `campaigns[].name`: Name
- `campaigns[].status`: Status
- `campaigns[].created_at`: Created (datetime)
- `campaigns[].updated_at`: Updated (datetime)
- `campaigns[].client_id`: Client ID (number)

### `ai_get_campaign`

**Get Campaign.** Returns one SmartLead campaign by numeric campaign_id: name, status, schedule, tracking (track_settings lists what is NOT tracked), stop condition, follow-up percentage and sending options. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |

Output fields:

- `id`: Campaign ID (number)
- `name`: Name
- `status`: Status
- `created_at`: Created (datetime)
- `updated_at`: Updated (datetime)
- `client_id`: Client ID (number)
- `track_settings`: Tracking Disabled For
- `stop_lead_settings`: Stop Lead Condition
- `scheduler_cron_value`: Schedule
- `min_time_btwn_emails`: Minutes Between Emails (number)
- `max_leads_per_day`: Max Leads Per Day (number)
- `follow_up_percentage`: Follow Up Percentage (number)
- `unsubscribe_text`: Unsubscribe Text
- `send_as_plain_text`: Plain Text (boolean)
- `enable_ai_esp_matching`: AI ESP Matching (boolean)

### `ai_update_campaign_status`

**Update Campaign Status.** Sets the status of a SmartLead campaign by numeric campaign_id. status is START (begins sending real emails to its leads), PAUSED (can be started again) or STOPPED (ends the campaign; cannot be restarted). Confirm with the user before START or STOPPED. Idempotent: repeating the same status leaves the campaign unchanged. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `status` | string | yes |  | Status. START, PAUSED or STOPPED. |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `status`: Status

### `ai_delete_campaign`

**Delete Campaign.** Permanently deletes a SmartLead campaign by numeric campaign_id, including its sequences and lead associations. Cannot be undone; confirm with the user first. To only stop sending, use Update Campaign Status with PAUSED or STOPPED instead. Not idempotent: a second call fails because the campaign no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)

### `ai_list_campaign_leads`

**List Campaign Leads.** Lists leads in a SmartLead campaign by numeric campaign_id, with each lead id, email, name, company and its status in the campaign. Paginated: limit 1-100 (default 100), offset starts at 0; increase offset by limit while offset + limit < total_leads. Use the lead id with Get Lead Message History, Update Lead Status in Campaign or Delete Lead from Campaign. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `offset` | number | no |  | Offset. Leads to skip. Default 0. |
| `limit` | number | no |  | Limit. 1-100. Default 100. |

Output fields:

- `total_leads`: Total Leads
- `offset`: Offset (number)
- `limit`: Limit (number)
- `leads`: Leads
- `leads[].campaign_lead_map_id`: Campaign Lead Map ID (number)
- `leads[].status`: Status
- `leads[].created_at`: Added (datetime)
- `leads[].lead`: Lead
- `leads[].lead.id`: Lead ID
- `leads[].lead.email`: Email (email)
- `leads[].lead.first_name`: First Name
- `leads[].lead.last_name`: Last Name
- `leads[].lead.company_name`: Company
- `leads[].lead.phone_number`: Phone
- `leads[].lead.website`: Website (url)
- `leads[].lead.location`: Location
- `leads[].lead.linkedin_profile`: LinkedIn (url)
- `leads[].lead.custom_fields`: Custom Fields (an object whose keys vary)

### `ai_find_lead_by_email`

**Find Lead by Email.** Looks up a SmartLead lead by exact email address across the account. Returns found=true with the lead (id, name, company, custom_fields) or found=false with lead=null when no lead has that email. Use the lead id with the campaign lead tools. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. |

Output fields:

- `found`: Found (boolean)
- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.company_name`: Company
- `lead.phone_number`: Phone
- `lead.website`: Website (url)
- `lead.location`: Location
- `lead.linkedin_profile`: LinkedIn (url)
- `lead.custom_fields`: Custom Fields (an object whose keys vary)

### `ai_update_lead_status_in_campaign`

**Update Lead Status in Campaign.** Changes how a SmartLead campaign treats one lead, by numeric campaign_id and lead_id. action is pause (stop sending to this lead for now), resume (continue the sequence) or unsubscribe (permanently stop emailing this lead in this campaign). Idempotent: repeating the same action leaves the lead in the same state. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `lead_id` | number | yes |  | Lead ID. Numeric SmartLead lead ID (from List Campaign Leads or Find Lead by Email). |
| `action` | string | yes |  | Action. pause, resume or unsubscribe. |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `lead_id`: Lead ID (number)
- `action`: Action

### `ai_delete_lead_from_campaign`

**Delete Lead from Campaign.** Removes one lead from a SmartLead campaign by numeric campaign_id and lead_id, dropping its progress in that campaign. Cannot be undone; to only stop emails use Update Lead Status in Campaign with pause or unsubscribe. Not idempotent: a second call fails because the lead is no longer in the campaign. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `lead_id` | number | yes |  | Lead ID. Numeric SmartLead lead ID (from List Campaign Leads or Find Lead by Email). |

Output fields:

- `ok`: Success (boolean)
- `campaign_id`: Campaign ID (number)
- `lead_id`: Lead ID (number)

### `ai_list_email_accounts`

**List Email Accounts.** Lists sending mailboxes connected to SmartLead with id, from_name, from_email, type, daily limit, sent today and SMTP/IMAP health. Paginated: limit 1-100 (default 100), offset starts at 0; fewer than limit results means the last page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. Accounts to skip. Default 0. |
| `limit` | number | no |  | Limit. 1-100. Default 100. |

Output fields:

- `offset`: Offset (number)
- `limit`: Limit (number)
- `email_accounts`: Email Accounts
- `email_accounts[].id`: Email Account ID (number)
- `email_accounts[].from_name`: From Name
- `email_accounts[].from_email`: From Email (email)
- `email_accounts[].type`: Type
- `email_accounts[].message_per_day`: Messages Per Day (number)
- `email_accounts[].daily_sent_count`: Sent Today (number)
- `email_accounts[].is_smtp_success`: SMTP OK (boolean)
- `email_accounts[].is_imap_success`: IMAP OK (boolean)
- `email_accounts[].client_id`: Client ID (number)
- `email_accounts[].created_at`: Created (datetime)

### `ai_get_lead_message_history`

**Get Lead Message History.** Returns the email thread between a SmartLead campaign and one lead, by numeric campaign_id and lead_id: each message has type (SENT or REPLY), time, from, to, subject and HTML body. Use it to read a lead reply. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | number | yes |  | Campaign ID. Numeric SmartLead campaign ID (from List Campaigns). |
| `lead_id` | number | yes |  | Lead ID. Numeric SmartLead lead ID (from List Campaign Leads or Find Lead by Email). |

Output fields:

- `campaign_id`: Campaign ID (number)
- `lead_id`: Lead ID (number)
- `history`: Messages
- `history[].type`: Type
- `history[].message_id`: Message ID
- `history[].time`: Time (datetime)
- `history[].from`: From (email)
- `history[].to`: To (email)
- `history[].subject`: Subject
- `history[].email_body`: Body (html)
- `history[].open_count`: Opens (number)
- `history[].click_count`: Clicks (number)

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
