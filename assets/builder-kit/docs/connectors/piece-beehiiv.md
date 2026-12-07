# Beehiiv

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-beehiiv'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Sign in to beehiiv.
> 2. Open **Settings** and select **API** under Workspace Settings.
> 3. Click **Create New API Key**, name it, and copy the key (it is shown only once).

## Actions

### `create_subscription`

**Create Subscription.** Adds a subscriber (by email) to a beehiiv publication with optional tier, UTM attribution, custom fields and automation enrollment. If the email already exists, beehiiv returns the existing subscription instead of creating a duplicate. Unknown custom field names are returned in warnings. Repeating with Automation IDs can enroll the subscriber again, and with Send Welcome Email = yes can resend the welcome email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. Email address to subscribe. |
| `reactivate_existing` | boolean | no | `false` | Reactivate Existing. Resubscribe this email if it unsubscribed before, with their consent. |
| `send_welcome_email` | boolean | no | `false` | Send Welcome Email. Send the publication's welcome email to the new subscriber. |
| `utm_source` | string | no |  | UTM Source. |
| `utm_medium` | string | no |  | UTM Medium. |
| `utm_campaign` | string | no |  | UTM Campaign. |
| `referring_site` | string | no |  | Referring Site. |
| `referral_code` | string | no |  | Referral Code. A subscriber's referral code, to credit them for this signup. |
| `tier` | string | no |  | Subscription Tier. One of `"free"`, `"premium"`. |
| `custom_fields` | object | no |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |
| `stripe_customer_id` | string | no |  | Stripe Customer ID. Links the subscriber to a Stripe customer. |
| `double_opt_override` | string | no |  | Double Opt-in Override. Override the publication double opt-in setting for this subscriber: on, off or not_set. |
| `premium_tier_ids` | array | no |  | Premium Tier IDs. IDs of the premium tiers to give this subscriber. |
| `automation_ids` | string | no |  | Automations. Enroll the new subscriber in these automations. Each needs an active "Add by API" trigger. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `data`: Subscription
- `data.id`: Subscription ID
- `data.email`: Email (email)
- `data.status`: Status
- `data.created`: Created (Unix Seconds) (number)
- `data.subscription_tier`: Tier
- `data.subscription_premium_tier_names`: Premium Tier Names
- `data.subscription_premium_tiers`: Premium Tiers
- `data.subscription_premium_tiers[].id`: Tier ID
- `data.subscription_premium_tiers[].name`: Name
- `data.subscription_premium_tiers[].status`: Status
- `data.utm_source`: UTM Source
- `data.utm_medium`: UTM Medium
- `data.utm_channel`: UTM Channel
- `data.utm_campaign`: UTM Campaign
- `data.utm_term`: UTM Term
- `data.utm_content`: UTM Content
- `data.referring_site`: Referring Site
- `data.referral_code`: Referral Code
- `data.stripe_customer_id`: Stripe Customer ID
- `data.custom_fields`: Custom Fields
- `data.custom_fields[].name`: Name
- `data.custom_fields[].kind`: Kind
- `data.custom_fields[].value`: Value
- `data.tags`: Tags
- `data.newsletter_list_ids`: Newsletter List IDs
- `data.referrals`: Referrals
- `data.stats`: Stats
- `data.stats.total_sent`: Emails Sent (number)
- `data.stats.total_received`: Emails Received (number)
- `data.stats.total_unique_opened`: Unique Opens (number)
- `data.stats.total_clicked`: Clicks (number)
- `data.stats.total_unique_clicked`: Unique Clicks (number)
- `data.stats.open_rate`: Open Rate (number)
- `data.stats.click_rate`: Click Rate (number)
- `warnings`: Warnings
- `warnings[].message`: Message
- `warnings[].code`: Code

### `update_subscription`

**Update Subscription.** Updates an existing beehiiv subscription by publication and subscription ID: tier, Stripe customer ID, custom fields, or unsubscribe. Fields left empty are not changed. Repeating the same update leaves the same end state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `subscriptionId` | string | yes |  | Subscription ID. Shows the 100 newest subscribers. Type an exact email address to find any other subscriber. A value the product loads from the provider, such as an id; write the value itself. |
| `tier` | string | no |  | Subscription Tier. New tier for this subscriber. One of `"free"`, `"premium"`. |
| `stripe_customer_id` | string | no |  | Stripe Customer ID. Links the subscriber to a Stripe customer. |
| `unsubscribe` | boolean | no |  | Unsubscribe. Check to unsubscribe this subscription from the publication. Leaving it unchecked changes nothing. |
| `custom_fields` | object | no |  | Custom Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `data`: Subscription
- `data.id`: Subscription ID
- `data.email`: Email (email)
- `data.status`: Status
- `data.created`: Created (Unix Seconds) (number)
- `data.subscription_tier`: Tier
- `data.subscription_premium_tier_names`: Premium Tier Names
- `data.subscription_premium_tiers`: Premium Tiers
- `data.subscription_premium_tiers[].id`: Tier ID
- `data.subscription_premium_tiers[].name`: Name
- `data.subscription_premium_tiers[].status`: Status
- `data.utm_source`: UTM Source
- `data.utm_medium`: UTM Medium
- `data.utm_channel`: UTM Channel
- `data.utm_campaign`: UTM Campaign
- `data.utm_term`: UTM Term
- `data.utm_content`: UTM Content
- `data.referring_site`: Referring Site
- `data.referral_code`: Referral Code
- `data.stripe_customer_id`: Stripe Customer ID
- `data.custom_fields`: Custom Fields
- `data.custom_fields[].name`: Name
- `data.custom_fields[].kind`: Kind
- `data.custom_fields[].value`: Value
- `data.tags`: Tags
- `data.newsletter_list_ids`: Newsletter List IDs
- `data.referrals`: Referrals
- `data.stats`: Stats
- `data.stats.total_sent`: Emails Sent (number)
- `data.stats.total_received`: Emails Received (number)
- `data.stats.total_unique_opened`: Unique Opens (number)
- `data.stats.total_clicked`: Clicks (number)
- `data.stats.total_unique_clicked`: Unique Clicks (number)
- `data.stats.open_rate`: Open Rate (number)
- `data.stats.click_rate`: Click Rate (number)
- `warnings`: Warnings
- `warnings[].message`: Message
- `warnings[].code`: Code

### `delete_subscription`

**Delete Subscription.** Permanently deletes a subscription from a beehiiv publication by publication and subscription ID. This is not an unsubscribe: the record is removed. Running it again fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `subscriptionId` | string | yes |  | Subscription ID. Shows the 100 newest subscribers. Type an exact email address to find any other subscriber. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `deleted`: Deleted (boolean)
- `subscription_id`: Subscription ID

### `list_subscriptions`

**List Subscriptions.** Lists subscriptions for a beehiiv publication, optionally filtered by status. With no limit or cursor it returns every match up to 5,000 and fails if more remain; with a limit or cursor it returns one page plus next_cursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Status. Filter subscriptions by status. One of `"all"`, `"active"`, `"inactive"`, `"pending"`, `"validating"`, `"invalid"`. |
| `limit` | number | no |  | Limit. Subscriptions per page, 1 to 100. |
| `cursor` | string | no |  | Cursor. The next_cursor value from the previous page's result. |

Output fields:

- `[].id`: Subscription ID
- `[].email`: Email (email)
- `[].status`: Status
- `[].created`: Created (Unix Seconds) (number)
- `[].subscription_tier`: Tier
- `[].subscription_premium_tier_names`: Premium Tier Names
- `[].subscription_premium_tiers`: Premium Tiers
- `[].subscription_premium_tiers[].id`: Tier ID
- `[].subscription_premium_tiers[].name`: Name
- `[].subscription_premium_tiers[].status`: Status
- `[].utm_source`: UTM Source
- `[].utm_medium`: UTM Medium
- `[].utm_channel`: UTM Channel
- `[].utm_campaign`: UTM Campaign
- `[].utm_term`: UTM Term
- `[].utm_content`: UTM Content
- `[].referring_site`: Referring Site
- `[].referral_code`: Referral Code
- `[].stripe_customer_id`: Stripe Customer ID
- `[].custom_fields`: Custom Fields
- `[].custom_fields[].name`: Name
- `[].custom_fields[].kind`: Kind
- `[].custom_fields[].value`: Value
- `[].tags`: Tags
- `[].newsletter_list_ids`: Newsletter List IDs
- `[].referrals`: Referrals
- `[].stats`: Stats
- `[].stats.total_sent`: Emails Sent (number)
- `[].stats.total_received`: Emails Received (number)
- `[].stats.total_unique_opened`: Unique Opens (number)
- `[].stats.total_clicked`: Clicks (number)
- `[].stats.total_unique_clicked`: Unique Clicks (number)
- `[].stats.open_rate`: Open Rate (number)
- `[].stats.click_rate`: Click Rate (number)

### `add_subscription_to_automation`

**Add Subscription to Automation.** Starts a beehiiv automation journey for an existing subscriber. Give exactly one of Subscription Email or Subscription ID, never both. The automation must be live with "api" in its trigger_events (see "List Automations"). Double Opt-in Override takes on, off or not_set. Each call can start another journey, so do not repeat it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `automationId` | string | yes |  | Automation. Only automations with an active "Add by API" trigger accept subscribers. Inactive automations are not listed. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Subscription Email. |
| `subscription_id` | string | no |  | Subscription ID. Shows the 100 newest subscribers. Type an exact email address to find any other subscriber. A value the product loads from the provider, such as an id; write the value itself. |
| `double_opt_override` | string | no |  | Double Opt-in Override. Override the publication double opt-in setting for this subscriber: on, off or not_set. |

Output fields:

- `id`: Journey ID
- `automation_id`: Automation ID
- `subscription_id`: Subscription ID
- `status`: Status
- `started_at`: Started At (Unix Seconds) (number)
- `completed_at`: Completed At (Unix Seconds) (number)

### `list_automations`

**List Automations.** Lists the automations of a beehiiv publication (Publication ID from "List Publications") with their status and trigger events. Agents should set Limit (1-100) and Page: the result is a plain array with no total, so request Page + 1 only while a page returns Limit items. With Limit and Page both empty it returns every automation (fails past 10,000). Only automations whose trigger_events include "api" and whose status is live or running accept subscribers through "Add Subscription to Automation" or the Automation IDs of "Create Subscription (AI)". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `limit` | number | no |  | Limit. Automations per page, 1 to 100. |
| `page` | number | no |  | Page. Page number, starting at 1. |

Output fields:

- `[].id`: Automation ID
- `[].name`: Name
- `[].status`: Status
- `[].trigger_events`: Trigger Events
- `[].description`: Description
- `[].newsletter_list_id`: Newsletter List ID

### `list_posts`

**List Posts.** Lists posts of a beehiiv publication (Publication ID from "List Publications"), filtered by Audience (all, free, premium), Platform (all, web, email, both), Status (all, draft, confirmed = published or scheduled, archived), Content Tags (any tag matches) and Slugs, sorted by Order By and Direction (default created, newest first). Agents should always set Limit (1-100) and Page (1-100): the result is { items, page, limit, total_pages, total_results, has_more }; call again with Page + 1 while has_more is true. With Limit and Page both empty it returns every match in items (fails past 10,000, or past 1,000 when Extra Data includes any content; narrow the filters). Extra Data adds stats or rendered HTML; content can be very large, so in lists request only Stats and use "Get Post" for one post body. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publicationId` | string | yes |  | Publication. A value the product loads from the provider, such as an id; write the value itself. |
| `expand` | array | no |  | Extra Data. Extra details to return with each post. One of `"stats"`, `"free_web_content"`, `"free_email_content"`, `"free_rss_content"`, `"premium_web_content"`, `"premium_email_content"`. |
| `audience` | string | yes | `"all"` | Audience. One of `"all"`, `"free"`, `"premium"`. |
| `platform` | string | yes | `"all"` | Platform. One of `"all"`, `"web"`, `"email"`, `"both"`. |
| `status` | string | yes | `"all"` | Status. One of `"all"`, `"draft"`, `"confirmed"`, `"archived"`. |
| `content_tags` | array | no |  | Content Tags. Only return posts with any of these tags. |
| `slugs` | array | no |  | Slugs. Only posts with these URL slugs. |
| `order_by` | string | no |  | Order By. Sort field (default Created). One of `"created"`, `"publish_date"`, `"displayed_date"`. |
| `direction` | string | no |  | Direction. Newest first (default) or oldest first. One of `"desc"`, `"asc"`. |
| `limit` | number | no |  | Limit. Posts per page, 1 to 100. |
| `page` | number | no |  | Page. Page number, starting at 1. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID
- `items[].title`: Title
- `items[].subtitle`: Subtitle
- `items[].authors`: Authors
- `items[].created`: Created (Unix Seconds) (number)
- `items[].status`: Status
- `items[].publish_date`: Publish Date (Unix Seconds) (number)
- `items[].displayed_date`: Displayed Date (Unix Seconds) (number)
- `items[].split_tested`: Split Tested (boolean)
- `items[].subject_line`: Subject Line
- `items[].preview_text`: Preview Text
- `items[].slug`: Slug
- `items[].thumbnail_url`: Thumbnail (image)
- `items[].web_url`: Web URL (url)
- `items[].audience`: Audience
- `items[].platform`: Platform
- `items[].content_tags`: Content Tags
- `items[].hidden_from_feed`: Hidden From Feed (boolean)
- `items[].meta_default_title`: SEO Title
- `items[].meta_default_description`: SEO Description
- `items[].stats`: Stats
- `items[].stats.email`: Email
- `items[].stats.email.recipients`: Recipients (number)
- `items[].stats.email.delivered`: Delivered (number)
- `items[].stats.email.opens`: Opens (number)
- `items[].stats.email.unique_opens`: Unique Opens (number)
- `items[].stats.email.open_rate`: Open Rate (number)
- `items[].stats.email.clicks`: Clicks (number)
- `items[].stats.email.unique_clicks`: Unique Clicks (number)
- `items[].stats.email.verified_clicks`: Verified Clicks (number)
- `items[].stats.email.unique_verified_clicks`: Unique Verified Clicks (number)
- `items[].stats.email.click_rate`: Click Rate (number)
- `items[].stats.email.unsubscribes`: Unsubscribes (number)
- `items[].stats.email.spam_reports`: Spam Reports (number)
- `items[].stats.web`: Web
- `items[].stats.web.views`: Views (number)
- `items[].stats.web.clicks`: Clicks (number)
- `items[].stats.clicks`: Link Clicks
- `items[].stats.clicks[].url`: URL (url)
- `items[].stats.clicks[].total_clicks`: Total Clicks (number)
- `items[].stats.clicks[].total_unique_clicks`: Unique Clicks (number)
- `items[].stats.clicks[].total_click_through_rate`: Click Through Rate (number)
- `items[].stats.upgrades`: Upgrades (number)
- `items[].content`: Content
- `items[].content.free`: Free
- `items[].content.free.web`: Web HTML (html)
- `items[].content.free.email`: Email HTML (html)
- `items[].content.free.rss`: RSS HTML (html)
- `items[].content.premium`: Premium
- `items[].content.premium.web`: Web HTML (html)
- `items[].content.premium.email`: Email HTML (html)
- `page`: Page (Limit/Page mode) (number)
- `limit`: Limit (Limit/Page mode) (number)
- `total_pages`: Total Pages (Limit/Page mode) (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `list_publications`

**List Publications.** Lists the beehiiv publications (newsletters) the API key can access, with their IDs and optional subscriber and engagement stats. Call this first to get the Publication ID every other beehiiv tool needs. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `include_stats` | string | no |  | Include Stats. Yes to add subscriber counts, open and click rates. Leave empty to use the beehiiv default. One of `"yes"`, `"no"`. |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Publications
- `items[].id`: Publication ID
- `items[].name`: Name
- `items[].organization_name`: Organization
- `items[].referral_program_enabled`: Referral Program Enabled (boolean)
- `items[].created`: Created (Unix Seconds) (number)
- `items[].stats`: Stats
- `items[].stats.active_subscriptions`: Active Subscriptions (number)
- `items[].stats.active_premium_subscriptions`: Active Premium Subscriptions (number)
- `items[].stats.active_free_subscriptions`: Active Free Subscriptions (number)
- `items[].stats.average_open_rate`: Average Open Rate (number)
- `items[].stats.average_click_rate`: Average Click Rate (number)
- `items[].stats.total_sent`: Total Sent (number)
- `items[].stats.total_delivered`: Total Delivered (number)
- `items[].stats.total_unique_opened`: Total Unique Opened (number)
- `items[].stats.total_clicked`: Total Clicked (number)
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `list_subscriptions_ai`

**List Subscriptions (AI).** Lists one page of subscribers of a beehiiv publication, filtered by status, tier, exact email or signup date, newest first by default. Use Cursor from the previous result to get the next page. To fetch one known subscriber use "Get Subscription" instead. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `status` | string | no |  | Status. Only subscribers with this status. Leave empty for all. One of `"active"`, `"inactive"`, `"pending"`, `"validating"`, `"invalid"`, `"needs_attention"`, `"paused"`. |
| `tier` | string | no |  | Tier. Only free or only premium subscribers. Leave empty for all. One of `"free"`, `"premium"`. |
| `email` | string | no |  | Email. Exact email address to match (case-insensitive). Partial emails match nothing. |
| `created_on` | string | no |  | Created On. Only subscribers created on this day, as YYYY-MM-DD (UTC). |
| `include` | array | no |  | Include. Extra data to add to each subscriber. One of `"custom_fields"`, `"tags"`, `"stats"`, `"referrals"`, `"newsletter_lists"`. |
| `order` | string | no |  | Order. Newest first (default) or oldest first. One of `"newest_first"`, `"oldest_first"`. |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call. Leave empty for the first page. |

Output fields:

- `items`: Subscriptions
- `items[].id`: Subscription ID
- `items[].email`: Email (email)
- `items[].status`: Status
- `items[].created`: Created (Unix Seconds) (number)
- `items[].subscription_tier`: Tier
- `items[].subscription_premium_tier_names`: Premium Tier Names
- `items[].subscription_premium_tiers`: Premium Tiers
- `items[].subscription_premium_tiers[].id`: Tier ID
- `items[].subscription_premium_tiers[].name`: Name
- `items[].subscription_premium_tiers[].status`: Status
- `items[].utm_source`: UTM Source
- `items[].utm_medium`: UTM Medium
- `items[].utm_channel`: UTM Channel
- `items[].utm_campaign`: UTM Campaign
- `items[].utm_term`: UTM Term
- `items[].utm_content`: UTM Content
- `items[].referring_site`: Referring Site
- `items[].referral_code`: Referral Code
- `items[].stripe_customer_id`: Stripe Customer ID
- `items[].custom_fields`: Custom Fields
- `items[].custom_fields[].name`: Name
- `items[].custom_fields[].kind`: Kind
- `items[].custom_fields[].value`: Value
- `items[].tags`: Tags
- `items[].newsletter_list_ids`: Newsletter List IDs
- `items[].referrals`: Referrals
- `items[].stats`: Stats
- `items[].stats.total_sent`: Emails Sent (number)
- `items[].stats.total_received`: Emails Received (number)
- `items[].stats.total_unique_opened`: Unique Opens (number)
- `items[].stats.total_clicked`: Clicks (number)
- `items[].stats.total_unique_clicked`: Unique Clicks (number)
- `items[].stats.open_rate`: Open Rate (number)
- `items[].stats.click_rate`: Click Rate (number)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)

### `get_subscription`

**Get Subscription.** Gets one beehiiv subscriber by Subscription ID or exact Email (give exactly one), optionally with custom fields, tags, stats and newsletter lists. Fails with not found when no subscriber matches. Use it to check whether someone is subscribed. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |
| `include` | array | no |  | Include. Extra data to add. Defaults to custom_fields and tags. One of `"custom_fields"`, `"tags"`, `"stats"`, `"referrals"`, `"newsletter_lists"`. |

Output fields:

- `id`: Subscription ID
- `email`: Email (email)
- `status`: Status
- `created`: Created (Unix Seconds) (number)
- `subscription_tier`: Tier
- `subscription_premium_tier_names`: Premium Tier Names
- `subscription_premium_tiers`: Premium Tiers
- `subscription_premium_tiers[].id`: Tier ID
- `subscription_premium_tiers[].name`: Name
- `subscription_premium_tiers[].status`: Status
- `utm_source`: UTM Source
- `utm_medium`: UTM Medium
- `utm_channel`: UTM Channel
- `utm_campaign`: UTM Campaign
- `utm_term`: UTM Term
- `utm_content`: UTM Content
- `referring_site`: Referring Site
- `referral_code`: Referral Code
- `stripe_customer_id`: Stripe Customer ID
- `custom_fields`: Custom Fields
- `custom_fields[].name`: Name
- `custom_fields[].kind`: Kind
- `custom_fields[].value`: Value
- `tags`: Tags
- `newsletter_list_ids`: Newsletter List IDs
- `referrals`: Referrals
- `stats`: Stats
- `stats.total_sent`: Emails Sent (number)
- `stats.total_received`: Emails Received (number)
- `stats.total_unique_opened`: Unique Opens (number)
- `stats.total_clicked`: Clicks (number)
- `stats.total_unique_clicked`: Unique Clicks (number)
- `stats.open_rate`: Open Rate (number)
- `stats.click_rate`: Click Rate (number)

### `create_subscription_ai`

**Create Subscription (AI).** Adds a subscriber to a beehiiv publication by email, with optional tier, UTM attribution, custom fields, newsletter lists and automations. If the email already exists beehiiv returns that same subscription (no duplicate record) and applies the given custom fields. Custom field names must already exist ("List Custom Fields"); unknown names come back in warnings and are not saved. Repeating with Automation IDs can enroll the subscriber again, and with Send Welcome Email = yes can resend the welcome email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `email` | string | yes |  | Email. The subscriber email address. |
| `send_welcome_email` | string | no |  | Send Welcome Email. Yes to send the publication welcome email. Leave empty to use the beehiiv default. One of `"yes"`, `"no"`. |
| `reactivate_existing` | string | no |  | Reactivate Existing. Yes to resubscribe someone who unsubscribed earlier. Only use when they asked to come back. Leave empty to use the beehiiv default. One of `"yes"`, `"no"`. |
| `double_opt_override` | string | no |  | Double Opt-in. on sends a confirmation email first, off subscribes at once, not_set uses the publication setting (default). One of `"on"`, `"off"`, `"not_set"`. |
| `tier` | string | no |  | Tier. free or premium. Leave empty for the default. One of `"free"`, `"premium"`. |
| `premium_tier_ids` | array | no |  | Premium Tier IDs. Tier IDs from "List Tiers". |
| `custom_fields` | object | no |  | Custom Fields. Field name to value, for example {"First Name": "Ada"}. Names come from "List Custom Fields". |
| `newsletter_list_ids` | array | no |  | Newsletter List IDs. Newsletter list IDs from "List Newsletter Lists". |
| `automation_ids` | array | no |  | Automation IDs. Automation IDs from "List Automations" whose trigger events include "api". |
| `utm_source` | string | no |  | UTM Source. |
| `utm_medium` | string | no |  | UTM Medium. |
| `utm_campaign` | string | no |  | UTM Campaign. |
| `utm_term` | string | no |  | UTM Term. |
| `utm_content` | string | no |  | UTM Content. |
| `referring_site` | string | no |  | Referring Site. |
| `referral_code` | string | no |  | Referral Code. Referral code of the subscriber who referred this one. |
| `stripe_customer_id` | string | no |  | Stripe Customer ID. |

Output fields:

- `subscription`: Subscription
- `subscription.id`: Subscription ID
- `subscription.email`: Email (email)
- `subscription.status`: Status
- `subscription.created`: Created (Unix Seconds) (number)
- `subscription.subscription_tier`: Tier
- `subscription.subscription_premium_tier_names`: Premium Tier Names
- `subscription.subscription_premium_tiers`: Premium Tiers
- `subscription.subscription_premium_tiers[].id`: Tier ID
- `subscription.subscription_premium_tiers[].name`: Name
- `subscription.subscription_premium_tiers[].status`: Status
- `subscription.utm_source`: UTM Source
- `subscription.utm_medium`: UTM Medium
- `subscription.utm_channel`: UTM Channel
- `subscription.utm_campaign`: UTM Campaign
- `subscription.utm_term`: UTM Term
- `subscription.utm_content`: UTM Content
- `subscription.referring_site`: Referring Site
- `subscription.referral_code`: Referral Code
- `subscription.stripe_customer_id`: Stripe Customer ID
- `subscription.custom_fields`: Custom Fields
- `subscription.custom_fields[].name`: Name
- `subscription.custom_fields[].kind`: Kind
- `subscription.custom_fields[].value`: Value
- `subscription.tags`: Tags
- `subscription.newsletter_list_ids`: Newsletter List IDs
- `subscription.referrals`: Referrals
- `subscription.stats`: Stats
- `subscription.stats.total_sent`: Emails Sent (number)
- `subscription.stats.total_received`: Emails Received (number)
- `subscription.stats.total_unique_opened`: Unique Opens (number)
- `subscription.stats.total_clicked`: Clicks (number)
- `subscription.stats.total_unique_clicked`: Unique Clicks (number)
- `subscription.stats.open_rate`: Open Rate (number)
- `subscription.stats.click_rate`: Click Rate (number)
- `warnings`: Warnings
- `warnings[].message`: Message
- `warnings[].code`: Code

### `update_subscription_ai`

**Update Subscription (AI).** Updates one beehiiv subscriber, found by Subscription ID or exact Email (exactly one): change email, tier, premium tiers, Stripe ID, set or clear custom fields, join or leave newsletter lists. Only the fields you give change; everything else is kept. To unsubscribe use "Unsubscribe Subscriber". Repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |
| `new_email` | string | no |  | New Email. Change the subscriber email address to this. |
| `tier` | string | no |  | Tier. Change the tier to free or premium. One of `"free"`, `"premium"`. |
| `premium_tier_ids` | array | no |  | Premium Tier IDs. Tier IDs from "List Tiers". |
| `stripe_customer_id` | string | no |  | Stripe Customer ID. |
| `custom_fields` | object | no |  | Custom Fields. Field name to new value, for example {"Company": "Acme"}. Names come from "List Custom Fields". |
| `clear_custom_fields` | array | no |  | Clear Custom Fields. Names of custom fields whose value should be removed. |
| `newsletter_list_ids` | array | no |  | Add To Newsletter Lists. Newsletter list IDs to subscribe to (existing lists are kept). |
| `unsubscribe_newsletter_list_ids` | array | no |  | Remove From Newsletter Lists. Newsletter list IDs to unsubscribe from. |

Output fields:

- `subscription`: Subscription
- `subscription.id`: Subscription ID
- `subscription.email`: Email (email)
- `subscription.status`: Status
- `subscription.created`: Created (Unix Seconds) (number)
- `subscription.subscription_tier`: Tier
- `subscription.subscription_premium_tier_names`: Premium Tier Names
- `subscription.subscription_premium_tiers`: Premium Tiers
- `subscription.subscription_premium_tiers[].id`: Tier ID
- `subscription.subscription_premium_tiers[].name`: Name
- `subscription.subscription_premium_tiers[].status`: Status
- `subscription.utm_source`: UTM Source
- `subscription.utm_medium`: UTM Medium
- `subscription.utm_channel`: UTM Channel
- `subscription.utm_campaign`: UTM Campaign
- `subscription.utm_term`: UTM Term
- `subscription.utm_content`: UTM Content
- `subscription.referring_site`: Referring Site
- `subscription.referral_code`: Referral Code
- `subscription.stripe_customer_id`: Stripe Customer ID
- `subscription.custom_fields`: Custom Fields
- `subscription.custom_fields[].name`: Name
- `subscription.custom_fields[].kind`: Kind
- `subscription.custom_fields[].value`: Value
- `subscription.tags`: Tags
- `subscription.newsletter_list_ids`: Newsletter List IDs
- `subscription.referrals`: Referrals
- `subscription.stats`: Stats
- `subscription.stats.total_sent`: Emails Sent (number)
- `subscription.stats.total_received`: Emails Received (number)
- `subscription.stats.total_unique_opened`: Unique Opens (number)
- `subscription.stats.total_clicked`: Clicks (number)
- `subscription.stats.total_unique_clicked`: Unique Clicks (number)
- `subscription.stats.open_rate`: Open Rate (number)
- `subscription.stats.click_rate`: Click Rate (number)
- `warnings`: Warnings
- `warnings[].message`: Message
- `warnings[].code`: Code

### `unsubscribe_subscription`

**Unsubscribe Subscriber.** Unsubscribes one beehiiv subscriber, found by Subscription ID or exact Email (exactly one); status becomes inactive and they stop receiving emails, but the record and history are kept. Use "Delete Subscription (AI)" only to erase the record. Running it again on an unsubscribed subscriber changes nothing. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |

Output fields:

- `subscription`: Subscription
- `subscription.id`: Subscription ID
- `subscription.email`: Email (email)
- `subscription.status`: Status
- `subscription.created`: Created (Unix Seconds) (number)
- `subscription.subscription_tier`: Tier
- `subscription.subscription_premium_tier_names`: Premium Tier Names
- `subscription.subscription_premium_tiers`: Premium Tiers
- `subscription.subscription_premium_tiers[].id`: Tier ID
- `subscription.subscription_premium_tiers[].name`: Name
- `subscription.subscription_premium_tiers[].status`: Status
- `subscription.utm_source`: UTM Source
- `subscription.utm_medium`: UTM Medium
- `subscription.utm_channel`: UTM Channel
- `subscription.utm_campaign`: UTM Campaign
- `subscription.utm_term`: UTM Term
- `subscription.utm_content`: UTM Content
- `subscription.referring_site`: Referring Site
- `subscription.referral_code`: Referral Code
- `subscription.stripe_customer_id`: Stripe Customer ID
- `subscription.custom_fields`: Custom Fields
- `subscription.custom_fields[].name`: Name
- `subscription.custom_fields[].kind`: Kind
- `subscription.custom_fields[].value`: Value
- `subscription.tags`: Tags
- `subscription.newsletter_list_ids`: Newsletter List IDs
- `subscription.referrals`: Referrals
- `subscription.stats`: Stats
- `subscription.stats.total_sent`: Emails Sent (number)
- `subscription.stats.total_received`: Emails Received (number)
- `subscription.stats.total_unique_opened`: Unique Opens (number)
- `subscription.stats.total_clicked`: Clicks (number)
- `subscription.stats.total_unique_clicked`: Unique Clicks (number)
- `subscription.stats.open_rate`: Open Rate (number)
- `subscription.stats.click_rate`: Click Rate (number)

### `delete_subscription_ai`

**Delete Subscription (AI).** Permanently deletes one beehiiv subscriber and their history, found by Subscription ID or exact Email (exactly one). Cannot be undone; to just stop emails use "Unsubscribe Subscriber". Running it again fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |

Output fields:

- `deleted`: Deleted (boolean)
- `subscription_id`: Subscription ID

### `add_subscription_tags`

**Add Tags to Subscription.** Adds one or more tags to a beehiiv subscriber, found by Subscription ID or exact Email (exactly one). Tags that do not exist yet are created (a publication can have at most 100 tags). Tags already on the subscriber are kept, so repeating the call changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |
| `tags` | array | yes |  | Tags. Tag names to add. |

Output fields:

- `subscription`: Subscription
- `subscription.id`: Subscription ID
- `subscription.email`: Email (email)
- `subscription.status`: Status
- `subscription.created`: Created (Unix Seconds) (number)
- `subscription.subscription_tier`: Tier
- `subscription.subscription_premium_tier_names`: Premium Tier Names
- `subscription.subscription_premium_tiers`: Premium Tiers
- `subscription.subscription_premium_tiers[].id`: Tier ID
- `subscription.subscription_premium_tiers[].name`: Name
- `subscription.subscription_premium_tiers[].status`: Status
- `subscription.utm_source`: UTM Source
- `subscription.utm_medium`: UTM Medium
- `subscription.utm_channel`: UTM Channel
- `subscription.utm_campaign`: UTM Campaign
- `subscription.utm_term`: UTM Term
- `subscription.utm_content`: UTM Content
- `subscription.referring_site`: Referring Site
- `subscription.referral_code`: Referral Code
- `subscription.stripe_customer_id`: Stripe Customer ID
- `subscription.custom_fields`: Custom Fields
- `subscription.custom_fields[].name`: Name
- `subscription.custom_fields[].kind`: Kind
- `subscription.custom_fields[].value`: Value
- `subscription.tags`: Tags
- `subscription.newsletter_list_ids`: Newsletter List IDs
- `subscription.referrals`: Referrals
- `subscription.stats`: Stats
- `subscription.stats.total_sent`: Emails Sent (number)
- `subscription.stats.total_received`: Emails Received (number)
- `subscription.stats.total_unique_opened`: Unique Opens (number)
- `subscription.stats.total_clicked`: Clicks (number)
- `subscription.stats.total_unique_clicked`: Unique Clicks (number)
- `subscription.stats.open_rate`: Open Rate (number)
- `subscription.stats.click_rate`: Click Rate (number)
- `added_tags`: Added Tags

### `remove_subscription_tags`

**Remove Tags from Subscription.** Removes one or more tags from a beehiiv subscriber, found by Subscription ID or exact Email (exactly one). Tags the subscriber does not have are ignored, so repeating the call changes nothing. The tags themselves stay in the publication. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `subscription_id` | string | no |  | Subscription ID. The subscription ID (starts with "sub_"). Provide this OR Email, not both. |
| `email` | string | no |  | Email. The subscriber email address (exact match, case-insensitive). Provide this OR Subscription ID, not both. |
| `tags` | array | yes |  | Tags. Tag names to remove. |

Output fields:

- `subscription_id`: Subscription ID
- `removed_tags`: Removed Tags

### `list_custom_fields`

**List Custom Fields.** Lists the custom subscriber fields defined in a beehiiv publication with their name, kind and list options. Use the name (display) as the key in Custom Fields of "Create Subscription (AI)" and "Update Subscription (AI)". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Custom Fields
- `items[].id`: Custom Field ID
- `items[].display`: Name
- `items[].kind`: Kind
- `items[].created`: Created (Unix Seconds) (number)
- `items[].options`: Options
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `create_custom_field`

**Create Custom Field.** Creates a new custom subscriber field (name and kind) in a beehiiv publication so subscriptions can store it. Check "List Custom Fields" first: each call creates a field, so a repeat can create a duplicate or fail on the existing name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `name` | string | yes |  | Name. The field name shown in beehiiv, for example "Company". |
| `kind` | string | yes |  | Kind. The value type of the field. One of `"string"`, `"integer"`, `"double"`, `"boolean"`, `"date"`, `"datetime"`, `"list"`. |

Output fields:

- `id`: Custom Field ID
- `display`: Name
- `kind`: Kind
- `created`: Created (Unix Seconds) (number)
- `options`: Options

### `list_tiers`

**List Tiers.** Lists the free and paid subscription tiers of a beehiiv publication, optionally with prices. Use the IDs as Premium Tier IDs in Create or Update Subscription (AI). Paid tiers exist only when the publication sells subscriptions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `include_prices` | string | no |  | Include Prices. Yes to add the prices of each tier. Leave empty to use the beehiiv default. One of `"yes"`, `"no"`. |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Tiers
- `items[].id`: Tier ID
- `items[].name`: Name
- `items[].status`: Status
- `items[].description`: Description
- `items[].prices`: Prices
- `items[].prices[].id`: Price ID
- `items[].prices[].currency`: Currency
- `items[].prices[].amount_cents`: Amount (Cents) (number)
- `items[].prices[].interval`: Interval
- `items[].prices[].enabled`: Enabled (boolean)
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `list_newsletter_lists`

**List Newsletter Lists.** Lists the newsletter lists (sub-newsletters a subscriber can join) of a beehiiv publication with IDs and subscriber counts. Use the IDs in Create or Update Subscription (AI). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Newsletter Lists
- `items[].id`: Newsletter List ID
- `items[].name`: Name
- `items[].slug`: Slug
- `items[].description`: Description
- `items[].status`: Status
- `items[].auto_subscribe`: Auto Subscribe (boolean)
- `items[].show_in_preference_center`: Shown In Preference Center (boolean)
- `items[].subscriber_count`: Subscribers (number)
- `items[].created_at`: Created At (Unix Seconds) (number)
- `items[].updated_at`: Updated At (Unix Seconds) (number)
- `items[].tier_ids`: Tier IDs
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `list_segments`

**List Segments.** Lists the subscriber segments of a beehiiv publication with type, status and member count. Use a segment ID with "List Segment Members". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `type` | string | no |  | Type. Only segments of this type. Leave empty for all. One of `"dynamic"`, `"static"`, `"manual"`. |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Segments
- `items[].id`: Segment ID
- `items[].name`: Name
- `items[].type`: Type
- `items[].status`: Status
- `items[].active`: Active (boolean)
- `items[].total_results`: Members (number)
- `items[].last_calculated`: Last Calculated (Unix Seconds) (number)
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `list_segment_members`

**List Segment Members.** Lists the subscribers in one beehiiv segment (get the Segment ID from "List Segments"), optionally with custom fields, tags and stats. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `segment_id` | string | yes |  | Segment ID. The segment ID from "List Segments". |
| `include` | array | no |  | Include. Extra data to add to each member. One of `"custom_fields"`, `"tags"`, `"stats"`, `"referrals"`, `"subscription_premium_tiers"`. |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Members
- `items[].id`: Subscription ID
- `items[].email`: Email (email)
- `items[].status`: Status
- `items[].created`: Created (Unix Seconds) (number)
- `items[].subscription_tier`: Tier
- `items[].subscription_premium_tier_names`: Premium Tier Names
- `items[].subscription_premium_tiers`: Premium Tiers
- `items[].subscription_premium_tiers[].id`: Tier ID
- `items[].subscription_premium_tiers[].name`: Name
- `items[].subscription_premium_tiers[].status`: Status
- `items[].utm_source`: UTM Source
- `items[].utm_medium`: UTM Medium
- `items[].utm_channel`: UTM Channel
- `items[].utm_campaign`: UTM Campaign
- `items[].utm_term`: UTM Term
- `items[].utm_content`: UTM Content
- `items[].referring_site`: Referring Site
- `items[].referral_code`: Referral Code
- `items[].stripe_customer_id`: Stripe Customer ID
- `items[].custom_fields`: Custom Fields
- `items[].custom_fields[].name`: Name
- `items[].custom_fields[].kind`: Kind
- `items[].custom_fields[].value`: Value
- `items[].tags`: Tags
- `items[].newsletter_list_ids`: Newsletter List IDs
- `items[].referrals`: Referrals
- `items[].stats`: Stats
- `items[].stats.total_sent`: Emails Sent (number)
- `items[].stats.total_received`: Emails Received (number)
- `items[].stats.total_unique_opened`: Unique Opens (number)
- `items[].stats.total_clicked`: Clicks (number)
- `items[].stats.total_unique_clicked`: Unique Clicks (number)
- `items[].stats.open_rate`: Open Rate (number)
- `items[].stats.click_rate`: Click Rate (number)
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `create_segment`

**Create Segment.** Creates a manual (fixed-membership) segment in a beehiiv publication from up to 1,000 existing subscriber emails or subscription IDs (give one list, not both). Emails that are not subscribers are ignored. Each call creates a new segment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `name` | string | yes |  | Name. The segment name. |
| `emails` | array | no |  | Emails. Subscriber email addresses. Provide this OR Subscription IDs. |
| `subscription_ids` | array | no |  | Subscription IDs. Subscription IDs (sub_...). Provide this OR Emails. |

Output fields:

- `id`: Segment ID
- `name`: Name
- `type`: Type
- `status`: Status
- `active`: Active (boolean)
- `total_results`: Members (number)
- `last_calculated`: Last Calculated (Unix Seconds) (number)

### `get_post`

**Get Post.** Gets one beehiiv post by Post ID (from "List Posts"), optionally with email/web stats and the rendered HTML (free web, email or RSS; premium web or email). Rendered content can be large; request only what you need. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `post_id` | string | yes |  | Post ID. The post ID (post_...). |
| `include` | array | no |  | Include. Extra data to add. One of `"stats"`, `"free_web_content"`, `"free_email_content"`, `"free_rss_content"`, `"premium_web_content"`, `"premium_email_content"`. |

Output fields:

- `id`: Post ID
- `title`: Title
- `subtitle`: Subtitle
- `authors`: Authors
- `created`: Created (Unix Seconds) (number)
- `status`: Status
- `publish_date`: Publish Date (Unix Seconds) (number)
- `displayed_date`: Displayed Date (Unix Seconds) (number)
- `split_tested`: Split Tested (boolean)
- `subject_line`: Subject Line
- `preview_text`: Preview Text
- `slug`: Slug
- `thumbnail_url`: Thumbnail (image)
- `web_url`: Web URL (url)
- `audience`: Audience
- `platform`: Platform
- `content_tags`: Content Tags
- `hidden_from_feed`: Hidden From Feed (boolean)
- `meta_default_title`: SEO Title
- `meta_default_description`: SEO Description
- `stats`: Stats
- `stats.email`: Email
- `stats.email.recipients`: Recipients (number)
- `stats.email.delivered`: Delivered (number)
- `stats.email.opens`: Opens (number)
- `stats.email.unique_opens`: Unique Opens (number)
- `stats.email.open_rate`: Open Rate (number)
- `stats.email.clicks`: Clicks (number)
- `stats.email.unique_clicks`: Unique Clicks (number)
- `stats.email.verified_clicks`: Verified Clicks (number)
- `stats.email.unique_verified_clicks`: Unique Verified Clicks (number)
- `stats.email.click_rate`: Click Rate (number)
- `stats.email.unsubscribes`: Unsubscribes (number)
- `stats.email.spam_reports`: Spam Reports (number)
- `stats.web`: Web
- `stats.web.views`: Views (number)
- `stats.web.clicks`: Clicks (number)
- `stats.clicks`: Link Clicks
- `stats.clicks[].url`: URL (url)
- `stats.clicks[].total_clicks`: Total Clicks (number)
- `stats.clicks[].total_unique_clicks`: Unique Clicks (number)
- `stats.clicks[].total_click_through_rate`: Click Through Rate (number)
- `stats.upgrades`: Upgrades (number)
- `content`: Content
- `content.free`: Free
- `content.free.web`: Web HTML (html)
- `content.free.email`: Email HTML (html)
- `content.free.rss`: RSS HTML (html)
- `content.premium`: Premium
- `content.premium.web`: Web HTML (html)
- `content.premium.email`: Email HTML (html)

### `get_aggregate_post_stats`

**Get Aggregate Post Stats.** Gets combined email (recipients, opens, clicks, unsubscribes) and web (views, clicks) stats summed over all beehiiv posts that match the filters. Use it for totals; use "Get Post" with stats for one post. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `status` | string | no |  | Status. draft, confirmed (published or scheduled) or archived. Leave empty for all. One of `"draft"`, `"confirmed"`, `"archived"`. |
| `audience` | string | no |  | Audience. free or premium posts. Leave empty for all. One of `"free"`, `"premium"`. |
| `platform` | string | no |  | Platform. web, email or both. Leave empty for all. One of `"web"`, `"email"`, `"both"`. |
| `content_tags` | array | no |  | Content Tags. Only posts with any of these content tags. |

Output fields:

- `computed_at`: Computed At (Unix Seconds) (number)
- `stats`: Stats
- `stats.email`: Email
- `stats.email.recipients`: Recipients (number)
- `stats.email.delivered`: Delivered (number)
- `stats.email.opens`: Opens (number)
- `stats.email.unique_opens`: Unique Opens (number)
- `stats.email.open_rate`: Open Rate (number)
- `stats.email.clicks`: Clicks (number)
- `stats.email.unique_clicks`: Unique Clicks (number)
- `stats.email.verified_clicks`: Verified Clicks (number)
- `stats.email.unique_verified_clicks`: Unique Verified Clicks (number)
- `stats.email.click_rate`: Click Rate (number)
- `stats.email.unsubscribes`: Unsubscribes (number)
- `stats.email.spam_reports`: Spam Reports (number)
- `stats.web`: Web
- `stats.web.views`: Views (number)
- `stats.web.clicks`: Clicks (number)
- `stats.clicks`: Link Clicks
- `stats.clicks[].url`: URL (url)
- `stats.clicks[].total_clicks`: Total Clicks (number)
- `stats.clicks[].total_unique_clicks`: Unique Clicks (number)
- `stats.clicks[].total_click_through_rate`: Click Through Rate (number)
- `stats.upgrades`: Upgrades (number)

### `delete_post`

**Delete Post.** Deletes one beehiiv post by Post ID: a draft is removed permanently, a confirmed (published or scheduled) post is archived instead. Returns what happened. Running it again on a removed draft fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `post_id` | string | yes |  | Post ID. The post ID (post_...) from "List Posts". |

Output fields:

- `post_id`: Post ID
- `result`: Result
- `previous_status`: Status Before Delete

### `create_draft_post`

**Create Draft Post.** Creates a beehiiv post as a draft from a title and HTML body; it is never sent or published, a person reviews and sends it in beehiiv. Needs the beehiiv Pro or Enterprise plan (Send API). Each call creates a new draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `title` | string | yes |  | Title. |
| `body_html` | string | yes |  | Body (HTML). The post body as HTML. <style> and <link> tags are removed by beehiiv. |
| `subtitle` | string | no |  | Subtitle. |
| `content_tags` | array | no |  | Content Tags. |
| `thumbnail_image_url` | string | no |  | Thumbnail Image URL. Public https URL of the thumbnail image. |
| `post_template_id` | string | no |  | Post Template ID. Template ID from "List Post Templates". |

Output fields:

- `id`: Post ID
- `preview_url`: Preview URL (url)
- `status`: Status

### `list_post_templates`

**List Post Templates.** Lists the post templates of a beehiiv publication with their IDs and names. Use an ID as Post Template ID in "Create Draft Post". Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `limit` | number | no | `25` | Limit. How many items to return (1-100, default 25). |
| `page` | number | no | `1` | Page. Page number, starting at 1 (default 1). beehiiv stops at page 100. |

Output fields:

- `items`: Post Templates
- `items[].id`: Template ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].created`: Created (Unix Seconds) (number)
- `items[].updated`: Updated (Unix Seconds) (number)
- `page`: Page (number)
- `limit`: Limit (number)
- `total_pages`: Total Pages (number)
- `total_results`: Total Results (number)
- `has_more`: Has More (boolean)

### `get_publication_engagements`

**Get Engagement Stats.** Gets email engagement (opens, unique opens, clicks, verified clicks) of a beehiiv publication per day, week or month for up to 31 days from a start date, for post emails, automated emails or both. Use it for trend reports. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `publication_id` | string | yes |  | Publication ID. The publication ID (starts with "pub_"). Get it from "List Publications". |
| `start_date` | string | no |  | Start Date. First day as YYYY-MM-DD (default: yesterday). |
| `number_of_days` | number | no | `7` | Number Of Days. How many days from the start date (1-31, default 7). |
| `granularity` | string | no |  | Granularity. day (default), week or month. One of `"day"`, `"week"`, `"month"`. |
| `email_type` | string | no |  | Email Type. post (newsletter posts), message (automated emails) or all (default). One of `"all"`, `"post"`, `"message"`. |

Output fields:

- `publication_id`: Publication ID
- `granularity`: Granularity
- `email_type`: Email Type
- `start_date`: Start Date (date)
- `number_of_days`: Number Of Days (number)
- `items`: Engagement By Period
- `items[].date`: Date (date)
- `items[].total_opens`: Opens (number)
- `items[].unique_opens`: Unique Opens (number)
- `items[].total_clicks`: Clicks (number)
- `items[].unique_clicks`: Unique Clicks (number)
- `items[].total_verified_clicks`: Verified Clicks (number)
- `items[].unique_verified_clicks`: Unique Verified Clicks (number)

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body
- `response.status`: Error Status Code (number)
- `response.body`: Error Response Body
- `request.body`: Request Body
