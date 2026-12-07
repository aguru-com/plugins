# Fireberry

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-fireberry'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Enter your Fireberry API token. In Fireberry open Settings (gear icon) > Integration > API Forms (API token) and copy the token. The token acts with the permissions of the user it belongs to.

## Actions

### `create_record`

**Create Record.** Create a new record in Fireberry. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectType` | string | yes |  | Object Type. A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | Fields. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Record ID
- `objectSystemName`: Object Type
- `record`: Record

### `update_record`

**Update Record.** Update an existing record in Fireberry. Empty fields keep their current value. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectType` | string | yes |  | Object Type. A value the product loads from the provider, such as an id; write the value itself. |
| `recordId` | string | yes |  | Record. A value the product loads from the provider, such as an id; write the value itself. |
| `fields` | object | yes |  | Fields to Update. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: Record ID
- `objectSystemName`: Object Type
- `record`: Record

### `delete_record`

**Delete Records.** Delete records from Fireberry. Needs authentication.

Kind: destructive.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectType` | string | yes |  | Object Type. A value the product loads from the provider, such as an id; write the value itself. |
| `recordIds` | array | yes |  | Records to Delete. Values the product loads from the provider, such as ids; write an array of them. |
| `confirmDeletion` | boolean | yes |  | Confirm Deletion. Check this box to confirm you want to permanently delete the selected records. This action cannot be undone. |

Output fields:

- `deletedIds`: Deleted Record IDs
- `deletedCount`: Deleted Count (number)

### `find_record`

**Find Records.** Search for records in Fireberry. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectType` | string | yes |  | Object Type. A value the product loads from the provider, such as an id; write the value itself. |
| `searchQuery` | string | no |  | Search Query. Fireberry query syntax, e.g. (accountname = 'Acme') or (emailaddress1 start-with 'john'). Combine conditions with and / or. Leave empty to get all records. |
| `fieldsToReturn` | object | no |  | Fields to Return. An object whose fields depend on other inputs; the product shows them. |
| `sortBy` | string | no |  | Sort By Field. System name of field to sort by (e.g., "createdon", "accountname") |
| `sortOrder` | string | no | `"desc"` | Sort Order. One of `"desc"`, `"asc"`. |
| `pageSize` | number | no | `25` | Page Size. Number of records to return (1-50). Larger values use 50. |
| `pageNumber` | number | no | `1` | Page Number. Page number to retrieve (1-10). Fireberry serves only the first 10 pages; larger values use 10. |

Output fields:

- `success`: Success (boolean)
- `query`: Query Sent
- `results`: Results
- `results.objectName`: Object Name
- `results.systemName`: Object System Name
- `results.objectType`: Object Type Number (number)
- `results.pageNumber`: Page Number (number)
- `results.sortBy`: Sort By
- `results.sortDescending`: Sort Descending (boolean)
- `results.isLastPage`: Is Last Page (boolean)
- `results.primaryKey`: Primary Key Field
- `results.primaryField`: Primary Display Field
- `results.columns`: Columns
- `results.records`: Records
- `results.recordCount`: Record Count (number)

### `ai_list_object_types`

**List Object Types.** Lists every Fireberry object type the token can see, with its display name, systemName and numeric objectType. Call this first to learn the systemName that every other Fireberry tool expects (e.g. Account, Contact, CustomObject1001). Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `objectTypes`: Object Types
- `objectTypes[].name`: Name
- `objectTypes[].systemName`: System Name
- `objectTypes[].objectType`: Object Type Number (number)
- `count`: Count (number)

### `ai_list_object_fields`

**List Object Fields.** Lists the fields of one Fireberry object type: fieldName (the key to use in create/update/search), label, and a readable type (text, number, date, datetime, picklist, lookup, email, url, phone, longtext, html, unknown). Use it before creating, updating or searching so you send real field names. For picklist fields call List Picklist Values to get the allowed values. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |

Output fields:

- `objectSystemName`: Object Type
- `fields`: Fields
- `fields[].fieldName`: Field Name
- `fields[].label`: Label
- `fields[].type`: Type
- `fields[].systemFieldTypeId`: Field Type ID
- `count`: Count (number)

### `ai_list_picklist_values`

**List Picklist Values.** Lists the allowed options of one picklist field: name (what users see) and value (what you must send when creating, updating or querying). Use it whenever List Object Fields reports type picklist. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `fieldName` | string | yes |  | Field Name. System name of the picklist field, as returned by List Object Fields (e.g. statuscode). |

Output fields:

- `objectSystemName`: Object Type
- `fieldName`: Field Name
- `values`: Values
- `values[].name`: Name
- `values[].value`: Value
- `count`: Count (number)

### `ai_search_records`

**Search Records.** Searches records of one Fireberry object type. The query uses Fireberry syntax: (fieldname = 'value'); date/datetime values are unquoted in account-local time, e.g. (modifiedon >= 2026-11-01T15:20:00) with no Z, operators =, !=, >, <, >=, <=, start-with, not-start-with, is-null, is-not-null, combined with and / or, e.g. (emailaddress1 = 'a@b.com') or ((statuscode = 1) and (accountname start-with 'Ac')). Leave the query empty to list records. Returns up to 50 records per page and at most 10 pages (500 records) per query; check isLastPage and raise pageNumber to continue. Picklist fields hold numeric string codes (see List Picklist Values) when fields is empty; when fields is given, picklist and lookup values come back as their display labels (e.g. "Active") instead. Timestamps such as createdon/modifiedon are account-local time without offset. Each record includes its id under the primaryKey field name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `query` | string | no |  | Query. Fireberry query, e.g. (emailaddress1 = 'a@b.com'). Leave empty to list all records. |
| `fields` | array | no |  | Fields. Field system names to return. Leave empty to return all fields. |
| `sortBy` | string | no |  | Sort By. Field system name to sort by (e.g. modifiedon). |
| `sortType` | string | no | `"desc"` | Sort Direction. One of `"desc"`, `"asc"`. |
| `pageSize` | number | no |  | Page Size. Records per page, 1-50. Defaults to 50. |
| `pageNumber` | number | no |  | Page Number. Page to return, 1-10. Defaults to 1. |

Output fields:

- `records`: Records
- `recordCount`: Record Count (number)
- `pageNumber`: Page Number (number)
- `isLastPage`: Is Last Page (boolean)
- `primaryKey`: Primary Key Field
- `primaryField`: Primary Display Field

### `ai_get_record`

**Get Record.** Fetches a single Fireberry record with all its fields by object type and record ID (a GUID). Use it when you already know the id, e.g. from Search Records or Create Record. Fails with the Fireberry error text if the id does not exist. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `recordId` | string | yes |  | Record ID. The record GUID. |

Output fields:

- `id`: Record ID
- `objectSystemName`: Object Type
- `record`: Record

### `ai_create_record`

**Create Record.** Creates one record of a Fireberry object type. fields is a JSON object keyed by field system names from List Object Fields, e.g. {"accountname": "Acme", "emailaddress1": "info@acme.com"}. Picklist fields take the value from List Picklist Values; lookup fields take the related record id. Returns the new record id and the created record. Not idempotent: every call inserts another record, so search first if a duplicate would be a problem. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `fields` | JSON | yes |  | Fields. JSON object of field system names to values. |

Output fields:

- `id`: Record ID
- `objectSystemName`: Object Type
- `record`: Record

### `ai_update_record`

**Update Record.** Updates one Fireberry record by object type and record id. fields is a JSON object of only the fields to change, keyed by field system names, e.g. {"telephone1": "+972..."}; send null to clear a field. Fields you leave out are not sent. Idempotent: repeating the same update leaves the record in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `recordId` | string | yes |  | Record ID. The record GUID to update. |
| `fields` | JSON | yes |  | Fields. JSON object of field system names to new values. Use null to clear a field. |

Output fields:

- `id`: Record ID
- `objectSystemName`: Object Type
- `record`: Record

### `ai_delete_record`

**Delete Record.** Permanently deletes one Fireberry record by object type and record id. This cannot be undone; confirm the id (e.g. with Get Record) before calling. Not idempotent: an id that does not exist (or was already deleted) fails the step with the Fireberry error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `objectSystemName` | string | yes |  | Object System Name. System name of the Fireberry object type, as returned by List Object Types (e.g. Account, Contact, Opportunity, Cases). The numeric objectType (e.g. 1 for Account, 2 for Contact) is also accepted. |
| `recordId` | string | yes |  | Record ID. The record GUID to delete. |

Output fields:

- `id`: Deleted Record ID
- `objectSystemName`: Object Type
- `deleted`: Deleted (boolean)
