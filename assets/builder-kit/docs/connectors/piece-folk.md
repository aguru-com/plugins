# Folk

Folk is a CRM for building relationships at scale. Manage your contacts, companies, and relationships in one place.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-folk'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Folk API key. You can view and manage your API keys in your workspace settings under the "API" section at https://app.folk.app/apps/contacts/network/settings/api-keys

## Actions

### `createCompany`

**Create Company.** Creates a new company record in the Folk CRM, optionally attaching addresses, emails, phone numbers, URLs, an industry, and a group assignment. Use when a company does not yet exist in Folk; only the company name is required. Not idempotent: each call creates a separate company even with identical input, so guard against duplicates (e.g. search with Find Company first). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Company Name. The name of the company. |
| `description` | string | no |  | Description. A short description of the company. |
| `industry` | string | no |  | Industry. The industry the company operates in. |
| `addresses` | array | no |  | Addresses. Physical addresses for the company. The first address is primary. Each item: { `value` }. |
| `emails` | array | no |  | Emails. Email addresses for the company. The first email is primary. Each item: { `value` }. |
| `phones` | array | no |  | Phone Numbers. Phone numbers for the company. The first phone is primary. Each item: { `value` }. |
| `urls` | array | no |  | URLs. Website URLs for the company. The first URL is primary. Each item: { `value` }. |
| `groupId` | string | no |  | Group ID. Pick a Folk group. Groups organize your contacts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `company`: Company
- `company.id`: Company ID
- `company.name`: Name
- `company.description`: Description
- `company.industry`: Industry
- `company.employeeRange`: Employee Range
- `company.foundationYear`: Foundation Year
- `company.fundingRaised`: Funding Raised (number)
- `company.lastFundingDate`: Last Funding Date (date)
- `company.createdAt`: Created At (datetime)
- `company.createdBy`: Created By
- `company.createdBy.id`: User ID
- `company.createdBy.fullName`: Full Name
- `company.createdBy.email`: Email (email)
- `company.groups`: Groups
- `company.groups[].id`: Group ID
- `company.groups[].name`: Group Name
- `company.emails`: Emails
- `company.phones`: Phones
- `company.urls`: URLs
- `company.addresses`: Addresses
- `company.customFieldValues`: Custom Field Values (an object whose keys vary)
- `success`: Success (boolean)

### `updateCompany`

**Update Company.** Updates fields on an existing Folk company identified by its company ID; only the fields you supply are changed. Use when you already know the target company ID (look it up first with Find Company or Get Company). Not idempotent in general: re-running mutates the record on each call and supplied arrays such as emails or groups replace prior values, so resubmitting the same input is not guaranteed to be a no-op. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company. Pick a company from your Folk workspace. Type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Company Name. The name of the company. |
| `description` | string | no |  | Description. A short description of the company. |
| `industry` | string | no |  | Industry. The industry the company operates in. |
| `addresses` | array | no |  | Addresses. Physical addresses for the company. The first address is primary. Each item: { `value` }. |
| `emails` | array | no |  | Emails. Email addresses for the company. The first email is primary. Each item: { `value` }. |
| `phones` | array | no |  | Phone Numbers. Phone numbers for the company. The first phone is primary. Each item: { `value` }. |
| `urls` | array | no |  | URLs. Website URLs for the company. The first URL is primary. Each item: { `value` }. |
| `groupId` | string | no |  | Group ID. Pick a Folk group. Groups organize your contacts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `company`: Company
- `company.id`: Company ID
- `company.name`: Name
- `company.description`: Description
- `company.industry`: Industry
- `company.employeeRange`: Employee Range
- `company.foundationYear`: Foundation Year
- `company.fundingRaised`: Funding Raised (number)
- `company.lastFundingDate`: Last Funding Date (date)
- `company.createdAt`: Created At (datetime)
- `company.createdBy`: Created By
- `company.createdBy.id`: User ID
- `company.createdBy.fullName`: Full Name
- `company.createdBy.email`: Email (email)
- `company.groups`: Groups
- `company.groups[].id`: Group ID
- `company.groups[].name`: Group Name
- `company.emails`: Emails
- `company.phones`: Phones
- `company.urls`: URLs
- `company.addresses`: Addresses
- `company.customFieldValues`: Custom Field Values (an object whose keys vary)
- `success`: Success (boolean)

### `createPerson`

**Create Person.** Creates a new person (contact) record in the Folk CRM, optionally linking them to companies by ID or name, setting a job title and birthday, and adding emails, phones, addresses, URLs, and a group. Use to add a new contact when none exists; provide a name via first/last or full name. Not idempotent: each call creates a separate person, so check for existing contacts first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | no |  | First Name. The first name of the person. |
| `lastName` | string | no |  | Last Name. The last name of the person. |
| `fullName` | string | no |  | Full Name. The full name of the person (alternative to first/last) |
| `description` | string | no |  | Description. A short description of the person. |
| `birthday` | string | no |  | Birthday. The birthday in YYYY-MM-DD format. |
| `jobTitle` | string | no |  | Job Title. The job title of the person. |
| `companyNames` | array | no |  | Company Names. The names of companies to associate with the person. The first company will be primary. Each item: { `value` }. |
| `companyIds` | array | no |  | Companies. Pick companies to associate with the person. Type to search by name. Values the product loads from the provider, such as ids; write an array of them. |
| `addresses` | array | no |  | Addresses. Physical addresses for the person. The first address is primary. Each item: { `value` }. |
| `emails` | array | no |  | Emails. Email addresses for the person. The first email is primary. Each item: { `value` }. |
| `phones` | array | no |  | Phone Numbers. Phone numbers for the person. The first phone is primary. Each item: { `value` }. |
| `urls` | array | no |  | URLs. Website URLs for the person. The first URL is primary. Each item: { `value` }. |
| `groupId` | string | no |  | Group ID. Pick a Folk group. Groups organize your contacts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: Person ID
- `fullName`: Full Name
- `firstName`: First Name
- `lastName`: Last Name
- `jobTitle`: Job Title
- `description`: Description
- `birthday`: Birthday (date)
- `gender`: Gender
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)
- `interactionMetadata`: Interaction Metadata
- `interactionMetadata.user`: Your Interactions
- `interactionMetadata.user.approximateCount`: Approximate Count (number)
- `interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `interactionMetadata.workspace`: Workspace Interactions
- `interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)

### `updatePerson`

**Update Person.** Updates fields on an existing Folk person identified by their person ID; only the fields you supply are changed, and supplied company names that do not yet exist are created. Use when you already know the target person ID (look it up first with List People or Get Person). Not idempotent in general: re-running mutates the record each call and supplied arrays replace prior values, so resubmitting the same input is not guaranteed to be a no-op. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person. Pick a person from your Folk workspace. Type to search by name. A value the product loads from the provider, such as an id; write the value itself. |
| `firstName` | string | no |  | First Name. The first name of the person. |
| `lastName` | string | no |  | Last Name. The last name of the person. |
| `fullName` | string | no |  | Full Name. The full name of the person (alternative to first/last) |
| `description` | string | no |  | Description. A short description of the person. |
| `birthday` | string | no |  | Birthday. The birthday in YYYY-MM-DD format. |
| `jobTitle` | string | no |  | Job Title. The job title of the person. |
| `companyIds` | array | no |  | Companies. Pick companies to associate with the person. Type to search by name. Values the product loads from the provider, such as ids; write an array of them. |
| `companyNames` | array | no |  | Company Names. Company names to create or associate with. Companies will be created if they don't exist. Each item: { `value` }. |
| `addresses` | array | no |  | Addresses. Physical addresses for the person. The first address is primary. Each item: { `value` }. |
| `emails` | array | no |  | Emails. Email addresses for the person. The first email is primary. Each item: { `value` }. |
| `phones` | array | no |  | Phone Numbers. Phone numbers for the person. The first phone is primary. Each item: { `value` }. |
| `urls` | array | no |  | URLs. Website URLs for the person. The first URL is primary. Each item: { `value` }. |
| `groupId` | string | no |  | Group ID. Pick a Folk group. Groups organize your contacts. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `data`: Person
- `data.id`: Person ID
- `data.fullName`: Full Name
- `data.firstName`: First Name
- `data.lastName`: Last Name
- `data.jobTitle`: Job Title
- `data.description`: Description
- `data.birthday`: Birthday (date)
- `data.gender`: Gender
- `data.createdAt`: Created At (datetime)
- `data.createdBy`: Created By
- `data.createdBy.id`: User ID
- `data.createdBy.fullName`: Full Name
- `data.createdBy.email`: Email (email)
- `data.groups`: Groups
- `data.groups[].id`: Group ID
- `data.groups[].name`: Group Name
- `data.companies`: Companies
- `data.companies[].id`: Company ID
- `data.companies[].name`: Company Name
- `data.emails`: Emails
- `data.phones`: Phones
- `data.urls`: URLs
- `data.addresses`: Addresses
- `data.customFieldValues`: Custom Field Values (an object whose keys vary)
- `data.interactionMetadata`: Interaction Metadata
- `data.interactionMetadata.user`: Your Interactions
- `data.interactionMetadata.user.approximateCount`: Approximate Count (number)
- `data.interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `data.interactionMetadata.workspace`: Workspace Interactions
- `data.interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `data.interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)
- `success`: Success (boolean)

### `findCompany`

**Find Company.** Searches Folk companies whose name contains the query and returns one page of up to 100 matches, with Next Cursor for the following page. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Query. Text the company name contains. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Name
- `companies[].description`: Description
- `companies[].industry`: Industry
- `companies[].employeeRange`: Employee Range
- `companies[].foundationYear`: Foundation Year
- `companies[].fundingRaised`: Funding Raised (number)
- `companies[].lastFundingDate`: Last Funding Date (date)
- `companies[].createdAt`: Created At (datetime)
- `companies[].createdBy`: Created By
- `companies[].createdBy.id`: User ID
- `companies[].createdBy.fullName`: Full Name
- `companies[].createdBy.email`: Email (email)
- `companies[].groups`: Groups
- `companies[].groups[].id`: Group ID
- `companies[].groups[].name`: Group Name
- `companies[].emails`: Emails
- `companies[].phones`: Phones
- `companies[].urls`: URLs
- `companies[].addresses`: Addresses
- `companies[].customFieldValues`: Custom Field Values (an object whose keys vary)
- `count`: Items On This Page (number)
- `pagination`: Pagination
- `pagination.nextLink`: Next Page Link (url)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `getCompany`

**Get Company.** Fetches the full record of a single Folk company by its company ID. Use when you already have the company ID and need its current details; if you only have a name or email, find the ID first with Find Company. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company. Pick a company from your Folk workspace. Type to search by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `company`: Company
- `company.id`: Company ID
- `company.name`: Name
- `company.description`: Description
- `company.industry`: Industry
- `company.employeeRange`: Employee Range
- `company.foundationYear`: Foundation Year
- `company.fundingRaised`: Funding Raised (number)
- `company.lastFundingDate`: Last Funding Date (date)
- `company.createdAt`: Created At (datetime)
- `company.createdBy`: Created By
- `company.createdBy.id`: User ID
- `company.createdBy.fullName`: Full Name
- `company.createdBy.email`: Email (email)
- `company.groups`: Groups
- `company.groups[].id`: Group ID
- `company.groups[].name`: Group Name
- `company.emails`: Emails
- `company.phones`: Phones
- `company.urls`: URLs
- `company.addresses`: Addresses
- `company.customFieldValues`: Custom Field Values (an object whose keys vary)

### `findPerson`

**List People.** Lists one cursor-paginated page of Folk people, optionally filtered by name and email (contains-match) combined with AND or OR. Pass Next Cursor to get the following page. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. The number of people to return (1-100). |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |
| `combinator` | string | no | `"and"` | Filter Combinator. How to combine the name and email filters when both are set. One of `"and"`, `"or"`. |
| `nameFilter` | string | no |  | Name Filter. Filter by person name (contains) |
| `emailFilter` | string | no |  | Email Filter. Filter by email address (contains) |

Output fields:

- `data`: Data
- `data.items`: People
- `data.items[].id`: Person ID
- `data.items[].fullName`: Full Name
- `data.items[].firstName`: First Name
- `data.items[].lastName`: Last Name
- `data.items[].jobTitle`: Job Title
- `data.items[].description`: Description
- `data.items[].birthday`: Birthday (date)
- `data.items[].gender`: Gender
- `data.items[].createdAt`: Created At (datetime)
- `data.items[].createdBy`: Created By
- `data.items[].createdBy.id`: User ID
- `data.items[].createdBy.fullName`: Full Name
- `data.items[].createdBy.email`: Email (email)
- `data.items[].groups`: Groups
- `data.items[].groups[].id`: Group ID
- `data.items[].groups[].name`: Group Name
- `data.items[].companies`: Companies
- `data.items[].companies[].id`: Company ID
- `data.items[].companies[].name`: Company Name
- `data.items[].emails`: Emails
- `data.items[].phones`: Phones
- `data.items[].urls`: URLs
- `data.items[].addresses`: Addresses
- `data.items[].customFieldValues`: Custom Field Values (an object whose keys vary)
- `data.items[].interactionMetadata`: Interaction Metadata
- `data.items[].interactionMetadata.user`: Your Interactions
- `data.items[].interactionMetadata.user.approximateCount`: Approximate Count (number)
- `data.items[].interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `data.items[].interactionMetadata.workspace`: Workspace Interactions
- `data.items[].interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `data.items[].interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)
- `data.pagination`: Pagination
- `data.pagination.nextLink`: Next Page Link (url)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `success`: Success (boolean)

### `getPerson`

**Get Person.** Fetches the full record of a single Folk person (contact) by their person ID. Use when you already have the person ID and need their current details; if you only have a name or email, find the ID first with List People. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person. Pick a person from your Folk workspace. Type to search by name. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `data`: Person
- `data.id`: Person ID
- `data.fullName`: Full Name
- `data.firstName`: First Name
- `data.lastName`: Last Name
- `data.jobTitle`: Job Title
- `data.description`: Description
- `data.birthday`: Birthday (date)
- `data.gender`: Gender
- `data.createdAt`: Created At (datetime)
- `data.createdBy`: Created By
- `data.createdBy.id`: User ID
- `data.createdBy.fullName`: Full Name
- `data.createdBy.email`: Email (email)
- `data.groups`: Groups
- `data.groups[].id`: Group ID
- `data.groups[].name`: Group Name
- `data.companies`: Companies
- `data.companies[].id`: Company ID
- `data.companies[].name`: Company Name
- `data.emails`: Emails
- `data.phones`: Phones
- `data.urls`: URLs
- `data.addresses`: Addresses
- `data.customFieldValues`: Custom Field Values (an object whose keys vary)
- `data.interactionMetadata`: Interaction Metadata
- `data.interactionMetadata.user`: Your Interactions
- `data.interactionMetadata.user.approximateCount`: Approximate Count (number)
- `data.interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `data.interactionMetadata.workspace`: Workspace Interactions
- `data.interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `data.interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)
- `success`: Success (boolean)

### `custom_api_call`

**Custom API Call.** Sends any request to the Folk API at https://api.folk.app with the connection API key, for endpoints the other actions do not cover. Returns the status, headers and body. Can change data depending on the method. Needs authentication.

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body

### `create_company_ai`

**Create Company.** Creates a company in Folk with a name and any of: description, industry, employee range, foundation year, funding, emails, phones, URLs, addresses, groups and group custom field values. Folk does not de-duplicate: check with Search Companies first. Pass an Idempotency Key to make a retry return the first result instead of a duplicate. Returns the created company with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Company name. |
| `description` | string | no |  | Description. Short description. |
| `industry` | string | no |  | Industry. Industry. |
| `employeeRange` | string | no |  | Employee Range. Company size. One of `"1-10"`, `"11-50"`, `"51-200"`, `"201-500"`, `"501-1000"`, `"1001-5000"`, `"5001-10000"`, `"10000+"`. |
| `foundationYear` | string | no |  | Foundation Year. Year founded, as YYYY. |
| `fundingRaised` | number | no |  | Funding Raised (USD). Total funding raised in USD. |
| `lastFundingDate` | string | no |  | Last Funding Date. Date of the last funding round, YYYY-MM-DD. |
| `emails` | array | no |  | Emails. Email addresses (max 20); the first is primary. |
| `phones` | array | no |  | Phones. Phone numbers (max 20). |
| `urls` | array | no |  | URLs. Website URLs (max 20); the first is primary. |
| `addresses` | array | no |  | Addresses. Postal addresses (max 20). |
| `groupIds` | array | no |  | Group IDs. IDs of groups (grp_...) to put the company in. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Optional group custom fields as {"grp_...": {"Field Name": value}}. Text/number/date: a value; single select: the option label; multiple select: a list of labels; contact, user or object fields: a list of {"id": "..."}. null or [] clears a field. Get field names from List Group Custom Fields. Group… |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Company ID
- `name`: Name
- `description`: Description
- `industry`: Industry
- `employeeRange`: Employee Range
- `foundationYear`: Foundation Year
- `fundingRaised`: Funding Raised (number)
- `lastFundingDate`: Last Funding Date (date)
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)

### `create_group_object`

**Create Group Object (Deal).** Creates an object (for example a deal) of the given type in a Folk group, with a name, linked people and companies, and custom field values such as Status or Amount. Each call adds an object; pass an Idempotency Key so a retry returns the first one. Returns the object with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID of the group the objects live in (grp_...). |
| `objectType` | string | yes |  | Object Type. Object type name as shown in the group, e.g. Deals. |
| `name` | string | yes |  | Name. Object name, e.g. the deal title. |
| `personIds` | array | no |  | Person IDs. People in this group to link (per_...); Folk ignores records outside the group. |
| `companyIds` | array | no |  | Company IDs. Companies in this group to link (com_...); Folk ignores records outside the group. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Object fields as {"Field Name": value}, e.g. {"Status": "Qualified", "Amount": 5000}. null clears a field. Get names from List Group Custom Fields with the object type. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Object ID
- `name`: Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `people`: People
- `people[].id`: Person ID
- `people[].fullName`: Full Name
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `customFieldValues`: Custom Field Values (an object whose keys vary)

### `create_note`

**Create Note.** Adds a Markdown note to a Folk person (per_...), company (com_...) or object such as a deal (obj_...). Visibility is public (whole workspace, default) or private (only the API key owner). Give Parent Note ID to post a reply. Each call adds a new note; pass an Idempotency Key to make a retry return the first note instead. Returns the note with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityId` | string | yes |  | Record ID. ID of the person, company or object the note belongs to. |
| `content` | string | yes |  | Content. Note text; Markdown is supported. |
| `visibility` | string | no |  | Visibility. public: the whole workspace sees it (default). private: only the API key owner. One of `"public"`, `"private"`. |
| `parentNoteId` | string | no |  | Parent Note ID. Optional note ID to reply to. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Note ID
- `content`: Content
- `visibility`: Visibility
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name
- `author`: Author
- `author.type`: Author Type
- `author.id`: Author ID
- `author.fullName`: Author Name
- `author.email`: Author Email (email)
- `parentNote`: Parent Note
- `parentNote.id`: Parent Note ID
- `createdAt`: Created At (datetime)

### `create_person_ai`

**Create Person.** Creates a person in Folk with any of: name, job title, description, birthday, gender, emails, phones, URLs, addresses, company links (by ID or by name, which creates the company if missing), groups and group custom field values. Give at least a name or an email. Folk does not de-duplicate: search with Search People first. Pass an Idempotency Key to make a retry return the first result instead of a duplicate. Returns the created person with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | no |  | First Name. First name. |
| `lastName` | string | no |  | Last Name. Last name. |
| `fullName` | string | no |  | Full Name. Full name. Use instead of first and last name when you only have one name string. |
| `jobTitle` | string | no |  | Job Title. Job title. |
| `description` | string | no |  | Description. Short description or bio. |
| `birthday` | string | no |  | Birthday. Birthday as YYYY-MM-DD. |
| `gender` | string | no |  | Gender. Gender. One of `"Male"`, `"Female"`, `"Unknown"`, `"Other"`. |
| `emails` | array | no |  | Emails. Email addresses (max 20); the first is primary. |
| `phones` | array | no |  | Phones. Phone numbers (max 20); the first is primary. |
| `urls` | array | no |  | URLs. Website or profile URLs (max 20). |
| `addresses` | array | no |  | Addresses. Postal addresses, one per entry (max 20). |
| `companyIds` | array | no |  | Company IDs. IDs of existing companies (com_...). The first company is primary. |
| `companyNames` | array | no |  | Company Names. Company names; Folk links a company with that name or creates it if none exists. |
| `groupIds` | array | no |  | Group IDs. IDs of groups (grp_...) to put the person in. Get them from List Groups. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Optional group custom fields as {"grp_...": {"Field Name": value}}. Text/number/date: a value; single select: the option label; multiple select: a list of labels; contact, user or object fields: a list of {"id": "..."}. null or [] clears a field. Get field names from List Group Custom Fields. Group… |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Person ID
- `fullName`: Full Name
- `firstName`: First Name
- `lastName`: Last Name
- `jobTitle`: Job Title
- `description`: Description
- `birthday`: Birthday (date)
- `gender`: Gender
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)
- `interactionMetadata`: Interaction Metadata
- `interactionMetadata.user`: Your Interactions
- `interactionMetadata.user.approximateCount`: Approximate Count (number)
- `interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `interactionMetadata.workspace`: Workspace Interactions
- `interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)

### `create_task`

**Create Task.** Creates a Folk task linked to a person (per_...), company (com_...) or object (obj_...), with a title and due date (YYYY-MM-DD), plus optional description, due time, repeat, assignees and visibility. Without assignees it goes to the API key owner. Each call adds a task; pass an Idempotency Key so a retry returns the first one. Returns the task with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityId` | string | yes |  | Record ID. ID of the person, company or object the task is about. |
| `title` | string | yes |  | Title. What needs doing. |
| `dueAt` | string | yes |  | Due Date. Due date as YYYY-MM-DD. |
| `description` | string | no |  | Description. Task details. |
| `dueTime` | string | no |  | Due Time. Time of day as HH:mm (24h), e.g. 15:00. |
| `recurrence` | string | no |  | Repeat. How often the task repeats. One of `"weekday"`, `"weekly"`, `"biweekly"`, `"monthly"`, `"quarterly"`, `"yearly"`. |
| `assignees` | array | no |  | Assignees. User IDs (usr_...) or emails of workspace users; use one kind only. If empty on create, Folk assigns the API key owner. |
| `isPublic` | string | no |  | Visible To Everyone. Yes: the whole workspace sees the task. No: only assignees. Empty leaves it as is (new tasks: Folk default, visible). One of `"yes"`, `"no"`. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Task ID
- `title`: Title
- `description`: Description
- `dueAt`: Due Date (date)
- `dueTime`: Due Time
- `completedAt`: Completed At (datetime)
- `recurrenceFrequency`: Recurrence
- `isPublic`: Public (boolean)
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name
- `assignedUsers`: Assigned Users
- `assignedUsers[].id`: User ID
- `assignedUsers[].fullName`: Full Name
- `assignedUsers[].email`: Email (email)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)

### `delete_company`

**Delete Company.** Permanently deletes one Folk company by ID (com_...). Cannot be undone; confirm the ID with Get Company first. A second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company ID. ID of the company to delete (com_...). |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Company ID

### `delete_group_object`

**Delete Group Object (Deal).** Permanently deletes one Folk group object (for example a deal) by ID. Cannot be undone; confirm the ID with List Group Objects first. A second call fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID of the group the objects live in (grp_...). |
| `objectType` | string | yes |  | Object Type. Object type name as shown in the group, e.g. Deals. |
| `objectId` | string | yes |  | Object ID. ID of the object to delete (obj_...). |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Object ID

### `delete_note`

**Delete Note.** Permanently deletes one Folk note by ID. Cannot be undone. A second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `noteId` | string | yes |  | Note ID. ID of the note to delete. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Note ID

### `delete_person`

**Delete Person.** Permanently deletes one Folk person by ID (per_...). Cannot be undone; confirm the ID with Get Person first. A second call for the same ID fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID. ID of the person to delete (per_...). |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Person ID

### `delete_task`

**Delete Task.** Permanently deletes one Folk task by ID. To finish a task instead, use Update Task with Status done. A second call fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. ID of the task to delete. |

Output fields:

- `deleted`: Deleted (boolean)
- `id`: Task ID

### `get_company_ai`

**Get Company.** Returns one Folk company by ID (com_...): name, description, industry, employee range, foundation year, funding, emails, phones, URLs, addresses, groups and custom field values. Use Search Companies to find the ID from a name. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company ID. ID of the company (com_...). |

Output fields:

- `id`: Company ID
- `name`: Name
- `description`: Description
- `industry`: Industry
- `employeeRange`: Employee Range
- `foundationYear`: Foundation Year
- `fundingRaised`: Funding Raised (number)
- `lastFundingDate`: Last Funding Date (date)
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)

### `get_current_user`

**Get Current User.** Returns the Folk user behind the connection (id usr_..., full name, email), e.g. to assign tasks to yourself. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `fullName`: Full Name
- `email`: Email (email)

### `get_note`

**Get Note.** Returns one Folk note by ID: content, visibility, the record it belongs to, author and parent note. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `noteId` | string | yes |  | Note ID. ID of the note. |

Output fields:

- `id`: Note ID
- `content`: Content
- `visibility`: Visibility
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name
- `author`: Author
- `author.type`: Author Type
- `author.id`: Author ID
- `author.fullName`: Author Name
- `author.email`: Author Email (email)
- `parentNote`: Parent Note
- `parentNote.id`: Parent Note ID
- `createdAt`: Created At (datetime)

### `get_person_ai`

**Get Person.** Returns one Folk person by ID (per_...): names, job title, emails, phones, URLs, addresses, companies, groups, custom field values and interaction stats. Use Search People to find the ID from a name or email. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID. ID of the person (per_...). |

Output fields:

- `id`: Person ID
- `fullName`: Full Name
- `firstName`: First Name
- `lastName`: Last Name
- `jobTitle`: Job Title
- `description`: Description
- `birthday`: Birthday (date)
- `gender`: Gender
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)
- `interactionMetadata`: Interaction Metadata
- `interactionMetadata.user`: Your Interactions
- `interactionMetadata.user.approximateCount`: Approximate Count (number)
- `interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `interactionMetadata.workspace`: Workspace Interactions
- `interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)

### `list_group_custom_fields`

**List Group Custom Fields.** Lists a Folk group's custom fields (name, type, select options) for people, companies or an object type such as "Deals". Use the names and option labels to fill Custom Field Values or custom field filters. Paged with hasMore and nextCursor. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID of the group (grp_...). Get it from List Groups. |
| `entityType` | string | yes |  | Record Type. person, company, or an object type name such as Deals. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Custom Fields
- `items[].name`: Field Name
- `items[].type`: Field Type
- `items[].options`: Options
- `items[].options[].id`: Option ID
- `items[].options[].label`: Label
- `items[].options[].color`: Color
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_group_objects`

**List Group Objects (Deals).** Lists objects of one type (for example Deals) in a Folk group, one page at a time with hasMore and nextCursor. Optional Name Contains and Extra Filters, e.g. {"field": "customFieldValues.Status", "operator": "in", "value": "Qualified"}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID of the group the objects live in (grp_...). |
| `objectType` | string | yes |  | Object Type. Object type name as shown in the group, e.g. Deals. |
| `name` | string | no |  | Name Contains. Text the object name contains. |
| `extraFilters` | JSON | no |  | Extra Filters. Optional extra Folk filters as a JSON array of {"field", "operator", "value", "subKey"?}. Operators: eq, not_eq, like, not_like, gt, lt, in, not_in, all, empty, not_empty. Example: [{"field": "customFieldValues.Status", "operator": "in", "value": "Qualified"}]. |
| `combinator` | string | no |  | Combine Filters With. AND (default) returns records matching every filter; OR returns records matching any filter. One of `"and"`, `"or"`. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Objects
- `items[].id`: Object ID
- `items[].name`: Name
- `items[].companies`: Companies
- `items[].companies[].id`: Company ID
- `items[].companies[].name`: Company Name
- `items[].people`: People
- `items[].people[].id`: Person ID
- `items[].people[].fullName`: Full Name
- `items[].createdAt`: Created At (datetime)
- `items[].createdBy`: Created By
- `items[].createdBy.id`: User ID
- `items[].createdBy.fullName`: Full Name
- `items[].createdBy.email`: Email (email)
- `items[].customFieldValues`: Custom Field Values (an object whose keys vary)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_groups`

**List Groups.** Lists Folk groups (id grp_..., name, visibility) one page at a time with hasMore and nextCursor. Use the IDs for Group IDs, Custom Field Values, List Group Custom Fields and group objects such as deals. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Groups
- `items[].id`: Group ID
- `items[].name`: Name
- `items[].visibility`: Visibility
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_notes`

**List Notes.** Lists Folk notes the API key can see, one page at a time (hasMore and nextCursor). Filter by Record ID to get the notes of one person, company or object, by text, or by creation time. count is the number of items on this page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityId` | string | no |  | Record ID. Only notes on this person, company or object. |
| `query` | string | no |  | Text Search. Only notes containing this text. |
| `createdAfter` | string | no |  | Created After. ISO date-time; notes created after it. |
| `createdBefore` | string | no |  | Created Before. ISO date-time; notes created before it. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Notes
- `items[].id`: Note ID
- `items[].content`: Content
- `items[].visibility`: Visibility
- `items[].entity`: Linked Record
- `items[].entity.id`: Record ID
- `items[].entity.entityType`: Record Type
- `items[].entity.fullName`: Record Name
- `items[].author`: Author
- `items[].author.type`: Author Type
- `items[].author.id`: Author ID
- `items[].author.fullName`: Author Name
- `items[].author.email`: Author Email (email)
- `items[].parentNote`: Parent Note
- `items[].parentNote.id`: Parent Note ID
- `items[].createdAt`: Created At (datetime)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_tasks`

**List Tasks.** Lists Folk tasks one page at a time (hasMore and nextCursor). Filter by Record ID (tasks on one person, company or object), Assignee User ID, Only Mine, Status (open or done) and due date range. count is the number of items on this page. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityId` | string | no |  | Record ID. Only tasks on this person, company or object. |
| `assigneeUserId` | string | no |  | Assignee User ID. Only tasks assigned to this user (usr_...). |
| `onlyMine` | boolean | no |  | Only Mine. Only tasks assigned to the API key owner. |
| `status` | string | no |  | Status. open: not completed. done: completed. Empty: both. One of `"open"`, `"done"`. |
| `dueAfter` | string | no |  | Due After. YYYY-MM-DD. |
| `dueBefore` | string | no |  | Due Before. YYYY-MM-DD. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Tasks
- `items[].id`: Task ID
- `items[].title`: Title
- `items[].description`: Description
- `items[].dueAt`: Due Date (date)
- `items[].dueTime`: Due Time
- `items[].completedAt`: Completed At (datetime)
- `items[].recurrenceFrequency`: Recurrence
- `items[].isPublic`: Public (boolean)
- `items[].entity`: Linked Record
- `items[].entity.id`: Record ID
- `items[].entity.entityType`: Record Type
- `items[].entity.fullName`: Record Name
- `items[].assignedUsers`: Assigned Users
- `items[].assignedUsers[].id`: User ID
- `items[].assignedUsers[].fullName`: Full Name
- `items[].assignedUsers[].email`: Email (email)
- `items[].createdBy`: Created By
- `items[].createdBy.id`: User ID
- `items[].createdBy.fullName`: Full Name
- `items[].createdBy.email`: Email (email)
- `items[].createdAt`: Created At (datetime)
- `items[].updatedAt`: Updated At (datetime)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `list_users`

**List Users.** Lists Folk workspace users (id usr_..., full name, email) one page at a time with hasMore and nextCursor; use the IDs or emails as task assignees. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Users
- `items[].id`: User ID
- `items[].fullName`: Full Name
- `items[].email`: Email (email)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `log_interaction`

**Log Interaction.** Logs a past interaction (call, meeting, message, coffee, lunch, event, drink, or a channel such as linkedin, whatsapp, slack) on a Folk person (per_...) or company (com_...), with a title, content and date-time; it updates their last-interaction stats. Folk marks this API as beta. Each call adds an entry; pass an Idempotency Key so a retry returns the first one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityId` | string | yes |  | Record ID. ID of the person (per_...) or company (com_...). |
| `title` | string | yes |  | Title. Short title, e.g. "Intro call". |
| `content` | string | yes |  | Content. What happened. |
| `dateTime` | string | no |  | Date and Time. When it happened, ISO 8601. Defaults to now. |
| `type` | string | no |  | Type. Kind of interaction. Defaults to call. One of `"call"`, `"meeting"`, `"message"`, `"coffee"`, `"lunch"`, `"event"`, `"drink"`, `"whatsapp"`, `"twitter"`, `"linkedin"`, `"instagram"`, `"hangout"`, `"tiktok"`, `"skype"`, `"slack"`, `"iMessage"`, `"fbMessenger"`, `"signal"`, `"discord"`, `"wechat"`, `"telegram"`, `"viber"`. |
| `idempotencyKey` | string | no |  | Idempotency Key. Optional unique key (max 255 characters). If the same request is sent again with the same key, Folk returns the first result instead of creating a duplicate. Reuse the key only when retrying the same request. |

Output fields:

- `id`: Interaction ID
- `title`: Title
- `content`: Content
- `type`: Type
- `dateTime`: Date and Time (datetime)
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name

### `search_companies`

**Search Companies.** Searches Folk companies and returns one page (up to 100) with hasMore and nextCursor; pass nextCursor back as Cursor to read further pages. Text filters are contains-matches. Extra Filters accept any Folk company filter, e.g. {"field": "customFieldValues.grp_....Status", "operator": "in", "value": "Customer"}. With no filters it lists every company. count is the number of items on this page, not a total. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name Contains. Text the company name contains. |
| `email` | string | no |  | Email Contains. Text an email contains. |
| `url` | string | no |  | URL Contains. Text a website URL contains, e.g. "acme.com". |
| `industry` | string | no |  | Industry Contains. Text the industry contains. |
| `groupId` | string | no |  | Group ID. Only companies in this group (grp_...). |
| `createdAfter` | string | no |  | Created After. YYYY-MM-DD; companies created after this day. |
| `createdBefore` | string | no |  | Created Before. YYYY-MM-DD; companies created before this day. |
| `extraFilters` | JSON | no |  | Extra Filters. Optional extra Folk filters as a JSON array of {"field", "operator", "value", "subKey"?}. Operators: eq, not_eq, like, not_like, gt, lt, in, not_in, all, empty, not_empty. Example: [{"field": "employeeRange", "operator": "eq", "value": "11-50"}]. |
| `combinator` | string | no |  | Combine Filters With. AND (default) returns records matching every filter; OR returns records matching any filter. One of `"and"`, `"or"`. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: Companies
- `items[].id`: Company ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].industry`: Industry
- `items[].employeeRange`: Employee Range
- `items[].foundationYear`: Foundation Year
- `items[].fundingRaised`: Funding Raised (number)
- `items[].lastFundingDate`: Last Funding Date (date)
- `items[].createdAt`: Created At (datetime)
- `items[].createdBy`: Created By
- `items[].createdBy.id`: User ID
- `items[].createdBy.fullName`: Full Name
- `items[].createdBy.email`: Email (email)
- `items[].groups`: Groups
- `items[].groups[].id`: Group ID
- `items[].groups[].name`: Group Name
- `items[].emails`: Emails
- `items[].phones`: Phones
- `items[].urls`: URLs
- `items[].addresses`: Addresses
- `items[].customFieldValues`: Custom Field Values (an object whose keys vary)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `search_people`

**Search People.** Searches Folk people and returns one page (up to 100) with hasMore and nextCursor; pass nextCursor back as Cursor to read further pages. Text filters are contains-matches. Company ID and Group ID match people linked to that company or in that group. Extra Filters accept any Folk filter, e.g. a group custom field: {"field": "customFieldValues.grp_....Status", "operator": "in", "value": "Lead"}. With no filters it lists everyone. count is the number of items on this page, not a total. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name Contains. Text the full name contains. |
| `email` | string | no |  | Email Contains. Text an email contains, e.g. "@acme.com". |
| `phone` | string | no |  | Phone Contains. Text a phone number contains. |
| `jobTitle` | string | no |  | Job Title Contains. Text the job title contains. |
| `companyId` | string | no |  | Company ID. Only people linked to this company (com_...). |
| `groupId` | string | no |  | Group ID. Only people in this group (grp_...). |
| `createdAfter` | string | no |  | Created After. YYYY-MM-DD; people created after this day. |
| `createdBefore` | string | no |  | Created Before. YYYY-MM-DD; people created before this day. |
| `extraFilters` | JSON | no |  | Extra Filters. Optional extra Folk filters as a JSON array of {"field", "operator", "value", "subKey"?}. Operators: eq, not_eq, like, not_like, gt, lt, in, not_in, all, empty, not_empty. Example: [{"field": "customFieldValues.grp_123.Status", "operator": "in", "value": "Lead"}]. |
| `combinator` | string | no |  | Combine Filters With. AND (default) returns records matching every filter; OR returns records matching any filter. One of `"and"`, `"or"`. |
| `limit` | number | no |  | Limit. How many results to return on this page (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. Next Cursor from the previous result. Empty for the first page. |

Output fields:

- `items`: People
- `items[].id`: Person ID
- `items[].fullName`: Full Name
- `items[].firstName`: First Name
- `items[].lastName`: Last Name
- `items[].jobTitle`: Job Title
- `items[].description`: Description
- `items[].birthday`: Birthday (date)
- `items[].gender`: Gender
- `items[].createdAt`: Created At (datetime)
- `items[].createdBy`: Created By
- `items[].createdBy.id`: User ID
- `items[].createdBy.fullName`: Full Name
- `items[].createdBy.email`: Email (email)
- `items[].groups`: Groups
- `items[].groups[].id`: Group ID
- `items[].groups[].name`: Group Name
- `items[].companies`: Companies
- `items[].companies[].id`: Company ID
- `items[].companies[].name`: Company Name
- `items[].emails`: Emails
- `items[].phones`: Phones
- `items[].urls`: URLs
- `items[].addresses`: Addresses
- `items[].customFieldValues`: Custom Field Values (an object whose keys vary)
- `items[].interactionMetadata`: Interaction Metadata
- `items[].interactionMetadata.user`: Your Interactions
- `items[].interactionMetadata.user.approximateCount`: Approximate Count (number)
- `items[].interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `items[].interactionMetadata.workspace`: Workspace Interactions
- `items[].interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `items[].interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)
- `count`: Items On This Page (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor

### `update_company_ai`

**Update Company.** Updates a Folk company by ID (com_...). Only fields you give change; omitted fields stay as they are. Lists (emails, phones, URLs, addresses, groups) replace the whole current list, so read the company first with Get Company and include values to keep. An empty list keeps the current values. To empty emails, phones, URLs, addresses or groups, name them in Clear Fields (leaving a group deletes its custom field values); the Folk API does not blank company text or number fields once set, so overwrite them instead. Custom Field Values update only the named fields; their groups are added while the company keeps existing groups. Returns the updated company. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company ID. ID of the company to update (com_...). |
| `name` | string | no |  | Name. New company name. |
| `description` | string | no |  | Description. Short description. |
| `industry` | string | no |  | Industry. Industry. |
| `employeeRange` | string | no |  | Employee Range. Company size. One of `"1-10"`, `"11-50"`, `"51-200"`, `"201-500"`, `"501-1000"`, `"1001-5000"`, `"5001-10000"`, `"10000+"`. |
| `foundationYear` | string | no |  | Foundation Year. Year founded, as YYYY. |
| `fundingRaised` | number | no |  | Funding Raised (USD). Total funding raised in USD. |
| `lastFundingDate` | string | no |  | Last Funding Date. Date of the last funding round, YYYY-MM-DD. |
| `emails` | array | no |  | Emails. Email addresses (max 20); the first is primary. Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `phones` | array | no |  | Phones. Phone numbers (max 20). Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `urls` | array | no |  | URLs. Website URLs (max 20); the first is primary. Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `addresses` | array | no |  | Addresses. Postal addresses (max 20). Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `groupIds` | array | no |  | Group IDs. IDs of groups (grp_...) to put the company in. Replaces all current groups, so include the ones to keep. Empty keeps the current groups; to remove all, pick groups in Clear Fields. Leaving a group also deletes its custom field values. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Optional group custom fields as {"grp_...": {"Field Name": value}}. Text/number/date: a value; single select: the option label; multiple select: a list of labels; contact, user or object fields: a list of {"id": "..."}. null or [] clears a field. Get field names from List Group Custom Fields. Group… |
| `clearFields` | array | no |  | Clear Fields. Fields to empty. A field listed here is cleared even if a value is also given for it. One of `"emails"`, `"phones"`, `"urls"`, `"addresses"`, `"groups"`. |

Output fields:

- `id`: Company ID
- `name`: Name
- `description`: Description
- `industry`: Industry
- `employeeRange`: Employee Range
- `foundationYear`: Foundation Year
- `fundingRaised`: Funding Raised (number)
- `lastFundingDate`: Last Funding Date (date)
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)

### `update_group_object`

**Update Group Object (Deal).** Updates a Folk group object (for example a deal) by ID. Only fields you give change; Person IDs and Company IDs replace the current links (an empty list keeps them; to unlink everyone, name people or companies in Clear Fields); Custom Field Values change only the named fields. Returns the updated object. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. ID of the group the objects live in (grp_...). |
| `objectType` | string | yes |  | Object Type. Object type name as shown in the group, e.g. Deals. |
| `objectId` | string | yes |  | Object ID. ID of the object to update (obj_...). |
| `name` | string | no |  | Name. New name. |
| `personIds` | array | no |  | Person IDs. People in this group to link (per_...); Folk ignores records outside the group. Replaces the current links. Empty keeps them; to remove all, pick the list in Clear Fields. |
| `companyIds` | array | no |  | Company IDs. Companies in this group to link (com_...); Folk ignores records outside the group. Replaces the current links. Empty keeps them; to remove all, pick the list in Clear Fields. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Object fields as {"Field Name": value}, e.g. {"Status": "Qualified", "Amount": 5000}. null clears a field. Get names from List Group Custom Fields with the object type. |
| `clearFields` | array | no |  | Clear Fields. Links to remove. A list named here is emptied even if IDs are also given for it. One of `"people"`, `"companies"`. |

Output fields:

- `id`: Object ID
- `name`: Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `people`: People
- `people[].id`: Person ID
- `people[].fullName`: Full Name
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `customFieldValues`: Custom Field Values (an object whose keys vary)

### `update_note`

**Update Note.** Updates a Folk note by ID: new Markdown content (replaces the whole text) and/or visibility (public or private). Omitted fields stay as they are. Returns the updated note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `noteId` | string | yes |  | Note ID. ID of the note to update. |
| `content` | string | no |  | Content. New note text (replaces the old text). |
| `visibility` | string | no |  | Visibility. public or private. Leave empty to keep the current visibility. One of `"public"`, `"private"`. |

Output fields:

- `id`: Note ID
- `content`: Content
- `visibility`: Visibility
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name
- `author`: Author
- `author.type`: Author Type
- `author.id`: Author ID
- `author.fullName`: Author Name
- `author.email`: Author Email (email)
- `parentNote`: Parent Note
- `parentNote.id`: Parent Note ID
- `createdAt`: Created At (datetime)

### `update_person_ai`

**Update Person.** Updates a Folk person by ID (per_...). Only fields you give change; omitted fields stay as they are. Lists (emails, phones, URLs, addresses, companies, groups) replace the whole current list, so read the person first with Get Person and include values to keep. An empty list keeps the current values. To empty a field or remove all groups, name it in Clear Fields; leaving a group deletes its custom field values. Custom Field Values update only the named fields; their groups are added while the person keeps existing groups. Returns the updated person. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID. ID of the person to update (per_...). |
| `firstName` | string | no |  | First Name. First name. |
| `lastName` | string | no |  | Last Name. Last name. |
| `fullName` | string | no |  | Full Name. Full name. Use instead of first and last name when you only have one name string. |
| `jobTitle` | string | no |  | Job Title. Job title. |
| `description` | string | no |  | Description. Short description or bio. |
| `birthday` | string | no |  | Birthday. Birthday as YYYY-MM-DD. |
| `gender` | string | no |  | Gender. Gender. One of `"Male"`, `"Female"`, `"Unknown"`, `"Other"`. |
| `emails` | array | no |  | Emails. Email addresses (max 20); the first is primary. Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `phones` | array | no |  | Phones. Phone numbers (max 20); the first is primary. Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `urls` | array | no |  | URLs. Website or profile URLs (max 20). Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `addresses` | array | no |  | Addresses. Postal addresses, one per entry (max 20). Replaces the whole current list, so include existing values you want to keep. Empty keeps the current list; use Clear Fields to empty it. |
| `companyIds` | array | no |  | Company IDs. IDs of existing companies (com_...). The first company is primary. Company IDs and names together replace all current company links. Empty keeps the current links; use Clear Fields to remove them. |
| `companyNames` | array | no |  | Company Names. Company names; Folk links a company with that name or creates it if none exists. Company IDs and names together replace all current company links. Empty keeps the current links; use Clear Fields to remove them. |
| `groupIds` | array | no |  | Group IDs. IDs of groups (grp_...) to put the person in. Get them from List Groups. Replaces all current groups, so include the ones to keep. Empty keeps the current groups; to remove all, pick groups in Clear Fields. Leaving a group also deletes its custom field values. |
| `customFieldValues` | JSON | no |  | Custom Field Values. Optional group custom fields as {"grp_...": {"Field Name": value}}. Text/number/date: a value; single select: the option label; multiple select: a list of labels; contact, user or object fields: a list of {"id": "..."}. null or [] clears a field. Get field names from List Group Custom Fields. Group… |
| `clearFields` | array | no |  | Clear Fields. Fields to empty. A field listed here is cleared even if a value is also given for it. One of `"jobTitle"`, `"description"`, `"birthday"`, `"gender"`, `"emails"`, `"phones"`, `"urls"`, `"addresses"`, `"companies"`, `"groups"`. |

Output fields:

- `id`: Person ID
- `fullName`: Full Name
- `firstName`: First Name
- `lastName`: Last Name
- `jobTitle`: Job Title
- `description`: Description
- `birthday`: Birthday (date)
- `gender`: Gender
- `createdAt`: Created At (datetime)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `groups`: Groups
- `groups[].id`: Group ID
- `groups[].name`: Group Name
- `companies`: Companies
- `companies[].id`: Company ID
- `companies[].name`: Company Name
- `emails`: Emails
- `phones`: Phones
- `urls`: URLs
- `addresses`: Addresses
- `customFieldValues`: Custom Field Values (an object whose keys vary)
- `interactionMetadata`: Interaction Metadata
- `interactionMetadata.user`: Your Interactions
- `interactionMetadata.user.approximateCount`: Approximate Count (number)
- `interactionMetadata.user.lastInteractedAt`: Last Interacted At (datetime)
- `interactionMetadata.workspace`: Workspace Interactions
- `interactionMetadata.workspace.approximateCount`: Approximate Count (number)
- `interactionMetadata.workspace.lastInteractedAt`: Last Interacted At (datetime)

### `update_task`

**Update Task.** Updates a Folk task by ID. Only fields you give change. Status "done" marks it completed now (or at Completed At); "todo" reopens it. Assignees replace the current assignees. Clear Due Time and Clear Description empty those fields. Returns the task after all changes. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. ID of the task to update. |
| `title` | string | no |  | Title. New title. |
| `dueAt` | string | no |  | Due Date. New due date, YYYY-MM-DD. |
| `entityId` | string | no |  | Record ID. Move the task to this person, company or object. |
| `description` | string | no |  | Description. Task details. |
| `dueTime` | string | no |  | Due Time. Time of day as HH:mm (24h), e.g. 15:00. |
| `recurrence` | string | no |  | Repeat. How often the task repeats. One of `"weekday"`, `"weekly"`, `"biweekly"`, `"monthly"`, `"quarterly"`, `"yearly"`. |
| `assignees` | array | no |  | Assignees. User IDs (usr_...) or emails of workspace users; use one kind only. If empty on create, Folk assigns the API key owner. |
| `isPublic` | string | no |  | Visible To Everyone. Yes: the whole workspace sees the task. No: only assignees. Empty leaves it as is (new tasks: Folk default, visible). One of `"yes"`, `"no"`. |
| `status` | string | no |  | Status. done completes the task; todo reopens it. Empty keeps it. One of `"done"`, `"todo"`. |
| `completedAt` | string | no |  | Completed At. With Status done: completion time (ISO). Defaults to now. |
| `clearDueTime` | boolean | no |  | Clear Due Time. Remove the due time. |
| `clearDescription` | boolean | no |  | Clear Description. Remove the description. |

Output fields:

- `id`: Task ID
- `title`: Title
- `description`: Description
- `dueAt`: Due Date (date)
- `dueTime`: Due Time
- `completedAt`: Completed At (datetime)
- `recurrenceFrequency`: Recurrence
- `isPublic`: Public (boolean)
- `entity`: Linked Record
- `entity.id`: Record ID
- `entity.entityType`: Record Type
- `entity.fullName`: Record Name
- `assignedUsers`: Assigned Users
- `assignedUsers[].id`: User ID
- `assignedUsers[].fullName`: Full Name
- `assignedUsers[].email`: Email (email)
- `createdBy`: Created By
- `createdBy.id`: User ID
- `createdBy.fullName`: Full Name
- `createdBy.email`: Email (email)
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
