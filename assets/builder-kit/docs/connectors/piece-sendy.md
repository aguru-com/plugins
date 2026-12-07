# Sendy

Self-hosted email marketing software

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-sendy'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To connect Sendy:
> 1. **Sendy Domain**: the address of your Sendy installation, e.g. https://sendy.example.com
> 2. **API Key**: in Sendy, open **Settings** and copy the API key.
> 3. **Brand ID**: on the Brands page, copy the number in the ID column.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | yes |  | Sendy Domain. The address of your Sendy installation. |
| `apiKey` | string | yes |  | API Key. Found under Settings in Sendy. |
| `brandId` | string | yes |  | Brand ID. The brand this connection works with, from the Brands page. |

## Actions

### `count_subscribers`

**Count Active Subscribers.** Returns the number of currently active (confirmed, non-unsubscribed) subscribers in a single Sendy list. Use to report list size or check growth; requires the target list. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list` | string | yes |  | List. The list to count. A value the product loads from the provider, such as an id; write the value itself. |

### `create_campaign`

**Create Campaign.** Creates a new email campaign in Sendy from the supplied from/reply-to addresses, subject, and HTML (plus optional plain text), targeting selected lists/segments. By default it is saved as a draft, but it can instead be sent immediately or scheduled for a future date/time via the auto-send and schedule options (Sendy needs a cron job set up for sending or scheduling). Use to author or dispatch a campaign; HTML body and sender fields are required. Not idempotent — each call creates (and may send) a separate campaign. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromName` | string | yes |  | From Name. The sender name recipients see. |
| `fromEmail` | string | yes |  | From Email. The address the campaign is sent from. |
| `replyTo` | string | yes |  | Reply To. Replies go here instead of the From Email. |
| `title` | string | yes |  | Title. The campaign's title in Sendy. |
| `subject` | string | yes |  | Subject. What recipients see in their inbox. |
| `html` | string | yes |  | HTML Body. The email content as HTML. |
| `plainText` | string | no |  | Plain Text Body. Text version for email apps that do not show HTML. |
| `lists` | array | no |  | Lists. Send to everyone on these lists. Values the product loads from the provider, such as ids; write an array of them. |
| `excludeLists` | array | no |  | Exclude Lists. Skip anyone who is also on these lists. Values the product loads from the provider, such as ids; write an array of them. |
| `segments` | string | no |  | Segment IDs. Segment IDs to send to, separated by commas. |
| `excludeSegments` | string | no |  | Exclude Segment IDs. Segment IDs to leave out, separated by commas. |
| `trackOpens` | string | yes | `"1"` | Track Opens. How Sendy tracks who opens the email. One of `"1"`, `"2"`, `"0"`. |
| `trackClicks` | string | yes | `"1"` | Track Clicks. How Sendy tracks link clicks. One of `"1"`, `"2"`, `"0"`. |
| `queryString` | string | no |  | Link Tracking Tags. Tracking tags for links, e.g. Google Analytics UTM tags. |
| `autoSend` | boolean | no | `false` | Send Campaign. Off saves a draft; sending needs a cron job set up in Sendy. |
| `schedule` | ISO date-time string | no |  | Schedule. Scheduled if a valid date and time is given, and a cron job is set up in Sendy; minutes in steps of 5. |
| `timezone` | string | no |  | Timezone. Only applies with a Schedule; empty uses your Sendy default timezone. One of `"Africa/Abidjan"`, `"Africa/Accra"`, `"Africa/Addis_Ababa"`, `"Africa/Algiers"`, `"Africa/Asmara"`, `"Africa/Bamako"`, `"Africa/Bangui"`, `"Africa/Banjul"`, `"Africa/Bissau"`, `"Africa/Blantyre"`, `"Africa/Brazzaville"`, `"Africa/Bujumbura"`, `"Africa/Cairo"`, `"Africa/Casablanca"`, `"Africa/Ceuta"`, `"Africa/Conakry"`, `"Africa/Dakar"`, `"Africa/Dar_es_Salaam"`, `"Africa/Djibouti"`, `"Africa/Douala"`, `"Africa/El_Aaiun"`, `"Africa/Freetown"`, `"Africa/Gaborone"`, `"Africa/Harare"`, `"Africa/Johannesburg"` and 393 more. |

### `delete_subscriber`

**Delete Subscriber.** Permanently removes a subscriber, identified by email, from a specific Sendy list. Use to purge a contact rather than just unsubscribing them. Requires the list and a valid email. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list` | string | yes |  | List. The list to delete them from. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The subscriber's email address. |

### `get_brands`

**Get Brands.** Retrieves all brands configured in the connected Sendy installation. Use to see which brands exist in the installation; the Brand ID itself is set on the connection. Takes no input and is read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

### `get_brand_lists`

**Get Lists.** Retrieves the email lists belonging to the brand configured in the connection, optionally including hidden lists. Use to discover available list IDs before subscribing, unsubscribing, or sending a campaign. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `includeHidden` | boolean | no | `false` | Include Hidden Lists. Also return lists hidden in Sendy. |

### `get_subscription_status`

**Get Subscription Status.** Looks up the subscription state (e.g. subscribed, unsubscribed, unconfirmed, bounced, complained) of a subscriber, identified by email, within a specific Sendy list. Use to check whether a contact is on a list before acting. Requires the list and a valid email; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list` | string | yes |  | List. The list to check the subscriber on. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The subscriber's email address. |

### `subscribe`

**Subscribe.** Adds a subscriber (by email, plus optional name, country, IP, referrer) to a single Sendy list. Use to opt a contact into one list; for several lists at once use Subscribe to Multiple Lists instead. Honors the list's double opt-in unless the silent flag forces single opt-in. Effectively an upsert on the email, so re-running with the same email is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list` | string | yes |  | List. The list to add the subscriber to. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The subscriber's email address. |
| `name` | string | no |  | Name. The subscriber's name. |
| `country` | string | no |  | Country. Two-letter country code. |
| `ipaddress` | string | no |  | IP Address. The subscriber's IP address at signup. |
| `referrer` | string | no |  | Signup Page. URL of the page they signed up on. |
| `gdpr` | boolean | no | `true` | GDPR Consent. Turn off unless the subscriber gave GDPR-compliant consent. |
| `silent` | boolean | no | `false` | Skip Double Opt-In. Add them right away, even if the list asks for confirmation. |

### `subscribe_multiple_lists`

**Subscribe to Multiple Lists.** Adds the same subscriber (by email, plus optional name, country, IP, referrer) to several Sendy lists in one call, iterating over each selected list. Use when a contact should join multiple lists at once; for a single list use Subscribe instead. Honors each list's double opt-in unless the silent flag forces single opt-in. Effectively an upsert on the email, so re-running with the same input is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lists` | array | yes |  | Lists. The lists to add the subscriber to. Values the product loads from the provider, such as ids; write an array of them. |
| `email` | string | yes |  | Email. The subscriber's email address. |
| `name` | string | no |  | Name. The subscriber's name. |
| `country` | string | no |  | Country. Two-letter country code. |
| `ipaddress` | string | no |  | IP Address. The subscriber's IP address at signup. |
| `referrer` | string | no |  | Signup Page. URL of the page they signed up on. |
| `gdpr` | boolean | no | `true` | GDPR Consent. Turn off unless the subscriber gave GDPR-compliant consent. |
| `silent` | boolean | no | `false` | Skip Double Opt-In. Add them right away, even if the list asks for confirmation. |

### `unsubscribe`

**Unsubscribe.** Marks a subscriber, identified by email, as unsubscribed from a single Sendy list. Use to opt a contact out of one list; use Delete Subscriber to remove them from the list instead; for several lists use Unsubscribe from Multiple Lists. Requires the list and a valid email. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list` | string | yes |  | List. The list to unsubscribe them from. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The subscriber's email address. |

### `unsubscribe_multiple`

**Unsubscribe from Multiple Lists.** Marks the same subscriber, identified by email, as unsubscribed across several Sendy lists in one call, iterating over each selected list. Use to opt a contact out of multiple lists at once; for a single list use Unsubscribe. Requires the lists and a valid email. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lists` | array | yes |  | Lists. The lists to unsubscribe them from. Values the product loads from the provider, such as ids; write an array of them. |
| `email` | string | yes |  | Email. The subscriber's email address. |
