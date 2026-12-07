# Pocketbase

Interact with your PocketBase instance using superuser credentials.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pocketbase'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Provide your PocketBase **host URL** and **superuser credentials**.
>
> Find your admin panel at `https://your-host/_/`.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `host` | string | yes |  | Host. Your Pocketbase host URL (e.g., https://pocketbase.your-project.com) |
| `email` | string | yes |  | Superuser Email. The email address of your Pocketbase superuser. |
| `password` | string | yes |  | Superuser Password. The password of your Pocketbase superuser. |

## Actions

### `getFullList`

**Get Full List.** Fetches every record in a PocketBase collection, auto-paginating through all pages so the full set is returned in one call. Optionally narrow with a filter expression, sort, or field selection; with no filter it returns the entire collection. Use when you need the complete dataset rather than a single page; for large collections prefer Get List to page through results. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `sort` | string | no |  | Sort. Order attribute(s). Use - for DESC, + for ASC. E.g.: -created,id. |
| `filter` | string | no |  | Filter. Filter expression. E.g.: (id='abc' && created>'2022-01-01') |
| `expand` | string | no |  | Expand. Auto expand relations. E.g.: relField1,relField2.subRelField. |
| `fields` | string | no |  | Fields. Comma separated fields to return. E.g.: *,expand.relField.name. |

Output fields:

- `items`: Records
- `totalItems`: Total Items (number)

### `getList`

**Get List.** Retrieves a single page of records from a PocketBase collection, controlled by page and per-page size, with optional filter expression, sort, and field selection. Use when you want bounded results or to iterate page by page; for the entire collection in one call use Get Full List instead. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `page` | number | no |  | Page. The page (offset) of the paginated list (default: 1) |
| `perPage` | number | no |  | Per Page. Max returned records per page (default: 30) |
| `sort` | string | no |  | Sort. Order attribute(s). Use - for DESC, + for ASC. E.g.: -created,id. |
| `filter` | string | no |  | Filter. Filter expression. E.g.: (id='abc' && created>'2022-01-01') |
| `expand` | string | no |  | Expand. Auto expand relations. E.g.: relField1,relField2.subRelField. |
| `fields` | string | no |  | Fields. Comma separated fields to return. E.g.: *,expand.relField.name. |
| `skipTotal` | boolean | no | `false` | Skip Total. Skip total counts query for faster results (totalItems and totalPages will be -1) |

Output fields:

- `items`: Records
- `page`: Page (number)
- `perPage`: Per Page (number)
- `totalItems`: Total Items (number)
- `totalPages`: Total Pages (number)

### `getRecord`

**Get Record.** Fetches one record from a PocketBase collection by its record ID, optionally expanding relations or limiting returned fields. Use when you already know the exact record ID; to search or list by criteria use Get List or Get Full List instead. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `recordId` | string | yes |  | Record ID. ID of the record to view. |
| `expand` | string | no |  | Expand. Auto expand relations. E.g.: relField1,relField2.subRelField. |
| `fields` | string | no |  | Fields. Comma separated fields to return. E.g.: *,expand.relField.name. |

### `createRecord`

**Create Record.** Creates a new record in a PocketBase collection from a JSON object of field values. Use to insert data; this is not idempotent — each call creates a distinct record (PocketBase assigns a fresh ID), so repeating it produces duplicates. To change an existing record use Update Record instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `recordData` | JSON | yes |  | Record Data. JSON object with the fields to create. E.g.: { "title": "test", "score": 123 }. |
| `expand` | string | no |  | Expand. Auto expand relations. E.g.: relField1,relField2.subRelField. |
| `fields` | string | no |  | Fields. Comma separated fields to return. E.g.: *,expand.relField.name. |

### `updateRecord`

**Update Record.** Updates an existing record in a PocketBase collection, identified by its record ID, applying a JSON object of field values as a partial patch (only supplied fields change). Use when the record already exists and you know its ID; to insert a new record use Create Record instead. Idempotent — re-applying the same field values to the same ID yields the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `recordId` | string | yes |  | Record ID. ID of the record to update. |
| `recordData` | JSON | yes |  | Record Data. JSON object with the fields to update. E.g.: { "title": "test", "score": 123 }. |
| `expand` | string | no |  | Expand. Auto expand relations. E.g.: relField1,relField2.subRelField. |
| `fields` | string | no |  | Fields. Comma separated fields to return. E.g.: *,expand.relField.name. |

### `deleteRecord`

**Delete Record.** Permanently deletes one record from a PocketBase collection by its record ID. Use when you need to remove a specific record you can identify by ID. Idempotent on the end state — the record ends up absent — though a repeat call against an already-deleted ID will error since the record no longer exists. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection Name. The name of the PocketBase collection. |
| `recordId` | string | yes |  | Record ID. ID of the record to delete. |

Output fields:

- `success`: Success (boolean)

### `pocketbase_batch_records`

**Batch Records.** Runs up to the instance's batch limit of record create, update, upsert and delete requests as one transaction: either all succeed or none are applied. Requires the batch API to be enabled in settings (see Get Settings / Update Settings). Use it for multi-record writes; for a single record use Create Record, Update Record or Delete Record. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `requests` | JSON | yes |  | Requests. Array of requests, each { "method": "POST" \| "PATCH" \| "PUT" \| "DELETE", "url": "/api/collections/<collection>/records[/<id>]", "body": { ...fields } }. PUT on the records URL is an upsert by "id" in the body. |

Output fields:

- `results`: Results
- `results[].status`: Status (number)
- `results[].body`: Record
- `count`: Count (number)

### `pocketbase_list_auth_methods`

**List Auth Methods.** Returns which sign-in methods (password, OAuth2 providers, MFA, OTP) an auth collection allows. The collection must be of type "auth", e.g. "users" or "_superusers"; List Collections shows each type. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |

Output fields:

- `oauth2`: OAuth2
- `oauth2.enabled`: Enabled (boolean)
- `oauth2.providers`: Providers
- `mfa`: MFA
- `mfa.enabled`: Enabled (boolean)
- `mfa.duration`: Duration (seconds) (number)
- `otp`: OTP
- `otp.enabled`: Enabled (boolean)
- `otp.duration`: Duration (seconds) (number)

### `pocketbase_download_file`

**Download File.** Downloads one file from a record's file field and returns it as a file reference. The file name is the value stored in the record's file field (Get Record or Get List return it); protected files are supported. Optionally request an image thumbnail size the field allows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |
| `recordId` | string | yes |  | Record ID. ID of the record that holds the file. Get List returns record IDs. |
| `fileName` | string | yes |  | File Name. The stored file name exactly as it appears in the record's file field, e.g. "report_52iwbgds7l.pdf". |
| `thumb` | string | no |  | Thumbnail Size. Image thumbnail size such as "100x100" or "0x300"; it must be listed in the file field's thumb sizes. Leave empty for the original file. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `pocketbase_list_collections`

**List Collections.** Lists one page of collections, each with its name, ID, type (base, auth or view), fields and API rules. Use it to find a collection name before working with its records, and page with Page while page < totalPages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. PocketBase filter expression, e.g. "created > '2024-01-01' && name ~ 'abc'". |
| `sort` | string | no |  | Sort. Comma separated fields to sort by; prefix with - for descending, e.g. "-created,name". |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |
| `perPage` | number | no |  | Per Page. Items per page (1-1000). Defaults to 30. |

Output fields:

- `items`: Collections
- `items[].id`: Collection ID
- `items[].name`: Name
- `items[].type`: Type
- `items[].system`: System (boolean)
- `items[].fields`: Fields
- `items[].indexes`: Indexes
- `items[].listRule`: List Rule
- `items[].viewRule`: View Rule
- `items[].createRule`: Create Rule
- `items[].updateRule`: Update Rule
- `items[].deleteRule`: Delete Rule
- `items[].viewQuery`: View Query
- `items[].authRule`: Auth Rule
- `items[].manageRule`: Manage Rule
- `items[].passwordAuth`: Password Auth
- `items[].oauth2`: OAuth2
- `items[].otp`: OTP
- `items[].mfa`: MFA
- `items[].authAlert`: Auth Alert
- `items[].verificationTemplate`: Verification Email Template
- `items[].resetPasswordTemplate`: Reset Password Email Template
- `items[].confirmEmailChangeTemplate`: Confirm Email Change Template
- `items[].created`: Created (datetime)
- `items[].updated`: Updated (datetime)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `totalItems`: Total Items (number)
- `totalPages`: Total Pages (number)

### `pocketbase_get_collection`

**Get Collection.** Returns one collection's full definition: type, fields with their options, indexes and API rules. Read it before Update Collection to see the current fields. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |

Output fields:

- `id`: Collection ID
- `name`: Name
- `type`: Type
- `system`: System (boolean)
- `fields`: Fields
- `indexes`: Indexes
- `listRule`: List Rule
- `viewRule`: View Rule
- `createRule`: Create Rule
- `updateRule`: Update Rule
- `deleteRule`: Delete Rule
- `viewQuery`: View Query
- `authRule`: Auth Rule
- `manageRule`: Manage Rule
- `passwordAuth`: Password Auth
- `oauth2`: OAuth2
- `otp`: OTP
- `mfa`: MFA
- `authAlert`: Auth Alert
- `verificationTemplate`: Verification Email Template
- `resetPasswordTemplate`: Reset Password Email Template
- `confirmEmailChangeTemplate`: Confirm Email Change Template
- `created`: Created (datetime)
- `updated`: Updated (datetime)

### `pocketbase_create_collection`

**Create Collection.** Creates a collection. A base or auth collection takes its Fields; a view collection takes a View Query instead and derives its fields from it (test the query first with Preview View Query). API rules default to superusers only. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Unique collection name, e.g. "posts". |
| `type` | string | no |  | Type. base stores records, auth stores users that can sign in, view is a read-only SQL view. Defaults to base. One of `"base"`, `"auth"`, `"view"`. |
| `fields` | JSON | no |  | Fields. Array of field definitions, e.g. [{ "name": "title", "type": "text", "required": true }, { "name": "views", "type": "number" }]. Types: text, editor, number, bool, email, url, date, autodate, select, file, relation, json, geoPoint, password. |
| `viewQuery` | string | no |  | View Query. SQL SELECT for a view collection; must return an "id" column. Required when Type is view. |
| `rules` | JSON | no |  | API Rules. Object with any of listRule, viewRule, createRule, updateRule, deleteRule. A filter string limits access, "" allows everyone, null means superusers only (the default). |
| `additionalFields` | JSON | no |  | Additional Fields. Other collection options sent as-is, e.g. { "indexes": ["CREATE INDEX idx_title ON posts (title)"] } or auth options like passwordAuth and oauth2. |

Output fields:

- `id`: Collection ID
- `name`: Name
- `type`: Type
- `system`: System (boolean)
- `fields`: Fields
- `indexes`: Indexes
- `listRule`: List Rule
- `viewRule`: View Rule
- `createRule`: Create Rule
- `updateRule`: Update Rule
- `deleteRule`: Delete Rule
- `viewQuery`: View Query
- `authRule`: Auth Rule
- `manageRule`: Manage Rule
- `passwordAuth`: Password Auth
- `oauth2`: OAuth2
- `otp`: OTP
- `mfa`: MFA
- `authAlert`: Auth Alert
- `verificationTemplate`: Verification Email Template
- `resetPasswordTemplate`: Reset Password Email Template
- `confirmEmailChangeTemplate`: Confirm Email Change Template
- `created`: Created (datetime)
- `updated`: Updated (datetime)

### `pocketbase_update_collection`

**Update Collection.** Changes a collection; only the inputs you set are sent. Add Fields appends new fields and keeps the existing ones. To change or remove existing fields, pass the complete "fields" array in Additional Fields: any field missing from it is deleted with its data, so read the current fields with Get Collection first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |
| `name` | string | no |  | New Name. New collection name. Leave empty to keep the current name. |
| `addFields` | JSON | no |  | Add Fields. Array of new field definitions to append, e.g. [{ "name": "summary", "type": "text" }]. Existing fields are kept. |
| `viewQuery` | string | no |  | View Query. New SQL SELECT for a view collection. |
| `rules` | JSON | no |  | API Rules. Object with any of listRule, viewRule, createRule, updateRule, deleteRule to change. A filter string limits access, "" allows everyone, null means superusers only. |
| `additionalFields` | JSON | no |  | Additional Fields. Other collection options sent as-is, e.g. { "indexes": [...] }. A "fields" array here replaces the whole field list. |

Output fields:

- `id`: Collection ID
- `name`: Name
- `type`: Type
- `system`: System (boolean)
- `fields`: Fields
- `indexes`: Indexes
- `listRule`: List Rule
- `viewRule`: View Rule
- `createRule`: Create Rule
- `updateRule`: Update Rule
- `deleteRule`: Delete Rule
- `viewQuery`: View Query
- `authRule`: Auth Rule
- `manageRule`: Manage Rule
- `passwordAuth`: Password Auth
- `oauth2`: OAuth2
- `otp`: OTP
- `mfa`: MFA
- `authAlert`: Auth Alert
- `verificationTemplate`: Verification Email Template
- `resetPasswordTemplate`: Reset Password Email Template
- `confirmEmailChangeTemplate`: Confirm Email Change Template
- `created`: Created (datetime)
- `updated`: Updated (datetime)

### `pocketbase_delete_collection`

**Delete Collection.** Permanently deletes a collection together with all its records and files; this cannot be undone. Fails if another collection has a relation field or view that depends on it. To empty a collection but keep it, use Truncate Collection. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |

Output fields:

- `success`: Success (boolean)
- `collection`: Collection

### `pocketbase_truncate_collection`

**Truncate Collection.** Permanently deletes every record and file in a collection while keeping the collection and its fields; this cannot be undone. Relations that cascade delete in other collections are removed too. To delete one record use Delete Record. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collection` | string | yes |  | Collection. Collection name or ID, e.g. "posts". Use List Collections to find it. |

Output fields:

- `success`: Success (boolean)
- `collection`: Collection

### `pocketbase_import_collections`

**Import Collections.** Imports collection definitions in one transaction: matching collections (by ID) are replaced, new ones are created. With Delete Missing set to true, every collection not in the list is deleted with its records. Get the current definitions with List Collections. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `collections` | JSON | yes |  | Collections. Array of full collection definitions, in the same shape List Collections returns. |
| `deleteMissing` | string | no |  | Delete Missing. true deletes every existing collection (and its records) that is not in the list. Defaults to false. One of `"true"`, `"false"`. |

Output fields:

- `success`: Success (boolean)

### `pocketbase_preview_view_query`

**Preview View Query.** Validates a SQL SELECT for a view collection without saving anything, and returns the fields it would produce plus a sample row. Use it before Create Collection with type view. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. SQL SELECT that returns an "id" column, e.g. "SELECT id, title FROM posts". |

Output fields:

- `fields`: Fields
- `sample`: Sample Row

### `pocketbase_get_settings`

**Get Settings.** Returns the instance settings: app meta, SMTP, S3 storage, backups schedule, logs retention, batch API, rate limits and trusted proxy. Secrets such as the SMTP password come back masked. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `meta`: App
- `meta.appName`: App Name
- `meta.appURL`: App URL (url)
- `meta.senderName`: Sender Name
- `meta.senderAddress`: Sender Address (email)
- `meta.hideControls`: Hide Controls (boolean)
- `meta.accentColor`: Accent Color
- `smtp`: SMTP
- `smtp.enabled`: Enabled (boolean)
- `smtp.host`: Host
- `smtp.port`: Port (number)
- `smtp.username`: Username
- `smtp.authMethod`: Auth Method
- `smtp.tls`: TLS (boolean)
- `smtp.localName`: Local Name
- `s3`: File Storage S3
- `s3.enabled`: Enabled (boolean)
- `s3.bucket`: Bucket
- `s3.region`: Region
- `s3.endpoint`: Endpoint (url)
- `s3.accessKey`: Access Key
- `s3.forcePathStyle`: Force Path Style (boolean)
- `backups`: Backups
- `backups.cron`: Schedule (cron)
- `backups.cronMaxKeep`: Backups to Keep (number)
- `backups.s3`: Backups S3
- `backups.s3.enabled`: Enabled (boolean)
- `backups.s3.bucket`: Bucket
- `backups.s3.region`: Region
- `backups.s3.endpoint`: Endpoint (url)
- `backups.s3.accessKey`: Access Key
- `backups.s3.forcePathStyle`: Force Path Style (boolean)
- `batch`: Batch API
- `batch.enabled`: Enabled (boolean)
- `batch.maxRequests`: Max Requests (number)
- `batch.timeout`: Timeout (seconds) (number)
- `batch.maxBodySize`: Max Body Size (filesize)
- `logs`: Logs
- `logs.maxDays`: Retention (days) (number)
- `logs.minLevel`: Min Level (number)
- `logs.logIP`: Log IP (boolean)
- `logs.logAuthId`: Log Auth ID (boolean)
- `logs.maxDataSize`: Max Data Size (number)
- `rateLimits`: Rate Limits
- `rateLimits.enabled`: Enabled (boolean)
- `rateLimits.rules`: Rules
- `rateLimits.rules[].label`: Label
- `rateLimits.rules[].audience`: Audience
- `rateLimits.rules[].duration`: Interval (seconds) (number)
- `rateLimits.rules[].maxRequests`: Max Requests (number)
- `rateLimits.excludedIPs`: Excluded IPs
- `trustedProxy`: Trusted Proxy
- `trustedProxy.headers`: Headers
- `trustedProxy.useLeftmostIP`: Use Leftmost IP (boolean)
- `superuserIPs`: Superuser IPs

### `pocketbase_update_settings`

**Update Settings.** Changes instance settings and returns them. Send only the sections and keys to change; the rest stay as they are, except arrays such as rateLimits.rules, which are replaced whole. Read the current values with Get Settings first. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `settings` | JSON | yes |  | Settings. Partial settings object, e.g. { "batch": { "enabled": true, "maxRequests": 50, "timeout": 3 } } or { "logs": { "maxDays": 7 } }. Sections: meta, logs, backups, smtp, s3, batch, rateLimits, trustedProxy. |

Output fields:

- `meta`: App
- `meta.appName`: App Name
- `meta.appURL`: App URL (url)
- `meta.senderName`: Sender Name
- `meta.senderAddress`: Sender Address (email)
- `meta.hideControls`: Hide Controls (boolean)
- `meta.accentColor`: Accent Color
- `smtp`: SMTP
- `smtp.enabled`: Enabled (boolean)
- `smtp.host`: Host
- `smtp.port`: Port (number)
- `smtp.username`: Username
- `smtp.authMethod`: Auth Method
- `smtp.tls`: TLS (boolean)
- `smtp.localName`: Local Name
- `s3`: File Storage S3
- `s3.enabled`: Enabled (boolean)
- `s3.bucket`: Bucket
- `s3.region`: Region
- `s3.endpoint`: Endpoint (url)
- `s3.accessKey`: Access Key
- `s3.forcePathStyle`: Force Path Style (boolean)
- `backups`: Backups
- `backups.cron`: Schedule (cron)
- `backups.cronMaxKeep`: Backups to Keep (number)
- `backups.s3`: Backups S3
- `backups.s3.enabled`: Enabled (boolean)
- `backups.s3.bucket`: Bucket
- `backups.s3.region`: Region
- `backups.s3.endpoint`: Endpoint (url)
- `backups.s3.accessKey`: Access Key
- `backups.s3.forcePathStyle`: Force Path Style (boolean)
- `batch`: Batch API
- `batch.enabled`: Enabled (boolean)
- `batch.maxRequests`: Max Requests (number)
- `batch.timeout`: Timeout (seconds) (number)
- `batch.maxBodySize`: Max Body Size (filesize)
- `logs`: Logs
- `logs.maxDays`: Retention (days) (number)
- `logs.minLevel`: Min Level (number)
- `logs.logIP`: Log IP (boolean)
- `logs.logAuthId`: Log Auth ID (boolean)
- `logs.maxDataSize`: Max Data Size (number)
- `rateLimits`: Rate Limits
- `rateLimits.enabled`: Enabled (boolean)
- `rateLimits.rules`: Rules
- `rateLimits.rules[].label`: Label
- `rateLimits.rules[].audience`: Audience
- `rateLimits.rules[].duration`: Interval (seconds) (number)
- `rateLimits.rules[].maxRequests`: Max Requests (number)
- `rateLimits.excludedIPs`: Excluded IPs
- `trustedProxy`: Trusted Proxy
- `trustedProxy.headers`: Headers
- `trustedProxy.useLeftmostIP`: Use Leftmost IP (boolean)
- `superuserIPs`: Superuser IPs

### `pocketbase_list_logs`

**List Logs.** Lists one page of instance logs (requests and app events), newest first unless Sort says otherwise. Filter on fields like level, message or data.status, e.g. "level >= 8" for errors or "data.status >= 400". Page with Page while more items remain. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. PocketBase filter expression, e.g. "created > '2024-01-01' && name ~ 'abc'". |
| `sort` | string | no |  | Sort. Comma separated fields to sort by; prefix with - for descending, e.g. "-created,name". |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |
| `perPage` | number | no |  | Per Page. Items per page (1-1000). Defaults to 30. |

Output fields:

- `items`: Logs
- `items[].id`: Log ID
- `items[].created`: Created (datetime)
- `items[].level`: Level (number)
- `items[].message`: Message
- `items[].data`: Data
- `page`: Page (number)
- `perPage`: Per Page (number)
- `totalItems`: Total Items (number)
- `totalPages`: Total Pages (number)

### `pocketbase_get_log`

**Get Log.** Returns one log entry with its level, message and full data. The log ID comes from List Logs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `logId` | string | yes |  | Log ID. ID of the log entry. List Logs returns it. |

Output fields:

- `id`: Log ID
- `created`: Created (datetime)
- `level`: Level (number)
- `message`: Message
- `data`: Data

### `pocketbase_get_log_stats`

**Get Log Stats.** Returns how many logs were written per hour, optionally narrowed by a filter such as "level >= 8" or "data.status >= 500". Use it to spot error spikes; use List Logs to read the entries. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | no |  | Filter. PocketBase filter expression, e.g. "created > '2024-01-01' && name ~ 'abc'". |

Output fields:

- `stats`: Hourly Counts
- `stats[].date`: Hour (datetime)
- `stats[].total`: Total (number)
- `count`: Count (number)

### `pocketbase_delete_logs`

**Delete Logs.** Permanently deletes every stored log entry; this cannot be undone. Logs older than the retention in settings are already removed automatically, so use this only to clear all logs now. Needs authentication.

Kind: destructive, safe to repeat.

No inputs.

Output fields:

- `success`: Success (boolean)

### `pocketbase_list_backups`

**List Backups.** Lists every stored backup with its key (file name), size and last modified time. The key is what Download Backup, Restore Backup and Delete Backup take. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `backups`: Backups
- `backups[].key`: Key
- `backups[].size`: Size (filesize)
- `backups[].modified`: Modified (datetime)
- `count`: Count (number)

### `pocketbase_create_backup`

**Create Backup.** Creates a zip backup of the database and uploaded files. Only one backup or restore can run at a time. Without a Name the instance picks one; List Backups shows the new key. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | no |  | Name. Backup file name using only a-z, 0-9, _ and -, ending in .zip, e.g. "before_import.zip". Leave empty for an automatic name. |

Output fields:

- `success`: Success (boolean)
- `name`: Name

### `pocketbase_upload_backup`

**Upload Backup.** Uploads an existing PocketBase backup zip so it appears in List Backups; it does not restore it. The file name must be unique among stored backups. Use Restore Backup afterwards to apply it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | Backup File. A PocketBase backup .zip file, e.g. one returned by Download Backup. Files are not supported; an action that needs one fails. |

Output fields:

- `success`: Success (boolean)
- `key`: Key

### `pocketbase_download_backup`

**Download Backup.** Downloads one stored backup zip and returns it as a file reference. The key comes from List Backups. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Backup Key. Backup file name, e.g. "pb_backup_20240101.zip". List Backups returns it. |

Output fields:

- `file`: File (url)
- `key`: Key

### `pocketbase_restore_backup`

**Restore Backup.** Replaces the whole database and uploaded files with a stored backup, then restarts the instance; everything written since that backup is lost. Run Create Backup first to keep the current state. The key comes from List Backups. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Backup Key. Backup file name to restore. List Backups returns it. |

Output fields:

- `success`: Success (boolean)
- `key`: Key

### `pocketbase_delete_backup`

**Delete Backup.** Permanently deletes one stored backup zip; the live data is not touched. The key comes from List Backups. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `key` | string | yes |  | Backup Key. Backup file name to delete. List Backups returns it. |

Output fields:

- `success`: Success (boolean)
- `key`: Key

### `pocketbase_list_crons`

**List Cron Jobs.** Lists every registered cron job with its ID and schedule expression, including built-in ones like log cleanup. The ID is what Run Cron Job takes. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `crons`: Cron Jobs
- `crons[].id`: Job ID
- `crons[].expression`: Schedule
- `count`: Count (number)

### `pocketbase_run_cron`

**Run Cron Job.** Starts one registered cron job right away, outside its schedule, and returns without waiting for it to finish. The job ID comes from List Cron Jobs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `jobId` | string | yes |  | Job ID. Cron job ID, e.g. "__pbLogsCleanup__". List Cron Jobs returns it. |

Output fields:

- `success`: Success (boolean)
- `jobId`: Job ID

### `pocketbase_run_sql`

**Run SQL.** Runs raw SQLite SQL against the database and returns columns and rows; with several statements only the last result is returned. Writes bypass API rules and record hooks, so prefer the record actions for normal data changes. Needs PocketBase v0.39 or later. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. SQLite SQL, e.g. "SELECT status, COUNT(*) AS total FROM orders GROUP BY status". |

Output fields:

- `columns`: Columns
- `columns[].name`: Name
- `columns[].type`: Type
- `columns[].nullable`: Nullable (boolean)
- `rows`: Rows
- `affectedRows`: Affected Rows (number)
- `execTime`: Execution Time (ms) (number)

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
