# Microsoft SQL Server

Microsoft's relational database engine, on-premise or as Azure SQL

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-sql-server'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> **Connection String (Azure SQL, SQL authentication):** in the portal open your database, choose Connection strings, and copy the ADO.NET (SQL authentication) one, not an Active Directory variant. Replace the {your_password} placeholder, and quote a password containing a semicolon: Password="my;pass";.
>
> **Microsoft Entra ID (service principal):** leave Username and Password empty, and fill in Tenant ID, Client ID and Client Secret from an app registration instead. See [Create Microsoft Entra Users Using Service Principals](https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-aad-service-principal?view=azuresql) for how to register the app and grant it a database user.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `connection_string` | string | no |  | Connection String. Azure SQL only. When set, the fields below are ignored except CA Certificate and Minimum TLS Version. |
| `host` | string | no |  | Host. The hostname or address of the SQL Server. Use Host and Port rather than a named instance, which needs UDP port 1434. |
| `port` | number | no | `1433` | Port. The port the SQL Server listens on. |
| `database` | string | no |  | Database. The name of the database to connect to. |
| `user` | string | no |  | Username. The SQL Server login to authenticate as. On Azure SQL this is usually user@servername. Leave empty when authenticating with Tenant ID, Client ID and Client Secret below. |
| `password` | string | no |  | Password. The password for the login above. |
| `tenant_id` | string | no |  | Tenant ID. Microsoft Entra ID tenant ID, for authenticating as a service principal instead of a SQL login. Requires Client ID and Client Secret below, and leaves Username and Password empty. |
| `client_id` | string | no |  | Client ID. Application (client) ID of the Entra ID app registration. |
| `client_secret` | string | no |  | Client Secret. Client secret value of the Entra ID app registration. |
| `encrypt` | boolean | yes | `true` | Encrypt Connection. Encrypt the connection with TLS. Required by Azure SQL; turn off only for an on-premise server with no TLS configured. |
| `trust_server_certificate` | boolean | yes | `false` | Trust Server Certificate. Skip server certificate verification, for an on-premise server with a self-signed certificate. Leave off for Azure SQL or when a CA certificate is supplied below. |
| `certificate` | string | no |  | CA Certificate. Optional CA certificate (PEM) to verify a self-signed server certificate. |
| `min_tls_version` | string | no |  | Minimum TLS Version. Optional. Lower this only to reach an older server such as SQL Server 2012 that cannot negotiate TLS 1.2. One of `"TLSv1.3"`, `"TLSv1.2"`, `"TLSv1.1"`, `"TLSv1"`. |

## Actions

### `find_rows`

**Find Rows.** Reads rows from one SQL Server table, optionally filtered by a WHERE condition, restricted to chosen columns, sorted, and capped to a maximum number of rows. Use to look up or list records without writing a full query. The condition is inserted into the statement as written, so pass dynamic values through the Parameters map as named @placeholders instead of embedding them. Not idempotent in general: the condition is raw T-SQL, so a statement that writes can be smuggled through it and repeating the call would repeat the write. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. The table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty to return every column. |
| `condition` | string | no |  | Condition. The WHERE clause without the WHERE keyword, for example: balance >= @min AND is_active = 1. Leave empty to return every row. |
| `parameters` | object | no |  | Parameters. Values for the @placeholders used in the condition. Enter the name without the @ prefix. |
| `order_by` | string | no |  | Order By. Column to sort the rows by. A value the product loads from the provider, such as an id; write the value itself. |
| `order_direction` | string | no | `"ASC"` | Order Direction. One of `"ASC"`, `"DESC"`. |
| `limit` | number | no |  | Limit. Maximum number of rows to return. Leave empty for no limit. |

### `insert_row`

**Insert Row.** Inserts one row into a SQL Server table from a map of column names to values, and returns the row as stored — including columns filled in by the database such as an IDENTITY id or a default timestamp. Use to add a record. Not idempotent: each call performs a fresh INSERT, so repeating it adds duplicate rows or fails on a unique-key collision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. The table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `values` | object | yes |  | Values. Column name to value. Omit columns that the database fills in, such as an identity id or a default timestamp. |

### `insert_rows`

**Insert Multiple Rows.** Inserts an array of rows into a SQL Server table, each row a map of column names to values, using multi-row INSERT statements inside one transaction: if any row fails, none are inserted. Columns a row omits get the column default. Returns the inserted row count and, when Return Inserted Rows is on, the stored rows including IDENTITY ids. Use instead of repeated single inserts for bulk loads. Not idempotent: each call appends new rows, so repeating it adds duplicates or fails on a unique-key collision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. The table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `batch` | object | yes |  | Rows. An object whose fields depend on other inputs; the product shows them. |
| `keep_empty_strings` | boolean | no | `false` | Keep Empty Strings. Insert empty fields as empty strings instead of the column default. |
| `return_rows` | boolean | no | `false` | Return Inserted Rows. Return the inserted rows, including identity ids. Fails on tables with triggers. |

Output fields:

- `rows`: Inserted Rows
- `row_count`: Inserted Row Count (number)

### `update_rows`

**Update Rows.** Updates every row in a SQL Server table whose search column equals a given value, setting the supplied column-to-value pairs, and returns the updated rows. Use to modify existing records matched on a single column; for anything more complex use Run Query. Idempotent: re-running with the same input writes the same values and changes nothing further. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. The table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `values` | object | yes |  | Values. Column name to new value. |
| `search_column` | string | yes |  | Search Column. Rows are updated where this column equals the value below. A value the product loads from the provider, such as an id; write the value itself. |
| `search_value` | string | yes |  | Search Value. The value the search column must equal. |

Output fields:

- `rows`: Affected Rows
- `rows_affected`: Rows Affected (number)

### `delete_rows`

**Delete Rows.** Deletes every row in a SQL Server table whose search column equals a given value, and returns the rows that were removed. Use to delete records matched on a single column; for anything more complex use Run Query. Idempotent: once the matching rows are gone, re-running deletes nothing further. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. The table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `search_column` | string | yes |  | Search Column. Rows are deleted where this column equals the value below. A value the product loads from the provider, such as an id; write the value itself. |
| `search_value` | string | yes |  | Search Value. The value the search column must equal. |

Output fields:

- `rows`: Affected Rows
- `rows_affected`: Rows Affected (number)

### `get_tables`

**Get Tables.** Lists every base table in the connected SQL Server database, with its schema and name (from INFORMATION_SCHEMA.TABLES). Use to discover the schema before reading or writing rows. Takes no input; read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `[].table_schema`: Schema
- `[].table_name`: Table Name
- `[].full_name`: Qualified Name

### `run_query`

**Run Query.** Executes an arbitrary T-SQL statement against the connected SQL Server database and returns the resulting rows. Use this when no more specific action fits: joins, aggregates, DDL, stored procedures or multi-table writes. Pass every dynamic value through the Parameters map as a named @placeholder rather than building it into the query text, to avoid SQL injection. Not idempotent in general: the statement may be a mutation, so repeating the call can change data each time. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The T-SQL to run. Refer to values as @name and define them in Parameters below, for example: SELECT * FROM customers WHERE id = @id. |
| `parameters` | object | no |  | Parameters. Values for the @placeholders in the query. Enter the name without the @ prefix — a key of id fills @id. |
| `query_timeout` | number | no | `30000` | Query Timeout (ms). How long to wait for the statement before giving up. |

Output fields:

- `rows`: Rows
- `result_sets`: Result Sets
- `row_count`: Row Count (number)
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_list_databases`

**List Databases.** Lists the databases on the server visible to the connection login: name, state, recovery model, compatibility level, collation and whether it is read-only, with the connection database flagged. Every other action works in the connection database, so use this to orient, not to switch databases. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `databases`: Databases
- `databases[].name`: Name
- `databases[].database_id`: Database ID (number)
- `databases[].state`: State
- `databases[].recovery_model`: Recovery Model
- `databases[].compatibility_level`: Compatibility Level (number)
- `databases[].collation_name`: Collation
- `databases[].is_read_only`: Read Only (boolean)
- `databases[].is_current`: Current (boolean)
- `databases[].create_date`: Created (datetime)
- `count`: Count (number)

### `microsoft_sql_server_list_schemas`

**List Schemas.** Lists the user schemas in the connection database with their owner and how many tables and views each holds, and flags the connection user's default schema (used when an action's Schema is left empty). System and fixed-role schemas are left out. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `schemas`: Schemas
- `schemas[].name`: Name
- `schemas[].owner`: Owner
- `schemas[].table_count`: Table Count (number)
- `schemas[].view_count`: View Count (number)
- `schemas[].is_default`: Default Schema (boolean)
- `count`: Count (number)

### `microsoft_sql_server_describe_table`

**Describe Table.** Returns every column of a table or view in order: name, full data type (e.g. nvarchar(100)), nullability, identity, computed, default, whether it is in the primary key, and the table and column a foreign key references. Use before reading or writing rows to learn column names, required columns and keys. Schema and table names come from Get Tables. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |

Output fields:

- `schema`: Schema
- `table`: Table
- `columns`: Columns
- `columns[].name`: Name
- `columns[].type`: Base Type
- `columns[].is_nullable`: Nullable (boolean)
- `columns[].is_identity`: Identity (boolean)
- `columns[].is_computed`: Computed (boolean)
- `columns[].default_value`: Default Value
- `columns[].is_primary_key`: Primary Key (boolean)
- `columns[].references_table`: References Table
- `columns[].references_column`: References Column
- `columns[].data_type`: Data Type
- `count`: Count (number)

### `microsoft_sql_server_list_indexes`

**List Indexes.** Lists the indexes of a table or indexed view: name, type (CLUSTERED, NONCLUSTERED, ...), whether it is the primary key, unique or a unique constraint, disabled, its filter, its key columns in order with direction, and its included columns. Use to find the unique keys Upsert Row can match on, or to see which filters are indexed. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |

Output fields:

- `schema`: Schema
- `table`: Table
- `indexes`: Indexes
- `indexes[].name`: Name
- `indexes[].type`: Type
- `indexes[].is_primary_key`: Primary Key (boolean)
- `indexes[].is_unique`: Unique (boolean)
- `indexes[].is_unique_constraint`: Unique Constraint (boolean)
- `indexes[].is_disabled`: Disabled (boolean)
- `indexes[].filter`: Filter
- `indexes[].key_columns`: Key Columns
- `indexes[].key_columns[].name`: Name
- `indexes[].key_columns[].descending`: Descending (boolean)
- `indexes[].included_columns`: Included Columns
- `count`: Count (number)

### `microsoft_sql_server_list_views`

**List Views.** Lists the views in the connection database, optionally in one schema and matching a name pattern: schema, name, whether it is schema-bound or indexed, and when it was created and last changed. Views can be read with Find Rows and Count Rows like tables; use Get View Definition for the query behind one. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Only list views in this schema. Leave empty for all schemas. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `views`: Views
- `views[].schema`: Schema
- `views[].name`: Name
- `views[].is_schema_bound`: Schema Bound (boolean)
- `views[].is_indexed`: Indexed (boolean)
- `views[].create_date`: Created (datetime)
- `views[].modify_date`: Modified (datetime)
- `count`: Count (number)

### `microsoft_sql_server_get_view_definition`

**Get View Definition.** Returns the T-SQL CREATE VIEW statement of one view, to understand which tables and filters it draws on. View names come from List Views. Fails when the view is encrypted or the login lacks VIEW DEFINITION. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `view` | string | yes |  | View. View name without the schema, as returned by List Views. |

Output fields:

- `schema`: Schema
- `view`: View
- `definition`: Definition

### `microsoft_sql_server_list_routines`

**List Routines.** Lists the stored procedures and user-defined functions in the connection database, optionally filtered by schema, kind and name pattern: schema, name, kind (PROCEDURE, SCALAR_FUNCTION, TABLE_FUNCTION) and the parameters in order with type and whether each is OUTPUT. Procedures run through Call Procedure; functions are used inside Run Select Query. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Only list routines in this schema. Leave empty for all schemas. |
| `kind` | string | no |  | Kind. Only list this kind of routine. Leave empty for all. One of `"PROCEDURE"`, `"SCALAR_FUNCTION"`, `"TABLE_FUNCTION"`. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `routines`: Routines
- `routines[].schema`: Schema
- `routines[].name`: Name
- `routines[].kind`: Kind
- `routines[].parameters`: Parameters
- `routines[].parameters[].name`: Name
- `routines[].parameters[].data_type`: Data Type
- `routines[].parameters[].is_output`: Output (boolean)
- `count`: Count (number)

### `microsoft_sql_server_find_rows`

**Find Rows.** Returns rows of a table or view matching all given filters (column, operator, value), optionally limited to chosen columns and sorted, with offset paging (has_more, next_offset). Values are sent as bound parameters; decimal, money and date/time values come back as exact strings. Without a sort, rows are ordered by the primary key. Use Count Rows for totals and Get Row by Key for one row. Column names come from Describe Table. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL, IS EMPTY, IS NOT EMPTY) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL, IS NOT NULL, IS EMPTY and IS NOT EMPTY ta… Each item: { `column`, `operator`, `value`? }. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty for all columns. |
| `sort` | array | no |  | Sort. Sort order; each entry has a column and a direction (ASC or DESC). Leave empty to sort by the primary key. Each item: { `column`, `direction`? }. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |
| `offset` | number | no | `0` | Offset. Number of rows to skip, for paging. Use next_offset from the previous call with the same filters and sort. |

Output fields:

- `count`: Count (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `microsoft_sql_server_get_row_by_key`

**Get Row by Key.** Returns the single row whose key columns equal the given values, e.g. {"id": 42}, or found false with row null when none matches. Fails when the values match more than one row, so give every column of the primary or a unique key (see Describe Table or List Indexes). Use Find Rows to search by other columns. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `key` | object | yes |  | Key. Key column names mapped to their values, e.g. {"id": 42} or {"order_id": 7, "line": 1}. |

Output fields:

- `found`: Found (boolean)

### `microsoft_sql_server_count_rows`

**Count Rows.** Counts the rows of a table or view matching all given filters, or every row when none are given. Use before Update Rows or Delete Rows to check how many rows a filter hits, or to plan paging with Find Rows. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL, IS EMPTY, IS NOT EMPTY) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL, IS NOT NULL, IS EMPTY and IS NOT EMPTY ta… Each item: { `column`, `operator`, `value`? }. |

Output fields:

- `count`: Row Count (number)

### `microsoft_sql_server_insert_rows`

**Insert Rows.** Inserts a list of rows, each an object of column names to values, in one transaction: if any row fails, none are inserted. Columns a row omits get the column default; objects and arrays are stored as JSON text. Returns the inserted rows as stored, with IDENTITY ids and defaults (empty when the table has triggers; rows_affected is always set). Use Upsert Row to insert-or-update by key. Not idempotent: repeating it inserts the rows again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `rows` | JSON | yes |  | Rows. A list of objects, one per row, e.g. [{"name": "Ada", "age": 36}]. Column names come from Describe Table. |

Output fields:

- `rows`: Affected Rows
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_upsert_row`

**Upsert Row.** Inserts a row, or updates the row whose key columns already hold the same values (MERGE with HOLDLOCK). Key Columns default to the primary key and must cover a primary or unique key (see List Indexes); Values must give a non-null value for each of them. Update Columns limits which columns change on an existing row. Returns action (INSERT, UPDATE or unchanged) and the row as stored. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `values` | object | yes |  | Values. Column names mapped to values, including the key columns, e.g. {"email": "ada@example.com", "name": "Ada"}. |
| `keyColumns` | array | no |  | Key Columns. Columns that identify the row, e.g. ["email"]. Leave empty to use the primary key. |
| `updateColumns` | array | no |  | Update Columns. Columns to overwrite when the row already exists. Leave empty to overwrite every non-key column in Values. |

Output fields:

- `action`: Action
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_update_rows`

**Update Rows.** Sets the given column values on all rows matching every filter (at least one filter required) and returns the updated rows. Runs in a transaction and changes nothing if more than Max Rows match; check with Count Rows first. Rows come back empty on tables with triggers; rows_affected is always set. Setting the same values again changes nothing new, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL, IS EMPTY, IS NOT EMPTY) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL, IS NOT NULL, IS EMPTY and IS NOT EMPTY ta… Each item: { `column`, `operator`, `value`? }. |
| `values` | object | yes |  | Values. Column names mapped to new values, e.g. {"status": "archived"}. Columns left out keep their value. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be updated (1-10000). Defaults to 100. |

Output fields:

- `rows`: Affected Rows
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_delete_rows`

**Delete Rows.** Permanently deletes all rows matching every filter (at least one filter required) and returns the deleted rows. Runs in a transaction and deletes nothing if more than Max Rows match; check with Count Rows first. Rows come back empty on tables with triggers; rows_affected is always set. There is no undo. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `table` | string | yes |  | Table. Table or view name without the schema, as returned by Get Tables (table_name). |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL, IS EMPTY, IS NOT EMPTY) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL, IS NOT NULL, IS EMPTY and IS NOT EMPTY ta… Each item: { `column`, `operator`, `value`? }. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be deleted (1-10000). Defaults to 100. |

Output fields:

- `rows`: Affected Rows
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_run_select_query`

**Run Select Query.** Runs one SELECT query (optionally starting with WITH) inside a transaction that is always rolled back, and returns up to Limit rows of its first result set, with has_more when it produced more. Statements that write, execute procedures or change settings are rejected. Pass dynamic values as @name placeholders in Parameters. Use for joins and aggregates Find Rows cannot express; use Run Query to change data. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. One SELECT query. Write @name where each value goes, e.g. SELECT * FROM dbo.orders WHERE status = @status. |
| `parameters` | object | no |  | Parameters. Values for the @placeholders in the query, keyed by name without the @, e.g. {"status": "open"}. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |

Output fields:

- `count`: Count (number)
- `has_more`: Has More (boolean)

### `microsoft_sql_server_explain_query`

**Explain Query.** Returns the estimated execution plan (showplan XML) of a T-SQL statement without executing it, one plan per statement, to check index use and costs before running a slow query. Write literal values: @placeholders are not supported unless the query DECLAREs them. Needs the SHOWPLAN permission. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The T-SQL statement to explain, with literal values, e.g. SELECT * FROM dbo.orders WHERE status = 'open'. |

Output fields:

- `plans`: Plans
- `count`: Plan Count (number)

### `microsoft_sql_server_call_procedure`

**Call Procedure.** Executes a stored procedure with named parameters and returns every result set it selects, the final values of its OUTPUT parameters by name, its return value and the rows it affected. Input parameters left out take their declared default, or fail if they have none; OUTPUT parameters are always passed, starting as NULL unless given a value, so pass one where the procedure relies on the default of an OUTPUT parameter. Procedure and parameter names come from List Routines. Not idempotent: the effect depends on the procedure. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Schema name, as returned by Get Tables (table_schema) or List Schemas. Leave empty for the connection user's default schema, usually dbo. |
| `procedure` | string | yes |  | Procedure. Procedure name without the schema, as returned by List Routines. |
| `parameters` | object | no |  | Parameters. Parameter names mapped to values, with or without the @, e.g. {"customer_id": 42}. An OUTPUT parameter left out starts as NULL, not its declared default. |

Output fields:

- `result_sets`: Result Sets
- `return_value`: Return Value (number)
- `rows_affected`: Rows Affected (number)

### `microsoft_sql_server_get_server_info`

**Get Server Info.** Returns the SQL Server version and edition (engine_edition 5 is Azure SQL Database), server name, collation, the connection database with its compatibility level, the login, database user and default schema, and the server time. Use first to learn which T-SQL features are available. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `version`: Version
- `product_version`: Product Version
- `product_level`: Product Level
- `edition`: Edition
- `engine_edition`: Engine Edition (number)
- `server_name`: Server Name
- `server_collation`: Server Collation
- `database`: Database
- `compatibility_level`: Compatibility Level (number)
- `login`: Login
- `user`: User
- `default_schema`: Default Schema
- `server_time`: Server Time (datetime)

### `microsoft_sql_server_list_sessions`

**List Sessions.** Lists user sessions, longest-running request first: session id, login, host, program, database, status, the running command, wait type, the session blocking it, elapsed and CPU milliseconds, and the statement text. Without VIEW SERVER STATE (VIEW DATABASE STATE on Azure SQL) only the connection's own session is listed. Use to find long-running or blocked queries. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |

Output fields:

- `sessions`: Sessions
- `sessions[].session_id`: Session ID (number)
- `sessions[].login_name`: Login Name
- `sessions[].host_name`: Host Name
- `sessions[].program_name`: Program Name
- `sessions[].database`: Database
- `sessions[].status`: Status
- `sessions[].command`: Command
- `sessions[].wait_type`: Wait Type
- `sessions[].blocking_session_id`: Blocking Session ID (number)
- `sessions[].elapsed_ms`: Elapsed (ms) (number)
- `sessions[].cpu_ms`: CPU Time (ms) (number)
- `sessions[].sql_text`: SQL Text
- `sessions[].login_time`: Login Time (datetime)
- `sessions[].is_current`: Current (boolean)
- `count`: Count (number)
