# Hunter

Find, verify and manage professional email addresses at scale. Automate email discovery, validation, lead tracking, and campaign outreach with Hunter.io.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-hunter'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Copy your API key from the [Hunter API page](https://hunter.io/api-keys) (Dashboard > API).

## Actions

### `add-recipients`

**Add Recipients.** Adds up to 50 emails and/or 50 existing leads as recipients of a Hunter campaign (sequence) picked from a dropdown. Hunter skips recipients already in the campaign and reports them in skipped_recipients, so a repeat call adds nothing new. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign. A value the product loads from the provider, such as an id; write the value itself. |
| `emails` | array | no | `[]` | Emails. Email addresses to add as recipients (max 50). At least one email or lead is required. |
| `lead_ids` | array | no |  | Leads. Leads to add as recipients (max 50). Shows your 1000 newest leads. Values the product loads from the provider, such as ids; write an array of them. |

Output fields:

- `recipients_added`: Recipients Added (number)
- `skipped_recipients`: Skipped Recipients
- `skipped_recipients[].email`: Email (email)
- `skipped_recipients[].reason`: Reason

### `count-emails`

**Count Emails.** Returns how many email addresses Hunter knows for a domain or company (total, personal, generic, and counts by department and seniority), optionally only personal or generic ones. Use to gauge coverage before Domain Search. Give a domain or a company name (domain wins when both are set). Free: uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Company domain, e.g. "stripe.com". At least one of domain or company is required; domain wins when both are set. |
| `company` | string | no |  | Company. Company name, e.g. "Stripe". Used only when no domain is given. |
| `type` | string | no |  | Type. Only "personal" or "generic" email addresses. Leave empty for both. One of `"personal"`, `"generic"`. |

Output fields:

- `total`: Total (number)
- `personal_emails`: Personal Emails (number)
- `generic_emails`: Generic Emails (number)
- `department`: By Department (an object whose keys vary)
- `seniority`: By Seniority (an object whose keys vary)

### `create-lead`

**Create Lead.** Creates a lead in Hunter with contact and company details, optional leads lists (numeric IDs in leads_list_ids, from List Leads Lists) and custom attributes. If a lead with the same email already exists, Hunter returns that lead instead of creating a duplicate. Use Upsert Lead to also update an existing one. Uses no credits. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address of the lead. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `position` | string | no |  | Position. |
| `company` | string | no |  | Company. Name of the company the lead works at. |
| `company_industry` | string | no |  | Company Industry. Sector of the company (e.g. Finance, Technology, Education). |
| `company_size` | string | no |  | Company Size. Size of the company (e.g. 1-10, 201-500 employees). |
| `confidence_score` | number | no |  | Confidence Score. Probability the email is correct (0-100). |
| `website` | string | no |  | Website. Domain name of the company. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code, e.g. US. |
| `linkedin_url` | string | no |  | LinkedIn URL. |
| `phone_number` | string | no |  | Phone Number. |
| `twitter` | string | no |  | Twitter Handle. |
| `notes` | string | no |  | Notes. Personal notes about the lead. |
| `source` | string | no |  | Source. Where the lead was found. |
| `leads_list_id` | string | no |  | Leads List. Leads list to use. Leave empty for the default (most recent list). A value the product loads from the provider, such as an id; write the value itself. |
| `leads_list_ids` | array | no | `[]` | Leads List IDs. Numeric leads list IDs to add the lead to (from List Leads Lists). Leave empty for the default list. |
| `custom_attributes` | JSON | no |  | Custom Attributes. JSON object of custom attribute slug to value, e.g. { "customer_id": "cus-1234abcd" }. |

Output fields:

- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `delete-lead`

**Delete Lead.** Permanently deletes one lead picked from a dropdown. Fails with a clear message when the lead no longer exists (a second run on the same lead fails). Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead to Delete. Lead to delete (your 1000 newest leads are listed). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `deleted`: Deleted (boolean)
- `lead_id`: Lead ID

### `find-email`

**Find Email.** Finds the most likely professional email for a person at a company, with a confidence score, sources and verification status. Needs a domain, a company name or a LinkedIn handle, plus first and last name or a full name (not needed with a LinkedIn handle). Costs 1 Hunter credit when an email is found (none when not found; repeats of the same email in a billing month are free). Read-only on Hunter data. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Company domain, e.g. "stripe.com". At least one of domain or company is required; domain wins when both are set. |
| `company` | string | no |  | Company. Company name, e.g. "Stripe". Used only when no domain is given. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `full_name` | string | no |  | Full Name. The person's full name (if you can't supply both first and last name). |
| `linkedin_handle` | string | no |  | LinkedIn Handle. Handle from the LinkedIn profile URL. Replaces domain and name. |
| `max_duration` | number | no |  | Max Duration (seconds). How long Hunter should spend refining results (3-20, default 10). |

Output fields:

- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `score`: Confidence Score (number)
- `domain`: Domain
- `accept_all`: Accept All (boolean)
- `position`: Position
- `twitter`: Twitter Handle
- `linkedin_url`: LinkedIn URL (url)
- `phone_number`: Phone Number
- `company`: Company
- `sources`: Sources
- `sources[].domain`: Domain
- `sources[].uri`: Page URL (url)
- `sources[].extracted_on`: Extracted On (date)
- `sources[].last_seen_on`: Last Seen On (date)
- `sources[].still_on_page`: Still On Page (boolean)
- `verification`: Verification
- `verification.date`: Verified At (date)
- `verification.status`: Status

### `get-lead`

**Get Lead.** Gets the full record of one lead picked from a dropdown (contact, company, verification, list). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead. Lead from your Hunter account (your 1000 newest leads are listed). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `search-leads`

**Search Leads.** Lists leads in Hunter, newest first, optionally filtered by email, name, company, list, sync/sending/verification status (several values allowed), activity dates, custom attributes or a free-text query, with limit (1-1000, default 20) and offset paging. count is the number of leads matching the filters (all pages); total is the number of leads in the whole account. Uses no credits. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leads_list_id` | string | no |  | Leads List. Leads list to use. Leave empty for the default (most recent list). A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. Filter by email (use "*" for any, "~" for empty, or substring). |
| `first_name` | string | no |  | First Name. Filter by first name. |
| `last_name` | string | no |  | Last Name. Filter by last name. |
| `position` | string | no |  | Position. Filter by position. |
| `company` | string | no |  | Company. Filter by company. |
| `industry` | string | no |  | Industry. Filter by industry. |
| `website` | string | no |  | Website. Filter by website. |
| `country_code` | string | no |  | Country Code. Filter by ISO 3166‑1 alpha‑2 country code. |
| `company_size` | string | no |  | Company Size. Filter by company size. |
| `source` | string | no |  | Source. Filter by source. |
| `twitter` | string | no |  | Twitter Handle. Filter by Twitter handle. |
| `linkedin_url` | string | no |  | LinkedIn URL. Filter by LinkedIn URL. |
| `phone_number` | string | no |  | Phone Number. Filter by phone number. |
| `sync_status` | string | no |  | Sync Status. Filter by synchronization status. One of `"pending"`, `"error"`, `"success"`. |
| `sending_status` | array | no | `[]` | Sending Status(es). Filter by sending status(es): clicked, opened, sent, pending, error, bounced, unsubscribed, replied, or "~" (unset). |
| `verification_status` | array | no | `[]` | Verification Status(es). Filter by verification status(es): accept_all, disposable, invalid, unknown, valid, webmail, or "pending". |
| `last_activity_at` | string | no |  | Last Activity Date. Use "*" for any value or "~" for unset. |
| `last_contacted_at` | string | no |  | Last Contacted Date. Use "*" for any value or "~" for unset. |
| `custom_attributes` | JSON | no |  | Custom Attributes Filter. JSON object of slug→filterValue (use "*", "~", or substrings). |
| `query` | string | no |  | Query. Search first_name, last_name or email containing this substring. |
| `limit` | number | no |  | Limit. Max leads to return (1-1000). Defaults to 20. |
| `offset` | number | no |  | Offset. Number of leads to skip (0-100000). Defaults to 0. |

Output fields:

- `leads`: Leads
- `leads[].id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].first_name`: First Name
- `leads[].last_name`: Last Name
- `leads[].position`: Position
- `leads[].company`: Company
- `leads[].company_industry`: Company Industry
- `leads[].company_size`: Company Size
- `leads[].confidence_score`: Confidence Score (number)
- `leads[].website`: Website
- `leads[].country_code`: Country Code
- `leads[].source`: Source
- `leads[].linkedin_url`: LinkedIn URL (url)
- `leads[].phone_number`: Phone Number
- `leads[].twitter`: Twitter Handle
- `leads[].sync_status`: Sync Status
- `leads[].notes`: Notes
- `leads[].sending_status`: Sending Status
- `leads[].last_activity_at`: Last Activity At (datetime)
- `leads[].last_contacted_at`: Last Contacted At (datetime)
- `leads[].verification`: Verification
- `leads[].verification.date`: Verified At (datetime)
- `leads[].verification.status`: Verification Status
- `leads[].leads_list`: Leads List
- `leads[].leads_list.id`: List ID
- `leads[].leads_list.name`: List Name
- `leads[].leads_list.leads_count`: Leads Count (number)
- `leads[].department`: Department
- `leads[].created_by`: Created By (User ID)
- `leads[].created_at`: Created At (datetime)
- `count`: Matching Leads (number)
- `total`: Leads In Account (number)
- `limit`: Limit (number)
- `offset`: Offset (number)

### `update-lead`

**Update Lead.** Updates the fields you set on one lead picked from a dropdown, blanks the fields listed in Clear Fields, leaves the rest unchanged, and returns the updated lead. Re-sending the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead. Lead from your Hunter account (your 1000 newest leads are listed). A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. New email address for the lead. Leave empty to keep it. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `position` | string | no |  | Position. |
| `company` | string | no |  | Company. Name of the company the lead works at. |
| `company_industry` | string | no |  | Company Industry. Sector of the company (e.g. Finance, Technology, Education). |
| `company_size` | string | no |  | Company Size. Size of the company (e.g. 1-10, 201-500 employees). |
| `confidence_score` | number | no |  | Confidence Score. Probability the email is correct (0-100). |
| `website` | string | no |  | Website. Domain name of the company. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code, e.g. US. |
| `linkedin_url` | string | no |  | LinkedIn URL. |
| `phone_number` | string | no |  | Phone Number. |
| `twitter` | string | no |  | Twitter Handle. |
| `notes` | string | no |  | Notes. Personal notes about the lead. |
| `source` | string | no |  | Source. Where the lead was found. |
| `leads_list_id` | string | no |  | Leads List. Leads list to use. Leave empty for the default (most recent list). A value the product loads from the provider, such as an id; write the value itself. |
| `leads_list_ids` | array | no | `[]` | Leads List IDs. Numeric leads list IDs to add the lead to (from List Leads Lists). Leave empty to keep the current lists. |
| `custom_attributes` | JSON | no |  | Custom Attributes. JSON object of custom attribute slug to value, e.g. { "customer_id": "cus-1234abcd" }. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank on the lead. A field cannot be both set and cleared. One of `"first_name"`, `"last_name"`, `"position"`, `"company"`, `"company_industry"`, `"company_size"`, `"website"`, `"country_code"`, `"linkedin_url"`, `"phone_number"`, `"twitter"`, `"notes"`, `"source"`, `"confidence_score"`. |

Output fields:

- `success`: Success (boolean)
- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `verify-email`

**Verify Email.** Verifies one email address: status (valid, invalid, accept_all, webmail, disposable, unknown), score and checks (format, MX, SMTP, disposable, webmail, accept-all). Waits up to 60 seconds while Hunter is still checking, then fails asking to retry. Costs 0.5 Hunter credit (unknown results and repeats of the same email in a billing month are free). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address to verify. |

Output fields:

- `status`: Status
- `result`: Result (deprecated)
- `score`: Score (number)
- `email`: Email (email)
- `regexp`: Valid Format (boolean)
- `gibberish`: Gibberish (boolean)
- `disposable`: Disposable (boolean)
- `webmail`: Webmail (boolean)
- `mx_records`: MX Records (boolean)
- `smtp_server`: SMTP Server (boolean)
- `smtp_check`: SMTP Check (boolean)
- `accept_all`: Accept All (boolean)
- `block`: Blocked (boolean)
- `sources`: Sources
- `sources[].domain`: Domain
- `sources[].uri`: Page URL (url)
- `sources[].extracted_on`: Extracted On (date)
- `sources[].last_seen_on`: Last Seen On (date)
- `sources[].still_on_page`: Still On Page (boolean)

### `domain_search`

**Domain Search.** Returns the email addresses Hunter knows at a domain or company (with names, positions, departments, confidence and sources), plus the email pattern and organization. Filter by type, seniority, department or required field. results is the total known, emails holds this page. Costs 1 Hunter credit per call that returns 1-10 emails. On the Free plan limit + offset must stay at 10 or below. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | no |  | Domain. Company domain, e.g. "stripe.com". At least one of domain or company is required; domain wins when both are set. |
| `company` | string | no |  | Company. Company name, e.g. "Stripe". Used only when no domain is given. |
| `type` | string | no |  | Type. Only "personal" or "generic" email addresses. Leave empty for both. One of `"personal"`, `"generic"`. |
| `seniority` | array | no |  | Seniority. One of `"junior"`, `"senior"`, `"executive"`. |
| `department` | array | no |  | Department. One of `"executive"`, `"it"`, `"finance"`, `"management"`, `"sales"`, `"legal"`, `"support"`, `"hr"`, `"marketing"`, `"communication"`, `"education"`, `"design"`, `"health"`, `"operations"`. |
| `required_field` | array | no |  | Required Fields. Only return emails that have these fields. One of `"full_name"`, `"position"`, `"phone_number"`. |
| `limit` | number | no |  | Limit. Emails to return (1-100, default 10; Free plan max 10 total). |
| `offset` | number | no |  | Offset. Emails to skip (default 0). |

Output fields:

- `domain`: Domain
- `organization`: Organization
- `pattern`: Email Pattern
- `disposable`: Disposable (boolean)
- `webmail`: Webmail (boolean)
- `accept_all`: Accept All (boolean)
- `linked_domains`: Linked Domains
- `emails`: Emails
- `emails[].value`: Email (email)
- `emails[].type`: Type
- `emails[].source_type`: Source Type
- `emails[].provenance`: Provenance
- `emails[].confidence`: Confidence (number)
- `emails[].first_name`: First Name
- `emails[].last_name`: Last Name
- `emails[].position`: Position
- `emails[].position_raw`: Position (Raw)
- `emails[].seniority`: Seniority
- `emails[].department`: Department
- `emails[].decision_maker`: Decision Maker (boolean)
- `emails[].linkedin`: LinkedIn (url)
- `emails[].twitter`: Twitter
- `emails[].phone_number`: Phone Number
- `emails[].verification`: Verification
- `emails[].verification.date`: Verified At (date)
- `emails[].verification.status`: Status
- `emails[].sources`: Sources
- `emails[].sources[].domain`: Domain
- `emails[].sources[].uri`: Page URL (url)
- `emails[].sources[].extracted_on`: Extracted On (date)
- `emails[].sources[].last_seen_on`: Last Seen On (date)
- `emails[].sources[].still_on_page`: Still On Page (boolean)
- `results`: Total Emails Known (number)
- `limit`: Limit (number)
- `offset`: Offset (number)

### `upsert_lead`

**Create or Update Lead.** Creates a lead, or updates the existing lead that has the same email, with the fields you set (others unchanged). created tells which happened. leads_list_ids takes numeric IDs from List Leads Lists. Safe to repeat: the same input gives the same lead. Uses no credits. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The email address of the lead. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `position` | string | no |  | Position. |
| `company` | string | no |  | Company. Name of the company the lead works at. |
| `company_industry` | string | no |  | Company Industry. Sector of the company (e.g. Finance, Technology, Education). |
| `company_size` | string | no |  | Company Size. Size of the company (e.g. 1-10, 201-500 employees). |
| `confidence_score` | number | no |  | Confidence Score. Probability the email is correct (0-100). |
| `website` | string | no |  | Website. Domain name of the company. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code, e.g. US. |
| `linkedin_url` | string | no |  | LinkedIn URL. |
| `phone_number` | string | no |  | Phone Number. |
| `twitter` | string | no |  | Twitter Handle. |
| `notes` | string | no |  | Notes. Personal notes about the lead. |
| `source` | string | no |  | Source. Where the lead was found. |
| `leads_list_ids` | array | no | `[]` | Leads List IDs. Numeric leads list IDs to add the lead to (from List Leads Lists). Leave empty to use the default list for a new lead and keep the current lists of an existing one. |
| `custom_attributes` | JSON | no |  | Custom Attributes. JSON object of custom attribute slug to value, e.g. { "customer_id": "cus-1234abcd" }. |

Output fields:

- `created`: Created (boolean)
- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `list_leads_lists`

**List Leads Lists.** Lists leads lists (id, name, leads_count, created_at) with limit (1-100, default 20) and offset paging; total is the number of lists in the account. Use the id with Get Leads List or in leads_list_ids of Create Lead. Uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Lists to return (1-100, default 20). |
| `offset` | number | no |  | Offset. Lists to skip (default 0). |

Output fields:

- `leads_lists`: Leads Lists
- `leads_lists[].id`: List ID
- `leads_lists[].name`: Name
- `leads_lists[].leads_count`: Leads Count (number)
- `leads_lists[].type`: Type
- `leads_lists[].created_at`: Created At (datetime)
- `total`: Total Lists (number)
- `limit`: Limit (number)
- `offset`: Offset (number)

### `get_leads_list`

**Get Leads List.** Gets one leads list by numeric ID (from List Leads Lists) with its name, leads_count and a page of its leads (limit 1-1000, default 20, offset). Uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leads_list_id` | string | yes |  | Leads List ID. Numeric Hunter leads list ID from List Leads Lists (field id). |
| `limit` | number | no |  | Leads Limit. Leads to return (1-1000, default 20). |
| `offset` | number | no |  | Leads Offset. Leads to skip (default 0). |

Output fields:

- `id`: List ID
- `name`: Name
- `leads_count`: Leads Count (number)
- `type`: Type
- `created_at`: Created At (datetime)
- `leads`: Leads
- `leads[].id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].first_name`: First Name
- `leads[].last_name`: Last Name
- `leads[].position`: Position
- `leads[].company`: Company
- `leads[].company_industry`: Company Industry
- `leads[].company_size`: Company Size
- `leads[].confidence_score`: Confidence Score (number)
- `leads[].website`: Website
- `leads[].country_code`: Country Code
- `leads[].source`: Source
- `leads[].linkedin_url`: LinkedIn URL (url)
- `leads[].phone_number`: Phone Number
- `leads[].twitter`: Twitter Handle
- `leads[].sync_status`: Sync Status
- `leads[].notes`: Notes
- `leads[].sending_status`: Sending Status
- `leads[].last_activity_at`: Last Activity At (datetime)
- `leads[].last_contacted_at`: Last Contacted At (datetime)
- `leads[].verification`: Verification
- `leads[].verification.date`: Verified At (datetime)
- `leads[].verification.status`: Verification Status
- `leads[].leads_list`: Leads List
- `leads[].leads_list.id`: List ID
- `leads[].leads_list.name`: List Name
- `leads[].leads_list.leads_count`: Leads Count (number)
- `leads[].department`: Department
- `leads[].created_by`: Created By (User ID)
- `leads[].created_at`: Created At (datetime)

### `create_leads_list`

**Create Leads List.** Creates a leads list with the given name and returns it (id, name). Each call creates a new list, even with a name that already exists, so check List Leads Lists first. Uses no credits. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the new leads list. |

Output fields:

- `id`: List ID
- `name`: Name
- `leads_count`: Leads Count (number)
- `type`: Type
- `created_at`: Created At (datetime)
- `leads`: Leads
- `leads[].id`: Lead ID
- `leads[].email`: Email (email)
- `leads[].first_name`: First Name
- `leads[].last_name`: Last Name
- `leads[].position`: Position
- `leads[].company`: Company
- `leads[].company_industry`: Company Industry
- `leads[].company_size`: Company Size
- `leads[].confidence_score`: Confidence Score (number)
- `leads[].website`: Website
- `leads[].country_code`: Country Code
- `leads[].source`: Source
- `leads[].linkedin_url`: LinkedIn URL (url)
- `leads[].phone_number`: Phone Number
- `leads[].twitter`: Twitter Handle
- `leads[].sync_status`: Sync Status
- `leads[].notes`: Notes
- `leads[].sending_status`: Sending Status
- `leads[].last_activity_at`: Last Activity At (datetime)
- `leads[].last_contacted_at`: Last Contacted At (datetime)
- `leads[].verification`: Verification
- `leads[].verification.date`: Verified At (datetime)
- `leads[].verification.status`: Verification Status
- `leads[].leads_list`: Leads List
- `leads[].leads_list.id`: List ID
- `leads[].leads_list.name`: List Name
- `leads[].leads_list.leads_count`: Leads Count (number)
- `leads[].department`: Department
- `leads[].created_by`: Created By (User ID)
- `leads[].created_at`: Created At (datetime)

### `list_campaigns`

**List Campaigns.** Lists Hunter campaigns, also called sequences (id, name, recipients_count, started, archived, paused), optionally only started or archived ones, with limit (1-100, default 20) and offset; Hunter gives no total, so when count equals limit request the next offset. Use the id for Add Campaign Recipients or Remove Campaign Recipients. Uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `started` | boolean | no |  | Started Only. Only campaigns that have been started. |
| `archived` | boolean | no |  | Archived Only. Only archived campaigns. |
| `limit` | number | no |  | Limit. Campaigns to return (1-100, default 20). |
| `offset` | number | no |  | Offset. Campaigns to skip (default 0). |

Output fields:

- `campaigns`: Campaigns
- `campaigns[].id`: Campaign ID
- `campaigns[].name`: Name
- `campaigns[].recipients_count`: Recipients Count (number)
- `campaigns[].editable`: Editable (boolean)
- `campaigns[].started`: Started (boolean)
- `campaigns[].archived`: Archived (boolean)
- `campaigns[].paused`: Paused (boolean)
- `campaigns[].owner`: Owner
- `campaigns[].owner.id`: Owner User ID
- `campaigns[].owner.email`: Owner Email (email)
- `count`: Campaigns In This Page (number)
- `limit`: Limit (number)
- `offset`: Offset (number)

### `remove_campaign_recipients`

**Remove Campaign Recipients.** Removes up to 50 emails from a Hunter campaign (ID from List Campaigns). In a draft campaign they are removed; in a started one they are canceled along with their scheduled messages. Emails not in the campaign come back in skipped_recipients, so repeating the call changes nothing more. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. Numeric Hunter campaign (sequence) ID from List Campaigns (field id). |
| `emails` | array | yes |  | Emails. Recipient email addresses to remove (max 50). |

Output fields:

- `recipients_removed`: Removed Emails
- `recipients_canceled`: Canceled Emails
- `messages_canceled`: Messages Canceled (number)
- `skipped_recipients`: Skipped Recipients
- `skipped_recipients[].email`: Email (email)
- `skipped_recipients[].reason`: Reason

### `get_account`

**Get Account.** Returns the Hunter account: plan name and level, credits used and available this period, and the reset date. Use before credit-spending actions (Find Email, Verify Email, Domain Search, enrichment) to check the remaining balance. Free: uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `first_name`: First Name
- `last_name`: Last Name
- `email`: Email (email)
- `plan_name`: Plan Name
- `plan_level`: Plan Level (number)
- `reset_date`: Credits Reset Date (date)
- `team_id`: Team ID
- `requests`: Usage
- `requests.credits`: Credits
- `requests.credits.used`: Used (number)
- `requests.credits.available`: Available (number)
- `requests.credits.remaining`: Remaining (number)
- `requests.searches`: Searches
- `requests.searches.used`: Used (number)
- `requests.searches.available`: Available (number)
- `requests.searches.remaining`: Remaining (number)
- `requests.verifications`: Verifications
- `requests.verifications.used`: Used (number)
- `requests.verifications.available`: Available (number)
- `requests.verifications.remaining`: Remaining (number)

### `enrich_person_and_company`

**Enrich Person and Company.** Looks up a person and their company from an email address: name, location, employment (title, role, seniority), social handles, and company details (industry, size, location, tech). Returns found=false with null person and company when Hunter has no data. Costs 0.2 Hunter credit per match (none when not found). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Email address of the person to look up. |

Output fields:

- `found`: Found (boolean)
- `person`: Person
- `person.id`: Person ID
- `person.email`: Email (email)
- `person.name`: Name
- `person.name.fullName`: Full Name
- `person.name.givenName`: First Name
- `person.name.familyName`: Last Name
- `person.location`: Location
- `person.timeZone`: Time Zone
- `person.geo`: Geo
- `person.geo.city`: City
- `person.geo.state`: State
- `person.geo.country`: Country
- `person.geo.countryCode`: Country Code
- `person.employment`: Employment
- `person.employment.domain`: Company Domain
- `person.employment.name`: Company Name
- `person.employment.title`: Title
- `person.employment.role`: Role
- `person.employment.seniority`: Seniority
- `person.linkedin`: LinkedIn
- `person.linkedin.handle`: Handle
- `person.phone`: Phone
- `company`: Company
- `company.id`: Company ID
- `company.name`: Name
- `company.legalName`: Legal Name
- `company.domain`: Domain
- `company.description`: Description
- `company.type`: Type
- `company.phone`: Phone
- `company.logo`: Logo (image)
- `company.tags`: Tags
- `company.foundedYear`: Founded Year (number)
- `company.location`: Location
- `company.category`: Category
- `company.category.sector`: Sector
- `company.category.industryGroup`: Industry Group
- `company.category.industry`: Industry
- `company.metrics`: Metrics
- `company.metrics.employees`: Employees Range
- `company.metrics.employeesCount`: Employees Count (number)
- `company.metrics.raised`: Funding Raised (number)
- `company.metrics.estimatedAnnualRevenue`: Estimated Annual Revenue
- `company.linkedin`: LinkedIn
- `company.linkedin.handle`: Handle
- `company.tech`: Technologies

### `enrich_company`

**Enrich Company.** Looks up a company by domain: name, description, industry, employee range, location, founding year, social handles and technologies. Returns found=false with company null when Hunter has no data. Costs 0.2 Hunter credit per match (none when not found). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | yes |  | Domain. Company domain, e.g. "stripe.com". |

Output fields:

- `found`: Found (boolean)
- `company`: Company
- `company.id`: Company ID
- `company.name`: Name
- `company.legalName`: Legal Name
- `company.domain`: Domain
- `company.description`: Description
- `company.type`: Type
- `company.phone`: Phone
- `company.logo`: Logo (image)
- `company.tags`: Tags
- `company.foundedYear`: Founded Year (number)
- `company.location`: Location
- `company.category`: Category
- `company.category.sector`: Sector
- `company.category.industryGroup`: Industry Group
- `company.category.industry`: Industry
- `company.metrics`: Metrics
- `company.metrics.employees`: Employees Range
- `company.metrics.employeesCount`: Employees Count (number)
- `company.metrics.raised`: Funding Raised (number)
- `company.metrics.estimatedAnnualRevenue`: Estimated Annual Revenue
- `company.linkedin`: LinkedIn
- `company.linkedin.handle`: Handle
- `company.tech`: Technologies

### `get_lead_by_id`

**Get Lead by ID.** Gets the full record of one lead (contact, company, verification, list, custom attributes) by numeric lead ID from Search Leads or Create Lead. Fails with "not found" for an unknown ID. Uses no credits. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. Numeric Hunter lead ID, e.g. from Search Leads or Create Lead (field id). |

Output fields:

- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `update_lead_by_id`

**Update Lead by ID.** Updates one lead by numeric lead ID (from Search Leads): sets the fields you give, blanks the ones listed in clear_fields, leaves the rest unchanged, and returns the updated lead. leads_list_ids takes numeric IDs from List Leads Lists. Re-sending the same values gives the same result. Uses no credits. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. Numeric Hunter lead ID, e.g. from Search Leads or Create Lead (field id). |
| `email` | string | no |  | Email. New email address for the lead. Leave empty to keep it. |
| `first_name` | string | no |  | First Name. |
| `last_name` | string | no |  | Last Name. |
| `position` | string | no |  | Position. |
| `company` | string | no |  | Company. Name of the company the lead works at. |
| `company_industry` | string | no |  | Company Industry. Sector of the company (e.g. Finance, Technology, Education). |
| `company_size` | string | no |  | Company Size. Size of the company (e.g. 1-10, 201-500 employees). |
| `confidence_score` | number | no |  | Confidence Score. Probability the email is correct (0-100). |
| `website` | string | no |  | Website. Domain name of the company. |
| `country_code` | string | no |  | Country Code. ISO 3166-1 alpha-2 country code, e.g. US. |
| `linkedin_url` | string | no |  | LinkedIn URL. |
| `phone_number` | string | no |  | Phone Number. |
| `twitter` | string | no |  | Twitter Handle. |
| `notes` | string | no |  | Notes. Personal notes about the lead. |
| `source` | string | no |  | Source. Where the lead was found. |
| `leads_list_ids` | array | no | `[]` | Leads List IDs. Numeric leads list IDs to add the lead to (from List Leads Lists). Leave empty to keep the current lists. |
| `custom_attributes` | JSON | no |  | Custom Attributes. JSON object of custom attribute slug to value, e.g. { "customer_id": "cus-1234abcd" }. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank on the lead. A field cannot be both set and cleared. One of `"first_name"`, `"last_name"`, `"position"`, `"company"`, `"company_industry"`, `"company_size"`, `"website"`, `"country_code"`, `"linkedin_url"`, `"phone_number"`, `"twitter"`, `"notes"`, `"source"`, `"confidence_score"`. |

Output fields:

- `success`: Success (boolean)
- `lead`: Lead
- `lead.id`: Lead ID
- `lead.email`: Email (email)
- `lead.first_name`: First Name
- `lead.last_name`: Last Name
- `lead.position`: Position
- `lead.company`: Company
- `lead.company_industry`: Company Industry
- `lead.company_size`: Company Size
- `lead.confidence_score`: Confidence Score (number)
- `lead.website`: Website
- `lead.country_code`: Country Code
- `lead.source`: Source
- `lead.linkedin_url`: LinkedIn URL (url)
- `lead.phone_number`: Phone Number
- `lead.twitter`: Twitter Handle
- `lead.sync_status`: Sync Status
- `lead.notes`: Notes
- `lead.sending_status`: Sending Status
- `lead.last_activity_at`: Last Activity At (datetime)
- `lead.last_contacted_at`: Last Contacted At (datetime)
- `lead.verification`: Verification
- `lead.verification.date`: Verified At (datetime)
- `lead.verification.status`: Verification Status
- `lead.leads_list`: Leads List
- `lead.leads_list.id`: List ID
- `lead.leads_list.name`: List Name
- `lead.leads_list.leads_count`: Leads Count (number)
- `lead.department`: Department
- `lead.created_by`: Created By (User ID)
- `lead.created_at`: Created At (datetime)

### `delete_lead_by_id`

**Delete Lead by ID.** Permanently deletes one lead by numeric lead ID (from Search Leads). Returns deleted=true when it was removed and deleted=false when the lead did not exist (already deleted), so a repeat call is safe. Cannot be undone. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lead_id` | string | yes |  | Lead ID. Numeric Hunter lead ID, e.g. from Search Leads or Create Lead (field id). |

Output fields:

- `success`: Success (boolean)
- `deleted`: Deleted (boolean)
- `lead_id`: Lead ID

### `add_campaign_recipients_by_id`

**Add Campaign Recipients by ID.** Adds up to 50 emails and/or 50 numeric lead IDs (from Search Leads) as recipients of a Hunter campaign (ID from List Campaigns). Recipients already in the campaign, invalid, bounced or unsubscribed come back in skipped_recipients with a reason, so a repeat call adds nothing new. A started campaign emails new recipients automatically. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaign_id` | string | yes |  | Campaign ID. Numeric Hunter campaign (sequence) ID from List Campaigns (field id). |
| `emails` | array | no |  | Emails. Email addresses to add (max 50). |
| `lead_ids` | array | no |  | Lead IDs. Numeric lead IDs to add (max 50). |

Output fields:

- `recipients_added`: Recipients Added (number)
- `skipped_recipients`: Skipped Recipients
- `skipped_recipients[].email`: Email (email)
- `skipped_recipients[].reason`: Reason

### `custom_api_call`

**Custom API Call.** Sends a raw authenticated request to the Hunter API v2 (https://api.hunter.io/v2). Needs a method and a path relative to that base; absolute URLs on other hosts are refused. Returns the HTTP status, response headers and body. Needs authentication.

Kind: write, not safe to repeat.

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
