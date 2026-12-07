# Base44

Build and manage custom apps with databases and entities

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-base44'
```

Categories: DEVELOPER_TOOLS, PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Authentication

> Authenticate with your Base44 app using your App ID and API token.
>
> **App ID**: Your Base44 application ID (required)
> **Token**: Your Base44 service token (optional). When set, requests run with the service role (admin access to all app data); without it only publicly readable data is available.
>
> You can find these in your Base44 app settings or dashboard.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appId` | string | yes |  | App ID. Your Base44 application ID. |
| `token` | string | no |  | API Token. Your Base44 service token. Leave empty to access only public app data. |

## Actions

### `create_entity`

**Create Entity.** Creates a new record of a given entity type in a Base44 app, with the field values supplied as a JSON object. Use when you need to add a new item (e.g. a Product, User, or Order) to a Base44 database. Requires the exact entity-type name (case-sensitive, as defined in the Base44 app) and matching field data. Returns the stored record including its generated id. Each call inserts a fresh record, so it is not idempotent. Returned records include the built-in fields plus every app-defined field of the entity (e.g. name, status) as top-level keys. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `entityData` | JSON | yes | `{}` | Entity Data. The data to create the entity with. |

Output fields:

- `id`: Record ID
- `created_date`: Created Date (datetime)
- `updated_date`: Updated Date (datetime)
- `created_by_id`: Created By ID
- `is_sample`: Is Sample (boolean)

### `find_entity`

**Find Entity Record.** Searches a Base44 app for records of a given entity type that match a JSON filter query (exact field values, or operators such as $in, $gt, $regex), returning up to "limit" matches (default 50, max 500). Use when you need to look up existing records by field values (e.g. find a User by email) without modifying anything. Requires the exact entity-type name. Read-only and idempotent. Returned records include the built-in fields plus every app-defined field of the entity (e.g. name, status) as top-level keys. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `searchQuery` | JSON | yes | `{}` | Search Query. Query to find the entity (e.g. {"email": "john@example.com"}) |
| `sort` | string | no |  | Sort. Field to sort by. Prefix with "-" for descending (e.g. "-created_date"). |
| `limit` | number | no | `50` | Limit. Maximum number of records to return (1-500). Defaults to 50. |

Output fields:

- `found`: Found (boolean)
- `count`: Count (number)
- `results`: Results
- `results[].id`: Record ID
- `results[].created_date`: Created Date (datetime)
- `results[].updated_date`: Updated Date (datetime)
- `results[].created_by_id`: Created By ID
- `results[].is_sample`: Is Sample (boolean)

### `find_or_create_entity`

**Find or Create Entity.** Find a matching entity record, or create one if not found. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `searchQuery` | JSON | yes | `{}` | Search Query. Query to find the entity (e.g. {"email": "john@example.com"}) |
| `createData` | JSON | yes | `{}` | Create Data. Data to create the entity with if not found. |

Output fields:

- `found`: Found (boolean)
- `created`: Created (boolean)
- `entity`: Entity
- `entity.id`: Record ID
- `entity.created_date`: Created Date (datetime)
- `entity.updated_date`: Updated Date (datetime)
- `entity.created_by_id`: Created By ID
- `entity.is_sample`: Is Sample (boolean)

### `get_entity_record`

**Get Entity Record.** Fetches one record of a given entity type from a Base44 app by its record ID and returns all of its fields. Use when you already know the record ID (from List Entity Records, Find Entity Record, or a trigger) and need its current values. Fails with a not-found error if the ID or entity type is wrong. Read-only and idempotent. Returned records include the built-in fields plus every app-defined field of the entity (e.g. name, status) as top-level keys. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `recordId` | string | yes |  | Record ID. The ID of the record to retrieve. |

Output fields:

- `id`: Record ID
- `created_date`: Created Date (datetime)
- `updated_date`: Updated Date (datetime)
- `created_by_id`: Created By ID
- `is_sample`: Is Sample (boolean)

### `update_entity_record`

**Update Entity Record.** Updates an existing record of a given entity type in a Base44 app by record ID. Only the fields present in the JSON data are changed; other fields keep their values. Use when a known record needs new values (e.g. change an Order status). Returns the updated record. Setting the same values again yields the same result, so it is idempotent. Returned records include the built-in fields plus every app-defined field of the entity (e.g. name, status) as top-level keys. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `recordId` | string | yes |  | Record ID. The ID of the record to update. |
| `updateData` | JSON | yes | `{}` | Update Data. Fields to change (e.g. {"status": "shipped"}). Fields not included are left unchanged. |

Output fields:

- `id`: Record ID
- `created_date`: Created Date (datetime)
- `updated_date`: Updated Date (datetime)
- `created_by_id`: Created By ID
- `is_sample`: Is Sample (boolean)

### `delete_entity_record`

**Delete Entity Record.** Permanently deletes one record of a given entity type from a Base44 app by record ID. Use only when the user clearly wants the record removed; it cannot be undone. Deleting an ID that no longer exists fails with a not-found error, so it is not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `recordId` | string | yes |  | Record ID. The ID of the record to delete. |

Output fields:

- `success`: Success (boolean)
- `id`: Deleted Record ID

### `list_entity_records`

**List Entity Records.** Lists records of a given entity type in a Base44 app, optionally sorted (e.g. "-created_date" for newest first), returning up to "limit" records (default 50, max 500) after skipping "skip" records for paging. Use to discover record IDs or browse data when no filter is known; use Find Entity Record to filter by field values. Read-only and idempotent. Returned records include the built-in fields plus every app-defined field of the entity (e.g. name, status) as top-level keys. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityType` | string | yes |  | Entity Type. The name of the entity type (e.g. "Product", "User", "Order") |
| `sort` | string | no |  | Sort. Field to sort by. Prefix with "-" for descending (e.g. "-created_date"). |
| `limit` | number | no | `50` | Limit. Maximum number of records to return (1-500). Defaults to 50. |
| `skip` | number | no |  | Skip. Number of records to skip, for paging. Defaults to 0. |

Output fields:

- `count`: Count (number)
- `records`: Records
- `records[].id`: Record ID
- `records[].created_date`: Created Date (datetime)
- `records[].updated_date`: Updated Date (datetime)
- `records[].created_by_id`: Created By ID
- `records[].is_sample`: Is Sample (boolean)
