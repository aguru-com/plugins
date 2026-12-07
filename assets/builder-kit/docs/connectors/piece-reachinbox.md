# ReachInbox

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-reachinbox'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. In ReachInbox, open **Settings** → **Integrations** → **API**.
> 2. Copy the key for this workspace.
>
> It looks like xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.

## Actions

### `addLeads`

**Add Lead to Campaign.** Adds a single lead (email plus name and optional custom variables) to a specific ReachInbox campaign. Use to enroll a new contact into an outreach sequence. Requires a campaign id; not idempotent since repeated calls append the lead again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. |
| `firstName` | string | yes |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `customVariables` | array | no | `[]` | Custom Variables. Extra fields to use as variables in your emails. Each item: { `key`, `value` }. |

### `addBlocklist`

**Add to Blocklist.** Adds email addresses, domains, and/or keywords to the ReachInbox blocklist so matching leads are excluded from outreach. Use to suppress contacts globally. At least one of emails, domains, or keywords must be provided; the call appends entries on each run. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emails` | array | no |  | Email Addresses. Addresses that should never be contacted. |
| `domains` | array | no |  | Domains. Every address at these domains is blocked. |
| `keywords` | array | no |  | Keywords. |

### `addEmail`

**Add Sending Account to Campaign.** Attaches a sending email address to a specific ReachInbox campaign so that account is used for outreach. Use to assign which connected mailbox a campaign sends from. Requires both a campaign id and the email address. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Account Email. An email account already connected in ReachInbox. |

### `enableWarmup`

**Enable Warmup.** Turns on inbox warmup for a connected ReachInbox email account, identified by its account id. Use to start gradually building sending reputation for a mailbox. Idempotent: re-running for an account already warming up leaves it enabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Email Account. Only accounts with warmup turned off are listed. A value the product loads from the provider, such as an id; write the value itself. |

### `getCampaignAnalytics`

**Get Campaign Analytics.** Retrieves performance analytics (sent, opens, clicks, replies, per-step breakdowns, and activity) for one ReachInbox campaign over a date range. Use to report on or evaluate a specific campaign. Requires a campaign id and start/end dates in YYYY-MM-DD format; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `startDate` | string | yes |  | Start Date. Format YYYY-MM-DD. |
| `endDate` | string | yes |  | End Date. Format YYYY-MM-DD. |

### `getSummary`

**Get Analytics Summary.** Retrieves account-wide outreach analytics (totals and rates for sent, opens, clicks, and replies) aggregated across all campaigns for a date range. Use for an overall performance summary rather than a single campaign. Requires start/end dates in YYYY-MM-DD format; read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | yes |  | Start Date. Format YYYY-MM-DD. |
| `endDate` | string | yes |  | End Date. Format YYYY-MM-DD. |

### `pauseCampaign`

**Pause Campaign.** Pauses a running ReachInbox campaign, identified by its campaign id, halting further sends. Use to temporarily stop outreach for a campaign. Idempotent: pausing an already-paused campaign leaves it paused. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |

### `pauseWarmup`

**Pause Warmup.** Turns off inbox warmup for a connected ReachInbox email account, identified by its account id. Use to stop reputation-building activity for a mailbox. Idempotent: re-running for an account already paused leaves it disabled. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Email Account. Only accounts that are warming up are listed. A value the product loads from the provider, such as an id; write the value itself. |

### `removeEmail`

**Remove Email Account.** Deletes a connected email account from ReachInbox, identified by its account id. Use to permanently disconnect a mailbox. Idempotent on the id: once removed, repeating the call leaves the account absent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Email Account. The connected account to remove. A value the product loads from the provider, such as an id; write the value itself. |

### `setSchedule`

**Set Campaign Schedule.** Sets the sending schedule for a ReachInbox campaign: active date range, daily start/end times, timezone, and which weekdays are enabled. Use to control when a campaign sends. Requires a campaign id; idempotent since it replaces the schedule with the supplied values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `scheduleName` | string | yes |  | Schedule Name. |
| `startDate` | ISO date-time string | yes |  | Start Date. First day the campaign can send. |
| `endDate` | ISO date-time string | yes |  | End Date. Last day the campaign can send. |
| `startTime` | string | yes |  | Start Time. 24-hour time, HH:mm. |
| `endTime` | string | yes |  | End Time. 24-hour time, HH:mm. |
| `timezone` | string | yes |  | Timezone. IANA time zone name. |
| `sunday` | boolean | yes | `false` | Sunday. |
| `monday` | boolean | yes | `false` | Monday. |
| `tuesday` | boolean | yes | `false` | Tuesday. |
| `wednesday` | boolean | yes | `false` | Wednesday. |
| `thursday` | boolean | yes | `false` | Thursday. |
| `friday` | boolean | yes | `false` | Friday. |
| `saturday` | boolean | yes | `false` | Saturday. |

### `startCampaign`

**Start Campaign.** Starts (launches or resumes) a ReachInbox campaign, identified by its campaign id, so it begins sending. Use to activate outreach for a campaign. Idempotent: starting an already-running campaign leaves it running. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |

### `updateLead`

**Update Lead.** Updates an existing lead in a ReachInbox campaign, overwriting its email, name, and custom-variable attributes. Use to modify a known contact's details. Requires both the campaign id and the lead id; idempotent since it sets the lead to the supplied values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Your campaigns, newest first. A value the product loads from the provider, such as an id; write the value itself. |
| `leadId` | string | yes |  | Lead. Leads of the selected campaign, listed by email. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The lead's email address after the update. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `customVariables` | array | no | `[]` | Custom Variables. Extra fields to use as variables in your emails. Each item: { `key`, `value` }. |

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
