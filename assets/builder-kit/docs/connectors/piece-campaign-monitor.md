# Campaign Monitor

Email marketing platform for delivering exceptional email campaigns.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-campaign-monitor'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To use Campaign Monitor, you need to get an API key:
> 1. Login to your account at https://www.campaignmonitor.com.
> 2. Navigate to Account Settings.
> 3. Click on API Keys.
> 4. Create a new API key or use an existing one.

## Actions

### `add_subscriber_to_list`

**Add Subscriber.** Builder form with a custom field per list field; agents use the JSON fields variant. Adds a subscriber (by email) to a specific Campaign Monitor list under a client, optionally setting name, phone, custom fields, and tracking/SMS consent. Choose this to enroll a new contact into an email list; enable Resubscribe to re-add someone who previously unsubscribed. Not idempotent: each call posts a new subscription and may overwrite or re-add the contact, so guard against duplicate runs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. |
| `name` | string | no |  | Name. |
| `phone` | string | no |  | Phone. |
| `consentToTrack` | string | yes | `"Unchanged"` | Consent to Track. Whether the subscriber has consented to tracking. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `consentToSendSms` | string | no | `"Unchanged"` | Consent to Send SMS. Whether the subscriber has consented to send SMS. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `resubscribe` | boolean | no | `false` | Resubscribe. If true, the subscriber will be resubscribed if they previously unsubscribed. |
| `fields` | object | yes |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `update_subscriber_details`

**Update Subscriber.** Builder form with a custom field per list field; agents use the JSON fields variant. Updates an existing subscriber, identified by their current email address, in a specific Campaign Monitor list under a client — changing email address (via New Email Address), name, phone, custom fields, and tracking/SMS consent. The output emailAddress is the address the subscriber has after the update. Choose this to modify a contact already on a list rather than to add one. Idempotent when the email is not changed: it keys on the email and overwrites the same record, so repeating with identical input leaves the subscriber in the same state. Custom fields left blank are not sent, so their stored values are kept. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. The current email address of the subscriber. |
| `newEmail` | string | no |  | New Email Address. New email for the subscriber. Leave empty to keep the current one. |
| `name` | string | no |  | Name. |
| `phone` | string | no |  | Phone. |
| `consentToTrack` | string | no | `"Unchanged"` | Consent to Track. Whether the subscriber has consented to tracking. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `consentToSendSms` | string | no | `"Unchanged"` | Consent to Send SMS. Whether the subscriber has consented to send SMS. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `resubscribe` | boolean | no | `false` | Resubscribe. If true, the subscriber will be resubscribed if they previously unsubscribed. |
| `fields` | object | yes |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `unsubscribe_subscriber`

**Unsubscribe Subscriber.** Unsubscribes a subscriber, identified by email, from a specific Campaign Monitor list under a client, marking them as opted out. Choose this to record an opt-out and suppress further sends on that list; use Delete Subscriber instead to remove the contact without recording an opt-out. Not idempotent: calling it again for an email that is already unsubscribed, or not on the list, fails with Campaign Monitor error 203. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. The email address of the subscriber to unsubscribe. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `find_subscriber`

**Find Subscriber.** Looks up a single subscriber by exact email address within a specific Campaign Monitor list under a client, returning their details and tracking preference. Choose this to check whether a contact exists on a list or to read their state before adding/updating; a missing subscriber resolves as not found rather than an error. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. The email address of the subscriber to find. |

Output fields:

- `found`: Found (boolean)
- `result`: Subscriber
- `result.EmailAddress`: Email Address (email)
- `result.Name`: Name
- `result.Date`: Date (datetime)
- `result.ListJoinedDate`: List Joined Date (datetime)
- `result.State`: State
- `result.CustomFields`: Custom Fields
- `result.ReadsEmailWith`: Reads Email With
- `result.ConsentToTrack`: Consent to Track
- `result.ConsentToSendSms`: Consent to Send SMS
- `result.MobileNumber`: Mobile Number

### `delete_subscriber`

**Delete Subscriber.** Deletes a subscriber, identified by email, from a Campaign Monitor list: they move to the Deleted state and will not receive any further sends to that list, but can be added again later. Choose Unsubscribe Subscriber instead to record an opt-out. Idempotent: deleting an email that was already deleted succeeds again with no change. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. The email address of the subscriber to delete. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `get_list_subscribers`

**Get List Subscribers.** Returns one page of subscribers from a Campaign Monitor list, filtered by state (active, unsubscribed, bounced, deleted or unconfirmed), with custom fields flattened into a key/value object. The output includes PageNumber, NumberOfPages and TotalNumberOfRecords; request the next Page to read further. Page size is clamped to 10-1000. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `state` | string | yes | `"active"` | State. One of `"active"`, `"unsubscribed"`, `"bounced"`, `"deleted"`, `"unconfirmed"`. |
| `page` | number | no | `1` | Page. Page number to return, starting at 1. |
| `pageSize` | number | no | `100` | Page Size. Subscribers per page, between 10 and 1000. |
| `orderField` | string | no | `"date"` | Order By. One of `"date"`, `"email"`, `"name"`. |
| `orderDirection` | string | no | `"asc"` | Order Direction. One of `"asc"`, `"desc"`. |

Output fields:

- `Results`: Subscribers
- `Results[].EmailAddress`: Email Address (email)
- `Results[].Name`: Name
- `Results[].Date`: Date (datetime)
- `Results[].ListJoinedDate`: List Joined Date (datetime)
- `Results[].State`: State
- `Results[].CustomFields`: Custom Fields
- `Results[].ReadsEmailWith`: Reads Email With
- `Results[].ConsentToTrack`: Consent to Track
- `Results[].ConsentToSendSms`: Consent to Send SMS
- `Results[].MobileNumber`: Mobile Number
- `PageNumber`: Page Number (number)
- `PageSize`: Page Size (number)
- `RecordsOnThisPage`: Records on This Page (number)
- `TotalNumberOfRecords`: Total Number of Records (number)
- `NumberOfPages`: Number of Pages (number)

### `list_clients`

**List Clients.** Returns every client (ID and name) in the connected Campaign Monitor account. Choose this first to discover the client ID that List Lists, List Sent Campaigns, Send Smart Transactional Email and the subscriber actions need. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].ClientID`: Client ID
- `[].Name`: Name

### `list_lists`

**List Lists.** Returns every subscriber list (ID and name) that belongs to one Campaign Monitor client. Choose this to discover list IDs before adding, finding or listing subscribers. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `[].ListID`: List ID
- `[].Name`: Name

### `list_smart_emails`

**List Smart Emails.** Returns the smart transactional emails (ID, name, status, creation date) of one Campaign Monitor client, filtered by status. Choose this to discover the smart email ID that Send Smart Transactional Email needs. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no | `"active"` | Status. One of `"active"`, `"draft"`, `"all"`. |

Output fields:

- `[].ID`: Smart Email ID
- `[].Name`: Name
- `[].Status`: Status
- `[].CreatedAt`: Created At

### `create_list`

**Create List.** Creates a new subscriber list under a Campaign Monitor client and returns its list ID. Choose this to set up a fresh audience before adding subscribers. Not idempotent: every call creates another list, even with the same title. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `unsubscribeSetting` | string | yes | `"AllClientLists"` | Unsubscribe Setting. Whether an unsubscribe here also applies to all client lists. One of `"AllClientLists"`, `"OnlyThisList"`. |
| `confirmedOptIn` | boolean | no | `false` | Confirmed Opt-In. Require new subscribers to confirm by email (double opt-in). |
| `unsubscribePage` | string | no |  | Unsubscribe Page URL. Page shown after unsubscribing. Leave empty for the default page. |
| `confirmationSuccessPage` | string | no |  | Confirmation Success Page URL. Page shown after a subscriber confirms (Confirmed Opt-In only). |

Output fields:

- `listId`: List ID
- `title`: Title

### `list_sent_campaigns`

**List Sent Campaigns.** Returns one page of sent campaigns for a Campaign Monitor client (ID, name, subject, sender, sent date, recipient count, web version links), optionally limited to a sent-date range (To date exclusive) and to campaigns with given tags. The output includes PageNumber, NumberOfPages and TotalNumberOfRecords; request the next Page to read further. Page size is clamped to 10-1000. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `sentFromDate` | ISO date-time string | no |  | Sent From Date. Only campaigns sent on or after this date. |
| `sentToDate` | ISO date-time string | no |  | Sent To Date. Only campaigns sent before this date (the date itself is excluded). |
| `tags` | string | no |  | Tags. Only campaigns with these tags, as a comma-separated list. |
| `page` | number | no | `1` | Page. Page number to return, starting at 1. |
| `pageSize` | number | no | `100` | Page Size. Campaigns per page, between 10 and 1000. |
| `orderDirection` | string | no | `"desc"` | Order Direction. One of `"desc"`, `"asc"`. |

Output fields:

- `Results`: Campaigns
- `Results[].CampaignID`: Campaign ID
- `Results[].Name`: Name
- `Results[].Subject`: Subject
- `Results[].FromName`: From Name
- `Results[].FromEmail`: From Email (email)
- `Results[].ReplyTo`: Reply To (email)
- `Results[].SentDate`: Sent Date (datetime)
- `Results[].TotalRecipients`: Total Recipients (number)
- `Results[].WebVersionURL`: Web Version URL (url)
- `Results[].WebVersionTextURL`: Web Version Text URL (url)
- `Results[].Tags`: Tags
- `ResultsOrderedBy`: Results Ordered By
- `OrderDirection`: Order Direction
- `PageNumber`: Page Number (number)
- `PageSize`: Page Size (number)
- `RecordsOnThisPage`: Records on This Page (number)
- `TotalNumberOfRecords`: Total Number of Records (number)
- `NumberOfPages`: Number of Pages (number)

### `get_campaign_summary`

**Get Campaign Summary.** Returns the reporting totals of one sent Campaign Monitor campaign: recipients, total and unique opens, clicks, unsubscribes, bounces, spam complaints, forwards, likes, mentions and the web version and Worldview links. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `campaignId` | string | yes |  | Campaign. A sent campaign of the selected client, newest first. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `Name`: Name
- `Recipients`: Recipients (number)
- `TotalOpened`: Total Opened (number)
- `UniqueOpened`: Unique Opened (number)
- `Clicks`: Clicks (number)
- `Unsubscribed`: Unsubscribed (number)
- `Bounced`: Bounced (number)
- `SpamComplaints`: Spam Complaints (number)
- `Forwards`: Forwards (number)
- `Likes`: Likes (number)
- `Mentions`: Mentions (number)
- `WebVersionURL`: Web Version URL (url)
- `WebVersionTextURL`: Web Version Text URL (url)
- `WorldviewURL`: Worldview URL (url)

### `send_smart_email`

**Send Smart Transactional Email.** Sends an existing Campaign Monitor smart transactional email template to the given recipients, filling its variables from Data, and returns one message ID per recipient. Choose this for one-off transactional sends such as receipts or password resets. Not idempotent: each call sends the email again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `smartEmailId` | string | yes |  | Smart Email. An active smart transactional email of the selected client. A value the product loads from the provider, such as an id; write the value itself. |
| `to` | array | yes |  | To. Recipients, as an email address or "Name <email@example.com>". |
| `cc` | array | no |  | CC. |
| `bcc` | array | no |  | BCC. |
| `data` | JSON | no | `{}` | Data. Values for the smart email variables, as a JSON object. |
| `addRecipientsToList` | boolean | no | `false` | Add Recipients to List. Add the recipients to the list configured on the smart email. |
| `consentToTrack` | string | yes | `"Unchanged"` | Consent to Track. Whether the recipients have consented to tracking. One of `"Yes"`, `"No"`, `"Unchanged"`. |

Output fields:

- `[].MessageID`: Message ID
- `[].Recipient`: Recipient
- `[].Status`: Status

### `add_subscriber_json`

**Add Subscriber (JSON fields).** Adds a subscriber (by email) to a Campaign Monitor list given its list ID, optionally setting name, phone, tracking/SMS consent and custom fields passed as a JSON object keyed by field name (spaces are ignored, so "Favorite Color" maps to [FavoriteColor]), e.g. {"Company":"Acme","Age":30}; use an array value for multi-select fields and YYYY-MM-DD for dates. Empty values are skipped. Use List Lists to find the list ID. Enable Resubscribe to re-add someone who previously unsubscribed. Not idempotent: each call posts a new subscription and may overwrite or re-add the contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. ID of the list to add the subscriber to. |
| `email` | string | yes |  | Email Address. |
| `name` | string | no |  | Name. |
| `phone` | string | no |  | Phone. |
| `consentToTrack` | string | yes | `"Unchanged"` | Consent to Track. Whether the subscriber has consented to tracking. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `consentToSendSms` | string | no | `"Unchanged"` | Consent to Send SMS. Whether the subscriber has consented to send SMS. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `resubscribe` | boolean | no | `false` | Resubscribe. Resubscribe the contact if they previously unsubscribed. |
| `customFields` | JSON | no |  | Custom Fields. JSON object of field name to value, e.g. {"Company":"Acme"}. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `update_subscriber_json`

**Update Subscriber (JSON fields).** Updates an existing subscriber, identified by their current email, in a Campaign Monitor list given its list ID: change email (New Email Address), name, phone, tracking/SMS consent and custom fields passed as a JSON object keyed by field name (spaces are ignored, so "Favorite Color" maps to [FavoriteColor]), e.g. {"Company":"Acme","Age":30}; use an array value for multi-select fields and YYYY-MM-DD for dates. Fields left out or empty keep their stored values. The output emailAddress is the address after the update. Idempotent when the email is not changed: repeating with identical input leaves the subscriber in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. ID of the list the subscriber belongs to. |
| `email` | string | yes |  | Email Address. The current email address of the subscriber. |
| `newEmail` | string | no |  | New Email Address. New email for the subscriber. Leave empty to keep it. |
| `name` | string | no |  | Name. |
| `phone` | string | no |  | Phone. |
| `consentToTrack` | string | no | `"Unchanged"` | Consent to Track. Whether the subscriber has consented to tracking. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `consentToSendSms` | string | no | `"Unchanged"` | Consent to Send SMS. Whether the subscriber has consented to send SMS. One of `"Yes"`, `"No"`, `"Unchanged"`. |
| `resubscribe` | boolean | no | `false` | Resubscribe. Resubscribe the contact if they previously unsubscribed. |
| `customFields` | JSON | no |  | Custom Fields. JSON object of field name to value, e.g. {"Company":"Acme"}. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `listId`: List ID

### `create_draft_campaign`

**Create Draft Campaign.** Creates a draft email campaign for a Campaign Monitor client, importing its HTML (and optional text) content from public URLs, addressed to the given lists and/or segments, and returns the new campaign ID. The draft is not sent: use Send Campaign afterwards. At least one list or segment is required. Not idempotent: every call creates another draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | yes |  | Campaign Name. Internal name; must be unique among the client campaigns. |
| `subject` | string | yes |  | Subject. |
| `fromName` | string | yes |  | From Name. |
| `fromEmail` | string | yes |  | From Email. Sender address; must be verified in Campaign Monitor. |
| `replyTo` | string | yes |  | Reply-To Email. |
| `htmlUrl` | string | yes |  | HTML Content URL. Public URL of the HTML content to import. |
| `textUrl` | string | no |  | Text Content URL. Public URL of the plain-text version. Optional. |
| `listIds` | array | no |  | Lists. Lists the campaign is sent to. Values the product loads from the provider, such as ids; write an array of them. |
| `segmentIds` | array | no |  | Segments. Segments the campaign is sent to. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `campaignId`: Campaign ID
- `name`: Name

### `send_campaign`

**Send Campaign.** Sends a Campaign Monitor draft campaign to its lists and segments, either immediately or at a scheduled time (YYYY-MM-DD HH:MM in the client time zone), and emails a confirmation to the given addresses. Once sent, emails cannot be recalled. Not idempotent: a draft can only be sent once, so a retry after success fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `campaignId` | string | yes |  | Draft Campaign. A draft campaign of the selected client. A value the product loads from the provider, such as an id; write the value itself. |
| `confirmationEmail` | string | yes |  | Confirmation Email. Up to 5 comma-separated addresses notified when sent. |
| `sendDate` | string | yes | `"Immediately"` | Send Date. "Immediately" or YYYY-MM-DD HH:MM in the client time zone. |

Output fields:

- `success`: Success (boolean)
- `campaignId`: Campaign ID
- `sendDate`: Send Date

### `delete_draft_campaign`

**Delete Draft Campaign.** Permanently deletes a Campaign Monitor draft campaign and its content; it cannot be restored. Sent campaigns are not affected. Not idempotent: deleting the same campaign again fails because it no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `campaignId` | string | yes |  | Draft Campaign. A draft campaign of the selected client. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `campaignId`: Campaign ID

### `get_campaign_activity`

**Get Campaign Activity.** Returns one page of per-subscriber activity for a sent Campaign Monitor campaign. Activity Type picks the report: recipients (who it was sent to), opens, clicks (with the clicked URL), bounces (with bounce type and reason) or unsubscribes. Since Date limits opens, clicks, bounces and unsubscribes to events on or after that day and is ignored for recipients. The output includes PageNumber, NumberOfPages and TotalNumberOfRecords; request the next Page to read further. Page size is clamped to 10-1000. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `campaignId` | string | yes |  | Campaign. A sent campaign of the selected client, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `activityType` | string | yes | `"opens"` | Activity Type. One of `"recipients"`, `"opens"`, `"clicks"`, `"bounces"`, `"unsubscribes"`. |
| `sinceDate` | ISO date-time string | no |  | Since Date. Only activity on or after this day. Ignored for recipients. |
| `page` | number | no | `1` | Page. Page number to return, starting at 1. |
| `pageSize` | number | no | `100` | Page Size. Records per page, between 10 and 1000. |
| `orderDirection` | string | no | `"desc"` | Order Direction. One of `"desc"`, `"asc"`. |

Output fields:

- `Results`: Activity
- `Results[].EmailAddress`: Email Address (email)
- `Results[].ListID`: List ID
- `Results[].Date`: Date (datetime)
- `Results[].IPAddress`: IP Address
- `Results[].URL`: Clicked URL (url)
- `Results[].BounceType`: Bounce Type
- `Results[].Reason`: Bounce Reason
- `Results[].Latitude`: Latitude (number)
- `Results[].Longitude`: Longitude (number)
- `Results[].City`: City
- `Results[].Region`: Region
- `Results[].CountryCode`: Country Code
- `Results[].CountryName`: Country Name
- `ResultsOrderedBy`: Results Ordered By
- `OrderDirection`: Order Direction
- `PageNumber`: Page Number (number)
- `PageSize`: Page Size (number)
- `RecordsOnThisPage`: Records on This Page (number)
- `TotalNumberOfRecords`: Total Number of Records (number)
- `NumberOfPages`: Number of Pages (number)

### `get_list_stats`

**Get List Stats.** Returns statistics for a Campaign Monitor list: total active, unsubscribed, deleted and bounced subscribers, plus new subscribers, unsubscribes, deletes and bounces today, yesterday, this week, this month and this year. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `TotalActiveSubscribers`: Total Active Subscribers (number)
- `NewActiveSubscribersToday`: New Active Subscribers Today (number)
- `NewActiveSubscribersYesterday`: New Active Subscribers Yesterday (number)
- `NewActiveSubscribersThisWeek`: New Active Subscribers This Week (number)
- `NewActiveSubscribersThisMonth`: New Active Subscribers This Month (number)
- `NewActiveSubscribersThisYear`: New Active Subscribers This Year (number)
- `TotalUnsubscribes`: Total Unsubscribes (number)
- `UnsubscribesToday`: Unsubscribes Today (number)
- `UnsubscribesYesterday`: Unsubscribes Yesterday (number)
- `UnsubscribesThisWeek`: Unsubscribes This Week (number)
- `UnsubscribesThisMonth`: Unsubscribes This Month (number)
- `UnsubscribesThisYear`: Unsubscribes This Year (number)
- `TotalDeleted`: Total Deleted (number)
- `DeletedToday`: Deleted Today (number)
- `DeletedYesterday`: Deleted Yesterday (number)
- `DeletedThisWeek`: Deleted This Week (number)
- `DeletedThisMonth`: Deleted This Month (number)
- `DeletedThisYear`: Deleted This Year (number)
- `TotalBounces`: Total Bounces (number)
- `BouncesToday`: Bounces Today (number)
- `BouncesYesterday`: Bounces Yesterday (number)
- `BouncesThisWeek`: Bounces This Week (number)
- `BouncesThisMonth`: Bounces This Month (number)
- `BouncesThisYear`: Bounces This Year (number)

### `suppress_emails`

**Add Emails to Suppression List.** Adds one or more email addresses to a Campaign Monitor client suppression list, so no campaign from that client is sent to them; their subscriber records stay in place. Reverse with Remove Email from Suppression List. Idempotent: suppressing an address that is already suppressed changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `emails` | array | yes |  | Email Addresses. Addresses to add to the suppression list. |

Output fields:

- `success`: Success (boolean)
- `emailAddresses`: Email Addresses

### `unsuppress_email`

**Remove Email from Suppression List.** Removes an email address from a Campaign Monitor client suppression list so campaigns from that client can reach it again. It does not resubscribe the contact to any list. Idempotent: removing an address that is not suppressed succeeds with no change and wasSuppressed false. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email Address. Address to remove from the suppression list. |

Output fields:

- `success`: Success (boolean)
- `emailAddress`: Email Address (email)
- `wasSuppressed`: Was Suppressed (boolean)

### `create_custom_field`

**Create Custom Field.** Creates a custom field on a Campaign Monitor list and returns its key (the field name in square brackets) for use when adding or updating subscribers. Data Type is Text, Number, Date, MultiSelectOne, MultiSelectMany, Country or USState; Options are required for the two multi-select types. Not idempotent: a second call with the same name fails because the field already exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `clientId` | string | yes |  | Client Account. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List ID. A value the product loads from the provider, such as an id; write the value itself. |
| `fieldName` | string | yes |  | Field Name. |
| `dataType` | string | yes | `"Text"` | Data Type. One of `"Text"`, `"Number"`, `"Date"`, `"MultiSelectOne"`, `"MultiSelectMany"`, `"Country"`, `"USState"`. |
| `options` | array | no |  | Options. Choices for the multi-select data types. |
| `visibleInPreferenceCenter` | boolean | no | `true` | Visible in Preference Center. Let subscribers see and edit this field. |

Output fields:

- `key`: Field Key
- `fieldName`: Field Name
- `dataType`: Data Type
- `listId`: List ID
