# Apollo

AI sales platform for prospecting, lead gen, and deal automation. Close more deals, faster, with smart data.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-apollo'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To create your Apollo API key:
>
> 1. Go to **Settings** > **[Integrations](https://app.apollo.io/#/settings/integrations)** in Apollo
> 2. Click **Connect** beside Apollo API
> 3. Click **API Keys** > **Create new key**
> 4. Enter a name and description, then select the endpoints you need (or toggle **Set as master key** for full access)
> 5. Click **Create API key** and copy it to a secure location
>
> **Note:** Some endpoints require a master API key. Keep your API keys secure and be careful with whom you share access.
>
> [Learn more about creating API keys](https://docs.apollo.io/docs/create-api-key)

## Actions

### `matchPerson`

**Match Person.** Look up and enrich a single person in the Apollo database by their email address, returning their profile data. Use when you have an email and need the matching contact/profile details. Read-only and idempotent; an optional project-store cache may return a previously fetched result for the same email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Email address of the person to look up. |
| `cacheResponse` | boolean | no | `true` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

### `enrichCompany`

**Enrich Company.** Look up and enrich a single company in the Apollo database by its web domain, returning the organization profile. Use when you have a company domain and need firmographic details. Read-only and idempotent; an optional project-store cache may return a previously fetched result for the same domain. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | yes |  | Domain. Company website domain only, without https:// or www. |
| `cacheResponse` | boolean | no | `true` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

### `newsArticlesSearch`

**News Articles Search.** Search the Apollo database for news articles about specific companies, filterable by news category and a published-date range. Use to surface recent events (hires, funding, contracts) for given organizations. Requires Apollo organization IDs (obtained from Organization Search). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organization_ids` | array | yes |  | Organization IDs. Apollo IDs of the companies to find news about. |
| `categories` | array | no |  | Categories. News categories to include, such as hires, investment or contract. |
| `published_at_min` | string | no |  | Published From. Earliest publish date, as YYYY-MM-DD. |
| `published_at_max` | string | no |  | Published To. Latest publish date, as YYYY-MM-DD. |
| `cacheResponse` | boolean | no | `false` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

### `organizationJobPostings`

**Organization Job Postings.** Retrieve the current job postings for a single company in the Apollo database, useful for spotting hiring activity and growth areas. Requires the Apollo organization ID (obtained from Organization Search). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organization_id` | string | yes |  | Organization ID. Apollo organization ID, from the Organization Search action. |
| `cacheResponse` | boolean | no | `false` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

### `organizationSearch`

**Organization Search.** Search the Apollo database for companies using filters such as name, location, employee-count range, domain, and industry tags. Use to discover organizations or to resolve a company to its Apollo organization ID for downstream actions. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `q_organization_name` | string | no |  | Organization Name. Matches part of the company name. |
| `organization_locations` | array | no |  | Organization Locations. Headquarters locations, such as texas or tokyo. |
| `organization_not_locations` | array | no |  | Exclude Locations. Headquarters locations to leave out, such as minnesota. |
| `organization_num_employees_ranges` | array | no |  | Employee Count Ranges. Ranges as min,max, such as 1,10 or 250,500. |
| `organization_ids` | array | no |  | Organization IDs. Apollo organization IDs to include. |
| `q_organization_domains` | array | no |  | Organization Domains. Company website domains, such as apollo.io. |
| `organization_industry_tag_ids` | array | no |  | Industry Tag IDs. Apollo industry tag IDs to include. |
| `cacheResponse` | boolean | no | `false` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

### `peopleSearch`

**People Search.** Search the Apollo database for people using filters such as keywords, job titles, seniority, location, and their organization (domain, location, employee-count range). Use to find prospects matching criteria; note the results do not include email or phone, so use Match Person enrichment for contact details. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `q_keywords` | string | no |  | Keywords. Words to match anywhere in the person's profile. |
| `person_titles` | array | no |  | Job Titles. Job titles to match, such as CEO or Sales Manager. |
| `person_locations` | array | no |  | Locations. Where the person lives, such as california or london. |
| `person_seniorities` | array | no |  | Seniorities. Seniority levels, such as senior, manager or director. |
| `organization_ids` | array | no |  | Organization IDs. Apollo IDs of the companies they work at. |
| `organization_num_employees_ranges` | array | no |  | Employee Count Ranges. Company size ranges as min,max, such as 1,10 or 250,500. |
| `q_organization_domains` | array | no |  | Organization Domains. Domains of the companies they work at, such as apollo.io. |
| `organization_locations` | array | no |  | Organization Locations. Headquarters locations of their company. |
| `cacheResponse` | boolean | no | `false` | Cache Response. Reuse a saved result for the same input. Saved results never expire. |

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
