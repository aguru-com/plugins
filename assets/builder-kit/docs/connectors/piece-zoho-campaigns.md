# Zoho Campaigns

Zoho Campaigns is an email marketing platform for managing mailing lists, sending campaigns, tracking engagement, and automating subscriber workflows.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zoho-campaigns'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect your Zoho Campaigns account using OAuth2

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `location` | string | yes |  | Data Center. The data center location of your Zoho Campaigns account. One of `"zoho.com"`, `"zoho.eu"`, `"zoho.in"`, `"zoho.com.au"`, `"zoho.jp"`, `"zoho.com.cn"`. |

## Actions

### `createCampaign`

**Create Campaign.** Creates a new draft email campaign in Zoho Campaigns with the given name, subject, sender name/address, topic, and target mailing list(s). Use to set up a campaign before sending or cloning it. Not idempotent: each call creates a separate campaign even with identical inputs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignname` | string | yes |  | Campaign Name. A name to your campaign. |
| `from_email` | string | yes |  | From Email. Sender email address for the campaign. |
| `subject` | string | yes |  | Subject. The subject line of the campaign. |
| `list_details` | array | yes |  | Mailing Lists. Select the mailing lists. Values the product loads from the provider, such as ids; write an array of them. |
| `content_url` | string | no |  | Content URL. Public URL containing the HTML content for your campaign. |
| `topicId` | string | no |  | Topic. Select the topic. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `campaignKey`: Campaign Key
- `campaign_id`: Campaign ID
- `campaign_name`: Campaign Name
- `campaign_subject`: Subject
- `campaign_status`: Campaign Status
- `content_id`: Content ID
- `created_date`: Created Date (datetime)
- `code`: Code
- `message`: Message
- `uri`: URI
- `version`: API Version

### `cloneCampaign`

**Clone Campaign.** Duplicates an existing Zoho Campaigns campaign (identified by its campaign key) into a new draft, optionally overriding name, subject, sender name/address, reply-to, and encoding. Use to reuse a prior campaign as a starting point. Not idempotent: each call produces a new campaign. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignkey` | string | yes |  | Campaign. Select the campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `campaignname` | string | no |  | Campaign Name. New name for the cloned campaign. |
| `subject` | string | no |  | Subject. New subject line for the cloned campaign. |
| `from_name` | string | no |  | From Name. Sender name for the cloned campaign. |
| `from_add` | string | no |  | From Email. Sender email address for the cloned campaign. |
| `reply_to` | string | no |  | Reply-To Email. Reply-to email address for the cloned campaign. |
| `encode_type` | string | no |  | Encoding Type. Email encoding type (e.g., UTF-8) |

Output fields:

- `campaignkey`: New Campaign Key
- `created_date_string`: Created Date
- `campaign-details`: Campaign Details
- `campaign-details[].campaign_name`: Campaign Name
- `campaign-details[].email_subject`: Subject
- `campaign-details[].email_from`: From Email (email)
- `campaign-details[].reply_to`: Reply To (email)
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `sendCampaign`

**Send Campaign.** Sends an existing draft campaign (identified by its campaign key) to its configured mailing list recipients. Use after a campaign has been created or cloned and is ready to go out. Not idempotent and has an irreversible side effect: it dispatches email to subscribers. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignkey` | string | yes |  | Campaign. Select the campaign. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `campaign_status`: Campaign Status
- `code`: Code
- `message`: Message
- `uri`: URI
- `version`: API Version

### `addUpdateContact`

**Add/Update Contact.** Adds a contact to a mailing list or updates the existing contact matched by email, setting standard and custom fields. Use to create or keep a subscriber record current. Effectively an upsert keyed on email, so repeating with the same input converges to the same state and is idempotent; note a confirmation email may be sent depending on the list settings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listkey` | string | yes |  | Mailing List. Select the mailing list. A value the product loads from the provider, such as an id; write the value itself. |
| `contactinfo` | object | yes |  | Contact Information. Information about the contact. An object whose fields depend on other inputs; the product shows them. |
| `source` | string | no |  | Source. Contact source can be added. |
| `topic_id` | string | no |  | Topic. Select the topic. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `addTagToContact`

**Add Tag to Contact.** Applies a tag to a contact identified by email address, first creating the tag in the account if it does not already exist. Use to label or segment a subscriber. Idempotent: re-applying the same tag to the same contact leaves the contact in the same tagged state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag. Select the tag to associate with the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_email` | string | yes |  | Contact Email. Email address of the contact to tag. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `removeTag`

**Remove Tag.** Removes a tag from a contact. Use to unlabel or de-segment a subscriber. Idempotent: once the tag is gone, repeating the call leaves the contact in the same untagged state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag. Select the tag to associate with the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_email` | string | yes |  | Contact Email. Email address of the contact to remove the tag from. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `unsubscribeContact`

**Unsubscribe Contact.** Unsubscribes a contact (matched by email) from a specified mailing list, optionally scoped to a particular topic. Use to opt a subscriber out of a list or topic. Idempotent: an already-unsubscribed contact stays unsubscribed on repeat calls. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listkey` | string | yes |  | Mailing List. Select the mailing list. A value the product loads from the provider, such as an id; write the value itself. |
| `contactinfo` | object | yes |  | Contact Information. Information about the contact. An object whose fields depend on other inputs; the product shows them. |
| `topic_id` | string | no |  | Topic. Select the topic. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `addContactToMailingList`

**Add Contact to Mailing List.** Adds one or more contacts (by email address) to a specified mailing list. Use to subscribe known emails in bulk to a list. Idempotent: re-adding emails already on the list leaves the membership unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listkey` | string | yes |  | Mailing List. Select the mailing list. A value the product loads from the provider, such as an id; write the value itself. |
| `emails` | array | yes |  | Emails. Contacts email addresses to be added to the mailing list (maximum 10 emails) |

Output fields:

- `listkey`: List Key
- `listname`: List Name
- `ignored_contacts`: Ignored Contacts
- `existing_contacts`: Existing Contacts
- `readd_contacts`: Re-added Contacts
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `findContact`

**Find Contact.** Searches subscribers of a given mailing list and returns those whose email contains the supplied value (case-insensitive partial match); an empty email value effectively returns all contacts in the list, optionally filtered by subscription status and paginated. Use to resolve a contact or browse list members. Read-only and idempotent; throws if no contact matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listkey` | string | yes |  | Mailing List. Select the mailing list. A value the product loads from the provider, such as an id; write the value itself. |
| `contactEmail` | string | yes |  | Contact Email. Email of the contact to be found (partial matches supported) |
| `status` | string | yes |  | Contact Status. Filter contacts by status. One of `"active"`, `"recent"`, `"most recent"`, `"unsub"`, `"bounce"`. |
| `sort` | string | yes |  | Sort Order. Sort order for results. One of `"asc"`, `"desc"`. |
| `fromindex` | number | no |  | From Index. Starting index for pagination (optional, default: 1) |
| `range` | number | no |  | Range. Number of contacts to retrieve (optional, default: all) |

Output fields:

- `[].contact_email`: Email (email)
- `[].firstname`: First Name
- `[].lastname`: Last Name
- `[].phone`: Phone
- `[].companyname`: Company Name
- `[].added_time`: Added Date
- `[].zuid`: User ID

### `findCampaign`

**Find Campaign.** Searches recent campaigns in the account and returns those whose name contains the supplied value (case-insensitive partial match); an empty name effectively returns all campaigns, optionally filtered by status and paginated. Use to resolve a campaign key or browse campaigns. Read-only and idempotent; throws if no campaign matches. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignName` | string | yes |  | Campaign Name. Name of the campaign to be found (partial matches supported) |
| `status` | string | no |  | Campaign Status. Filter campaigns by status (optional) One of `"all"`, `"all campaigns"`, `"drafts"`, `"scheduled"`, `"inprogress"`, `"sent"`, `"stopped"`, `"canceled"`, `"tobereviewed"`, `"reviewed"`, `"paused"`, `"intesting"`. |
| `sort` | string | no |  | Sort Order. Sort order for results (optional) One of `"asc"`, `"desc"`. |
| `fromindex` | number | no |  | From Index. Starting index for pagination (optional, default: 1) |
| `range` | number | no |  | Range. Number of campaigns to retrieve (optional, default: 5) |

Output fields:

- `[].campaign_key`: Campaign Key
- `[].campaignId`: Campaign ID
- `[].campaign_name`: Campaign Name
- `[].subject`: Subject
- `[].campaign_status`: Campaign Status
- `[].campaigntype`: Campaign Type
- `[].from_email`: From Email (email)
- `[].reply_to`: Reply To (email)
- `[].campaign_preview`: Preview URL (url)
- `[].created_date_string`: Created Date
- `[].created_time`: Created Time (datetime)
- `[].created_time_gmt`: Created Time (GMT) (datetime)
- `[].folder_id`: Folder ID
- `[].is_hybrid`: Is Hybrid
- `[].zuid`: Owner User ID

### `zoho_campaigns_get_campaign`

**Get Campaign.** Gets one campaign by its campaign key (from List Campaigns): sender details, associated mailing lists and segments, recipient count and its report figures. Set Campaign Type to abtesting for A/B test campaigns. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |
| `campaignType` | string | no |  | Campaign Type. normal (default) or abtesting for an A/B test campaign. One of `"normal"`, `"abtesting"`. |

Output fields:

- `campaign_status`: Campaign Status
- `total_subscribers_count`: Total Recipients (number)
- `campaign-details`: Campaign Details
- `campaign-details[].campaign_key`: Campaign Key
- `campaign-details[].campaign_name`: Campaign Name
- `campaign-details[].email_subject`: Subject
- `campaign-details[].preheader`: Preheader
- `campaign-details[].email_from`: From Email (email)
- `campaign-details[].sender_name`: Sender Name
- `campaign-details[].reply_to`: Reply To (email)
- `campaign-details[].campaigntype`: Campaign Type
- `campaign-details[].email_type`: Email Type
- `campaign-details[].email_options`: Email Options
- `campaign-details[].topic_id`: Topic ID
- `campaign-details[].topic_name`: Topic Name
- `campaign-details[].campaignaction`: Next Action
- `campaign-details[].schedule_type`: Schedule Type
- `campaign-details[].campaign_preview`: Preview URL (url)
- `campaign-details[].folder_id`: Folder ID
- `campaign-details[].created_date_string`: Created Date
- `campaign-details[].created_time`: Created Time
- `campaign-details[].created_time_gmt`: Created Time (GMT) (datetime)
- `campaign-details[].updated_date_string`: Updated Date
- `campaign-details[].updated_time`: Updated Time
- `campaign-details[].updated_time_gmt`: Updated Time (GMT) (datetime)
- `campaign-details[].modifieddate`: Modified Date
- `campaign-details[].modified_time`: Modified Time
- `campaign-details[].modified_time_gmt`: Modified Time (GMT) (datetime)
- `campaign-details[].encodeName`: Encoding
- `campaign-details[].is_advance`: Is Advanced
- `campaign-details[].advanceTypeString`: Advanced Type
- `campaign-details[].is_hybrid`: Is Hybrid
- `campaign-details[].isGAConfig`: Google Analytics Configured
- `campaign-details[].isReplyTrackingEnabled`: Reply Tracking Enabled
- `campaign-details[].isToNameConfig`: To Name Configured
- `campaign-details[].isWistia`: Has Wistia Video
- `campaign-details[].webAutoStatus`: Web Auto Status
- `campaign-details[].zuid`: Owner User ID
- `associated_mailing_lists`: Mailing Lists
- `associated_mailing_lists[].listkey`: List Key
- `associated_mailing_lists[].listname`: List Name
- `associated_mailing_lists[].liststatus`: List Status
- `associated_mailing_lists[].contactscount`: Contacts
- `associated_mailing_lists[].no_of_unsubcontacts`: Unsubscribed Contacts
- `associated_mailing_lists[].no_of_bounce`: Bounced Contacts
- `segments_info`: Segments
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `zoho_campaigns_list_campaigns`

**List Campaigns.** Lists campaigns with their campaign keys, names, statuses and creation times, filtered by status and paged with From Index and Range. Name Contains keeps only campaigns whose name contains the text (case-insensitive) within the returned page. Use it to find the campaign key other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. Only return campaigns in this status. Defaults to all. One of `"all"`, `"drafts"`, `"scheduled"`, `"inprogress"`, `"sent"`, `"stopped"`, `"canceled"`, `"tobereviewed"`, `"reviewed"`, `"paused"`, `"intesting"`. |
| `nameContains` | string | no |  | Name Contains. Only keep campaigns whose name contains this text (case-insensitive). |
| `sort` | string | no |  | Sort Order. Sort order of the results: asc or desc. One of `"asc"`, `"desc"`. |
| `fromIndex` | number | no |  | From Index. The 1-based position of the first record to return. Defaults to 1. |
| `range` | number | no |  | Range. How many records to return from From Index. Zoho Campaigns applies its own default when unset. |

Output fields:

- `recent_campaigns`: Campaigns
- `recent_campaigns[].campaign_key`: Campaign Key
- `recent_campaigns[].campaignId`: Campaign ID
- `recent_campaigns[].campaign_name`: Campaign Name
- `recent_campaigns[].subject`: Subject
- `recent_campaigns[].campaign_status`: Campaign Status
- `recent_campaigns[].campaigntype`: Campaign Type
- `recent_campaigns[].from_email`: From Email (email)
- `recent_campaigns[].reply_to`: Reply To (email)
- `recent_campaigns[].campaign_preview`: Preview URL (url)
- `recent_campaigns[].created_date_string`: Created Date
- `recent_campaigns[].created_time`: Created Time (datetime)
- `recent_campaigns[].created_time_gmt`: Created Time (GMT) (datetime)
- `recent_campaigns[].folder_id`: Folder ID
- `recent_campaigns[].is_hybrid`: Is Hybrid
- `recent_campaigns[].zuid`: Owner User ID
- `count`: Returned Count (number)
- `campaign_count`: Campaign Count
- `total_record_count`: Total Record Count
- `fromindex`: From Index
- `range`: Range
- `requestdetails`: Request Details
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_list_sent_campaigns`

**List Sent Campaigns.** Lists the most recently sent campaigns with their campaign keys, names and send times, newest first. Use it to find a sent campaign for Get Campaign Report or List Campaign Recipients. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many sent campaigns to return. Defaults to 10. |

Output fields:

- `recent_sent_campaigns`: Recently Sent Campaigns
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_create_campaign`

**Create Campaign.** Creates a draft email campaign addressed to mailing lists (keys from List Mailing Lists) and/or segments, which must hold at least one contact, and returns its campaignKey for Send Campaign or Schedule Campaign. Give a public Content URL, or the campaign has no content and cannot be sent. Accounts using topic management also need a Topic ID (from List Topics). Not idempotent: each call creates a new campaign. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignName` | string | yes |  | Campaign Name. Internal name of the campaign. |
| `subject` | string | yes |  | Subject. Email subject line. |
| `fromEmail` | string | yes |  | From Email. Sender email address. It must be a verified sender in Zoho Campaigns. |
| `fromName` | string | no |  | From Name. Sender display name. |
| `contentUrl` | string | no |  | Content URL. Public URL of the HTML page to import as the email content. |
| `listKeys` | array | no |  | Mailing List Keys. Keys of the mailing lists to send to (from List Mailing Lists). Lists take precedence when segments are also given. |
| `segmentIds` | array | no |  | Segment IDs. Segment IDs (cvid) to send to, from the segments of List Mailing Lists. |
| `topicId` | string | no |  | Topic ID. Topic ID from List Topics. Required on accounts that use topic management. |

Output fields:

- `campaignKey`: Campaign Key
- `campaign_id`: Campaign ID
- `campaign_name`: Campaign Name
- `campaign_subject`: Subject
- `campaign_status`: Campaign Status
- `content_id`: Content ID
- `created_date`: Created Date (datetime)
- `code`: Code
- `message`: Message
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_clone_campaign`

**Clone Campaign.** Copies an existing campaign (key from List Campaigns) into a new draft, optionally overriding its name, subject, sender, reply-to and encoding. Not idempotent: each call creates a new campaign. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |
| `campaignName` | string | no |  | Campaign Name. Name of the new campaign. Defaults to a copy of the original name. |
| `subject` | string | no |  | Subject. Subject line of the new campaign. |
| `fromName` | string | no |  | From Name. Sender display name. |
| `fromEmail` | string | no |  | From Email. Sender email address. It must be a verified sender in Zoho Campaigns. |
| `replyTo` | string | no |  | Reply-To Email. Reply-to email address. |
| `encodeType` | string | no |  | Encoding. Email character encoding, e.g. "UTF-8". |

Output fields:

- `campaignkey`: New Campaign Key
- `created_date_string`: Created Date
- `campaign-details`: Campaign Details
- `campaign-details[].campaign_name`: Campaign Name
- `campaign-details[].email_subject`: Subject
- `campaign-details[].email_from`: From Email (email)
- `campaign-details[].reply_to`: Reply To (email)
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `zoho_campaigns_send_campaign`

**Send Campaign.** Sends a draft campaign (key from Create Campaign, Clone Campaign or List Campaigns) to its recipients immediately. Use Schedule Campaign to send later. Not idempotent and irreversible: emails go out to every recipient. Sending needs a sender domain with SPF and DKIM set up in Zoho; until then it fails with "Content not reviewed". Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |

Output fields:

- `campaign_status`: Campaign Status
- `code`: Code
- `message`: Message
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_schedule_campaign`

**Schedule Campaign.** Schedules a draft campaign (key from Create Campaign or List Campaigns) to send at a future date and time. Use Send Campaign to send now. Not idempotent; delete the campaign with Delete Campaign to cancel. Sending needs a sender domain with SPF and DKIM set up in Zoho; until then it fails with "Content not reviewed". Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |
| `scheduleDate` | string | yes |  | Schedule Date. Send date in mm/dd/yyyy format, e.g. "01/19/2027". |
| `scheduleHour` | string | yes |  | Hour. Hour of the send time on a 12-hour clock (1-12). One of `"1"`, `"2"`, `"3"`, `"4"`, `"5"`, `"6"`, `"7"`, `"8"`, `"9"`, `"10"`, `"11"`, `"12"`. |
| `scheduleMinute` | string | yes |  | Minute. Minute of the send time, in 5-minute steps (00-55). One of `"00"`, `"05"`, `"10"`, `"15"`, `"20"`, `"25"`, `"30"`, `"35"`, `"40"`, `"45"`, `"50"`, `"55"`. |
| `amPm` | string | yes |  | AM/PM. Whether the hour is AM or PM. One of `"AM"`, `"PM"`. |
| `sendingTZ` | string | no |  | Time Zone. IANA time zone of the send time, e.g. "Asia/Kolkata". Defaults to the account time zone. |
| `isTimeWarp` | string | no |  | Time Warp. Yes delivers at the scheduled time in each recipient's own time zone. Leave unset for the account default. One of `true`, `false`. |

Output fields:

- `campaign_status`: Campaign Status
- `code`: Code
- `message`: Message
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_delete_campaign`

**Delete Campaign.** Permanently deletes a campaign (key from List Campaigns), including a scheduled one, which cancels its send. This is a hard delete and cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_get_campaign_report`

**Get Campaign Report.** Gets the report of a sent campaign (key from List Sent Campaigns or List Campaigns): sent, delivered, opens, clicks, bounces, unsubscribes and spam complaints with percentages, plus opens by location. Only sent campaigns have a report. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |

Output fields:

- `campaign-reports`: Campaign Reports
- `campaign-reports[].campaign_name`: Campaign Name
- `campaign-reports[].emails_sent_count`: Emails Sent (number)
- `campaign-reports[].delivered_count`: Delivered (number)
- `campaign-reports[].delivered_percent`: Delivered % (number)
- `campaign-reports[].opens_count`: Opens (number)
- `campaign-reports[].open_percent`: Open % (number)
- `campaign-reports[].unopened`: Unopened (number)
- `campaign-reports[].unopened_percent`: Unopened % (number)
- `campaign-reports[].unique_clicks_count`: Unique Clicks (number)
- `campaign-reports[].unique_clicked_percent`: Unique Click % (number)
- `campaign-reports[].clicksperopenrate`: Clicks per Open % (number)
- `campaign-reports[].bounces_count`: Bounces (number)
- `campaign-reports[].bounce_percent`: Bounce % (number)
- `campaign-reports[].hardbounce_count`: Hard Bounces (number)
- `campaign-reports[].softbounce_count`: Soft Bounces (number)
- `campaign-reports[].unsub_count`: Unsubscribes (number)
- `campaign-reports[].unsubscribe_percent`: Unsubscribe % (number)
- `campaign-reports[].spams_count`: Spam Reports (number)
- `campaign-reports[].spam_percent`: Spam % (number)
- `campaign-reports[].complaints_count`: Complaints (number)
- `campaign-reports[].complaints_percent`: Complaint % (number)
- `campaign-reports[].forwards_count`: Forwards (number)
- `campaign-reports[].forward_percent`: Forward % (number)
- `campaign-reports[].autoreply_count`: Auto Replies (number)
- `campaign-reports[].unsent_count`: Unsent (number)
- `campaign-reports[].unsent_percent`: Unsent % (number)
- `campaign-details`: Campaign Details
- `campaign-details[].campaign_key`: Campaign Key
- `campaign-details[].campaign_name`: Campaign Name
- `campaign-details[].email_subject`: Subject
- `campaign-details[].email_from`: From Email (email)
- `campaign-details[].reply_to`: Reply To (email)
- `campaign-details[].email_type`: Email Type
- `campaign-details[].email_options`: Email Options
- `campaign-details[].created_time`: Created Time
- `campaign-details[].sent_time`: Sent Time
- `campaign-reach`: Campaign Reach
- `campaign-reach[].total`: Total (number)
- `campaign-reach[].emails`: Emails (number)
- `campaign-reach[].facebook`: Facebook (number)
- `campaign-reach[].twitter`: Twitter (number)
- `campaign-reach[].linkedin`: LinkedIn (number)
- `campaign-reach[].other`: Other (number)
- `campaign-by-loaction`: Opens by Location
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_get_last_campaign_report`

**Get Last Campaign Report.** Gets the report of the most recently sent campaign in the account, with no key needed. Use Get Campaign Report for any other sent campaign. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `campaign-reports`: Campaign Reports
- `campaign-reports[].campaign_name`: Campaign Name
- `campaign-reports[].emails_sent_count`: Emails Sent (number)
- `campaign-reports[].delivered_count`: Delivered (number)
- `campaign-reports[].delivered_percent`: Delivered % (number)
- `campaign-reports[].opens_count`: Opens (number)
- `campaign-reports[].open_percent`: Open % (number)
- `campaign-reports[].unopened`: Unopened (number)
- `campaign-reports[].unopened_percent`: Unopened % (number)
- `campaign-reports[].unique_clicks_count`: Unique Clicks (number)
- `campaign-reports[].unique_clicked_percent`: Unique Click % (number)
- `campaign-reports[].clicksperopenrate`: Clicks per Open % (number)
- `campaign-reports[].bounces_count`: Bounces (number)
- `campaign-reports[].bounce_percent`: Bounce % (number)
- `campaign-reports[].hardbounce_count`: Hard Bounces (number)
- `campaign-reports[].softbounce_count`: Soft Bounces (number)
- `campaign-reports[].unsub_count`: Unsubscribes (number)
- `campaign-reports[].unsubscribe_percent`: Unsubscribe % (number)
- `campaign-reports[].spams_count`: Spam Reports (number)
- `campaign-reports[].spam_percent`: Spam % (number)
- `campaign-reports[].complaints_count`: Complaints (number)
- `campaign-reports[].complaints_percent`: Complaint % (number)
- `campaign-reports[].forwards_count`: Forwards (number)
- `campaign-reports[].forward_percent`: Forward % (number)
- `campaign-reports[].autoreply_count`: Auto Replies (number)
- `campaign-reports[].unsent_count`: Unsent (number)
- `campaign-reports[].unsent_percent`: Unsent % (number)
- `campaign-details`: Campaign Details
- `campaign-details[].campaign_key`: Campaign Key
- `campaign-details[].campaign_name`: Campaign Name
- `campaign-details[].email_subject`: Subject
- `campaign-details[].email_from`: From Email (email)
- `campaign-details[].reply_to`: Reply To (email)
- `campaign-details[].email_type`: Email Type
- `campaign-details[].email_options`: Email Options
- `campaign-details[].created_time`: Created Time
- `campaign-details[].sent_time`: Sent Time
- `campaign-reach`: Campaign Reach
- `campaign-reach[].total`: Total (number)
- `campaign-reach[].emails`: Emails (number)
- `campaign-reach[].facebook`: Facebook (number)
- `campaign-reach[].twitter`: Twitter (number)
- `campaign-reach[].linkedin`: LinkedIn (number)
- `campaign-reach[].other`: Other (number)
- `campaign-by-loaction`: Opens by Location
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_list_campaign_recipients`

**List Campaign Recipients.** Lists the recipients of a sent campaign (key from List Sent Campaigns) filtered by activity: sent, opened, unopened, clicked, opted out, marked as spam, hard or soft bounced, or not sent. Paged with From Index and Range. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignKey` | string | yes |  | Campaign Key. The campaign key, e.g. "f70c4878c4a47169407e63917ad24497". Use List Campaigns or Create Campaign to get it. |
| `activity` | string | yes |  | Activity. Which recipients to return. One of `"sentcontacts"`, `"openedcontacts"`, `"unopenedcontacts"`, `"clickedcontacts"`, `"optoutcontacts"`, `"spamcontacts"`, `"senthardbounce"`, `"sentsoftbounce"`, `"unsentcontacts"`. |
| `fromIndex` | number | no |  | From Index. The 1-based position of the first record to return. Defaults to 1. |
| `range` | number | no |  | Range. How many records to return from From Index. Zoho Campaigns applies its own default when unset. |

Output fields:

- `list_of_details`: Recipients
- `list_of_details[].contactemailaddress`: Email (email)
- `list_of_details[].contactid`: Contact ID
- `list_of_details[].firstname`: First Name
- `list_of_details[].lastname`: Last Name
- `list_of_details[].companyname`: Company Name
- `list_of_details[].phone`: Phone
- `list_of_details[].contactstatus`: Contact Status
- `list_of_details[].sentdate`: Sent Date
- `list_of_details[].sent_time`: Sent Time (datetime)
- `list_of_details[].timezone`: Time Zone
- `requestdetails`: Request Details
- `requestdetails.action`: Activity
- `requestdetails.fromindex`: From Index (number)
- `requestdetails.range`: Range (number)
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_list_mailing_lists`

**List Mailing Lists.** Lists the mailing lists in the account with their list keys, names, contact, unsubscribe and bounce counts, and their segments (segment IDs). Paged with From Index and Range. Use it to find the list key other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sort` | string | no |  | Sort Order. Sort order of the results: asc or desc. One of `"asc"`, `"desc"`. |
| `fromIndex` | number | no |  | From Index. The 1-based position of the first record to return. Defaults to 1. |
| `range` | number | no |  | Range. How many records to return from From Index. Zoho Campaigns applies its own default when unset. |

Output fields:

- `list_of_details`: Mailing Lists
- `list_of_details[].listkey`: List Key
- `list_of_details[].listname`: List Name
- `list_of_details[].listdesc`: Description
- `list_of_details[].noofcontacts`: Contacts
- `list_of_details[].noofunsubcnt`: Unsubscribed Contacts
- `list_of_details[].noofbouncecnt`: Bounced Contacts
- `list_of_details[].sentcnt`: Campaigns Sent
- `list_of_details[].list_campaigns_count`: Campaigns
- `list_of_details[].segments`: Segments
- `list_of_details[].is_public`: Is Public
- `list_of_details[].owner`: Owner
- `list_of_details[].lockstatus`: Lock Status
- `list_of_details[].editable`: Editable
- `list_of_details[].deletable`: Deletable
- `list_of_details[].issmart`: Is Smart List
- `list_of_details[].otherslist`: Owned by Another User
- `list_of_details[].listtype`: List Type
- `list_of_details[].servicetype`: Service Type
- `list_of_details[].listnotifications`: Notifications
- `list_of_details[].date`: Created Date
- `list_of_details[].list_created_date`: Created At (datetime)
- `list_of_details[].list_created_time`: Created Time (datetime)
- `list_of_details[].created_time`: Created Time (ms) (datetime)
- `list_of_details[].created_time_gmt`: Created Time (GMT) (datetime)
- `list_of_details[].updated_time_gmt`: Updated Time (GMT) (datetime)
- `list_of_details[].listdgs`: List Digest
- `list_of_details[].listunino`: List Number
- `list_of_details[].sno`: Serial Number
- `list_of_details[].zuid`: Owner User ID
- `list_of_details[].zx`: ZX
- `requestdetails`: Request Details
- `requestdetails.fromindex`: From Index (number)
- `requestdetails.range`: Range (number)
- `requestdetails.total_list_count`: Total Lists (number)
- `requestdetails.sort`: Sort
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_get_mailing_list_details`

**Get Mailing List Details.** Gets the advanced details of a mailing list (key from List Mailing Lists): contact stats (active, unsubscribed, bounced), subscriber locations, email clients and devices, and the campaigns sent or scheduled to it, filtered by Campaign Filter. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `campaignFilter` | string | no |  | Campaign Filter. Which campaigns of the list to include. Defaults to the vendor default. One of `"sentcampaigns"`, `"scheduledcampaigns"`, `"recentcampaigns"`. |
| `fromIndex` | number | no |  | From Index. The 1-based position of the first record to return. Defaults to 1. |
| `range` | number | no |  | Range. How many records to return from From Index. Zoho Campaigns applies its own default when unset. |

Output fields:

- `contactDetails`: List Details
- `contactDetails.listname`: List Name
- `contactDetails.noofcontacts`: Contacts
- `contactDetails.ispublic`: Is Public (boolean)
- `contactDetails.owner_name`: Owner Name
- `contactDetails.owner_email`: Owner Email (email)
- `contactDetails.date`: Created Date
- `contactDetails.created_time_gmt`: Created Time (GMT) (datetime)
- `contactDetails.segments`: Segments
- `contactDetails.zuid`: Owner User ID (number)
- `contact_stats`: Contact Stats
- `contact_stats.no_of_active`: Active Contacts (number)
- `contact_stats.no_of_unsub`: Unsubscribed Contacts (number)
- `contact_stats.no_of_bounce`: Bounced Contacts (number)
- `contact_stats.sent_count`: Campaigns Sent (number)
- `contact_stats.schedule_count`: Campaigns Scheduled (number)
- `campaign_details`: Campaigns
- `localsubscribers`: Subscribers by Location
- `open_subscribers_location`: Opens by Location
- `requestdetails`: Request Details
- `requestdetails.filtertype`: Campaign Filter
- `requestdetails.fromindex`: From Index (number)
- `requestdetails.range`: Range (number)
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_create_mailing_list`

**Create Mailing List.** Creates a mailing list and adds 1 to 10 contacts by email (the API requires at least one), returning the new list key. Add more contacts with Add Contacts to Mailing List or Subscribe Contact. Not idempotent: each call creates a new list. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listName` | string | yes |  | List Name. Name of the new list. Use letters, digits and spaces; Zoho rejects "&" and some other punctuation and accented letters. |
| `signupForm` | string | yes |  | Signup Form. public lets people join the list through a signup form; private does not. One of `"public"`, `"private"`. |
| `emails` | array | yes |  | Emails. 1 to 10 email addresses to add to the new list. |
| `description` | string | no |  | Description. Description of the list. |

Output fields:

- `listkey`: List Key
- `listname`: List Name
- `ignored_contacts`: Ignored Contacts
- `existing_contacts`: Existing Contacts
- `readd_contacts`: Re-added Contacts
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `zoho_campaigns_update_mailing_list`

**Update Mailing List.** Sets the name and signup-form visibility of a mailing list (key from List Mailing Lists). Both are required, so pass the current name to change only the signup form. Idempotent: the same values leave the list unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `listName` | string | yes |  | List Name. The name the list should have. Use letters, digits and spaces; Zoho rejects "&" and some other punctuation and accented letters. |
| `signupForm` | string | yes |  | Signup Form. public lets people join the list through a signup form; private does not. One of `"public"`, `"private"`. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_delete_mailing_list`

**Delete Mailing List.** Permanently deletes a mailing list (key from List Mailing Lists). Delete Contacts set to Yes also deletes its contacts from the whole account; otherwise they are only removed from the list. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `deleteContacts` | string | no |  | Delete Contacts. Yes also deletes the list contacts from the account. Defaults to No. One of `"on"`, `"off"`. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_count_contacts`

**Count Contacts.** Counts the contacts of a mailing list (key from List Mailing Lists), optionally only those that are active, unsubscribed, bounced or marked as spam. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `status` | string | no |  | Status. Only count contacts in this status. One of `"active"`, `"unsub"`, `"bounce"`, `"spam"`. |

Output fields:

- `no_of_contacts`: Number of Contacts (number)
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_list_contacts`

**List Contacts.** Lists contacts of a mailing list (key from List Mailing Lists) with email, name, phone and company, filtered by status and paged with From Index and Range. Email Contains keeps only contacts whose email contains the text (case-insensitive) within the returned page. Returns an empty list when the list has no contacts with that status. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `status` | string | no |  | Status. Only return contacts in this status. Defaults to active. One of `"active"`, `"recent"`, `"most recent"`, `"unsub"`, `"bounce"`. |
| `emailContains` | string | no |  | Email Contains. Only keep contacts whose email contains this text (case-insensitive). |
| `sort` | string | no |  | Sort Order. Sort order of the results: asc or desc. One of `"asc"`, `"desc"`. |
| `fromIndex` | number | no |  | From Index. The 1-based position of the first record to return. Defaults to 1. |
| `range` | number | no |  | Range. How many records to return from From Index. Zoho Campaigns applies its own default when unset. |

Output fields:

- `list_of_details`: Contacts
- `list_of_details[].contact_email`: Email (email)
- `list_of_details[].firstname`: First Name
- `list_of_details[].lastname`: Last Name
- `list_of_details[].phone`: Phone
- `list_of_details[].companyname`: Company Name
- `list_of_details[].added_time`: Added Date
- `list_of_details[].zuid`: User ID
- `count`: Returned Count (number)
- `requestdetails`: Request Details
- `requestdetails.fromindex`: From Index (number)
- `requestdetails.range`: Range (number)
- `requestdetails.sort`: Sort
- `requestdetails.status`: Contact Status
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version

### `zoho_campaigns_subscribe_contact`

**Subscribe Contact.** Adds a contact to a mailing list (key from List Mailing Lists), or updates the contact matched by email, setting standard fields and any field from List Contact Fields via Additional Fields. New contacts get a confirmation email and join the list only after they confirm; use Add Contacts to Mailing List to add contacts without confirmation. Idempotent upsert keyed on email. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `email` | string | yes |  | Contact Email. Email address of the contact. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `phone` | string | no |  | Phone. |
| `companyName` | string | no |  | Company Name. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact fields keyed by display name from List Contact Fields, e.g. {"City": "Austin"}. The dedicated props above win over keys here. |
| `source` | string | no |  | Source. Where the contact came from, stored as the contact source. |
| `topicId` | string | no |  | Topic ID. Topic ID from List Topics. Required on accounts that use topic management. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_unsubscribe_contact`

**Unsubscribe Contact.** Unsubscribes a contact, matched by email, from a mailing list (key from List Mailing Lists), optionally only from one topic. The contact stays in the account. Idempotent: an unsubscribed contact stays unsubscribed. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `email` | string | yes |  | Contact Email. Email address of the contact. |
| `topicId` | string | no |  | Topic ID. Topic ID from List Topics. Required on accounts that use topic management. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_add_contact_to_do_not_mail`

**Add Contact to Do-Not-Mail.** Moves an email address to the account-wide Do-Not-Mail registry so no campaign is ever sent to it again, across every list. Use Unsubscribe Contact to leave a single list instead. Cannot be undone through the API; idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Contact Email. Email address of the contact. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_add_contacts_to_mailing_list`

**Add Contacts to Mailing List.** Adds 1 to 10 email addresses to an existing mailing list (key from List Mailing Lists) in one call, without other fields. Use Subscribe Contact to set names or custom fields. Idempotent: addresses already on the list stay as they are. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listKey` | string | yes |  | Mailing List Key. The mailing list key, e.g. "3c20ad524dfa4af86216a5be13e238ed". Use List Mailing Lists or Create Mailing List to get it. |
| `emails` | array | yes |  | Emails. 1 to 10 email addresses to add. |

Output fields:

- `listkey`: List Key
- `listname`: List Name
- `ignored_contacts`: Ignored Contacts
- `existing_contacts`: Existing Contacts
- `readd_contacts`: Re-added Contacts
- `url`: URI
- `status`: Status
- `code`: Code
- `version`: API Version

### `zoho_campaigns_list_contact_fields`

**List Contact Fields.** Lists every contact field in the account, standard and custom, with display name, internal name and field ID. Use the display names as keys in the Additional Fields of Subscribe Contact. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `response`: Response
- `response.fieldnames`: Field Names
- `response.fieldnames.fieldname`: Fields
- `response.fieldnames.fieldname[].DISPLAY_NAME`: Display Name
- `response.fieldnames.fieldname[].FIELD_NAME`: Field Name
- `response.fieldnames.fieldname[].FIELD_DISPLAY_NAME`: Field Constant
- `response.fieldnames.fieldname[].FIELD_ID`: Field ID (number)
- `response.fieldnames.fieldname[].UITYPE`: UI Type
- `response.fieldnames.fieldname[].TYPE`: Type
- `response.fieldnames.fieldname[].MAXLENGTH`: Max Length (number)
- `response.fieldnames.fieldname[].IS_MANDATORY`: Is Mandatory (boolean)
- `response.fieldnames.fieldname[].BLOCK_LABEL`: Block
- `response.fieldnames.fieldname[].SEQUENCE`: Sequence (number)
- `response.fieldnames.fieldname[].block_sequence`: Block Sequence (number)
- `response.fieldnames.fieldname[].is_otheruser_field`: Is Other User Field (boolean)
- `response.fieldnames.fieldname[].no`: Number (number)
- `response.code`: Code (number)
- `response.message`: Message

### `zoho_campaigns_create_custom_field`

**Create Custom Field.** Creates a custom contact field of the given type, so contacts can store a new attribute through Subscribe Contact. Check List Contact Fields first: a duplicate name fails. Not idempotent, and fields cannot be deleted through the API. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fieldName` | string | yes |  | Field Name. Alphanumeric name of the field. |
| `fieldType` | string | yes |  | Field Type. Data type of the field. One of `"Text"`, `"Integer"`, `"Phone"`, `"Date"`, `"Picklist"`, `"Email"`, `"Checkbox"`, `"LongInteger"`, `"URL"`, `"textarea"`, `"RadioOption"`, `"Multiselect"`, `"DateTime"`, `"Decimal"`, `"Percent"`. |
| `fieldLength` | number | no |  | Field Length. Maximum length of the value. Defaults to 20. |

Output fields:

- `response`: Response
- `response.fieldname`: Field Name
- `response.fieldtype`: Field Type
- `response.fieldlength`: Field Length (number)
- `response.decimallength`: Decimal Length (number)
- `response.mandatory_check`: Mandatory
- `response.type`: Response Type
- `response.code`: Code (number)
- `response.message`: Message
- `response.uri`: URI

### `zoho_campaigns_list_tags`

**List Tags.** Lists every contact tag in the account with its tag ID, name, description, color, owner and how many contacts carry it. Tag actions identify tags by name. Returns an empty tags list when the account has no tags. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `tags`: Tags
- `tags[].tag_id`: Tag ID
- `tags[].tag_name`: Tag Name
- `tags[].tag_desc`: Description
- `tags[].tag_color`: Color
- `tags[].tagged_contact_count`: Tagged Contacts
- `tags[].tagowner`: Owner
- `tags[].tag_created_time`: Created Time
- `tags[].tag_modified_time`: Modified Time
- `tags[].is_crm_tag`: Is CRM Tag
- `tags[].zuid`: Owner User ID

### `zoho_campaigns_create_tag`

**Create Tag.** Creates a contact tag. A tag name that already exists fails, so check List Tags first, or use Add Tag to Contact, which creates a missing tag itself. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag Name. Name of the tag, as shown by List Tags. |
| `description` | string | no |  | Description. Short description of the tag. |
| `color` | string | no |  | Color. Hex color of the tag, e.g. "#48b9d1". Defaults to #ec676c. |

Output fields:

- `TagInfoId`: Tag ID (number)
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_add_tag_to_contact`

**Add Tag to Contact.** Adds a tag to a contact matched by email, first creating the tag when no tag with that name exists. tagCreated in the result says whether it was created. Idempotent: re-tagging leaves the contact tagged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag Name. Name of the tag, as shown by List Tags. |
| `email` | string | yes |  | Contact Email. Email address of the contact. |

Output fields:

- `tagCreated`: Tag Created (boolean)
- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_remove_tag_from_contact`

**Remove Tag from Contact.** Removes a tag (by name, from List Tags) from a contact matched by email. The tag itself stays; use Delete Tag to remove it from the account. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag Name. Name of the tag, as shown by List Tags. |
| `email` | string | yes |  | Contact Email. Email address of the contact. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_delete_tag`

**Delete Tag.** Permanently deletes a tag (by name, from List Tags) from the account and from every contact that carries it. Use Remove Tag from Contact to untag one contact. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tagName` | string | yes |  | Tag Name. Name of the tag, as shown by List Tags. |

Output fields:

- `status`: Status
- `code`: Code
- `uri`: URI
- `version`: API Version
- `message`: Message

### `zoho_campaigns_list_topics`

**List Topics.** Lists the subscription topics in the account with their topic IDs and names. Use a topic ID in Create Campaign, Subscribe Contact or Unsubscribe Contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromIndex` | number | no |  | From Index. The 0-based position of the first record to return. |
| `range` | number | no |  | Range. How many records to return. |

Output fields:

- `topicDetails`: Topics
- `topicDetails[].topicId`: Topic ID
- `topicDetails[].topicName`: Topic Name
- `topicDetails[].topicDesc`: Description
- `total_count`: Total Topics (number)
- `code`: Code
- `message`: Message
- `uri`: URI

### `zoho_campaigns_create_topic`

**Create Topic.** Creates a subscription topic contacts can subscribe to, and returns its topic_id. Needs topic management on the account. Not idempotent, and topics cannot be deleted through the API. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `topicName` | string | yes |  | Topic Name. Name of the topic. |
| `topicDescription` | string | yes |  | Topic Description. Description of the topic. |

Output fields:

- `topic_id`: Topic ID
- `code`: Code
- `message`: Message
- `uri`: URI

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
