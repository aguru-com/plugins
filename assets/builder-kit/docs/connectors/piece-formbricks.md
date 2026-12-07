# Formbricks

Open source Survey Platform

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-formbricks'
```

Categories: BUSINESS_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> **Create an API key:**
> 1. Log in to Formbricks.
> 2. Open **Organization Settings > API Keys**.
> 3. Click **Add API Key**, give it a label and grant **read & write** access to each workspace you want to automate.
> 4. Copy the key and paste it below.
>
> **App URL:**
> - Formbricks Cloud: `https://app.formbricks.com`
> - Self-hosted: the address you open Formbricks at, for example `https://surveys.example.com`. A trailing slash or `/api` is removed automatically.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appUrl` | string | yes | `"https://app.formbricks.com"` | App URL. |
| `apiKey` | string | yes |  | API Key. |

## Actions

### `list_surveys`

**List Surveys.** List Formbricks surveys in a workspace, optionally filtered by status. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Only list surveys from this workspace. Leave empty for every workspace the API key can access. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Status. Only list surveys with this status. One of `"draft"`, `"scheduled"`, `"inProgress"`, `"paused"`, `"completed"`. |
| `limit` | number | no | `100` | Limit. Maximum number of surveys to return (1 to 500). |

Output fields:

- `surveys`: Surveys
- `surveys[].id`: Survey ID
- `surveys[].name`: Name
- `surveys[].status`: Status
- `surveys[].type`: Type
- `surveys[].workspaceId`: Workspace ID
- `surveys[].questionCount`: Question Count (number)
- `surveys[].createdAt`: Created At (datetime)
- `surveys[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `truncated`: More Available (boolean)
- `scan_limit_reached`: Scan Limit Reached (boolean)

### `get_survey`

**Get Survey.** Get one Formbricks survey picked from a dropdown, with its questions. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Narrows the survey list. Optional. A value the product loads from the provider, such as an id; write the value itself. |
| `surveyId` | string | yes |  | Survey. Pick the survey. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Survey ID
- `name`: Name
- `status`: Status
- `type`: Type
- `workspaceId`: Workspace ID
- `questionCount`: Question Count (number)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `questions`: Questions
- `questions[].id`: Question ID
- `questions[].type`: Question Type
- `questions[].headline`: Headline
- `questions[].required`: Required (boolean)

### `update_survey_status`

**Update Survey Status.** Set a Formbricks survey picked from a dropdown to inProgress, paused or completed. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Narrows the survey list. Optional. A value the product loads from the provider, such as an id; write the value itself. |
| `surveyId` | string | yes |  | Survey. Pick the survey. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | yes |  | New Status. One of `"inProgress"`, `"paused"`, `"completed"`. |

Output fields:

- `id`: Survey ID
- `name`: Name
- `status`: Status
- `type`: Type
- `workspaceId`: Workspace ID
- `questionCount`: Question Count (number)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `questions`: Questions
- `questions[].id`: Question ID
- `questions[].type`: Question Type
- `questions[].headline`: Headline
- `questions[].required`: Required (boolean)

### `list_responses`

**List Responses.** List Formbricks responses for a survey picked from a dropdown, with date filters. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Narrows the survey list. Optional. A value the product loads from the provider, such as an id; write the value itself. |
| `surveyId` | string | no |  | Survey. Only list responses to this survey. Leave empty for all surveys. A value the product loads from the provider, such as an id; write the value itself. |
| `startDate` | ISO date-time string | no |  | From. Only responses created on or after this date. |
| `endDate` | ISO date-time string | no |  | To. Only responses created on or before this date. |
| `limit` | number | no | `50` | Limit. Responses per page (1 to 250). |
| `skip` | number | no | `0` | Skip. Number of responses to skip, for paging. |

Output fields:

- `responses`: Responses
- `responses[].id`: Response ID
- `responses[].surveyId`: Survey ID
- `responses[].finished`: Finished (boolean)
- `responses[].data`: Answers (an object whose keys vary)
- `responses[].variables`: Variables (an object whose keys vary)
- `responses[].contactId`: Contact ID
- `responses[].contactAttributes`: Contact Attributes (an object whose keys vary)
- `responses[].meta`: Meta
- `responses[].meta.source`: Source
- `responses[].meta.url`: Page URL (url)
- `responses[].meta.pagePath`: Page Path
- `responses[].meta.locale`: Locale
- `responses[].meta.timezone`: Time Zone
- `responses[].meta.country`: Country
- `responses[].meta.action`: Action
- `responses[].meta.userAgent`: User Agent
- `responses[].meta.userAgent.browser`: Browser
- `responses[].meta.userAgent.os`: Operating System
- `responses[].meta.userAgent.device`: Device
- `responses[].language`: Language
- `responses[].endingId`: Ending ID
- `responses[].createdAt`: Created At (datetime)
- `responses[].updatedAt`: Updated At (datetime)
- `total`: Total Matches (number)
- `limit`: Limit (number)
- `skip`: Skipped (number)
- `has_more`: Has More (boolean)

### `get_response`

**Get Response.** Get one Formbricks survey response by response ID, with its answers keyed by question ID, finished flag, contact and meta. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. From a Formbricks trigger or List Responses. |

Output fields:

- `id`: Response ID
- `surveyId`: Survey ID
- `finished`: Finished (boolean)
- `data`: Answers (an object whose keys vary)
- `variables`: Variables (an object whose keys vary)
- `contactId`: Contact ID
- `contactAttributes`: Contact Attributes (an object whose keys vary)
- `meta`: Meta
- `meta.source`: Source
- `meta.url`: Page URL (url)
- `meta.pagePath`: Page Path
- `meta.locale`: Locale
- `meta.timezone`: Time Zone
- `meta.country`: Country
- `meta.action`: Action
- `meta.userAgent`: User Agent
- `meta.userAgent.browser`: Browser
- `meta.userAgent.os`: Operating System
- `meta.userAgent.device`: Device
- `language`: Language
- `endingId`: Ending ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `create_response`

**Create Response.** Create a Formbricks response for a survey picked from a dropdown. Each call adds a new response. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Narrows the survey list. Optional. A value the product loads from the provider, such as an id; write the value itself. |
| `surveyId` | string | yes |  | Survey. Pick the survey. A value the product loads from the provider, such as an id; write the value itself. |
| `data` | object | yes |  | Answers. Answers keyed by question ID. Run Get Survey to see the question IDs. |
| `finished` | boolean | no | `true` | Finished. Mark the response as complete. |
| `contactId` | string | no |  | Contact ID. Link the response to this contact. Optional. |

Output fields:

- `id`: Response ID
- `surveyId`: Survey ID
- `finished`: Finished (boolean)
- `data`: Answers (an object whose keys vary)
- `variables`: Variables (an object whose keys vary)
- `contactId`: Contact ID
- `contactAttributes`: Contact Attributes (an object whose keys vary)
- `meta`: Meta
- `meta.source`: Source
- `meta.url`: Page URL (url)
- `meta.pagePath`: Page Path
- `meta.locale`: Locale
- `meta.timezone`: Time Zone
- `meta.country`: Country
- `meta.action`: Action
- `meta.userAgent`: User Agent
- `meta.userAgent.browser`: Browser
- `meta.userAgent.os`: Operating System
- `meta.userAgent.device`: Device
- `language`: Language
- `endingId`: Ending ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `update_response`

**Update Response.** Update a Formbricks response by response ID: set answers (object keyed by question ID) and/or the finished flag. Only the fields you pass change. Repeating the same update is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. |
| `data` | JSON | no |  | Answers. Answers keyed by question ID. Leave empty to keep them. |
| `finished` | string | no |  | Finished. Leave empty to keep the current value. One of `"true"`, `"false"`. |

Output fields:

- `id`: Response ID
- `surveyId`: Survey ID
- `finished`: Finished (boolean)
- `data`: Answers (an object whose keys vary)
- `variables`: Variables (an object whose keys vary)
- `contactId`: Contact ID
- `contactAttributes`: Contact Attributes (an object whose keys vary)
- `meta`: Meta
- `meta.source`: Source
- `meta.url`: Page URL (url)
- `meta.pagePath`: Page Path
- `meta.locale`: Locale
- `meta.timezone`: Time Zone
- `meta.country`: Country
- `meta.action`: Action
- `meta.userAgent`: User Agent
- `meta.userAgent.browser`: Browser
- `meta.userAgent.os`: Operating System
- `meta.userAgent.device`: Device
- `language`: Language
- `endingId`: Ending ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `delete_response`

**Delete Response.** Permanently deletes a survey response. Needs authentication.

Kind: destructive.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `responseId` | string | yes |  | Response ID. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `upsert_contact`

**Create or Update Contact.** Create or update a Formbricks contact by email in a workspace picked from a dropdown. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. The Formbricks workspace (project) to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. |
| `userId` | string | no |  | User ID. Your own ID for this person. Optional. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `attributes` | object | no |  | Other Attributes. Extra attributes as key and value. New keys are created. |

Output fields:

- `status`: Status
- `message`: Message
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.userId`: User ID
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.attributes`: All Attributes (an object whose keys vary)

### `find_contact`

**Find Contact.** Find a Formbricks contact by exact email or user ID in a workspace picked from a dropdown. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. The Formbricks workspace (project) to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | no |  | Email. Fill in the email or the user ID. |
| `userId` | string | no |  | User ID. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.userId`: User ID
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.attributes`: All Attributes (an object whose keys vary)

### `delete_contact`

**Delete Contact.** Permanently deletes a contact and its attributes. Needs authentication.

Kind: destructive.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | yes |  | Contact ID. Use Find Contact to get the ID from an email. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `list_contact_attribute_keys`

**List Contact Attribute Keys.** List Formbricks contact attribute keys (key, name, type default/custom, workspaceId). Use it to see which attribute keys exist before upserting contacts. Optional workspaceId filter. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace ID. Only keys of this workspace. Leave empty for all. |

Output fields:

- `keys`: Attribute Keys
- `keys[].id`: Attribute Key ID
- `keys[].key`: Key
- `keys[].name`: Name
- `keys[].description`: Description
- `keys[].type`: Type
- `keys[].dataType`: Data Type
- `keys[].isUnique`: Unique (boolean)
- `keys[].workspaceId`: Workspace ID
- `keys[].createdAt`: Created At (datetime)
- `count`: Count (number)

### `create_contact_attribute_key`

**Create Contact Attribute Key.** Create a custom Formbricks contact attribute key in a workspace picked from a dropdown. Fails if the key exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace. The Formbricks workspace (project) to use. A value the product loads from the provider, such as an id; write the value itself. |
| `key` | string | yes |  | Key. Letters, numbers and underscores, for example company_size. |
| `name` | string | no |  | Display Name. |
| `description` | string | no |  | Description. |

Output fields:

- `id`: Attribute Key ID
- `key`: Key
- `name`: Name
- `description`: Description
- `type`: Type
- `dataType`: Data Type
- `isUnique`: Unique (boolean)
- `workspaceId`: Workspace ID
- `createdAt`: Created At (datetime)

### `list_action_classes`

**List Actions.** List Formbricks action classes, the tracked user actions (code, noCode, automatic) that can trigger app surveys, with name, key and workspaceId. Optional workspaceId filter. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace ID. Only actions of this workspace. Leave empty for all. |

Output fields:

- `actionClasses`: Action Classes
- `actionClasses[].id`: Action Class ID
- `actionClasses[].name`: Name
- `actionClasses[].description`: Description
- `actionClasses[].type`: Type
- `actionClasses[].key`: Key
- `actionClasses[].workspaceId`: Workspace ID
- `actionClasses[].createdAt`: Created At (datetime)
- `count`: Count (number)

### `get_contact_survey_link`

**Get Personal Survey Link.** Generate a personal link to a survey picked from a dropdown for one contact ID. Creates no record; safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace. Narrows the survey list. Optional. A value the product loads from the provider, such as an id; write the value itself. |
| `surveyId` | string | yes |  | Survey. A link survey. A value the product loads from the provider, such as an id; write the value itself. |
| `contactId` | string | yes |  | Contact ID. Use Find Contact to get the ID from an email. |
| `expirationDays` | number | no |  | Expires After (days). 1 to 365. Leave empty for a link that never expires. |

Output fields:

- `surveyUrl`: Survey Link (url)
- `expiresAt`: Expires At (datetime)
- `surveyId`: Survey ID
- `contactId`: Contact ID

### `list_surveys_ai`

**List Surveys (AI).** List Formbricks surveys with their IDs, status and question count. Use it to find a survey ID before reading its questions or responses. Optional workspaceId and status (draft, scheduled, inProgress, paused, completed) filters. Scans at most 1,000 surveys: truncated=true means more matches may exist (scan_limit_reached=true means the scan cap was hit). Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | no |  | Workspace ID. Only surveys from this workspace. Empty for all workspaces. |
| `status` | string | no |  | Status. One of `"draft"`, `"scheduled"`, `"inProgress"`, `"paused"`, `"completed"`. |
| `limit` | number | no |  | Limit. Maximum number of surveys to return (1 to 500, default 100). |

Output fields:

- `surveys`: Surveys
- `surveys[].id`: Survey ID
- `surveys[].name`: Name
- `surveys[].status`: Status
- `surveys[].type`: Type
- `surveys[].workspaceId`: Workspace ID
- `surveys[].questionCount`: Question Count (number)
- `surveys[].createdAt`: Created At (datetime)
- `surveys[].updatedAt`: Updated At (datetime)
- `count`: Count (number)
- `truncated`: More Available (boolean)
- `scan_limit_reached`: Scan Limit Reached (boolean)

### `get_survey_ai`

**Get Survey (AI).** Get a Formbricks survey by ID with its status and questions (question ID, type, plain-text headline). Use the question IDs as keys when reading or writing response answers. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |

Output fields:

- `id`: Survey ID
- `name`: Name
- `status`: Status
- `type`: Type
- `workspaceId`: Workspace ID
- `questionCount`: Question Count (number)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `questions`: Questions
- `questions[].id`: Question ID
- `questions[].type`: Question Type
- `questions[].headline`: Headline
- `questions[].required`: Required (boolean)

### `update_survey_status_ai`

**Update Survey Status (AI).** Change a Formbricks survey status: paused stops new responses temporarily, completed closes the survey, inProgress resumes it. Only changes the status, nothing else on the survey. Setting the same status again is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |
| `status` | string | yes |  | New Status. One of `"inProgress"`, `"paused"`, `"completed"`. |

Output fields:

- `id`: Survey ID
- `name`: Name
- `status`: Status
- `type`: Type
- `workspaceId`: Workspace ID
- `questionCount`: Question Count (number)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `questions`: Questions
- `questions[].id`: Question ID
- `questions[].type`: Question Type
- `questions[].headline`: Headline
- `questions[].required`: Required (boolean)

### `list_responses_ai`

**List Responses (AI).** List Formbricks survey responses (answers keyed by question ID, finished flag, contact, meta), filtered by surveyId, contactId and a date range on createdAt or updatedAt. Paged with limit (max 250) and skip; has_more tells you to fetch the next page. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | no |  | Survey ID. |
| `contactId` | string | no |  | Contact ID. |
| `startDate` | string | no |  | From (ISO date). |
| `endDate` | string | no |  | To (ISO date). |
| `dateField` | string | no |  | Date Field. Field the date range and sort order use. Default createdAt. One of `"createdAt"`, `"updatedAt"`. |
| `order` | string | no |  | Order. One of `"desc"`, `"asc"`. |
| `limit` | number | no |  | Limit. 1 to 250, default 50. |
| `skip` | number | no |  | Skip. Default 0. |

Output fields:

- `responses`: Responses
- `responses[].id`: Response ID
- `responses[].surveyId`: Survey ID
- `responses[].finished`: Finished (boolean)
- `responses[].data`: Answers (an object whose keys vary)
- `responses[].variables`: Variables (an object whose keys vary)
- `responses[].contactId`: Contact ID
- `responses[].contactAttributes`: Contact Attributes (an object whose keys vary)
- `responses[].meta`: Meta
- `responses[].meta.source`: Source
- `responses[].meta.url`: Page URL (url)
- `responses[].meta.pagePath`: Page Path
- `responses[].meta.locale`: Locale
- `responses[].meta.timezone`: Time Zone
- `responses[].meta.country`: Country
- `responses[].meta.action`: Action
- `responses[].meta.userAgent`: User Agent
- `responses[].meta.userAgent.browser`: Browser
- `responses[].meta.userAgent.os`: Operating System
- `responses[].meta.userAgent.device`: Device
- `responses[].language`: Language
- `responses[].endingId`: Ending ID
- `responses[].createdAt`: Created At (datetime)
- `responses[].updatedAt`: Updated At (datetime)
- `total`: Total Matches (number)
- `limit`: Limit (number)
- `skip`: Skipped (number)
- `has_more`: Has More (boolean)

### `create_response_ai`

**Create Response (AI).** Create a new Formbricks survey response. answers is a JSON object keyed by question ID (get IDs from Get Survey), for example {"abc123": "Very satisfied"}. Each call adds another response, so do not retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |
| `answers` | JSON | yes |  | Answers. Object keyed by question ID. |
| `finished` | boolean | no | `true` | Finished. Default true. |
| `contactId` | string | no |  | Contact ID. |
| `language` | string | no |  | Language Code. Default "default". |

Output fields:

- `id`: Response ID
- `surveyId`: Survey ID
- `finished`: Finished (boolean)
- `data`: Answers (an object whose keys vary)
- `variables`: Variables (an object whose keys vary)
- `contactId`: Contact ID
- `contactAttributes`: Contact Attributes (an object whose keys vary)
- `meta`: Meta
- `meta.source`: Source
- `meta.url`: Page URL (url)
- `meta.pagePath`: Page Path
- `meta.locale`: Locale
- `meta.timezone`: Time Zone
- `meta.country`: Country
- `meta.action`: Action
- `meta.userAgent`: User Agent
- `meta.userAgent.browser`: Browser
- `meta.userAgent.os`: Operating System
- `meta.userAgent.device`: Device
- `language`: Language
- `endingId`: Ending ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `upsert_contact_ai`

**Create or Update Contact (AI).** Create a Formbricks contact or update the existing one with the same email in the workspace. attributes is an object of string values (for example {"firstName": "Ada", "userId": "u1", "plan": "pro"}); unknown keys are created as custom attributes. Returns the contact ID. Safe to retry with the same input. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. |
| `email` | string | yes |  | Email. |
| `attributes` | JSON | no |  | Attributes. Object of attribute key to string value. |

Output fields:

- `status`: Status
- `message`: Message
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.userId`: User ID
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.attributes`: All Attributes (an object whose keys vary)

### `find_contact_ai`

**Find Contact (AI).** Look up one Formbricks contact by exact email (case-insensitive) or exact userId within a workspace and return its ID and attributes. found is false when nothing matches. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. |
| `email` | string | no |  | Email. |
| `userId` | string | no |  | User ID. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.email`: Email (email)
- `contact.userId`: User ID
- `contact.firstName`: First Name
- `contact.lastName`: Last Name
- `contact.attributes`: All Attributes (an object whose keys vary)

### `create_contact_attribute_key_ai`

**Create Contact Attribute Key (AI).** Create a custom Formbricks contact attribute key (letters, numbers, underscores) in a workspace. Usually not needed before upserting contacts, since unknown keys are created automatically there. Fails with a conflict if the key already exists, so check List Contact Attribute Keys first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `workspaceId` | string | yes |  | Workspace ID. |
| `key` | string | yes |  | Key. |
| `name` | string | no |  | Display Name. |
| `description` | string | no |  | Description. |

Output fields:

- `id`: Attribute Key ID
- `key`: Key
- `name`: Name
- `description`: Description
- `type`: Type
- `dataType`: Data Type
- `isUnique`: Unique (boolean)
- `workspaceId`: Workspace ID
- `createdAt`: Created At (datetime)

### `get_contact_survey_link_ai`

**Get Personal Survey Link (AI).** Generate a personalized Formbricks link survey URL for one contact, so the answers are attributed to that contact. Optional expirationDays (1 to 365); otherwise the link never expires. Creates no record and does not send anything; safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `surveyId` | string | yes |  | Survey ID. |
| `contactId` | string | yes |  | Contact ID. |
| `expirationDays` | number | no |  | Expires After (days). |

Output fields:

- `surveyUrl`: Survey Link (url)
- `expiresAt`: Expires At (datetime)
- `surveyId`: Survey ID
- `contactId`: Contact ID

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
