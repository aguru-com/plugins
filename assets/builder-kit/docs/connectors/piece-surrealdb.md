# SurrealDB

Multi Model Database

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-surrealdb'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | Connection URL. Connection string, e.g. http://1.2.3.5:8000. |
| `database` | string | yes |  | Database. A string indicating the name of the database to connect to. |
| `namespace` | string | yes |  | Namespace. As string indicating the namespace of the database to connect to. |
| `username` | string | yes |  | Username. As string indicating the username of the database to connect to. |
| `password` | string | yes |  | Password. As string indicating the password of the database to connect to. |

## Actions

### `run-query`

**Run Query.** Executes an arbitrary SurrealQL statement against a SurrealDB database, returning the result body. Use this for any read or write the dedicated actions do not cover (SELECT/CREATE/UPDATE/DELETE/relate/define). Pass parameters via the args object (reference them as $name in the query) rather than interpolating values, to avoid injection. Not idempotent in general: the effect depends entirely on the statement, so write/mutating queries change state on each call while plain SELECTs do not. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. Provide a SurrealDB query string to execute. |
| `args` | object | no |  | Arguments. Add all arguments as names here, don't add the $ sign. |
| `query_timeout` | number | no | `30000` | Query Timeout (ms). The maximum time to wait for a query to complete before timing out. |
| `application_name` | string | no |  | Application Name. An identifier for the client application executing the query. |

Output fields:

- `[].status`: Status
- `[].result`: Result
- `[].time`: Time

### `surrealdb_list_namespaces`

**List Namespaces.** Returns every namespace defined on the server. Needs a root-level user; namespace and database users get a permission error. Use List Databases for the databases inside the connection's namespace. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `namespaces`: Namespaces
- `namespaces[].name`: Name
- `namespaces[].id`: Internal ID (number)
- `namespaces[].comment`: Comment
- `count`: Count (number)

### `surrealdb_list_databases`

**List Databases.** Returns every database defined in the connection's namespace. Needs a namespace-level or root user; database users get a permission error. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `databases`: Databases
- `databases[].name`: Name
- `databases[].id`: Internal ID (number)
- `count`: Count (number)

### `surrealdb_list_tables`

**List Tables.** Returns every table defined in the connection's database with its kind (normal or relation), whether it is schemafull, and its permissions. Use Describe Table for a table's fields and indexes. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `tables`: Tables
- `tables[].name`: Name
- `tables[].id`: Internal ID (number)
- `tables[].kind`: Kind
- `tables[].kind.kind`: Kind
- `tables[].schemafull`: Schemafull (boolean)
- `tables[].drop`: Drop (boolean)
- `tables[].permissions`: Permissions
- `tables[].permissions.select`: Select
- `tables[].permissions.create`: Create
- `tables[].permissions.update`: Update
- `tables[].permissions.delete`: Delete
- `count`: Count (number)

### `surrealdb_get_database_info`

**Get Database Info.** Returns the definitions in the connection's database: tables, functions (with arguments and body), params, accesses, analyzers, users, sequences, APIs and configs. Use List Tables when only the tables are needed, and Describe Table for one table's fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `tables`: Tables
- `tables[].name`: Name
- `tables[].id`: Internal ID (number)
- `tables[].kind`: Kind
- `tables[].kind.kind`: Kind
- `tables[].schemafull`: Schemafull (boolean)
- `tables[].drop`: Drop (boolean)
- `tables[].permissions`: Permissions
- `tables[].permissions.select`: Select
- `tables[].permissions.create`: Create
- `tables[].permissions.update`: Update
- `tables[].permissions.delete`: Delete
- `functions`: Functions
- `functions[].name`: Name
- `functions[].args`: Arguments
- `functions[].block`: Body
- `functions[].permissions`: Permissions
- `params`: Params
- `accesses`: Accesses
- `analyzers`: Analyzers
- `users`: Users
- `sequences`: Sequences
- `apis`: APIs
- `buckets`: Buckets
- `configs`: Configs
- `models`: Models
- `modules`: Modules

### `surrealdb_describe_table`

**Describe Table.** Returns the defined fields (name, type, readonly, permissions), indexes, events, live queries and views of one table. Schemaless tables may hold fields that are not defined here; Find Records shows real data. Fails when the table does not exist; table names come from List Tables. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |

Output fields:

- `fields`: Fields
- `fields[].name`: Name
- `fields[].kind`: Type
- `fields[].readonly`: Read Only (boolean)
- `fields[].table`: Table
- `fields[].permissions`: Permissions
- `fields[].permissions.select`: Select
- `fields[].permissions.create`: Create
- `fields[].permissions.update`: Update
- `indexes`: Indexes
- `indexes[].name`: Name
- `indexes[].cols`: Columns
- `indexes[].index`: Index Type
- `indexes[].table`: Table
- `events`: Events
- `lives`: Live Queries
- `tables`: Views

### `surrealdb_find_records`

**Find Records.** Returns records of a table matching all the filters, optionally only some fields, sorted by one field, with paging (has_more, next_start). Values are sent as typed variables, never spliced into the query. Use Count Records for totals and Get Record for one id; table names come from List Tables. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `filters` | JSON | no |  | Filters. JSON object of conditions, all combined with AND. {"field": value} matches equality; {"field": {"$gt": 18}} uses an operator: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $contains, $containsNot, $containsAny, $containsAll, $exists (true/false). Nested fields use dots ("address.city"). Wrap a value a… |
| `fields` | array | no |  | Fields. Fields to return, e.g. ["id", "name", "address.city"]. Leave empty for all fields. |
| `orderBy` | string | no |  | Order By. Field to sort by, e.g. "created_at" or "address.city". Leave empty for no particular order. |
| `orderDirection` | string | no |  | Order Direction. ASC or DESC. Defaults to ASC. One of `"ASC"`, `"DESC"`. |
| `limit` | number | no |  | Limit. Max records to return (1-1000). Defaults to 100. |
| `start` | number | no |  | Start. Number of records to skip, for paging. Use next_start from the previous call with the same filters and order. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `count`: Count (number)
- `has_more`: Has More (boolean)
- `next_start`: Next Start (number)

### `surrealdb_get_record`

**Get Record.** Returns one record by its full "table:id" id. Fails when the record does not exist. Use Find Records to search by field values. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |

Output fields:

- `id`: Record ID

### `surrealdb_count_records`

**Count Records.** Returns how many records of a table match all the filters (or the whole table without filters). Use Find Records to read them. Fails when the table does not exist. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `filters` | JSON | no |  | Filters. JSON object of conditions, all combined with AND. {"field": value} matches equality; {"field": {"$gt": 18}} uses an operator: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $contains, $containsNot, $containsAny, $containsAll, $exists (true/false). Nested fields use dots ("address.city"). Wrap a value a… |

Output fields:

- `count`: Count (number)

### `surrealdb_create_record`

**Create Record.** Creates one record in a table, with a generated id or the given one, and returns it with its full "table:id" id. Fails if a record with that id already exists; use Upsert Record to create-or-update. Creates the table if it does not exist (unless the database is strict). Repeating it without an id creates duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `id` | string | no |  | ID. The id part only, without the table, e.g. "tobie" for "person:tobie". Leave empty to generate one. |
| `data` | JSON | yes |  | Data. JSON object of field values, e.g. {"name": "Tobie", "age": 33}. Strings are stored as strings; use Run Query to store record links or datetimes. |

Output fields:

- `id`: Record ID

### `surrealdb_insert_records`

**Insert Records.** Inserts an array of records into a table in one statement and returns them with their ids. A record may set "id" to the id part only (e.g. "tobie"); others get generated ids. The whole insert fails if any id already exists. Repeating it without ids creates duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `records` | JSON | yes |  | Records. JSON array of record objects, e.g. [{"name": "Ada"}, {"id": "alan", "name": "Alan"}]. An "id" is the id part only, without the table. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `count`: Count (number)

### `surrealdb_replace_record`

**Replace Record.** Replaces the whole content of an existing record with the given data; fields not in the data are removed (the id is kept). Fails when the record does not exist. Use Merge Record to change only some fields, or Upsert Record to create it when missing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |
| `data` | JSON | yes |  | Data. JSON object of field values, e.g. {"name": "Tobie", "age": 33}. Strings are stored as strings; use Run Query to store record links or datetimes. |

Output fields:

- `id`: Record ID

### `surrealdb_merge_record`

**Merge Record.** Merges the given fields into an existing record, leaving other fields as they are; nested objects are merged too. Fails when the record does not exist. Use Patch Record to remove fields or edit arrays, Replace Record to overwrite everything. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |
| `data` | JSON | yes |  | Data. JSON object of field values, e.g. {"name": "Tobie", "age": 33}. Strings are stored as strings; use Run Query to store record links or datetimes. |

Output fields:

- `id`: Record ID

### `surrealdb_patch_record`

**Patch Record.** Applies a JSON Patch (RFC 6902) array to an existing record: add, remove, replace, move, copy or test, with paths like "/tags/0". Use it to remove fields or edit arrays; Merge Record is simpler for setting fields. Fails when the record does not exist. Not idempotent for array appends. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |
| `patches` | JSON | yes |  | Patches. JSON Patch array, e.g. [{"op": "replace", "path": "/age", "value": 34}, {"op": "remove", "path": "/nickname"}, {"op": "add", "path": "/tags/-", "value": "new"}]. |

Output fields:

- `id`: Record ID

### `surrealdb_upsert_record`

**Upsert Record.** Creates the record with the given "table:id" id when it does not exist, otherwise merges the given fields into it, and returns the record. Repeating it with the same data gives the same result. Use Create Record when the id should be generated. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |
| `data` | JSON | yes |  | Data. JSON object of field values, e.g. {"name": "Tobie", "age": 33}. Strings are stored as strings; use Run Query to store record links or datetimes. |

Output fields:

- `id`: Record ID

### `surrealdb_delete_record`

**Delete Record.** Permanently deletes one record by its full "table:id" id and returns the record as it was before deletion. Fails when the record does not exist. There is no trash; use Delete Records to delete by filter. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |

Output fields:

- `id`: Record ID

### `surrealdb_update_records`

**Update Records.** Merges the given fields into every record of a table that matches all the filters, in one transaction, and returns the updated records. Fails without changing anything when more records match than Max Rows (default 100). Filters are required; use Merge Record for one id. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `filters` | JSON | yes |  | Filters. JSON object of conditions, all combined with AND. {"field": value} matches equality; {"field": {"$gt": 18}} uses an operator: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $contains, $containsNot, $containsAny, $containsAll, $exists (true/false). Nested fields use dots ("address.city"). Wrap a value a… |
| `data` | JSON | yes |  | Data. JSON object of field values, e.g. {"name": "Tobie", "age": 33}. Strings are stored as strings; use Run Query to store record links or datetimes. |
| `maxRows` | number | no |  | Max Rows. Safety limit: if the filters match more records than this, nothing is changed and the action fails. Defaults to 100. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `count`: Count (number)

### `surrealdb_delete_records`

**Delete Records.** Permanently deletes every record of a table that matches all the filters, in one transaction, and returns the deleted records. Fails without deleting anything when more records match than Max Rows (default 100). Filters are required; use Delete Record for one id. There is no trash. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, e.g. "person". Use List Tables to find it. |
| `filters` | JSON | yes |  | Filters. JSON object of conditions, all combined with AND. {"field": value} matches equality; {"field": {"$gt": 18}} uses an operator: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $contains, $containsNot, $containsAny, $containsAll, $exists (true/false). Nested fields use dots ("address.city"). Wrap a value a… |
| `maxRows` | number | no |  | Max Rows. Safety limit: if the filters match more records than this, nothing is changed and the action fails. Defaults to 100. |

Output fields:

- `records`: Records
- `records[].id`: Record ID
- `count`: Count (number)

### `surrealdb_relate_records`

**Relate Records.** Creates an edge record in an edge table linking one record (in) to another (out), e.g. person:tobie -> knows -> person:jaime, with optional fields on the edge, and returns the edge. Each call adds a new edge unless the edge table has a unique index. Read edges back with Find Related Records. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromRecordId` | string | yes |  | From Record ID. Record the edge starts at, in "table:id" form, e.g. "person:tobie". |
| `edge` | string | yes |  | Edge Table. Name of the edge table, e.g. "knows" or "purchased". Created if it does not exist. |
| `toRecordId` | string | yes |  | To Record ID. Record the edge points to, in "table:id" form, e.g. "person:jaime". |
| `data` | JSON | no |  | Data. Optional JSON object of fields stored on the edge, e.g. {"since": 2020}. |

Output fields:

- `id`: Edge ID
- `in`: From Record ID
- `out`: To Record ID

### `surrealdb_find_related_records`

**Find Related Records.** Returns the edges of one edge table that start at (outgoing), end at (incoming) or touch (both) a record, each with the record on the other side in "related", with paging (has_more, next_start). Edges are created by Relate Records; edge table names come from List Tables. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recordId` | string | yes |  | Record ID. Full record id in "table:id" form, e.g. "person:tobie", as returned in the id field by Find Records, Create Record and the other record actions. |
| `edge` | string | yes |  | Edge Table. Name of the edge table, e.g. "knows". |
| `direction` | string | no |  | Direction. outgoing: edges from this record; incoming: edges to it; both. Defaults to outgoing. One of `"outgoing"`, `"incoming"`, `"both"`. |
| `limit` | number | no |  | Limit. Max records to return (1-1000). Defaults to 100. |
| `start` | number | no |  | Start. Number of edges to skip, for paging. Use next_start from the previous call. |

Output fields:

- `edges`: Edges
- `edges[].id`: Edge ID
- `edges[].in`: From Record ID
- `edges[].out`: To Record ID
- `edges[].related`: Related Record
- `edges[].related.id`: Record ID
- `count`: Count (number)
- `has_more`: Has More (boolean)
- `next_start`: Next Start (number)

### `surrealdb_run_function`

**Run Function.** Calls a function by name with positional arguments and returns its result: a custom function defined in the database ("fn::name"; Get Database Info lists them with their arguments) or a built-in one such as "string::uppercase" or "time::now". Arguments keep their JSON types. Not idempotent in general: a custom function may write data. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Function. Function name, e.g. "fn::greet" or "math::sum". |
| `args` | JSON | no |  | Arguments. JSON array of positional arguments, e.g. ["Tobie", 33]. Leave empty for none. |

Output fields:

- `result`: Result

### `surrealdb_run_gql_query`

**Run GQL Query.** Runs a GQL (ISO graph query language) statement such as MATCH (p:person)-[:knows]->(f) RETURN p, f and returns its result. Needs SurrealDB 3.3 or later (3.2 with the experimental flag). Use Find Related Records for simple edge lookups and Run Query for SurrealQL. Not idempotent when the statement writes. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | GQL Query. GQL statement, e.g. MATCH (p:person) RETURN p. |

Output fields:

- `result`: Result

### `surrealdb_run_graphql_query`

**Run GraphQL Query.** Runs a GraphQL query and returns its data. Works only when the database has GraphQL enabled (DEFINE CONFIG GRAPHQL); table names become camelCase types (table "p3_person" is queried as p3Person / p3Persons). Fails with the GraphQL errors when the query is invalid. Read-only: SurrealDB GraphQL has no mutations. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | GraphQL Query. GraphQL query, e.g. { person(limit: 10) { id name } }. |
| `variables` | JSON | no |  | Variables. Optional JSON object of GraphQL variables. |

Output fields:

- `data`: Data (an object whose keys vary)

### `surrealdb_export_database`

**Export Database.** Exports the connection's database (definitions and, by default, records) as a SurrealQL file and returns a link to it, which Import Data accepts. Limit it to some tables, or to definitions only. Needs the VIEWER role or above. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tables` | array | no |  | Tables. Only export these tables, e.g. ["person", "knows"]. Leave empty for all tables. |
| `includeRecords` | string | no |  | Include Records. true to export the records as well as the definitions, false for definitions only. Defaults to true. One of `"true"`, `"false"`. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size_bytes`: Size (filesize)

### `surrealdb_import_data`

**Import Data.** Runs a SurrealQL script (such as a file from Export Database) against the connection's database in import mode: events and field processing are skipped. Pass the script as text or as a file, not both. Statements that fail are reported with HTTP 422, but earlier statements stay applied (no rollback), and DEFINE ... OVERWRITE or DELETE statements in the script replace data. Not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `script` | string | no |  | Script. SurrealQL statements to import, e.g. CREATE person:tobie SET name = "Tobie";. Leave empty when using File. |
| `file` | file | no |  | File. A .surql file to import, such as one from Export Database. Leave empty when using Script. Files are not supported; an action that needs one fails. |

Output fields:

- `success`: Success (boolean)
- `size_bytes`: Size (filesize)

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
