# Twenty

Open-source CRM platform.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-twenty'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect to your Twenty CRM instance.
>
> 1. Log in to your Twenty workspace.
> 2. Go to **Settings** → **APIs & Webhooks**.
> 3. Click **+ Create API key**, give it a name (e.g. "Activepieces"), and copy the generated key.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes |  | Instance URL. The URL of your Twenty instance (e.g. https://app.twenty.com). |
| `api_key` | string | yes |  | API Key. |

## Actions

### `create_contact`

**Create Contact.** Creates a new person (contact) in Twenty CRM. Use when adding a known individual to the CRM; first name is required, last name and primary email are optional. Not idempotent: each call inserts a new record with no de-duplication, so repeated calls create duplicate people. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstName` | string | yes |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. |

Output fields:

- `data.createPerson`: Person
- `data.createPerson.id`: Person ID
- `data.createPerson.name`: Name
- `data.createPerson.name.firstName`: First Name
- `data.createPerson.name.lastName`: Last Name
- `data.createPerson.emails`: Emails
- `data.createPerson.emails.primaryEmail`: Primary Email (email)
- `data.createPerson.emails.additionalEmails`: Additional Emails
- `data.createPerson.phones`: Phones
- `data.createPerson.phones.primaryPhoneNumber`: Primary Phone Number
- `data.createPerson.phones.primaryPhoneCountryCode`: Country Code
- `data.createPerson.phones.primaryPhoneCallingCode`: Calling Code
- `data.createPerson.jobTitle`: Job Title
- `data.createPerson.companyId`: Company ID
- `data.createPerson.linkedinLink`: LinkedIn
- `data.createPerson.linkedinLink.primaryLinkUrl`: URL (url)
- `data.createPerson.linkedinLink.primaryLinkLabel`: Label
- `data.createPerson.avatarUrl`: Avatar URL (image)
- `data.createPerson.position`: Position (number)
- `data.createPerson.createdBy`: Created By
- `data.createPerson.createdBy.source`: Source
- `data.createPerson.createdBy.name`: Name
- `data.createPerson.createdBy.workspaceMemberId`: Workspace Member ID
- `data.createPerson.updatedBy`: Updated By
- `data.createPerson.updatedBy.source`: Source
- `data.createPerson.updatedBy.name`: Name
- `data.createPerson.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.createPerson.createdAt`: Created At (datetime)
- `data.createPerson.updatedAt`: Updated At (datetime)
- `data.createPerson.deletedAt`: Deleted At (datetime)

### `create_company`

**Create Company.** Creates a new company in Twenty CRM. Use when adding an organization to the CRM; company name is required, with optional domain, address, and employee count. Not idempotent: each call inserts a new record with no de-duplication, so repeated calls create duplicate companies. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Company Name. |
| `domainName` | string | no |  | Domain Name. The company website domain (e.g. acme.com). |
| `address` | string | no |  | Address. |
| `employees` | number | no |  | Number of Employees. |

Output fields:

- `data.createCompany`: Company
- `data.createCompany.id`: Company ID
- `data.createCompany.name`: Name
- `data.createCompany.domainName`: Domain
- `data.createCompany.domainName.primaryLinkUrl`: URL (url)
- `data.createCompany.domainName.primaryLinkLabel`: Label
- `data.createCompany.address`: Address
- `data.createCompany.address.addressStreet1`: Street 1
- `data.createCompany.address.addressStreet2`: Street 2
- `data.createCompany.address.addressCity`: City
- `data.createCompany.address.addressState`: State
- `data.createCompany.address.addressPostcode`: Postcode
- `data.createCompany.address.addressCountry`: Country
- `data.createCompany.address.addressLat`: Latitude (number)
- `data.createCompany.address.addressLng`: Longitude (number)
- `data.createCompany.linkedinLink`: LinkedIn
- `data.createCompany.linkedinLink.primaryLinkUrl`: URL (url)
- `data.createCompany.linkedinLink.primaryLinkLabel`: Label
- `data.createCompany.annualRevenue`: Annual Revenue
- `data.createCompany.annualRevenue.amountMicros`: Amount (Micros) (number)
- `data.createCompany.annualRevenue.currencyCode`: Currency Code
- `data.createCompany.accountOwnerId`: Account Owner ID
- `data.createCompany.position`: Position (number)
- `data.createCompany.createdBy`: Created By
- `data.createCompany.createdBy.source`: Source
- `data.createCompany.createdBy.name`: Name
- `data.createCompany.createdBy.workspaceMemberId`: Workspace Member ID
- `data.createCompany.updatedBy`: Updated By
- `data.createCompany.updatedBy.source`: Source
- `data.createCompany.updatedBy.name`: Name
- `data.createCompany.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.createCompany.createdAt`: Created At (datetime)
- `data.createCompany.updatedAt`: Updated At (datetime)
- `data.createCompany.deletedAt`: Deleted At (datetime)

### `create_opportunity`

**Create Opportunity.** Creates a new opportunity (sales deal) in Twenty CRM. Use when registering a deal to track; only the opportunity name is required, with optional stage, amount, currency, close date, and a company ID to link it to an existing company. Not idempotent: each call inserts a new deal, so repeated calls create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Opportunity Name. |
| `stage` | string | no |  | Stage. The current stage of the opportunity. One of `"INCOMING"`, `"QUALIFYING"`, `"MEETING"`, `"PROPOSAL"`, `"WON"`, `"LOST"`. |
| `amount` | number | no |  | Amount. The monetary value of the deal. |
| `currency` | string | no | `"USD"` | Currency Code. ISO 4217 currency code (e.g. USD, EUR, GBP). |
| `closeDate` | string | no |  | Close Date. Expected close date (e.g. 2026-06-30). |
| `companyId` | string | no |  | Company ID. The ID of the company associated with this opportunity. |

Output fields:

- `data.createOpportunity`: Opportunity
- `data.createOpportunity.id`: Opportunity ID
- `data.createOpportunity.name`: Name
- `data.createOpportunity.stage`: Stage
- `data.createOpportunity.amount`: Amount
- `data.createOpportunity.amount.amountMicros`: Amount (Micros) (number)
- `data.createOpportunity.amount.currencyCode`: Currency Code
- `data.createOpportunity.closeDate`: Close Date (datetime)
- `data.createOpportunity.companyId`: Company ID
- `data.createOpportunity.pointOfContactId`: Point of Contact ID
- `data.createOpportunity.ownerId`: Owner ID
- `data.createOpportunity.position`: Position (number)
- `data.createOpportunity.createdBy`: Created By
- `data.createOpportunity.createdBy.source`: Source
- `data.createOpportunity.createdBy.name`: Name
- `data.createOpportunity.createdBy.workspaceMemberId`: Workspace Member ID
- `data.createOpportunity.updatedBy`: Updated By
- `data.createOpportunity.updatedBy.source`: Source
- `data.createOpportunity.updatedBy.name`: Name
- `data.createOpportunity.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.createOpportunity.createdAt`: Created At (datetime)
- `data.createOpportunity.updatedAt`: Updated At (datetime)
- `data.createOpportunity.deletedAt`: Deleted At (datetime)

### `find_person`

**Find Person.** Looks up person records in Twenty CRM, optionally filtering by an exact-match email, first name, and/or last name. Use to resolve a person to their record ID before updating, or to check existence; leaving all filters empty returns all people. Idempotent: a read-only query with no side effects. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | no |  | Email. Filter by email address. |
| `firstName` | string | no |  | First Name. Filter by first name. |
| `lastName` | string | no |  | Last Name. Filter by last name. |

Output fields:

- `[].id`: Person ID
- `[].name`: Name
- `[].name.firstName`: First Name
- `[].name.lastName`: Last Name
- `[].emails`: Emails
- `[].emails.primaryEmail`: Primary Email (email)
- `[].emails.additionalEmails`: Additional Emails
- `[].phones`: Phones
- `[].phones.primaryPhoneNumber`: Primary Phone Number
- `[].phones.primaryPhoneCountryCode`: Country Code
- `[].phones.primaryPhoneCallingCode`: Calling Code
- `[].jobTitle`: Job Title
- `[].companyId`: Company ID
- `[].linkedinLink`: LinkedIn
- `[].linkedinLink.primaryLinkUrl`: URL (url)
- `[].linkedinLink.primaryLinkLabel`: Label
- `[].avatarUrl`: Avatar URL (image)
- `[].position`: Position (number)
- `[].createdBy`: Created By
- `[].createdBy.source`: Source
- `[].createdBy.name`: Name
- `[].createdBy.workspaceMemberId`: Workspace Member ID
- `[].updatedBy`: Updated By
- `[].updatedBy.source`: Source
- `[].updatedBy.name`: Name
- `[].updatedBy.workspaceMemberId`: Workspace Member ID
- `[].createdAt`: Created At (datetime)
- `[].updatedAt`: Updated At (datetime)
- `[].deletedAt`: Deleted At (datetime)

### `find_company`

**Find Company.** Looks up company records in Twenty CRM, optionally filtering by an exact-match company name and/or domain. Use to resolve a company to its record ID before updating or linking, or to check existence; leaving both filters empty returns all companies. Idempotent: a read-only query with no side effects. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Company Name. Filter by company name. |
| `domainName` | string | no |  | Domain Name. Filter by domain (e.g. acme.com). |

Output fields:

- `[].id`: Company ID
- `[].name`: Name
- `[].domainName`: Domain
- `[].domainName.primaryLinkUrl`: URL (url)
- `[].domainName.primaryLinkLabel`: Label
- `[].address`: Address
- `[].address.addressStreet1`: Street 1
- `[].address.addressStreet2`: Street 2
- `[].address.addressCity`: City
- `[].address.addressState`: State
- `[].address.addressPostcode`: Postcode
- `[].address.addressCountry`: Country
- `[].address.addressLat`: Latitude (number)
- `[].address.addressLng`: Longitude (number)
- `[].linkedinLink`: LinkedIn
- `[].linkedinLink.primaryLinkUrl`: URL (url)
- `[].linkedinLink.primaryLinkLabel`: Label
- `[].annualRevenue`: Annual Revenue
- `[].annualRevenue.amountMicros`: Amount (Micros) (number)
- `[].annualRevenue.currencyCode`: Currency Code
- `[].accountOwnerId`: Account Owner ID
- `[].position`: Position (number)
- `[].createdBy`: Created By
- `[].createdBy.source`: Source
- `[].createdBy.name`: Name
- `[].createdBy.workspaceMemberId`: Workspace Member ID
- `[].updatedBy`: Updated By
- `[].updatedBy.source`: Source
- `[].updatedBy.name`: Name
- `[].updatedBy.workspaceMemberId`: Workspace Member ID
- `[].createdAt`: Created At (datetime)
- `[].updatedAt`: Updated At (datetime)
- `[].deletedAt`: Deleted At (datetime)

### `update_person`

**Update Person.** Updates an existing person in Twenty CRM, identified by the required person ID (resolve it first with Find Person). Patches only the supplied first name, last name, and/or email, merging name changes with the current record; if no fields are given it simply returns the current record. Idempotent: targets a fixed ID and re-applying the same field values leaves the record unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `personId` | string | yes |  | Person ID. The ID of the person to update. Use the "Find Person" action to look this up. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. |

Output fields:

- `data.updatePerson`: Updated Person
- `data.updatePerson.id`: Person ID
- `data.updatePerson.name`: Name
- `data.updatePerson.name.firstName`: First Name
- `data.updatePerson.name.lastName`: Last Name
- `data.updatePerson.emails`: Emails
- `data.updatePerson.emails.primaryEmail`: Primary Email (email)
- `data.updatePerson.emails.additionalEmails`: Additional Emails
- `data.updatePerson.phones`: Phones
- `data.updatePerson.phones.primaryPhoneNumber`: Primary Phone Number
- `data.updatePerson.phones.primaryPhoneCountryCode`: Country Code
- `data.updatePerson.phones.primaryPhoneCallingCode`: Calling Code
- `data.updatePerson.jobTitle`: Job Title
- `data.updatePerson.companyId`: Company ID
- `data.updatePerson.linkedinLink`: LinkedIn
- `data.updatePerson.linkedinLink.primaryLinkUrl`: URL (url)
- `data.updatePerson.linkedinLink.primaryLinkLabel`: Label
- `data.updatePerson.avatarUrl`: Avatar URL (image)
- `data.updatePerson.position`: Position (number)
- `data.updatePerson.createdBy`: Created By
- `data.updatePerson.createdBy.source`: Source
- `data.updatePerson.createdBy.name`: Name
- `data.updatePerson.createdBy.workspaceMemberId`: Workspace Member ID
- `data.updatePerson.updatedBy`: Updated By
- `data.updatePerson.updatedBy.source`: Source
- `data.updatePerson.updatedBy.name`: Name
- `data.updatePerson.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.updatePerson.createdAt`: Created At (datetime)
- `data.updatePerson.updatedAt`: Updated At (datetime)
- `data.updatePerson.deletedAt`: Deleted At (datetime)
- `data.person`: Person (No Fields Given)
- `data.person.id`: Person ID
- `data.person.name`: Name
- `data.person.name.firstName`: First Name
- `data.person.name.lastName`: Last Name
- `data.person.emails`: Emails
- `data.person.emails.primaryEmail`: Primary Email (email)
- `data.person.emails.additionalEmails`: Additional Emails
- `data.person.phones`: Phones
- `data.person.phones.primaryPhoneNumber`: Primary Phone Number
- `data.person.phones.primaryPhoneCountryCode`: Country Code
- `data.person.phones.primaryPhoneCallingCode`: Calling Code
- `data.person.jobTitle`: Job Title
- `data.person.companyId`: Company ID
- `data.person.linkedinLink`: LinkedIn
- `data.person.linkedinLink.primaryLinkUrl`: URL (url)
- `data.person.linkedinLink.primaryLinkLabel`: Label
- `data.person.avatarUrl`: Avatar URL (image)
- `data.person.position`: Position (number)
- `data.person.createdBy`: Created By
- `data.person.createdBy.source`: Source
- `data.person.createdBy.name`: Name
- `data.person.createdBy.workspaceMemberId`: Workspace Member ID
- `data.person.updatedBy`: Updated By
- `data.person.updatedBy.source`: Source
- `data.person.updatedBy.name`: Name
- `data.person.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.person.createdAt`: Created At (datetime)
- `data.person.updatedAt`: Updated At (datetime)
- `data.person.deletedAt`: Deleted At (datetime)

### `update_company`

**Update Company.** Updates an existing company in Twenty CRM, identified by the required company ID (resolve it first with Find Company). Patches only the supplied name, domain, address, and/or employee count; if no fields are given it simply returns the current record. Idempotent: targets a fixed ID and re-applying the same field values leaves the record unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company ID. The ID of the company to update. Use the "Find Company" action to look this up. |
| `name` | string | no |  | Company Name. |
| `domainName` | string | no |  | Domain Name. The company website domain (e.g. acme.com). |
| `address` | string | no |  | Address. |
| `employees` | number | no |  | Number of Employees. |

Output fields:

- `data.updateCompany`: Updated Company
- `data.updateCompany.id`: Company ID
- `data.updateCompany.name`: Name
- `data.updateCompany.domainName`: Domain
- `data.updateCompany.domainName.primaryLinkUrl`: URL (url)
- `data.updateCompany.domainName.primaryLinkLabel`: Label
- `data.updateCompany.address`: Address
- `data.updateCompany.address.addressStreet1`: Street 1
- `data.updateCompany.address.addressStreet2`: Street 2
- `data.updateCompany.address.addressCity`: City
- `data.updateCompany.address.addressState`: State
- `data.updateCompany.address.addressPostcode`: Postcode
- `data.updateCompany.address.addressCountry`: Country
- `data.updateCompany.address.addressLat`: Latitude (number)
- `data.updateCompany.address.addressLng`: Longitude (number)
- `data.updateCompany.linkedinLink`: LinkedIn
- `data.updateCompany.linkedinLink.primaryLinkUrl`: URL (url)
- `data.updateCompany.linkedinLink.primaryLinkLabel`: Label
- `data.updateCompany.annualRevenue`: Annual Revenue
- `data.updateCompany.annualRevenue.amountMicros`: Amount (Micros) (number)
- `data.updateCompany.annualRevenue.currencyCode`: Currency Code
- `data.updateCompany.accountOwnerId`: Account Owner ID
- `data.updateCompany.position`: Position (number)
- `data.updateCompany.createdBy`: Created By
- `data.updateCompany.createdBy.source`: Source
- `data.updateCompany.createdBy.name`: Name
- `data.updateCompany.createdBy.workspaceMemberId`: Workspace Member ID
- `data.updateCompany.updatedBy`: Updated By
- `data.updateCompany.updatedBy.source`: Source
- `data.updateCompany.updatedBy.name`: Name
- `data.updateCompany.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.updateCompany.createdAt`: Created At (datetime)
- `data.updateCompany.updatedAt`: Updated At (datetime)
- `data.updateCompany.deletedAt`: Deleted At (datetime)
- `data.company`: Company (No Fields Given)
- `data.company.id`: Company ID
- `data.company.name`: Name
- `data.company.domainName`: Domain
- `data.company.domainName.primaryLinkUrl`: URL (url)
- `data.company.domainName.primaryLinkLabel`: Label
- `data.company.address`: Address
- `data.company.address.addressStreet1`: Street 1
- `data.company.address.addressStreet2`: Street 2
- `data.company.address.addressCity`: City
- `data.company.address.addressState`: State
- `data.company.address.addressPostcode`: Postcode
- `data.company.address.addressCountry`: Country
- `data.company.address.addressLat`: Latitude (number)
- `data.company.address.addressLng`: Longitude (number)
- `data.company.linkedinLink`: LinkedIn
- `data.company.linkedinLink.primaryLinkUrl`: URL (url)
- `data.company.linkedinLink.primaryLinkLabel`: Label
- `data.company.annualRevenue`: Annual Revenue
- `data.company.annualRevenue.amountMicros`: Amount (Micros) (number)
- `data.company.annualRevenue.currencyCode`: Currency Code
- `data.company.accountOwnerId`: Account Owner ID
- `data.company.position`: Position (number)
- `data.company.createdBy`: Created By
- `data.company.createdBy.source`: Source
- `data.company.createdBy.name`: Name
- `data.company.createdBy.workspaceMemberId`: Workspace Member ID
- `data.company.updatedBy`: Updated By
- `data.company.updatedBy.source`: Source
- `data.company.updatedBy.name`: Name
- `data.company.updatedBy.workspaceMemberId`: Workspace Member ID
- `data.company.createdAt`: Created At (datetime)
- `data.company.updatedAt`: Updated At (datetime)
- `data.company.deletedAt`: Deleted At (datetime)

### `twenty_list_objects`

**List Objects.** Lists the workspace's objects (standard ones like people and companies, and custom ones) with their names and ids. Call it first to get the `namePlural` that every record action takes as Object, and the id Get Object needs. Needs the API key's role to have the Data Model settings permission. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of objects to return. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: pass `pageInfo.endCursor` from the previous call, with the same filters. Omit for the first page. |

Output fields:

- `objects`: Objects
- `objects[].id`: Object ID
- `objects[].nameSingular`: Name (Singular)
- `objects[].namePlural`: Name (Plural)
- `objects[].labelSingular`: Label (Singular)
- `objects[].labelPlural`: Label (Plural)
- `objects[].description`: Description
- `objects[].isActive`: Is Active (boolean)
- `objects[].isSystem`: Is System (boolean)
- `objects[].isRemote`: Is Remote (boolean)
- `objects[].labelIdentifierFieldMetadataId`: Label Field ID
- `objects[].createdAt`: Created At (datetime)
- `objects[].updatedAt`: Updated At (datetime)
- `objects[].fields`: Fields
- `objects[].fields[].id`: Field ID
- `objects[].fields[].name`: Name
- `objects[].fields[].label`: Label
- `objects[].fields[].type`: Type
- `objects[].fields[].description`: Description
- `objects[].fields[].objectMetadataId`: Object ID
- `objects[].fields[].isActive`: Is Active (boolean)
- `objects[].fields[].isSystem`: Is System (boolean)
- `objects[].fields[].isNullable`: Is Nullable (boolean)
- `objects[].fields[].isUnique`: Is Unique (boolean)
- `objects[].fields[].isUIReadOnly`: Is Read Only (boolean)
- `objects[].fields[].defaultValue`: Default Value
- `objects[].fields[].createdAt`: Created At (datetime)
- `objects[].fields[].updatedAt`: Updated At (datetime)
- `pageInfo`: Page Info
- `pageInfo.hasNextPage`: Has Next Page (boolean)
- `pageInfo.hasPreviousPage`: Has Previous Page (boolean)
- `pageInfo.startCursor`: Start Cursor
- `pageInfo.endCursor`: End Cursor
- `totalCount`: Total Count (number)

### `twenty_get_object`

**Get Object.** Gets one object's definition, including every field's name, type, options and relation target. Use it before Create Record, Update Record or a filter to learn exact field names and select values. Needs the API key's role to have the Data Model settings permission. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectId` | string | yes |  | Object ID. UUID of the object (the `id` field), from List Objects. Not the object name. |

Output fields:

- `id`: Object ID
- `nameSingular`: Name (Singular)
- `namePlural`: Name (Plural)
- `labelSingular`: Label (Singular)
- `labelPlural`: Label (Plural)
- `description`: Description
- `isActive`: Is Active (boolean)
- `isSystem`: Is System (boolean)
- `isRemote`: Is Remote (boolean)
- `labelIdentifierFieldMetadataId`: Label Field ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `fields`: Fields
- `fields[].id`: Field ID
- `fields[].name`: Name
- `fields[].label`: Label
- `fields[].type`: Type
- `fields[].description`: Description
- `fields[].objectMetadataId`: Object ID
- `fields[].isActive`: Is Active (boolean)
- `fields[].isSystem`: Is System (boolean)
- `fields[].isNullable`: Is Nullable (boolean)
- `fields[].isUnique`: Is Unique (boolean)
- `fields[].isUIReadOnly`: Is Read Only (boolean)
- `fields[].defaultValue`: Default Value
- `fields[].createdAt`: Created At (datetime)
- `fields[].updatedAt`: Updated At (datetime)

### `twenty_list_fields`

**List Fields.** Lists field definitions across every object in the workspace, one page at a time. It cannot filter by object, so prefer Get Object to see one object's fields. Needs the API key's role to have the Data Model settings permission. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of fields to return. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: pass `pageInfo.endCursor` from the previous call, with the same filters. Omit for the first page. |

Output fields:

- `fields`: Fields
- `fields[].id`: Field ID
- `fields[].name`: Name
- `fields[].label`: Label
- `fields[].type`: Type
- `fields[].description`: Description
- `fields[].objectMetadataId`: Object ID
- `fields[].isActive`: Is Active (boolean)
- `fields[].isSystem`: Is System (boolean)
- `fields[].isNullable`: Is Nullable (boolean)
- `fields[].isUnique`: Is Unique (boolean)
- `fields[].isUIReadOnly`: Is Read Only (boolean)
- `fields[].defaultValue`: Default Value
- `fields[].createdAt`: Created At (datetime)
- `fields[].updatedAt`: Updated At (datetime)
- `pageInfo`: Page Info
- `pageInfo.hasNextPage`: Has Next Page (boolean)
- `pageInfo.hasPreviousPage`: Has Previous Page (boolean)
- `pageInfo.startCursor`: Start Cursor
- `pageInfo.endCursor`: End Cursor
- `totalCount`: Total Count (number)

### `twenty_list_records`

**List Records.** Lists records of one object (people, companies, opportunities, tasks, notes or a custom object), optionally narrowed by a Twenty filter expression and sorted. Use it to find a record by email, name or domain and get its id, or to page through records. Returns one page; pass `pageInfo.endCursor` back as Starting After with the same filter for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `filter` | string | no |  | Filter. Twenty filter expression: field[comparator]:value, comma-separated for AND, or and(...), or(...), not(...). Comparators: eq, neq, in, containsAny, is (NULL / NOT_NULL), gt, gte, lt, lte, startsWith, endsWith, like, ilike (% wildcard). Composite fields use dot paths. Examples: emails.primaryEmail[eq… |
| `orderBy` | string | no |  | Order By. Sort expression: field[direction], comma-separated. Directions: AscNullsFirst, AscNullsLast, DescNullsFirst, DescNullsLast. Example: createdAt[DescNullsLast]. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-200). Defaults to 60. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: pass `pageInfo.endCursor` from the previous call, with the same filters. Omit for the first page. |
| `depth` | string | no |  | Depth. Relation depth: 0 returns only the record's own fields (relations as ids), 1 also embeds directly related records. Defaults to 0. One of `0`, `1`. |
| `fields` | string | no |  | Fields. Comma-separated field names to return, e.g. "id,name,emails,companyId". `id` is always returned. Omit to return every field. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `records[].position`: Position (number)
- `records[].createdBy`: Created By
- `records[].createdBy.source`: Source
- `records[].createdBy.name`: Name
- `records[].createdBy.workspaceMemberId`: Workspace Member ID
- `records[].updatedBy`: Updated By
- `records[].updatedBy.source`: Source
- `records[].updatedBy.name`: Name
- `records[].updatedBy.workspaceMemberId`: Workspace Member ID
- `records[].createdAt`: Created At (datetime)
- `records[].updatedAt`: Updated At (datetime)
- `records[].deletedAt`: Deleted At (datetime)
- `pageInfo`: Page Info
- `pageInfo.hasNextPage`: Has Next Page (boolean)
- `pageInfo.hasPreviousPage`: Has Previous Page (boolean)
- `pageInfo.startCursor`: Start Cursor
- `pageInfo.endCursor`: End Cursor
- `totalCount`: Total Count (number)

### `twenty_get_record`

**Get Record.** Gets one record of an object by its UUID. Use when the id is already known (from List Records or a create); set Depth to 1 to also embed directly related records such as a person's company. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordId` | string | yes |  | Record ID. UUID of the record, from List Records, Create Record or Get Record (the `id` field). |
| `depth` | string | no |  | Depth. Relation depth: 0 returns only the record's own fields (relations as ids), 1 also embeds directly related records. Defaults to 0. One of `0`, `1`. |
| `fields` | string | no |  | Fields. Comma-separated field names to return, e.g. "id,name,emails,companyId". `id` is always returned. Omit to return every field. |

Output fields:

- `id`: Record ID
- `position`: Position (number)
- `createdBy`: Created By
- `createdBy.source`: Source
- `createdBy.name`: Name
- `createdBy.workspaceMemberId`: Workspace Member ID
- `updatedBy`: Updated By
- `updatedBy.source`: Source
- `updatedBy.name`: Name
- `updatedBy.workspaceMemberId`: Workspace Member ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `deletedAt`: Deleted At (datetime)

### `twenty_create_record`

**Create Record.** Creates one record (a person, company, opportunity, task, note or custom object record) from a JSON object of field values. Use Get Object first to learn the field names. Not idempotent: each call inserts a new record unless Upsert is on, in which case a record matching a unique field (such as a person's email or a company's domain) is updated instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `record` | JSON | yes |  | Record. Field values as a JSON object keyed by field name. Composite fields are objects, e.g. {"name": {"firstName": "Ada", "lastName": "Lovelace"}, "emails": {"primaryEmail": "ada@example.com"}, "domainName": {"primaryLinkUrl": "https://acme.com"}, "amount": {"amountMicros": 5000000000, "currencyCode": "U… |
| `upsert` | boolean | no |  | Upsert. Update the existing record instead of creating a duplicate when a unique field (e.g. email, domain) already matches. Defaults to false. |

Output fields:

- `id`: Record ID
- `position`: Position (number)
- `createdBy`: Created By
- `createdBy.source`: Source
- `createdBy.name`: Name
- `createdBy.workspaceMemberId`: Workspace Member ID
- `updatedBy`: Updated By
- `updatedBy.source`: Source
- `updatedBy.name`: Name
- `updatedBy.workspaceMemberId`: Workspace Member ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `deletedAt`: Deleted At (datetime)

### `twenty_create_records`

**Create Records.** Creates 1 to 60 records of the same object in one call, each a JSON object of field values (same format as Create Record). Prefer it over repeated Create Record calls for imports. The batch succeeds or fails as a whole. Not idempotent unless Upsert is on. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `records` | array | yes |  | Records. Array of 1-60 JSON objects of field values, e.g. [{"name": "Acme"}, {"name": "Globex"}]. |
| `upsert` | boolean | no |  | Upsert. Update existing records instead of creating duplicates when a unique field already matches. Defaults to false. |

Output fields:

- `records`: Created Records
- `records[].id`: Record ID
- `records[].position`: Position (number)
- `records[].createdBy`: Created By
- `records[].createdBy.source`: Source
- `records[].createdBy.name`: Name
- `records[].createdBy.workspaceMemberId`: Workspace Member ID
- `records[].updatedBy`: Updated By
- `records[].updatedBy.source`: Source
- `records[].updatedBy.name`: Name
- `records[].updatedBy.workspaceMemberId`: Workspace Member ID
- `records[].createdAt`: Created At (datetime)
- `records[].updatedAt`: Updated At (datetime)
- `records[].deletedAt`: Deleted At (datetime)
- `count`: Count (number)

### `twenty_update_record`

**Update Record.** Updates one record by its UUID (from List Records), changing only the fields present in the JSON; other fields stay as they are. A composite field (name, emails, address, amount) is replaced as a whole, so send all of its sub-fields. Set a field to null to clear it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordId` | string | yes |  | Record ID. UUID of the record, from List Records, Create Record or Get Record (the `id` field). |
| `record` | JSON | yes |  | Changes. Fields to change, as a JSON object keyed by field name (same format as Create Record), e.g. {"stage": "PROPOSAL"} or {"jobTitle": null} to clear a field. |

Output fields:

- `id`: Record ID
- `position`: Position (number)
- `createdBy`: Created By
- `createdBy.source`: Source
- `createdBy.name`: Name
- `createdBy.workspaceMemberId`: Workspace Member ID
- `updatedBy`: Updated By
- `updatedBy.source`: Source
- `updatedBy.name`: Name
- `updatedBy.workspaceMemberId`: Workspace Member ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `deletedAt`: Deleted At (datetime)

### `twenty_delete_record`

**Delete Record.** Deletes one record by its UUID. By default it is a soft delete: the record moves to the trash and Restore Record brings it back. Turn on Permanent only when the user explicitly wants it gone for good; that cannot be undone and needs the destroy permission. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordId` | string | yes |  | Record ID. UUID of the record, from List Records, Create Record or Get Record (the `id` field). |
| `permanent` | boolean | no |  | Permanent. Permanently destroy the record instead of moving it to the trash. Cannot be undone. Defaults to false. |

Output fields:

- `id`: Deleted Record ID

### `twenty_restore_record`

**Restore Record.** Restores one soft-deleted record (deleted by Delete Record without Permanent) by its UUID. Find soft-deleted ids with List Records and the filter deletedAt[is]:NOT_NULL. Permanently deleted records cannot be restored. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordId` | string | yes |  | Record ID. UUID of the soft-deleted record, from List Records with the filter deletedAt[is]:NOT_NULL. |

Output fields:

- `id`: Record ID
- `position`: Position (number)
- `createdBy`: Created By
- `createdBy.source`: Source
- `createdBy.name`: Name
- `createdBy.workspaceMemberId`: Workspace Member ID
- `updatedBy`: Updated By
- `updatedBy.source`: Source
- `updatedBy.name`: Name
- `updatedBy.workspaceMemberId`: Workspace Member ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `deletedAt`: Deleted At (datetime)

### `twenty_find_duplicate_records`

**Find Duplicate Records.** Finds records that Twenty's duplicate rules (e.g. same email, domain or name) consider duplicates, either of existing records (Record IDs) or of candidate data before creating it (Records). Pass exactly one of the two. Returns one result per input, in order. Use before Create Record to avoid duplicates, or before Merge Records. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordIds` | array | no |  | Record IDs. UUIDs of existing records to check for duplicates, from List Records. Leave empty when passing Records. |
| `records` | array | no |  | Records. Candidate records to check before creating them, as JSON objects of field values, e.g. [{"emails": {"primaryEmail": "ada@example.com"}}]. Leave empty when passing Record IDs. |

Output fields:

- `results`: Results
- `results[].duplicates`: Duplicates
- `results[].duplicates[].id`: Record ID
- `results[].duplicates[].position`: Position (number)
- `results[].duplicates[].createdBy`: Created By
- `results[].duplicates[].createdBy.source`: Source
- `results[].duplicates[].createdBy.name`: Name
- `results[].duplicates[].createdBy.workspaceMemberId`: Workspace Member ID
- `results[].duplicates[].updatedBy`: Updated By
- `results[].duplicates[].updatedBy.source`: Source
- `results[].duplicates[].updatedBy.name`: Name
- `results[].duplicates[].updatedBy.workspaceMemberId`: Workspace Member ID
- `results[].duplicates[].createdAt`: Created At (datetime)
- `results[].duplicates[].updatedAt`: Updated At (datetime)
- `results[].duplicates[].deletedAt`: Deleted At (datetime)
- `results[].totalCount`: Total Count (number)
- `results[].pageInfo`: Page Info
- `results[].pageInfo.hasNextPage`: Has Next Page (boolean)
- `results[].pageInfo.hasPreviousPage`: Has Previous Page (boolean)
- `results[].pageInfo.startCursor`: Start Cursor
- `results[].pageInfo.endCursor`: End Cursor

### `twenty_merge_records`

**Merge Records.** Merges 2 to 9 records of the same object into one: where fields conflict, the record at Conflict Priority Index wins, and the other records are permanently deleted (Restore Record cannot bring them back). Run it with Dry Run on first to preview the merged record, then again with Dry Run off. Find candidates with Find Duplicate Records. Needs update and delete permission. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `recordIds` | array | yes |  | Record IDs. UUIDs of the 2-9 records to merge, from List Records or Find Duplicate Records. |
| `conflictPriorityIndex` | number | yes |  | Conflict Priority Index. Zero-based position in Record IDs of the record whose values win when fields conflict, e.g. 0 for the first id. |
| `dryRun` | boolean | no |  | Dry Run. Preview the merged record without changing anything. Defaults to false. |

Output fields:

- `id`: Record ID
- `position`: Position (number)
- `createdBy`: Created By
- `createdBy.source`: Source
- `createdBy.name`: Name
- `createdBy.workspaceMemberId`: Workspace Member ID
- `updatedBy`: Updated By
- `updatedBy.source`: Source
- `updatedBy.name`: Name
- `updatedBy.workspaceMemberId`: Workspace Member ID
- `createdAt`: Created At (datetime)
- `updatedAt`: Updated At (datetime)
- `deletedAt`: Deleted At (datetime)

### `twenty_group_records`

**Group Records.** Groups the records of one object by one or more fields and returns aggregate values per group, e.g. the number of opportunities and total amount per stage, or people created per month. Use it for counts and totals instead of paging through List Records. Returns up to 50 groups by default; each group lists its group-by values in groupByDimensionValues and each aggregate under its name, as a string (e.g. "countNotEmptyId": "3"). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectNamePlural` | string | yes |  | Object. Plural API name of the object, e.g. "companies", "people", "opportunities", "tasks", "notes", or a custom object's plural name. Use List Objects (the `namePlural` field) to find it. |
| `groupBy` | array | yes |  | Group By. Fields to group by, as an array of JSON objects, e.g. [{"stage": true}], [{"address": {"addressCity": true}}] for a composite sub-field, or [{"createdAt": {"granularity": "MONTH"}}] for dates (DAY, WEEK, MONTH, QUARTER, YEAR). |
| `aggregate` | array | no |  | Aggregates. Aggregate names to compute per group, e.g. ["countNotEmptyId"] for a count, ["sumAmountAmountMicros"] or ["maxCreatedAt"]. Pattern: count/countEmpty/countNotEmpty/countUniqueValues/percentageEmpty/min/max/avg/sum + capitalised field name. Omit to get only the group values, without counts. |
| `filter` | string | no |  | Filter. Twenty filter expression: field[comparator]:value, comma-separated for AND, or and(...), or(...), not(...). Comparators: eq, neq, in, containsAny, is (NULL / NOT_NULL), gt, gte, lt, lte, startsWith, endsWith, like, ilike (% wildcard). Composite fields use dot paths. Examples: emails.primaryEmail[eq… |
| `orderBy` | string | no |  | Order By. Order of the groups, as a JSON array, e.g. [{"stage": "AscNullsLast"}] or [{"aggregate": {"countNotEmptyId": "DescNullsLast"}}]. |
| `limit` | number | no |  | Limit. Maximum number of groups to return. Defaults to 50. |

Output fields:

- `groups`: Groups
- `groups[].groupByDimensionValues`: Group Values
- `count`: Group Count (number)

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
