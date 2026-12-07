# Lemlist

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-lemlist'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: Lemlist API Key

> To get your API key:
>
> 1. In lemlist, click your profile picture (bottom left) and open **Settings**.
> 2. Go to **Integrations**.
> 3. Click **Generate** next to API key and copy it. You won't see it again.

## Actions

### `markLeadFromOneCampaignAsInterested`

**Mark Lead From One Campaign as Interested.** Sets the "interested" status on a lead in one Lemlist campaign, identified by campaign and lead email. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to mark as interested. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `markLeadFromOneCampaignAsNotInterested`

**Mark Lead From One Campaign as Not Interested.** Sets the "not interested" status on a lead in one Lemlist campaign, identified by campaign and lead email. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to mark as not interested. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `markLeadFromAllCampaignAsInterested`

**Mark Lead From All Campaign as Interested.** Sets the "interested" status on a lead, identified by email, in every Lemlist campaign the lead belongs to. Returns the updated lead records (one per campaign). For a single campaign use the per-campaign variant. Idempotent: re-running leaves the lead interested. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Lead Email. The email of the lead to mark as interested. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `markLeadFromAllCampaignsAsNotInterested`

**Mark Lead From All Campaigns as Not Interested.** Sets the "not interested" status on a lead, identified by email, in every Lemlist campaign the lead belongs to. Returns the updated lead records. For a single campaign use the per-campaign variant. Idempotent: re-running leaves the lead not interested. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Lead Email. The email of the lead to mark as not interested. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `pauseLeadFromAllOrSpecificCampaigns`

**Pause Lead From All or Specific Campaigns.** Pauses outreach for a lead, identified by email, in one campaign or, with no campaign, in all campaigns. Reversible with Resume. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | no |  | Campaign. Select a campaign (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to pause. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `resumeLeadFromAllOrSpecificCampaigns`

**Resume Lead From All or Specific Campaigns.** Resumes outreach for a paused lead, identified by email, in one campaign or, with no campaign, in all campaigns. Resumed leads can receive real emails from running campaigns. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | no |  | Campaign. Select a campaign (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to resume. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `removeLeadFromUnsubscribeList`

**Remove Lead From Unsubscribe List.** Removes an email from the team-wide unsubscribe (do-not-contact) list so lemlist campaigns can email that person again. Only use when the person explicitly opted back in: contacting someone who unsubscribed can break anti-spam and privacy law. Fails with not found when the email is not on the list. Idempotent in effect: the email stays off the list. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Lead Email. The email of the lead to remove from the unsubscribe list. |

Output fields:

- `_id`: Unsubscribe ID
- `value`: Email or Domain
- `email`: Email (email)

### `removeLeadFromACampaign`

**Remove Lead from A Campaign.** Deletes a lead, identified by email, from one Lemlist campaign (its sequence progress is lost). A second run fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to remove. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `unsubscribeALead`

**Unsubscribe a Lead.** Unsubscribes a lead, identified by email, from one Lemlist campaign so it gets no more messages from it. Cannot be undone from this piece. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to unsubscribe. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `addLeadToACampaign`

**Add Lead To A Campaign.** Adds a lead (by email, with optional name, company, phone, LinkedIn and other details) to a Lemlist campaign, optionally running credit-spending enrichment. Not idempotent: each call creates a lead unless Deduplicate is on. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to add. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `picture` | string | no |  | Picture URL. |
| `phone` | string | no |  | Phone. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `companyName` | string | no |  | Company Name. |
| `companyDomain` | string | no |  | Company Domain. |
| `icebreaker` | string | no |  | Icebreaker. |
| `jobTitle` | string | no |  | Job Title. |
| `deduplicate` | boolean | no | `false` | Deduplicate. Refuse the lead if the contact is already in another campaign. |
| `linkedinEnrichment` | boolean | no | `false` | LinkedIn Enrichment. Run LinkedIn enrichment for this lead. Uses lemlist credits. |
| `findEmail` | boolean | no | `false` | Find Email. Try to find a verified email for this lead. Uses lemlist credits. |
| `verifyEmail` | boolean | no | `false` | Verify Email. Verify the lead’s email. Uses lemlist credits. |
| `findPhone` | boolean | no | `false` | Find Phone. Try to find a phone number for this lead. Uses lemlist credits. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status
- `campaignName`: Campaign Name
- `icebreaker`: Icebreaker
- `phone`: Phone
- `linkedinUrl`: LinkedIn URL (url)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `addCustomVariablesOnLead`

**Add Custom Variables on Lead.** Creates new custom variables on one lead (Lemlist lead ID lea_...) and sets their values. Names must be new: the call fails with a conflict if a name matches a default field (email, firstName, lastName, picture, phone, linkedinUrl, companyName, companyDomain, icebreaker) or an existing custom variable; use Update Lead Variables to change existing values. company-prefixed names write to the shared company record. Not idempotent: a second run with the same names fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. The unique identifier of the lead (e.g. lea_8xJSc7sV7ggpiVnXe). Available as the _id field returned by the Add Lead To A Campaign and Search Lead actions. |
| `customVariables` | object | yes |  | Custom Variables. New custom variables to create on the lead. Each key is the variable name and each value is its content. Names must not match an existing default or custom variable. |

Output fields:

- `ok`: OK (boolean)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `updateLeadFromCampaign`

**Update Lead From Campaign.** Updates the details of a lead already in a Lemlist campaign, identified by campaign and lead email. Only filled fields are sent. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign. Select a campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to update. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `picture` | string | no |  | Picture URL. |
| `phone` | string | no |  | Phone. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `companyName` | string | no |  | Company Name. |
| `companyDomain` | string | no |  | Company Domain. |
| `icebreaker` | string | no |  | Icebreaker. |
| `jobTitle` | string | no |  | Job Title. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status
- `campaignName`: Campaign Name
- `leadUrl`: Lead API URL (url)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `searchLead`

**Search Lead.** Looks up the leads for one email across Lemlist campaigns, optionally filtered to one campaign. Returns found=false when nothing matches. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | no |  | Campaign. Select a campaign (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Lead Email. The email of the lead to look up. |

Output fields:

- `found`: Found (boolean)
- `message`: Message
- `leads`: Leads
- `leads[]._id`: Lead ID
- `leads[].state`: State
- `leads[].status`: Status
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].contactId`: Contact ID
- `leads[].updatedAt`: Updated At (datetime)
- `leads[].source`: Source
- `leads[].variables`: Variables
- `leads[].campaign`: Campaign
- `leads[].campaign.id`: Campaign ID
- `leads[].campaign.name`: Campaign Name
- `leads[].campaign.status`: Campaign Status
- `leads[].sendingUser`: Sending User
- `leads[].sendingUser.email`: Sender Email

### `get_team`

**Get Team.** Returns the lemlist team linked to this connection: team ID, name and its users (userId, name, email, role). Use to find user IDs for tasks, sender filters or Send Inbox Email. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `_id`: Team ID
- `name`: Name
- `userIds`: User IDs
- `users`: Users
- `users[].userId`: User ID
- `users[].name`: Name
- `users[].email`: Email (email)
- `users[].role`: Role
- `createdAt`: Created At (datetime)

### `list_team_senders`

**List Team Senders.** Lists every lemlist team member (userId) with the campaigns they send from (campaign ID, name, status). Optional campaign state filter. Returns all senders in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `state` | string | no |  | Campaign State. Only include campaigns in this state. One of `"running"`, `"paused"`, `"draft"`, `"ended"`, `"archived"`, `"errors"`. |

Output fields:

- `items`: Senders
- `items[].userId`: User ID
- `items[].campaigns`: Campaigns
- `items[].campaigns[]._id`: Campaign ID
- `items[].campaigns[].name`: Name
- `items[].campaigns[].status`: Status
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `get_team_credits`

**Get Team Credits.** Returns how many lemlist credits the team has left (total plus subscription, paid, gifted and freemium breakdown). Check before credit-spending actions such as Enrich Lead. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `credits`: Credits Left (number)
- `details`: Details
- `details.remaining`: Remaining
- `details.remaining.total`: Total (number)
- `details.remaining.subscription`: Subscription (number)
- `details.remaining.paid`: Paid (number)
- `details.remaining.gifted`: Gifted (number)
- `details.remaining.freemium`: Freemium (number)

### `list_campaigns`

**List Campaigns.** Lists lemlist campaigns newest first with ID, name, status and errors. Optional status filter (running, draft, paused, ended, archived, errors). Paged: Limit 1-100 (default 100) and Offset; has_more=true means call again with Offset + Limit. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. One of `"running"`, `"draft"`, `"paused"`, `"ended"`, `"archived"`, `"errors"`. |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Campaigns
- `items[]._id`: Campaign ID
- `items[].name`: Name
- `items[].status`: Status
- `items[].createdAt`: Created At (datetime)
- `items[].createdBy`: Created By (User ID)
- `items[].timezone`: Timezone
- `items[].labels`: Labels
- `items[].hasError`: Has Error (boolean)
- `items[].errors`: Errors
- `items[].sequenceId`: Sequence ID
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `get_campaign`

**Get Campaign.** Returns one lemlist campaign by campaign ID (cam_...): name, status, creator and senders. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `_id`: Campaign ID
- `name`: Name
- `status`: Status
- `createdAt`: Created At (datetime)
- `createdBy`: Created By (User ID)
- `timezone`: Timezone
- `labels`: Labels
- `hasError`: Has Error (boolean)
- `errors`: Errors
- `sequenceId`: Sequence ID
- `senders`: Senders
- `senders[].id`: User ID
- `senders[].email`: Email (email)
- `senders[].sendUserMailboxId`: Mailbox ID
- `creator`: Creator
- `creator.userId`: Creator User ID
- `creator.userEmail`: Creator Email (email)

### `get_campaign_stats`

**Get Campaign Stats.** Returns counters for one campaign between Start Date and End Date (ISO 8601): leads launched/reached/opened/answered/interested, messages sent/bounced, opens, clicks, replies, meetings and per-step numbers. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `start_date` | string | yes |  | Start Date. ISO 8601 date, e.g. 2026-10-01. |
| `end_date` | string | yes |  | End Date. ISO 8601 date, e.g. 2026-10-31. |

Output fields:

- `nbLeads`: Leads (number)
- `nbLeadsLaunched`: Leads Launched (number)
- `nbLeadsReached`: Leads Reached (number)
- `nbLeadsOpened`: Leads Opened (number)
- `nbLeadsInteracted`: Leads Interacted (number)
- `nbLeadsAnswered`: Leads Answered (number)
- `nbLeadsInterested`: Leads Interested (number)
- `nbLeadsNotInterested`: Leads Not Interested (number)
- `nbLeadsUnsubscribed`: Leads Unsubscribed (number)
- `messagesSent`: Messages Sent (number)
- `messagesBounced`: Messages Bounced (number)
- `delivered`: Delivered (number)
- `opened`: Opened (number)
- `clicked`: Clicked (number)
- `replied`: Replied (number)
- `meetingBooked`: Meetings Booked (number)
- `nbLeadsInterrupted`: Leads Interrupted (number)
- `messagesNotSent`: Messages Not Sent (number)
- `invitationAccepted`: LinkedIn Invitations Accepted (number)
- `perChannel`: Per Channel
- `steps`: Steps
- `steps[].index`: Index (number)
- `steps[].taskType`: Step Type
- `steps[].sent`: Sent (number)
- `steps[].opened`: Opened (number)
- `steps[].clicked`: Clicked (number)
- `steps[].replied`: Replied (number)
- `steps[].bounced`: Bounced (number)

### `get_campaign_sequences`

**Get Campaign Sequences.** Returns every sequence of one campaign with its steps (step ID, index, type, delay in days, subject, message). Read-only; this piece does not edit sequences. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `sequences`: Sequences
- `sequences[]._id`: Sequence ID
- `sequences[].steps`: Steps
- `sequences[].steps[]._id`: Step ID
- `sequences[].steps[].index`: Index (number)
- `sequences[].steps[].type`: Type
- `sequences[].steps[].delay`: Delay (days) (number)
- `sequences[].steps[].subject`: Subject
- `sequences[].steps[].message`: Message (html)
- `count`: Sequences (number)

### `list_campaign_schedules`

**List Campaign Schedules.** Lists the sending schedules attached to one campaign (timezone, start/end time, weekdays, seconds between emails). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `items`: Schedules
- `items[]._id`: Schedule ID
- `items[].name`: Name
- `items[].timezone`: Timezone
- `items[].start`: Start Time
- `items[].end`: End Time
- `items[].weekdays`: Weekdays
- `items[].secondsToWait`: Seconds Between Emails (number)
- `count`: Schedules Returned (number)

### `list_schedules`

**List Schedules.** Lists the team sending schedules (name, timezone, hours, weekdays), newest first. Limit 1-100 (default 100) and Offset for paging. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Schedules
- `items[]._id`: Schedule ID
- `items[].name`: Name
- `items[].timezone`: Timezone
- `items[].start`: Start Time
- `items[].end`: End Time
- `items[].weekdays`: Weekdays
- `items[].secondsToWait`: Seconds Between Emails (number)
- `count`: Schedules Returned (number)

### `create_campaign`

**Create Campaign.** Creates a new draft lemlist campaign with an empty auto-generated sequence and default schedule. The campaign is never started by this action, so no email is sent. Returns the campaign ID (cam_...). Not idempotent: each run creates another campaign with the same name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `timezone` | string | no |  | Timezone. IANA timezone of the schedule, e.g. Europe/Paris. |

Output fields:

- `_id`: Campaign ID
- `name`: Name
- `state`: State
- `sequenceId`: Sequence ID
- `scheduleIds`: Schedule IDs
- `createdAt`: Created At (datetime)

### `update_campaign`

**Update Campaign.** Updates one campaign: name, stop-on-reply / meeting-booked / link-clicked rules and open/click/reply tracking switches. Each switch takes yes, no or unchanged; only the name and switches set to yes/no are sent, everything else keeps its current value. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `name` | string | no |  | Name. |
| `stopOnEmailReplied` | string | no |  | Stop on Email Replied. Stop the sequence for a lead who replies. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |
| `stopOnMeetingBooked` | string | no |  | Stop on Meeting Booked. Stop the sequence for a lead who books a meeting. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |
| `stopOnLinkClicked` | string | no |  | Stop on Link Clicked. Stop the sequence for a lead who clicks a link. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |
| `disableTrackOpen` | string | no |  | Disable Open Tracking. Turn off email open tracking. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |
| `disableTrackClick` | string | no |  | Disable Click Tracking. Turn off link click tracking. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |
| `disableTrackReply` | string | no |  | Disable Reply Tracking. Turn off reply tracking. Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |

Output fields:

- `name`: Name
- `stopOnEmailReplied`: Stop on Email Replied (boolean)
- `stopOnMeetingBooked`: Stop on Meeting Booked (boolean)
- `stopOnLinkClicked`: Stop on Link Clicked (boolean)
- `disableTrackOpen`: Open Tracking Disabled (boolean)
- `disableTrackClick`: Click Tracking Disabled (boolean)

### `start_campaign`

**Start Campaign.** Starts or resumes one campaign. Running campaigns send real emails, LinkedIn and other messages to their leads on schedule, which cannot be recalled. Only call when the user explicitly asked to launch or resume this campaign. Idempotent: starting a running campaign leaves it running. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `_id`: Campaign ID
- `state`: State

### `pause_campaign`

**Pause Campaign.** Pauses one running campaign so no more messages are sent; leads keep their place and Start Campaign resumes it. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `_id`: Campaign ID
- `state`: State

### `list_campaign_leads`

**List Campaign Leads.** Lists leads of one campaign (lead ID, contact ID, state), optionally only those in a state such as scanned, contacted, interested or notInterested. Returns at most Limit leads (1-500, default 100); Page with Offset (default 0); has_more=true means another page may exist, so call again with offset + limit. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `state` | string | no |  | State. Lead state filter, e.g. scanned, contacted, interested, notInterested. |
| `limit` | number | no |  | Limit. How many items to return (1-500). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Leads
- `items[]._id`: Lead ID
- `items[].contactId`: Contact ID
- `items[].state`: State
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `create_lead_in_campaign`

**Create Lead in Campaign.** Creates a new lead (email plus optional name, company, job title, LinkedIn, phone, icebreaker) in one campaign and returns its lead ID (lea_...). If the campaign is running, the lead enters the sequence and may be emailed. Uses no enrichment credits (see Enrich Lead). With Deduplicate on, it is refused when the contact is already in another campaign. Not idempotent: a second run fails or creates a duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `email` | string | yes |  | Lead Email. Email address of the lead. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `companyName` | string | no |  | Company Name. |
| `companyDomain` | string | no |  | Company Domain. |
| `jobTitle` | string | no |  | Job Title. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `phone` | string | no |  | Phone. |
| `icebreaker` | string | no |  | Icebreaker. |
| `deduplicate` | boolean | no |  | Deduplicate. Refuse the lead when the contact is already in another campaign. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status
- `campaignName`: Campaign Name
- `icebreaker`: Icebreaker
- `phone`: Phone
- `linkedinUrl`: LinkedIn URL (url)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `get_lead_by_email`

**Get Lead by Email.** Returns every lead with this email (one per campaign) with lead ID, state, variables and campaign; optional Campaign ID keeps only that campaign. found=false when there is none. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Lead Email. Email address of the lead. |
| `campaign_id` | string | no |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |

Output fields:

- `found`: Found (boolean)
- `message`: Message
- `leads`: Leads
- `leads[]._id`: Lead ID
- `leads[].state`: State
- `leads[].status`: Status
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].contactId`: Contact ID
- `leads[].updatedAt`: Updated At (datetime)
- `leads[].source`: Source
- `leads[].variables`: Variables
- `leads[].campaign`: Campaign
- `leads[].campaign.id`: Campaign ID
- `leads[].campaign.name`: Campaign Name
- `leads[].campaign.status`: Campaign Status
- `leads[].sendingUser`: Sending User
- `leads[].sendingUser.email`: Sender Email

### `update_campaign_lead`

**Update Campaign Lead.** Updates a lead in one campaign, found by lead ID (lea_...) or email. Only the fields you pass are changed; at least one is required. Changing company fields also changes the shared company record. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `companyName` | string | no |  | Company Name. |
| `companyDomain` | string | no |  | Company Domain. |
| `jobTitle` | string | no |  | Job Title. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `phone` | string | no |  | Phone. |
| `icebreaker` | string | no |  | Icebreaker. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status
- `campaignName`: Campaign Name
- `leadUrl`: Lead API URL (url)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `delete_lead_from_campaign`

**Delete Lead from Campaign.** Deletes a lead (lead ID or email) from one campaign; its progress in that campaign is lost and cannot be restored. The contact itself is kept. Returns alreadyRemoved=true when the lead was not in the campaign, so a retry is safe. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `deleted`: Deleted (boolean)
- `alreadyRemoved`: Was Already Removed (boolean)
- `lead`: Lead
- `lead._id`: Lead ID
- `lead.email`: Email (email)
- `lead.firstName`: First Name
- `lead.lastName`: Last Name
- `lead.companyName`: Company Name
- `lead.companyDomain`: Company Domain
- `lead.jobTitle`: Job Title
- `lead.campaignId`: Campaign ID
- `lead.contactId`: Contact ID
- `lead.isPaused`: Is Paused (boolean)
- `lead.emailStatus`: Email Status

### `unsubscribe_lead_from_campaign`

**Unsubscribe Lead from Campaign.** Unsubscribes a lead (lead ID or email) from one campaign: it gets no more messages from that campaign and this cannot be undone here. Other campaigns are not affected; use Add Unsubscribe to block an email everywhere. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `pause_lead_in_campaign`

**Pause Lead in Campaign.** Pauses a lead (lead ID or email) in one campaign so it gets no more messages there until resumed. Returns the paused leads. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `leads`: Leads Updated
- `leads[]._id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].firstName`: First Name
- `leads[].lastName`: Last Name
- `leads[].companyName`: Company Name
- `leads[].companyDomain`: Company Domain
- `leads[].jobTitle`: Job Title
- `leads[].campaignId`: Campaign ID
- `leads[].contactId`: Contact ID
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].emailStatus`: Email Status
- `count`: Leads Updated (number)

### `pause_lead_everywhere`

**Pause Lead in All Campaigns.** Pauses a lead (lead ID or email) in every campaign it belongs to. Returns the paused leads. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `leads`: Leads Updated
- `leads[]._id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].firstName`: First Name
- `leads[].lastName`: Last Name
- `leads[].companyName`: Company Name
- `leads[].companyDomain`: Company Domain
- `leads[].jobTitle`: Job Title
- `leads[].campaignId`: Campaign ID
- `leads[].contactId`: Contact ID
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].emailStatus`: Email Status
- `count`: Leads Updated (number)

### `resume_lead_in_campaign`

**Resume Lead in Campaign.** Resumes a paused lead (lead ID or email) in one campaign. If the campaign is running the lead can receive real messages right away. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `leads`: Leads Updated
- `leads[]._id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].firstName`: First Name
- `leads[].lastName`: Last Name
- `leads[].companyName`: Company Name
- `leads[].companyDomain`: Company Domain
- `leads[].jobTitle`: Job Title
- `leads[].campaignId`: Campaign ID
- `leads[].contactId`: Contact ID
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].emailStatus`: Email Status
- `count`: Leads Updated (number)

### `resume_lead_everywhere`

**Resume Lead in All Campaigns.** Resumes a paused lead (lead ID or email) in every campaign it belongs to; running campaigns can message it right away. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `leads`: Leads Updated
- `leads[]._id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].firstName`: First Name
- `leads[].lastName`: Last Name
- `leads[].companyName`: Company Name
- `leads[].companyDomain`: Company Domain
- `leads[].jobTitle`: Job Title
- `leads[].campaignId`: Campaign ID
- `leads[].contactId`: Contact ID
- `leads[].isPaused`: Is Paused (boolean)
- `leads[].emailStatus`: Email Status
- `count`: Leads Updated (number)

### `launch_lead`

**Launch Lead.** Launches one lead (lea_...) that is waiting for review, so its campaign starts sending it real messages. Fails if the campaign has step errors or no sender. Needs an emailPro plan or higher. Only call when the user asked to launch this lead. Idempotent: an already launched lead stays launched. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. lemlist lead ID (starts with lea_), as returned by Create Lead in Campaign or Get Lead by Email. |

Output fields:

- `ok`: OK (boolean)

### `mark_lead_interested_in_campaign`

**Mark Lead Interested in Campaign.** Marks a lead (lead ID or email) as interested in one campaign. Returns the updated lead. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `mark_lead_not_interested_in_campaign`

**Mark Lead Not Interested in Campaign.** Marks a lead (lead ID or email) as not interested in one campaign. Returns the updated lead. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead` | string | yes |  | Lead ID or Email. The lead ID (lea_...) or the lead email address. |

Output fields:

- `_id`: Lead ID
- `email`: Email (email)
- `firstName`: First Name
- `lastName`: Last Name
- `companyName`: Company Name
- `companyDomain`: Company Domain
- `jobTitle`: Job Title
- `campaignId`: Campaign ID
- `contactId`: Contact ID
- `isPaused`: Is Paused (boolean)
- `emailStatus`: Email Status

### `update_lead_variables`

**Update Lead Variables.** Sets new values for custom variables that already exist on a lead (lea_...). Pass name/value pairs; values are sent in the request body. Use Add Custom Variables on Lead to create new names. company-prefixed names change the shared company record. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. lemlist lead ID (starts with lea_), as returned by Create Lead in Campaign or Get Lead by Email. |
| `variables` | object | yes |  | Variables. Variable names and their new values. |

Output fields:

- `ok`: OK (boolean)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `erase_lead_variables`

**Erase Lead Variables.** Erases the values of the named custom variables on a lead (lea_...); the variable names stay. Erased values cannot be recovered. companyDomain cannot be erased. Idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. lemlist lead ID (starts with lea_), as returned by Create Lead in Campaign or Get Lead by Email. |
| `variable_names` | array | yes |  | Variable Names. Names of the variables whose values to erase. |

Output fields:

- `ok`: OK (boolean)
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `enrich_lead`

**Enrich Lead.** Starts an enrichment of one existing lead (lea_...): find email, verify email, LinkedIn enrichment and/or find phone. Spends lemlist credits for each option chosen (check Get Team Credits first) and only runs when the user asked for it. At least one option is required. Returns an enrichment ID; poll Get Enrichment Result for the data. Not idempotent: each run can spend credits again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. lemlist lead ID (starts with lea_), as returned by Create Lead in Campaign or Get Lead by Email. |
| `find_email` | boolean | no |  | Find Email. |
| `verify_email` | boolean | no |  | Verify Email. |
| `linkedin_enrichment` | boolean | no |  | LinkedIn Enrichment. |
| `find_phone` | boolean | no |  | Find Phone. |

Output fields:

- `id`: Enrichment ID

### `get_enrichment_result`

**Get Enrichment Result.** Returns the result of an enrichment started by Enrich Lead. done=false while lemlist is still working; try again later. When done, data holds the found email, phone or LinkedIn details. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `enrichment_id` | string | yes |  | Enrichment ID. |

Output fields:

- `enrichmentId`: Enrichment ID
- `done`: Done (boolean)
- `enrichmentStatus`: Status
- `input`: Input
- `data`: Data

### `list_activities`

**List Activities.** Lists lemlist activities (emails sent/opened/clicked/replied/bounced, LinkedIn steps, interest changes...), newest first. Filters: Type (exact activity type such as emailsReplied), Campaign ID, Lead ID, Min/Max Date (ISO 8601). Limit 1-100 (default 100) and Offset; has_more=true means call again with Offset + Limit. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. Exact activity type, e.g. emailsReplied. |
| `campaign_id` | string | no |  | Campaign ID. lemlist campaign ID (starts with cam_). Use List Campaigns to find it. |
| `lead_id` | string | no |  | Lead ID. |
| `min_date` | string | no |  | Min Date. ISO 8601 date-time. |
| `max_date` | string | no |  | Max Date. ISO 8601 date-time. |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Activities
- `items[]._id`: Activity ID
- `items[].type`: Event Type
- `items[].createdAt`: Created At (datetime)
- `items[].campaignId`: Campaign ID
- `items[].campaignName`: Campaign Name
- `items[].leadId`: Lead ID
- `items[].contactId`: Contact ID
- `items[].leadEmail`: Lead Email (email)
- `items[].leadFirstName`: Lead First Name
- `items[].leadLastName`: Lead Last Name
- `items[].leadCompanyName`: Lead Company Name
- `items[].email`: Contact Email (email)
- `items[].firstName`: Contact First Name
- `items[].lastName`: Contact Last Name
- `items[].sequenceId`: Sequence ID
- `items[].sequenceStep`: Sequence Step (number)
- `items[].stepId`: Step ID
- `items[].sendUserId`: Sender User ID
- `items[].sendUserEmail`: Sender Email (email)
- `items[].sendUserName`: Sender Name
- `items[].subject`: Email Subject
- `items[].teamId`: Team ID
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `list_unsubscribes`

**List Unsubscribes.** Lists the team-wide unsubscribe (do-not-contact) list: emails and domains with source and date. Limit 1-100 (default 100) and Offset; has_more=true means call again with Offset + Limit. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Unsubscribes
- `items[]._id`: Unsubscribe ID
- `items[].value`: Email or Domain
- `items[].source`: Source
- `items[].createdAt`: Created At (datetime)
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `get_unsubscribe`

**Check Unsubscribe.** Checks whether one email or domain is on the team unsubscribe (do-not-contact) list. Returns unsubscribed=true with the record, or unsubscribed=false. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `value` | string | yes |  | Email or Domain. An email address (jane@acme.com) or a whole domain (acme.com). |

Output fields:

- `unsubscribed`: Unsubscribed (boolean)
- `record`: Record
- `record._id`: Unsubscribe ID
- `record.value`: Email or Domain
- `record.source`: Source
- `record.createdAt`: Created At (datetime)

### `add_unsubscribe`

**Add Unsubscribe.** Adds an email or a whole domain to the team unsubscribe (do-not-contact) list, so no campaign contacts it any more. Use to honour an opt-out. Idempotent: adding an existing entry keeps it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `value` | string | yes |  | Email or Domain. An email address (jane@acme.com) or a whole domain (acme.com). |

Output fields:

- `_id`: Unsubscribe ID
- `value`: Email or Domain
- `email`: Email (email)

### `resubscribe_email`

**Remove from Unsubscribe List.** Deletes an email or domain from the unsubscribe (do-not-contact) list so campaigns can contact it again. Only call when the person explicitly opted back in: emailing someone who unsubscribed can break anti-spam and privacy law. Returns removed=false when the entry was not on the list, so a retry is safe. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `value` | string | yes |  | Email or Domain. An email address (jane@acme.com) or a whole domain (acme.com). |

Output fields:

- `removed`: Removed (boolean)
- `record`: Record
- `record._id`: Unsubscribe ID
- `record.value`: Email or Domain
- `record.email`: Email (email)

### `upsert_contact`

**Create or Update Contact.** Creates a lemlist CRM contact, or updates the existing one matched by email or LinkedIn URL (one of them is required). Does not add the contact to any campaign. Returns the contact ID and whether it was created or updated. Idempotent: the same input updates the same contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `jobTitle` | string | no |  | Job Title. |
| `phone` | string | no |  | Phone. |
| `companyDomain` | string | no |  | Company Domain. |
| `location` | string | no |  | Location. |
| `update_strategy` | string | no |  | Update Strategy. For an existing record: overwriteIgnoreEmpty (default) replaces stored values with the ones sent, fillEmptyOnly only fills empty fields, overwrite also clears fields sent empty. One of `"overwriteIgnoreEmpty"`, `"fillEmptyOnly"`, `"overwrite"`. |

Output fields:

- `success`: Success (boolean)
- `data`: Record
- `data._id`: ID
- `data.created`: Created (boolean)
- `data.updated`: Updated (boolean)
- `data.fields`: Fields
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `get_contact`

**Get Contact.** Returns one lemlist CRM contact by contact ID or email: fields, campaigns it is in (with lead IDs and states), owner and unsubscribed flag. found=false when no contact matches. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact` | string | yes |  | Contact ID or Email. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact._id`: Contact ID
- `contact.email`: Email (email)
- `contact.fullName`: Full Name
- `contact.fields`: Fields
- `contact.campaigns`: Campaigns
- `contact.campaigns[].campaignId`: Campaign ID
- `contact.campaigns[].campaignState`: Campaign State
- `contact.campaigns[].leadId`: Lead ID
- `contact.campaigns[].leadState`: Lead State
- `contact.ownerId`: Owner User ID
- `contact.unsubscribed`: Unsubscribed (boolean)
- `contact.createdAt`: Created At (datetime)
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.campaignCount`: Campaign Count (number)

### `list_contacts`

**List Contacts.** Lists lemlist CRM contacts, optionally searched by name text (2+ characters) or filtered by company ID (cpn_...) or contact list ID (clt_...). Limit 1-500 (default 100) and Offset; has_more=true means call again with Offset + Limit. Use Get Contact to look up one email. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `company_id` | string | no |  | Company ID. |
| `list_id` | string | no |  | Contact List ID. |
| `limit` | number | no |  | Limit. How many items to return (1-500). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Contacts
- `items[]._id`: Contact ID
- `items[].email`: Email (email)
- `items[].fullName`: Full Name
- `items[].fields`: Fields
- `items[].campaigns`: Campaigns
- `items[].campaigns[].campaignId`: Campaign ID
- `items[].campaigns[].campaignState`: Campaign State
- `items[].campaigns[].leadId`: Lead ID
- `items[].campaigns[].leadState`: Lead State
- `items[].ownerId`: Owner User ID
- `items[].unsubscribed`: Unsubscribed (boolean)
- `items[].createdAt`: Created At (datetime)
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].campaignCount`: Campaign Count (number)
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `create_contact_note`

**Create Contact Note.** Writes a note on one lemlist contact (contact ID or email); it is also pushed to the connected CRM. Not idempotent: each run adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact` | string | yes |  | Contact ID or Email. |
| `note` | string | yes |  | Note. |

Output fields:

- `_id`: Note ID
- `note`: Note
- `contactId`: Contact ID
- `companyId`: Company ID
- `userId`: Author User ID
- `createdAt`: Created At (datetime)

### `list_contact_notes`

**List Contact Notes.** Lists notes on one lemlist contact (contact ID or email), newest first. Page starts at 1, Limit 1-100 (default 100); has_more=true means ask for the next Page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact` | string | yes |  | Contact ID or Email. |
| `page` | number | no |  | Page. Page number, starting at 1. |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |

Output fields:

- `items`: Notes
- `items[]._id`: Note ID
- `items[].note`: Note
- `items[].contactId`: Contact ID
- `items[].companyId`: Company ID
- `items[].userId`: Author User ID
- `items[].createdAt`: Created At (datetime)
- `total`: Total Notes (number)
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `upsert_company`

**Create or Update Company.** Creates a lemlist CRM company, or updates the existing one matched by domain or LinkedIn URL (one of them is required). Returns the company ID and whether it was created or updated. Idempotent: the same input updates the same company. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. |
| `linkedinUrl` | string | no |  | LinkedIn URL. |
| `name` | string | no |  | Name. |
| `industry` | string | no |  | Industry. |
| `location` | string | no |  | Location. |
| `size` | string | no |  | Size. |
| `description` | string | no |  | Description. |
| `update_strategy` | string | no |  | Update Strategy. For an existing record: overwriteIgnoreEmpty (default) replaces stored values with the ones sent, fillEmptyOnly only fills empty fields, overwrite also clears fields sent empty. One of `"overwriteIgnoreEmpty"`, `"fillEmptyOnly"`, `"overwrite"`. |

Output fields:

- `success`: Success (boolean)
- `data`: Record
- `data._id`: ID
- `data.created`: Created (boolean)
- `data.updated`: Updated (boolean)
- `data.fields`: Fields
- `warnings`: Warnings
- `warnings[].code`: Code
- `warnings[].message`: Message

### `get_company`

**Get Company.** Returns one lemlist CRM company by company ID (cpn_...): domain, LinkedIn URL, fields and owner. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_id` | string | yes |  | Company ID. |

Output fields:

- `_id`: Company ID
- `domain`: Domain
- `linkedinUrl`: LinkedIn URL (url)
- `fields`: Fields
- `ownerId`: Owner User ID
- `source`: Source
- `createdAt`: Created At (datetime)

### `list_companies`

**List Companies.** Lists lemlist CRM companies, optionally searched by name or fetched by comma-separated IDs/domains. Limit 1-500 (default 100) and Offset; has_more=true means call again with Offset + Limit. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search by Name. |
| `ids_or_domains` | string | no |  | IDs or Domains. Comma-separated company IDs or domains (max 100). |
| `limit` | number | no |  | Limit. How many items to return (1-500). Default 100. |
| `offset` | number | no |  | Offset. How many items to skip, for paging. Default 0. |

Output fields:

- `items`: Companies
- `items[]._id`: Company ID
- `items[].domain`: Domain
- `items[].linkedinUrl`: LinkedIn URL (url)
- `items[].fields`: Fields
- `items[].ownerId`: Owner User ID
- `items[].source`: Source
- `items[].createdAt`: Created At (datetime)
- `count`: Items Returned (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)

### `create_company_note`

**Create Company Note.** Writes a note on one lemlist company (cpn_...). Not idempotent: each run adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_id` | string | yes |  | Company ID. |
| `note` | string | yes |  | Note. |

Output fields:

- `_id`: Note ID
- `note`: Note
- `contactId`: Contact ID
- `companyId`: Company ID
- `userId`: Author User ID
- `createdAt`: Created At (datetime)

### `list_company_notes`

**List Company Notes.** Lists notes on one lemlist company (cpn_...), newest first. Page starts at 1, Limit 1-100 (default 100); has_more=true means ask for the next Page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `company_id` | string | yes |  | Company ID. |
| `page` | number | no |  | Page. Page number, starting at 1. |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 100. |

Output fields:

- `items`: Notes
- `items[]._id`: Note ID
- `items[].note`: Note
- `items[].contactId`: Contact ID
- `items[].companyId`: Company ID
- `items[].userId`: Author User ID
- `items[].createdAt`: Created At (datetime)
- `total`: Total Notes (number)
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `get_contact_messages`

**Get Contact Messages.** Returns the messages exchanged with one contact (contact ID ctc_...) in the lemlist inbox: emails, LinkedIn and other messages with type, date, subject and body. Limit 1-100 (default 50) and Skip for paging; has_more=true means call again with Skip + Limit. Does not mark the conversation as read. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. |
| `limit` | number | no |  | Limit. How many items to return (1-100). Default 50. |
| `skip` | number | no |  | Skip. Messages to skip. Default 0. |

Output fields:

- `items`: Messages
- `items[]._id`: Activity ID
- `items[].type`: Type
- `items[].createdAt`: Created At (datetime)
- `items[].subject`: Subject
- `items[].message`: Message (html)
- `count`: Items Returned (number)
- `total`: Total Messages (number)
- `has_more`: Has More (boolean)

### `send_inbox_email`

**Send Inbox Email.** Sends a real email right away from a connected lemlist mailbox to a contact or lead, or replies in an existing thread with Reply To Activity ID (reuses its subject and CC). The email cannot be recalled. Only send when the user approved the recipient and the text. Sender user ID, sender email and mailbox ID come from Get Campaign (senders) or Get Team. Not idempotent: each run sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `send_user_id` | string | yes |  | Sender User ID. usr_... of the sender. |
| `send_user_email` | string | yes |  | Sender Email. |
| `send_user_mailbox_id` | string | yes |  | Sender Mailbox ID. usm_... mailbox ID. |
| `contact_id` | string | no |  | Contact ID. Recipient contact (ctc_...). Give this or Lead ID. |
| `lead_id` | string | no |  | Lead ID. Recipient lead (lea_...). Give this or Contact ID. |
| `subject` | string | no |  | Subject. Required unless replying in a thread. |
| `message` | string | yes |  | Message. Email body (HTML allowed). |
| `cc` | array | no |  | CC. |
| `reply_to_activity_id` | string | no |  | Reply To Activity ID. |

Output fields:

- `ok`: Sent (boolean)
- `contactId`: Contact ID

### `list_labels`

**List Inbox Labels.** Lists every lemlist inbox label of the team (ID, name, color). Returns all labels in one call. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Labels
- `items[]._id`: Label ID
- `items[].name`: Name
- `items[].color`: Color
- `items[].createdAt`: Created At (datetime)
- `count`: Labels Returned (number)

### `create_label`

**Create Inbox Label.** Creates a new inbox label for the team. Fails with a conflict when a label with this name exists (check List Inbox Labels first). Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Label Name. |

Output fields:

- `_id`: Label ID
- `name`: Name
- `color`: Color
- `createdAt`: Created At (datetime)

### `create_task`

**Create Task.** Creates a lemlist task (manual, email, phone, linkedin or whatsapp) assigned to a team member (usr_...) about a contact (ctc_), company (cpn_, manual only) or lead (lea_), with a due date. Nothing is sent: the task waits for a person. Not idempotent: each run creates another task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `record_id` | string | yes |  | Record ID. Contact (ctc_), company (cpn_) or lead (lea_) ID. |
| `type` | string | yes |  | Type. One of `"manual"`, `"email"`, `"phone"`, `"linkedin"`, `"whatsapp"`. |
| `assigned_to` | string | yes |  | Assigned To (User ID). |
| `due_date` | string | yes |  | Due Date. ISO 8601 date-time. |
| `title` | string | no |  | Title. |
| `message` | string | no |  | Instructions. |
| `priority` | string | no |  | Priority. One of `""`, `"0"`, `"1"`, `"2"`. |

Output fields:

- `_id`: Task ID
- `type`: Type
- `title`: Title
- `content`: Message
- `priority`: Priority (number)
- `dueDate`: Due Date (datetime)
- `userId`: Assigned User ID
- `leadId`: Lead ID
- `contactId`: Contact ID
- `campaignId`: Campaign ID
- `leadFirstName`: Lead First Name
- `leadLastName`: Lead Last Name
- `ownerName`: Assignee Name
- `manual`: Manual Task (boolean)

### `list_tasks`

**List Pending Tasks.** Lists pending (not done) lemlist tasks of the team with type, title, due date, assignee and linked lead/contact/campaign. Paged by Page (starts at 0); an empty page means there are no more. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page` | number | no |  | Page. Page number, starting at 0. |

Output fields:

- `items`: Tasks
- `items[]._id`: Task ID
- `items[].type`: Type
- `items[].title`: Title
- `items[].content`: Message
- `items[].priority`: Priority (number)
- `items[].dueDate`: Due Date (datetime)
- `items[].userId`: Assigned User ID
- `items[].leadId`: Lead ID
- `items[].contactId`: Contact ID
- `items[].campaignId`: Campaign ID
- `items[].leadFirstName`: Lead First Name
- `items[].leadLastName`: Lead Last Name
- `items[].ownerName`: Assignee Name
- `items[].manual`: Manual Task (boolean)
- `count`: Items Returned (number)
- `page`: Page (number)

### `update_task`

**Update Task.** Updates one lemlist task (opp_...): assignee, due date, title, instructions, priority or done status (yes/no; unchanged or empty keeps it). Only fields you pass change; at least one is required. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. |
| `assigned_to` | string | no |  | Assigned To (User ID). |
| `due_date` | string | no |  | Due Date. ISO 8601 date-time. |
| `title` | string | no |  | Title. |
| `message` | string | no |  | Instructions. |
| `priority` | string | no |  | Priority. Leave empty to keep the current priority. One of `"0"`, `"1"`, `"2"`. |
| `done` | string | no |  | Done. Mark the task done (yes) or not done (no). Leave empty to keep the current setting. One of `"yes"`, `"no"`, `"unchanged"`. |

Output fields:

- `_id`: Task ID
- `type`: Type
- `title`: Title
- `content`: Message
- `priority`: Priority (number)
- `dueDate`: Due Date (datetime)
- `userId`: Assigned User ID
- `leadId`: Lead ID
- `contactId`: Contact ID
- `campaignId`: Campaign ID
- `leadFirstName`: Lead First Name
- `leadLastName`: Lead Last Name
- `ownerName`: Assignee Name
- `manual`: Manual Task (boolean)

### `ignore_tasks`

**Ignore Tasks.** Marks one or more lemlist tasks (opp_...) as ignored so they leave the pending list without being done. Idempotent: ignoring an ignored task changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_ids` | array | yes |  | Task IDs. |

Output fields:

- `ignored`: Ignored Task IDs
- `count`: Tasks Ignored (number)
- `response`: lemlist Response

### `list_webhooks`

**List Webhooks.** Lists every webhook registered on the lemlist team (target URL, event type, campaign, disabled flag). A team can hold 200 webhooks, disabled ones included; use this to diagnose a full quota. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Webhooks
- `items[]._id`: Webhook ID
- `items[].targetUrl`: Target URL (url)
- `items[].type`: Event Type
- `items[].campaignId`: Campaign ID
- `items[].createdAt`: Created At (datetime)
- `items[].disabled`: Disabled (boolean)
- `items[].disabledReason`: Disabled Reason
- `count`: Webhooks (max 200 per team) (number)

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
