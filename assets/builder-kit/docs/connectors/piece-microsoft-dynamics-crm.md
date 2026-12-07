# Microsoft Dynamics CRM

Customer relationship management software package developed by Microsoft.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-dynamics-crm'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> 1. Follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application) and set the **Redirect URI** to {{redirectUrl}}.
> 2. Under **API permissions**, add **Dynamics CRM > user_impersonation (Delegated)**.
> 3. Copy your environment URL from **Power Platform admin center > Environments > (your environment) > Environment URL**. It must start with **https://**, for example **https://yourorg.crm.dynamics.com**, with no trailing slash.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |
| `hostUrl` | string | yes |  | Environment URL (must start with https://). The full address of your Dynamics 365 environment, including **https://** and without a trailing slash, for example **https://yourorg.crm.dynamics.com**. Without https:// Microsoft rejects the sign-in with error AADSTS70011. |
| `tenantId` | string | yes | `"common"` | Tenant ID. You can find this in the Azure portal. |
| `proxyUrl` | string | no |  | Proxy URL with Port. Keep empty if not needed. Optional proxy URL used for establishing connections when proxying requests is needed. For example: **https://proxy.com:8080**. |

## Actions

### `add_note`

**Add Note.** Adds a note (annotation) to a Dynamics 365 record. Each call adds a new note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the record the note belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | no |  | Title. Set at least one of Title, Text or Attachment. |
| `text` | string | no |  | Text. Set at least one of Title, Text or Attachment. |
| `file` | file | no |  | Attachment. Set at least one of Title, Text or Attachment. Files are not supported; an action that needs one fails. |

Output fields:

- `annotationid`: Note ID
- `subject`: Title
- `notetext`: Text
- `isdocument`: Has Attachment (boolean)
- `filename`: File Name
- `mimetype`: MIME Type
- `filesize`: File Size (filesize)
- `_objectid_value`: Regarding Record ID
- `objecttypecode`: Regarding Table
- `createdon`: Created On (datetime)

### `associate_records`

**Associate Records.** Links two Dynamics 365 records through a collection relationship. A repeated many-to-many link fails as a duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the first record. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |
| `relationship` | string | yes |  | Relationship. The one-to-many or many-to-many relationship to link through. A value the product loads from the provider, such as an id; write the value itself. |
| `relatedRecordId` | string | yes |  | Related Record. The record on the other side of the relationship. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `operation`: Operation
- `entitySet`: Table
- `recordId`: Record ID
- `navigationProperty`: Relationship
- `relatedEntitySet`: Related Table
- `relatedRecordId`: Related Record ID

### `dynamics_crm_create_record`

**Create Record.** Creates a new record of a chosen Dynamics 365 / Dataverse entity type from the picked field values. Not idempotent: each call inserts a new record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table to create the record in. A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | Fields. An object whose fields depend on other inputs; the product shows them. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional raw Web API fields as JSON, for example lookups: {"parentcustomerid_account@odata.bind": "/accounts(<id>)"}. Fields above win. |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `create_task`

**Create Task.** Creates a Dynamics 365 task activity. Each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. |
| `description` | string | no |  | Description. |
| `dueDate` | ISO date-time string | no |  | Due Date. |
| `priority` | string | no | `"1"` | Priority. One of `"0"`, `"1"`, `"2"`. |
| `regardingEntity` | string | no |  | Regarding Table. Optional. The table of the record this task is about. A value the product loads from the provider, such as an id; write the value itself. |
| `regardingRecordId` | string | no |  | Regarding Record. The record this task is about. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `activityid`: Task ID
- `subject`: Subject
- `description`: Description
- `scheduledend`: Due Date (datetime)
- `prioritycode`: Priority Code (number)
- `_regardingobjectid_value`: Regarding Record ID
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `createdon`: Created On (datetime)

### `dynamics_crm_delete_record`

**Delete Record.** Permanently deletes a single record of a chosen Dynamics 365 / Dataverse entity type by its record ID. Not idempotent: a second call for the same ID fails because the record no longer exists. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the record to delete. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Deleted (boolean)
- `entitySet`: Table
- `recordId`: Record ID

### `disassociate_records`

**Disassociate Records.** Removes the link between two Dynamics 365 records in a collection relationship; both records stay. A repeat call fails because the link is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the first record. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |
| `relationship` | string | yes |  | Relationship. The one-to-many or many-to-many relationship to link through. A value the product loads from the provider, such as an id; write the value itself. |
| `relatedRecordId` | string | yes |  | Related Record. The record on the other side of the relationship. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `operation`: Operation
- `entitySet`: Table
- `recordId`: Record ID
- `navigationProperty`: Relationship
- `relatedEntitySet`: Related Table
- `relatedRecordId`: Related Record ID

### `dynamics_crm_get_record`

**Get Record.** Fetches a single record from a chosen Dynamics 365 / Dataverse entity type by its record ID. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the record to retrieve. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |
| `includeFormattedValues` | boolean | no | `false` | Include Readable Values. Also return display text as <column>_formatted fields, for example statuscode_formatted = "Active". |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `run_fetchxml`

**Run FetchXML Query.** Runs a read-only FetchXML query against a Dynamics 365 table. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table named in the <entity> element of the query. A value the product loads from the provider, such as an id; write the value itself. |
| `fetchXml` | string | yes |  | FetchXML. The query, for example: <fetch top="50"><entity name="account"><attribute name="name"/></entity></fetch>. Build one in Advanced Find and use Download FetchXML. |
| `page` | number | no |  | Page. Optional page number. Use with a count attribute on <fetch> and the Paging Cookie from the previous page. |
| `pagingCookie` | string | no |  | Paging Cookie. Optional. Map the Paging Cookie from the previous page. |

Output fields:

- `records`: Records
- `moreRecords`: More Records (boolean)
- `nextPage`: Next Page Number (number)
- `pagingCookie`: Paging Cookie

### `search_records`

**Search Records.** Lists Dynamics 365 records with an OData filter. Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table to search. A value the product loads from the provider, such as an id; write the value itself. |
| `filter` | string | no |  | Filter. Optional OData filter, for example: statecode eq 0 and contains(name,'Contoso'). Lookup columns use _<name>_value. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty to return every column. Values the product loads from the provider, such as ids; write an array of them. |
| `orderBy` | string | no |  | Sort By. Optional, for example: createdon desc. |
| `limit` | number | no | `50` | Page Size. How many records to return (1 to 5000). Use Next Page Link to get the next page. |
| `nextLink` | string | no |  | Next Page Link. Optional. Map Next Page Link from a previous Search Records step to get the next page. The other search fields are then ignored. |
| `includeFormattedValues` | boolean | no | `false` | Include Readable Values. Also return display text as <column>_formatted fields. |

Output fields:

- `records`: Records
- `hasMore`: Has More (boolean)
- `nextLink`: Next Page Link (url)

### `dynamics_crm_update_record`

**Update Record.** Updates an existing record of a chosen Dynamics 365 / Dataverse entity type by its record ID. Fails with 404 instead of creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Table. The table of the record to update. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record ID. Pick a record, type to search by its name, or map a record ID (GUID). A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | Fields. An object whose fields depend on other inputs; the product shows them. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional raw Web API fields as JSON, for example lookups: {"parentcustomerid_account@odata.bind": "/accounts(<id>)"}. Fields above win. |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `ai_add_note`

**Add Note.** Adds a text note (annotation) to a Dynamics 365 record such as a contact, account, lead or opportunity. Not idempotent: each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `regardingEntitySet` | string | yes |  | Regarding Entity Set. Entity set of the record, for example accounts. |
| `regardingRecordId` | string | yes |  | Regarding Record ID. GUID of the record. |
| `subject` | string | no |  | Title. Optional note title. |
| `text` | string | yes |  | Text. The note body. |

Output fields:

- `annotationid`: Note ID
- `subject`: Title
- `notetext`: Text
- `isdocument`: Has Attachment (boolean)
- `filename`: File Name
- `mimetype`: MIME Type
- `filesize`: File Size (filesize)
- `_objectid_value`: Regarding Record ID
- `objecttypecode`: Regarding Table
- `createdon`: Created On (datetime)

### `ai_associate_records`

**Associate or Disassociate Records.** Links (associate) or unlinks (disassociate) two Dynamics 365 records through a one-to-many or many-to-many relationship; take navigationProperty and relatedEntitySet from collectionRelationships in Describe Entity. Records are never deleted. Not idempotent: a repeated many-to-many link or a repeated unlink fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `operation` | string | yes | `"associate"` | Operation. One of `"associate"`, `"disassociate"`. |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `recordId` | string | yes |  | Record ID. The record GUID. Get it from Search Records or a previous step. |
| `navigationProperty` | string | yes |  | Navigation Property. Collection-valued navigation property on the first record, for example contact_customer_accounts. |
| `relatedEntitySet` | string | yes |  | Related Entity Set. Entity set of the related record, for example contacts. |
| `relatedRecordId` | string | yes |  | Related Record ID. GUID of the related record. |

Output fields:

- `success`: Success (boolean)
- `operation`: Operation
- `entitySet`: Table
- `recordId`: Record ID
- `navigationProperty`: Relationship
- `relatedEntitySet`: Related Table
- `relatedRecordId`: Related Record ID

### `ai_close_opportunity`

**Close Opportunity.** Closes an open Dynamics 365 opportunity as won or lost with a closing subject, optional actual revenue and status reason (won 3; lost 4 Canceled or 5 Out-Sold). Not idempotent: a closed opportunity cannot be closed again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity ID. GUID of the open opportunity. |
| `outcome` | string | yes |  | Outcome. One of `"won"`, `"lost"`. |
| `subject` | string | yes |  | Closing Subject. Short closing note. |
| `actualRevenue` | number | no |  | Actual Revenue. |
| `statusReason` | string | no |  | Status Reason. Optional status reason option value; defaults to 3 for won and 4 for lost. |
| `closeDate` | string | no |  | Close Date. Optional date, for example 2026-12-31. |

Output fields:

- `success`: Success (boolean)
- `opportunityId`: Opportunity ID
- `outcome`: Outcome
- `statusReason`: Status Reason Code (number)

### `ai_create_record`

**Create Record.** Creates a Dynamics 365 record (any table, including contacts, accounts, leads, opportunities) from a fields object; call Describe Entity first for column names and lookup bind keys. Not idempotent: each call creates a new record. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `fields` | JSON | yes |  | Fields. Column values by logical name. Set lookups with "<navigationProperty>@odata.bind": "/<entitySet>(<id>)" from Describe Entity; option sets take the numeric value. |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `ai_create_task`

**Create Task.** Creates a Dynamics 365 task activity, optionally regarding a record and assigned to a user (ownerId from Who Am I or a systemusers search). Not idempotent: each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | yes |  | Subject. Task subject. |
| `description` | string | no |  | Description. Optional details. |
| `dueDate` | string | no |  | Due Date. Optional ISO 8601 date-time, for example 2026-12-31T17:00:00Z. |
| `priority` | string | no | `"normal"` | Priority. One of `"low"`, `"normal"`, `"high"`. |
| `regardingEntitySet` | string | no |  | Regarding Entity Set. Optional entity set of the related record, for example accounts. |
| `regardingRecordId` | string | no |  | Regarding Record ID. Optional GUID of the related record. |
| `ownerId` | string | no |  | Owner User ID. Optional systemuser GUID to assign the task to. |

Output fields:

- `activityid`: Task ID
- `subject`: Subject
- `description`: Description
- `scheduledend`: Due Date (datetime)
- `prioritycode`: Priority Code (number)
- `_regardingobjectid_value`: Regarding Record ID
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `createdon`: Created On (datetime)

### `ai_delete_record`

**Delete Record.** Permanently deletes one Dynamics 365 record by entitySet and GUID; related child records may be deleted by cascade rules. Not idempotent: a repeat call fails with 404. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `recordId` | string | yes |  | Record ID. The record GUID. Get it from Search Records or a previous step. |

Output fields:

- `success`: Deleted (boolean)
- `entitySet`: Table
- `recordId`: Record ID

### `ai_describe_entity`

**Describe Entity.** Returns the columns (types, required level, option values), lookup bind keys for @odata.bind and collection relationships of one Dynamics 365 table. Call before creating, updating, filtering or associating records. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Entity. Logical name (contact) or entity set name (contacts). |

Output fields:

- `logicalName`: Logical Name
- `entitySet`: Table
- `displayName`: Display Name
- `primaryIdAttribute`: Primary ID Column
- `primaryNameAttribute`: Primary Name Column
- `columns`: Columns
- `columns[].logicalName`: Logical Name
- `columns[].displayName`: Display Name
- `columns[].type`: Type
- `columns[].requiredLevel`: Required Level
- `columns[].validForCreate`: Valid For Create (boolean)
- `columns[].validForUpdate`: Valid For Update (boolean)
- `columns[].filterName`: Name To Use In Filters
- `columns[].options`: Option Values
- `columns[].options[].value`: Value (number)
- `columns[].options[].label`: Label
- `lookups`: Lookups
- `lookups[].attribute`: Lookup Column
- `lookups[].navigationProperty`: Navigation Property
- `lookups[].targetEntity`: Target Table
- `lookups[].targetEntitySet`: Target Table
- `lookups[].bindKey`: Bind Key
- `collectionRelationships`: Collection Relationships
- `collectionRelationships[].navigationProperty`: Navigation Property
- `collectionRelationships[].targetEntity`: Target Table
- `collectionRelationships[].targetEntitySet`: Target Table
- `collectionRelationships[].kind`: Kind
- `collectionRelationships[].schemaName`: Schema Name

### `ai_get_record`

**Get Record.** Reads one Dynamics 365 record by entitySet and GUID, including readable <column>_formatted values. Use Search Records when you do not have the ID. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `recordId` | string | yes |  | Record ID. The record GUID. Get it from Search Records or a previous step. |
| `select` | string | no |  | Columns. Optional comma-separated column logical names to return. |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `ai_list_entities`

**List Entities.** Lists Dynamics 365 / Dataverse tables with their logicalName and entitySet. Call this first to find the entitySet that the other tools take, then Describe Entity for its columns. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `nameContains` | string | no |  | Name Contains. Optional text to match in the logical name, entity set or display name, for example invoice. |
| `customizableOnly` | string | no | `"yes"` | Customizable Only. yes (default) hides internal system tables. One of `"yes"`, `"no"`. |

Output fields:

- `count`: Count (number)
- `entities`: Entities
- `entities[].logicalName`: Logical Name
- `entities[].entitySet`: Table
- `entities[].displayName`: Display Name
- `entities[].primaryIdAttribute`: Primary ID Column
- `entities[].primaryNameAttribute`: Primary Name Column

### `ai_qualify_lead`

**Qualify Lead.** Qualifies an open Dynamics 365 lead: closes it as Qualified and creates the chosen account, contact and opportunity, returning their IDs (accountId is null when the lead already had a parent account and none was created; with existingAccountId it is that account, set as the opportunity customer). Not idempotent: a qualified lead cannot be qualified again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead ID. GUID of the open lead. |
| `createAccount` | string | no | `"yes"` | Create Account. Create an account from the lead company name. If the lead already has a parent account, Dynamics links that account and creates none, so accountId can be empty. One of `"yes"`, `"no"`. |
| `createContact` | string | no | `"yes"` | Create Contact. Create a contact from the lead. One of `"yes"`, `"no"`. |
| `createOpportunity` | string | no | `"yes"` | Create Opportunity. Create an opportunity from the lead. One of `"yes"`, `"no"`. |
| `existingAccountId` | string | no |  | Existing Account ID. Optional account GUID to set as the customer of the new opportunity (applied after qualifying, and returned as accountId). |

Output fields:

- `leadId`: Lead ID
- `accountId`: Account ID
- `contactId`: Created Contact ID
- `opportunityId`: Created Opportunity ID
- `createdEntities`: Created Records
- `createdEntities[].entityType`: Table
- `createdEntities[].id`: Record ID

### `ai_run_fetchxml`

**Run FetchXML.** Runs a FetchXML query (joins via link-entity, aggregates, complex filters) on one Dynamics 365 table. For paging set count on <fetch>, then pass page and pagingCookie from the previous result. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `fetchXml` | string | yes |  | FetchXML. The <fetch> query; the <entity name> must match the entity set table. |
| `page` | number | no |  | Page. Optional page number (use nextPage from the previous result). |
| `pagingCookie` | string | no |  | Paging Cookie. Optional pagingCookie from the previous result. |

Output fields:

- `records`: Records
- `moreRecords`: More Records (boolean)
- `nextPage`: Next Page Number (number)
- `pagingCookie`: Paging Cookie

### `ai_search_records`

**Search Records.** Finds Dynamics 365 records with an OData $filter (e.g. emailaddress1 eq 'a@b.com', contains(name,'x'); lookups as _parentcustomerid_value). Returns up to pageSize records and a nextLink cursor for more. Use Run FetchXML for joins or aggregates. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `filter` | string | no |  | Filter. Optional OData $filter expression. |
| `select` | string | no |  | Columns. Optional comma-separated column logical names to return. Leave empty for all. |
| `orderBy` | string | no |  | Order By. Optional, for example createdon desc. |
| `pageSize` | number | no |  | Page Size. Records per page, 1 to 100. Default 25. |
| `nextLink` | string | no |  | Next Link. Optional cursor from a previous call; when set the other search inputs are ignored. |

Output fields:

- `records`: Records
- `hasMore`: Has More (boolean)
- `nextLink`: Next Page Link (url)

### `ai_update_record`

**Update Record.** Updates the given columns of an existing Dynamics 365 record by entitySet and GUID; other columns are unchanged and null clears a column. Fails with 404 rather than creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entitySet` | string | yes |  | Entity Set. Entity set name (plural), for example contacts, accounts, leads or opportunities. Get it from List Entities. |
| `recordId` | string | yes |  | Record ID. The record GUID. Get it from Search Records or a previous step. |
| `fields` | JSON | yes |  | Fields. Column values by logical name. Set lookups with "<navigationProperty>@odata.bind": "/<entitySet>(<id>)" from Describe Entity; option sets take the numeric value. |

Output fields:

- `id`: Record ID
- `entitySet`: Table
- `etag`: ETag
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statecode_formatted`: Status
- `statuscode`: Status Reason Code (number)
- `statuscode_formatted`: Status Reason

### `ai_who_am_i`

**Who Am I.** Returns the connected Dynamics 365 user ID, business unit and organization, for owner binds (ownerid@odata.bind: /systemusers(<userId>)) or "my records" filters (_ownerid_value eq <userId>). Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `userId`: User ID
- `businessUnitId`: Business Unit ID
- `organizationId`: Organization ID
- `fullName`: Full Name
- `email`: Email (email)

### `create_account`

**Create Account.** Creates a Dynamics 365 account from common fields. Each call creates a new account, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Account Name. |
| `accountnumber` | string | no |  | Account Number. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Main Phone. |
| `websiteurl` | string | no |  | Website. |
| `industrycode` | string | no |  | Industry. Choices load from your Dynamics 365. A value the product loads from the provider, such as an id; write the value itself. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Parent Account. The parent company of this account. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `primaryContact` | string | no |  | Primary Contact. The main contact for this account. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `accountid`: Account ID
- `name`: Account Name
- `accountnumber`: Account Number
- `emailaddress1`: Email (email)
- `telephone1`: Main Phone
- `websiteurl`: Website (url)
- `industrycode`: Industry Code (number)
- `_parentaccountid_value`: Parent Account ID
- `_primarycontactid_value`: Primary Contact ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `create_contact`

**Create Contact.** Creates a Dynamics 365 contact from common fields. Each call creates a new contact, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | yes |  | Last Name. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Business Phone. |
| `mobilephone` | string | no |  | Mobile Phone. |
| `jobtitle` | string | no |  | Job Title. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Company (Account). The account this contact works for. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `contactid`: Contact ID
- `fullname`: Full Name
- `firstname`: First Name
- `lastname`: Last Name
- `emailaddress1`: Email (email)
- `telephone1`: Business Phone
- `mobilephone`: Mobile Phone
- `jobtitle`: Job Title
- `_parentcustomerid_value`: Company ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `create_lead`

**Create Lead.** Creates a Dynamics 365 lead from common fields. Each call creates a new lead, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `subject` | string | no |  | Topic. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | yes |  | Last Name. |
| `companyname` | string | no |  | Company Name. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Business Phone. |
| `mobilephone` | string | no |  | Mobile Phone. |
| `jobtitle` | string | no |  | Job Title. |
| `leadsourcecode` | string | no |  | Lead Source. Choices load from your Dynamics 365. A value the product loads from the provider, such as an id; write the value itself. |
| `leadqualitycode` | string | no |  | Rating. Choices load from your Dynamics 365. A value the product loads from the provider, such as an id; write the value itself. |
| `websiteurl` | string | no |  | Website. |
| `industrycode` | string | no |  | Industry. Choices load from your Dynamics 365. A value the product loads from the provider, such as an id; write the value itself. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Existing Account. An existing account this lead belongs to. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `leadid`: Lead ID
- `subject`: Topic
- `fullname`: Full Name
- `firstname`: First Name
- `lastname`: Last Name
- `companyname`: Company Name
- `emailaddress1`: Email (email)
- `telephone1`: Business Phone
- `mobilephone`: Mobile Phone
- `jobtitle`: Job Title
- `websiteurl`: Website (url)
- `leadsourcecode`: Lead Source Code (number)
- `leadqualitycode`: Rating Code (number)
- `industrycode`: Industry Code (number)
- `_parentaccountid_value`: Existing Account ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `create_opportunity`

**Create Opportunity.** Creates a Dynamics 365 opportunity from common fields. Each call creates a new opportunity, so retries create duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Topic. |
| `estimatedvalue` | number | no |  | Est. Revenue. Optional. For example 50000. |
| `estimatedclosedate` | ISO date-time string | no |  | Est. Close Date. Enter a plain date such as 2026-12-31. Times are read in UTC, so a time with an offset can shift the day. |
| `closeprobability` | number | no |  | Probability (%). |
| `opportunityratingcode` | string | no |  | Rating. Choices load from your Dynamics 365. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Description. |
| `customerAccount` | string | no |  | Customer Account. The account this opportunity is for. Set this or Customer Contact, not both. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `customerContact` | string | no |  | Customer Contact. The contact this opportunity is for. Set this or Customer Account, not both. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `opportunityid`: Opportunity ID
- `name`: Topic
- `estimatedvalue`: Est. Revenue (number)
- `estimatedclosedate`: Est. Close Date (date)
- `closeprobability`: Probability (%) (number)
- `opportunityratingcode`: Rating Code (number)
- `actualvalue`: Actual Revenue (number)
- `_customerid_value`: Customer ID
- `_transactioncurrencyid_value`: Currency ID
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `find_account`

**Find Account.** Looks up Dynamics 365 accounts by name, account number or email (exact or contains). Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | yes | `"name"` | Search By. One of `"name"`, `"account_number"`, `"email"`. |
| `searchValue` | string | yes |  | Search Value. |
| `match` | string | yes | `"exact"` | Match. One of `"exact"`, `"contains"`. |

Output fields:

- `found`: Found (boolean)
- `record`: First Match
- `record.accountid`: Account ID
- `record.name`: Account Name
- `record.accountnumber`: Account Number
- `record.emailaddress1`: Email (email)
- `record.telephone1`: Main Phone
- `record.websiteurl`: Website (url)
- `record.industrycode`: Industry Code (number)
- `record._parentaccountid_value`: Parent Account ID
- `record._primarycontactid_value`: Primary Contact ID
- `record.address1_line1`: Street
- `record.address1_city`: City
- `record.address1_stateorprovince`: State / Province
- `record.address1_postalcode`: ZIP / Postal Code
- `record.address1_country`: Country / Region
- `record.description`: Description
- `record.createdon`: Created On (datetime)
- `record.modifiedon`: Modified On (datetime)
- `record._ownerid_value`: Owner ID
- `record.statecode`: Status Code (number)
- `record.statuscode`: Status Reason Code (number)
- `records`: Matches
- `records[].accountid`: Account ID
- `records[].name`: Account Name
- `records[].accountnumber`: Account Number
- `records[].emailaddress1`: Email (email)
- `records[].telephone1`: Main Phone
- `records[].websiteurl`: Website (url)
- `records[].industrycode`: Industry Code (number)
- `records[]._parentaccountid_value`: Parent Account ID
- `records[]._primarycontactid_value`: Primary Contact ID
- `records[].address1_line1`: Street
- `records[].address1_city`: City
- `records[].address1_stateorprovince`: State / Province
- `records[].address1_postalcode`: ZIP / Postal Code
- `records[].address1_country`: Country / Region
- `records[].description`: Description
- `records[].createdon`: Created On (datetime)
- `records[].modifiedon`: Modified On (datetime)
- `records[]._ownerid_value`: Owner ID
- `records[].statecode`: Status Code (number)
- `records[].statuscode`: Status Reason Code (number)
- `hasMore`: More Matches Exist (boolean)

### `find_contact`

**Find Contact.** Looks up Dynamics 365 contacts by email address, name or phone (exact or contains). Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | yes | `"email"` | Search By. One of `"email"`, `"full_name"`, `"last_name"`, `"phone"`. |
| `searchValue` | string | yes |  | Search Value. |
| `match` | string | yes | `"exact"` | Match. One of `"exact"`, `"contains"`. |

Output fields:

- `found`: Found (boolean)
- `record`: First Match
- `record.contactid`: Contact ID
- `record.fullname`: Full Name
- `record.firstname`: First Name
- `record.lastname`: Last Name
- `record.emailaddress1`: Email (email)
- `record.telephone1`: Business Phone
- `record.mobilephone`: Mobile Phone
- `record.jobtitle`: Job Title
- `record._parentcustomerid_value`: Company ID
- `record.address1_line1`: Street
- `record.address1_city`: City
- `record.address1_stateorprovince`: State / Province
- `record.address1_postalcode`: ZIP / Postal Code
- `record.address1_country`: Country / Region
- `record.description`: Description
- `record.createdon`: Created On (datetime)
- `record.modifiedon`: Modified On (datetime)
- `record._ownerid_value`: Owner ID
- `record.statecode`: Status Code (number)
- `record.statuscode`: Status Reason Code (number)
- `records`: Matches
- `records[].contactid`: Contact ID
- `records[].fullname`: Full Name
- `records[].firstname`: First Name
- `records[].lastname`: Last Name
- `records[].emailaddress1`: Email (email)
- `records[].telephone1`: Business Phone
- `records[].mobilephone`: Mobile Phone
- `records[].jobtitle`: Job Title
- `records[]._parentcustomerid_value`: Company ID
- `records[].address1_line1`: Street
- `records[].address1_city`: City
- `records[].address1_stateorprovince`: State / Province
- `records[].address1_postalcode`: ZIP / Postal Code
- `records[].address1_country`: Country / Region
- `records[].description`: Description
- `records[].createdon`: Created On (datetime)
- `records[].modifiedon`: Modified On (datetime)
- `records[]._ownerid_value`: Owner ID
- `records[].statecode`: Status Code (number)
- `records[].statuscode`: Status Reason Code (number)
- `hasMore`: More Matches Exist (boolean)

### `find_lead`

**Find Lead.** Looks up Dynamics 365 leads by email, name, company or topic (exact or contains). Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | yes | `"email"` | Search By. One of `"email"`, `"full_name"`, `"company"`, `"topic"`. |
| `searchValue` | string | yes |  | Search Value. |
| `match` | string | yes | `"exact"` | Match. One of `"exact"`, `"contains"`. |

Output fields:

- `found`: Found (boolean)
- `record`: First Match
- `record.leadid`: Lead ID
- `record.subject`: Topic
- `record.fullname`: Full Name
- `record.firstname`: First Name
- `record.lastname`: Last Name
- `record.companyname`: Company Name
- `record.emailaddress1`: Email (email)
- `record.telephone1`: Business Phone
- `record.mobilephone`: Mobile Phone
- `record.jobtitle`: Job Title
- `record.websiteurl`: Website (url)
- `record.leadsourcecode`: Lead Source Code (number)
- `record.leadqualitycode`: Rating Code (number)
- `record.industrycode`: Industry Code (number)
- `record._parentaccountid_value`: Existing Account ID
- `record.address1_line1`: Street
- `record.address1_city`: City
- `record.address1_stateorprovince`: State / Province
- `record.address1_postalcode`: ZIP / Postal Code
- `record.address1_country`: Country / Region
- `record.description`: Description
- `record.createdon`: Created On (datetime)
- `record.modifiedon`: Modified On (datetime)
- `record._ownerid_value`: Owner ID
- `record.statecode`: Status Code (number)
- `record.statuscode`: Status Reason Code (number)
- `records`: Matches
- `records[].leadid`: Lead ID
- `records[].subject`: Topic
- `records[].fullname`: Full Name
- `records[].firstname`: First Name
- `records[].lastname`: Last Name
- `records[].companyname`: Company Name
- `records[].emailaddress1`: Email (email)
- `records[].telephone1`: Business Phone
- `records[].mobilephone`: Mobile Phone
- `records[].jobtitle`: Job Title
- `records[].websiteurl`: Website (url)
- `records[].leadsourcecode`: Lead Source Code (number)
- `records[].leadqualitycode`: Rating Code (number)
- `records[].industrycode`: Industry Code (number)
- `records[]._parentaccountid_value`: Existing Account ID
- `records[].address1_line1`: Street
- `records[].address1_city`: City
- `records[].address1_stateorprovince`: State / Province
- `records[].address1_postalcode`: ZIP / Postal Code
- `records[].address1_country`: Country / Region
- `records[].description`: Description
- `records[].createdon`: Created On (datetime)
- `records[].modifiedon`: Modified On (datetime)
- `records[]._ownerid_value`: Owner ID
- `records[].statecode`: Status Code (number)
- `records[].statuscode`: Status Reason Code (number)
- `hasMore`: More Matches Exist (boolean)

### `find_opportunity`

**Find Opportunity.** Looks up Dynamics 365 opportunities by topic (exact or contains). Read-only and safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | yes | `"name"` | Search By. One of `"name"`. |
| `searchValue` | string | yes |  | Search Value. |
| `match` | string | yes | `"exact"` | Match. One of `"exact"`, `"contains"`. |

Output fields:

- `found`: Found (boolean)
- `record`: First Match
- `record.opportunityid`: Opportunity ID
- `record.name`: Topic
- `record.estimatedvalue`: Est. Revenue (number)
- `record.estimatedclosedate`: Est. Close Date (date)
- `record.closeprobability`: Probability (%) (number)
- `record.opportunityratingcode`: Rating Code (number)
- `record.actualvalue`: Actual Revenue (number)
- `record._customerid_value`: Customer ID
- `record._transactioncurrencyid_value`: Currency ID
- `record.description`: Description
- `record.createdon`: Created On (datetime)
- `record.modifiedon`: Modified On (datetime)
- `record._ownerid_value`: Owner ID
- `record.statecode`: Status Code (number)
- `record.statuscode`: Status Reason Code (number)
- `records`: Matches
- `records[].opportunityid`: Opportunity ID
- `records[].name`: Topic
- `records[].estimatedvalue`: Est. Revenue (number)
- `records[].estimatedclosedate`: Est. Close Date (date)
- `records[].closeprobability`: Probability (%) (number)
- `records[].opportunityratingcode`: Rating Code (number)
- `records[].actualvalue`: Actual Revenue (number)
- `records[]._customerid_value`: Customer ID
- `records[]._transactioncurrencyid_value`: Currency ID
- `records[].description`: Description
- `records[].createdon`: Created On (datetime)
- `records[].modifiedon`: Modified On (datetime)
- `records[]._ownerid_value`: Owner ID
- `records[].statecode`: Status Code (number)
- `records[].statuscode`: Status Reason Code (number)
- `hasMore`: More Matches Exist (boolean)

### `lose_opportunity`

**Lose Opportunity.** Closes an open Dynamics 365 opportunity as lost. Not idempotent: a closed opportunity cannot be closed again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity. The open opportunity to close. Type to search by name, or map an opportunity ID. A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes | `"Opportunity lost"` | Closing Subject. A short note saved on the opportunity close record. |
| `statusReason` | string | yes | `"4"` | Status Reason. Pick a reason, or map the option value of a custom status reason. One of `"4"`, `"5"`. |
| `actualRevenue` | number | no |  | Actual Revenue. Optional. Usually empty for a lost deal. |
| `closeDate` | ISO date-time string | no |  | Actual Close Date. Defaults to today when empty. |
| `description` | string | no |  | Description. |

Output fields:

- `success`: Success (boolean)
- `opportunityId`: Opportunity ID
- `outcome`: Outcome
- `statusReason`: Status Reason Code (number)

### `qualify_lead`

**Qualify Lead.** Qualifies an open Dynamics 365 lead, closing it and creating the chosen account, contact and opportunity. Not idempotent: a qualified lead cannot be qualified again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `leadId` | string | yes |  | Lead. The open lead to qualify. Type to search by name, or map a lead ID. A value the product loads from the provider, such as an id; write the value itself. |
| `createAccount` | boolean | no | `true` | Create Account. Create an account from the lead's company. If the lead already has a parent account, Dynamics links it instead. |
| `createContact` | boolean | no | `true` | Create Contact. Create a contact from the lead person. |
| `createOpportunity` | boolean | no | `true` | Create Opportunity. Create an opportunity from the lead. |
| `existingAccountId` | string | no |  | Existing Account for Opportunity. Optional. Use this account as the opportunity's customer instead of creating one. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `leadId`: Lead ID
- `accountId`: Account ID
- `contactId`: Created Contact ID
- `opportunityId`: Created Opportunity ID
- `createdEntities`: Created Records
- `createdEntities[].entityType`: Table
- `createdEntities[].id`: Record ID

### `update_account`

**Update Account.** Updates the filled-in fields of an existing Dynamics 365 account. Fails instead of creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Account. The account to update. Type to search by name, or map a account ID. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Account Name. |
| `accountnumber` | string | no |  | Account Number. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Main Phone. |
| `websiteurl` | string | no |  | Website. |
| `industrycode` | string | no |  | Industry. Leave empty to keep the current value. A value the product loads from the provider, such as an id; write the value itself. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Parent Account. The parent company of this account. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `primaryContact` | string | no |  | Primary Contact. The main contact for this account. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `accountid`: Account ID
- `name`: Account Name
- `accountnumber`: Account Number
- `emailaddress1`: Email (email)
- `telephone1`: Main Phone
- `websiteurl`: Website (url)
- `industrycode`: Industry Code (number)
- `_parentaccountid_value`: Parent Account ID
- `_primarycontactid_value`: Primary Contact ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `update_contact`

**Update Contact.** Updates the filled-in fields of an existing Dynamics 365 contact. Fails instead of creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Contact. The contact to update. Type to search by name, or map a contact ID. A value the product loads from the provider, such as an id; write the value itself. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Business Phone. |
| `mobilephone` | string | no |  | Mobile Phone. |
| `jobtitle` | string | no |  | Job Title. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Company (Account). The account this contact works for. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `contactid`: Contact ID
- `fullname`: Full Name
- `firstname`: First Name
- `lastname`: Last Name
- `emailaddress1`: Email (email)
- `telephone1`: Business Phone
- `mobilephone`: Mobile Phone
- `jobtitle`: Job Title
- `_parentcustomerid_value`: Company ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `update_lead`

**Update Lead.** Updates the filled-in fields of an existing Dynamics 365 lead. Fails instead of creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Lead. The lead to update. Type to search by name, or map a lead ID. A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | no |  | Topic. |
| `firstname` | string | no |  | First Name. |
| `lastname` | string | no |  | Last Name. |
| `companyname` | string | no |  | Company Name. |
| `emailaddress1` | string | no |  | Email. |
| `telephone1` | string | no |  | Business Phone. |
| `mobilephone` | string | no |  | Mobile Phone. |
| `jobtitle` | string | no |  | Job Title. |
| `leadsourcecode` | string | no |  | Lead Source. Leave empty to keep the current value. A value the product loads from the provider, such as an id; write the value itself. |
| `leadqualitycode` | string | no |  | Rating. Leave empty to keep the current value. A value the product loads from the provider, such as an id; write the value itself. |
| `websiteurl` | string | no |  | Website. |
| `industrycode` | string | no |  | Industry. Leave empty to keep the current value. A value the product loads from the provider, such as an id; write the value itself. |
| `address1_line1` | string | no |  | Street. |
| `address1_city` | string | no |  | City. |
| `address1_stateorprovince` | string | no |  | State / Province. |
| `address1_postalcode` | string | no |  | ZIP / Postal Code. |
| `address1_country` | string | no |  | Country / Region. |
| `description` | string | no |  | Description. |
| `parentAccount` | string | no |  | Existing Account. An existing account this lead belongs to. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `leadid`: Lead ID
- `subject`: Topic
- `fullname`: Full Name
- `firstname`: First Name
- `lastname`: Last Name
- `companyname`: Company Name
- `emailaddress1`: Email (email)
- `telephone1`: Business Phone
- `mobilephone`: Mobile Phone
- `jobtitle`: Job Title
- `websiteurl`: Website (url)
- `leadsourcecode`: Lead Source Code (number)
- `leadqualitycode`: Rating Code (number)
- `industrycode`: Industry Code (number)
- `_parentaccountid_value`: Existing Account ID
- `address1_line1`: Street
- `address1_city`: City
- `address1_stateorprovince`: State / Province
- `address1_postalcode`: ZIP / Postal Code
- `address1_country`: Country / Region
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `update_opportunity`

**Update Opportunity.** Updates the filled-in fields of an existing Dynamics 365 opportunity. Fails instead of creating a record when the ID does not exist. Idempotent for the same values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Opportunity. The opportunity to update. Type to search by name, or map a opportunity ID. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Topic. |
| `estimatedvalue` | number | no |  | Est. Revenue. Optional. For example 50000. |
| `estimatedclosedate` | ISO date-time string | no |  | Est. Close Date. Enter a plain date such as 2026-12-31. Times are read in UTC, so a time with an offset can shift the day. |
| `closeprobability` | number | no |  | Probability (%). |
| `opportunityratingcode` | string | no |  | Rating. Leave empty to keep the current value. A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | no |  | Description. |
| `customerAccount` | string | no |  | Customer Account. The account this opportunity is for. Set this or Customer Contact, not both. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `customerContact` | string | no |  | Customer Contact. The contact this opportunity is for. Set this or Customer Account, not both. Type to search by name, or map a record ID. A value the product loads from the provider, such as an id; write the value itself. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional extra Web API fields by logical name, for example {"donotemail": true}. The fields above win over the same key here. |

Output fields:

- `opportunityid`: Opportunity ID
- `name`: Topic
- `estimatedvalue`: Est. Revenue (number)
- `estimatedclosedate`: Est. Close Date (date)
- `closeprobability`: Probability (%) (number)
- `opportunityratingcode`: Rating Code (number)
- `actualvalue`: Actual Revenue (number)
- `_customerid_value`: Customer ID
- `_transactioncurrencyid_value`: Currency ID
- `description`: Description
- `createdon`: Created On (datetime)
- `modifiedon`: Modified On (datetime)
- `_ownerid_value`: Owner ID
- `statecode`: Status Code (number)
- `statuscode`: Status Reason Code (number)

### `win_opportunity`

**Win Opportunity.** Closes an open Dynamics 365 opportunity as won. Not idempotent: a closed opportunity cannot be closed again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `opportunityId` | string | yes |  | Opportunity. The open opportunity to close. Type to search by name, or map an opportunity ID. A value the product loads from the provider, such as an id; write the value itself. |
| `subject` | string | yes | `"Opportunity won"` | Closing Subject. A short note saved on the opportunity close record. |
| `statusReason` | string | yes | `"3"` | Status Reason. Pick a reason, or map the option value of a custom status reason. One of `"3"`. |
| `actualRevenue` | number | no |  | Actual Revenue. Optional. The final deal value. |
| `closeDate` | ISO date-time string | no |  | Actual Close Date. Defaults to today when empty. |
| `description` | string | no |  | Description. |

Output fields:

- `success`: Success (boolean)
- `opportunityId`: Opportunity ID
- `outcome`: Outcome
- `statusReason`: Status Reason Code (number)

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
