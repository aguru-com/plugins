# Postgres

The world's most advanced open-source relational database

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-postgres'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `host` | string | yes |  | Host. The server's hostname or IP address. |
| `port` | number | yes | `5432` | Port. The port the server listens on, usually 5432. |
| `user` | string | yes |  | User. The database user to sign in as. |
| `password` | string | yes |  | Password. The password for that user. |
| `database` | string | yes |  | Database. The name of the database to connect to. |
| `enable_ssl` | boolean | yes | `true` | Enable SSL. Encrypt the connection. Most hosted databases require it. |
| `reject_unauthorized` | boolean | yes | `false` | Verify Server Certificate. Check the server's certificate. Self-signed servers need a CA below. |
| `certificate` | string | no | `""` | Certificate. The CA certificate (PEM) to trust when verifying the server. |

## Actions

### `find-rows`

**Find Rows.** Reads rows from a PostgreSQL table, optionally narrowed by a SQL WHERE condition and limited to specific columns. Use to look up or filter records by arbitrary criteria. Returns at most 100 rows unless limit is raised or cleared. The condition is interpolated raw into the query, so pass dynamic values through the args array and reference them as $1, $2 placeholders to avoid SQL injection. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `condition` | string | no |  | Condition. The SQL after WHERE. Leave empty to read every row. |
| `args` | array | no |  | Arguments. Values for $1, $2 and so on in the condition, in order. |
| `columns` | array | no |  | Columns. Leave empty to return every column. Values the product loads from the provider, such as ids; write an array of them. |
| `limit` | number | no | `100` | Limit. Maximum rows to return. Clear it to return every matching row. |

Output fields:

- `rows`: Rows
- `rowCount`: Row Count (number)

### `insert-row`

**Insert Row.** Inserts a single row into a PostgreSQL table from a map of column names to values, and by default returns the inserted row as stored by the database (including defaults and generated ids). Use to add a record. Turn off Return Inserted Row when the connection only has INSERT permission, since returning the row also needs SELECT. Not idempotent: each call performs a fresh INSERT, so repeating it adds duplicate rows or errors on a unique-key collision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `values` | object | yes |  | Values. Column names mapped to the values to insert. |
| `return_row` | boolean | no | `true` | Return Inserted Row. Return the stored row with generated ids. Needs SELECT permission too. |

Output fields:

- `row`: Inserted Row
- `rowCount`: Inserted Rows (number)

### `insert-rows`

**Insert Multiple Rows.** Inserts an array of rows into a PostgreSQL table, each row a map of column names to values, using multi-row INSERT statements inside one transaction: if any row fails, none are inserted. Columns a row omits get the column default. Returns the inserted count and, when Return Inserted Rows is on, the stored rows including generated ids. Use instead of repeated single inserts for bulk loads. Not idempotent: each call appends new rows, so repeating it adds duplicates or errors on a unique-key collision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `batch` | object | yes |  | Rows. An object whose fields depend on other inputs; the product shows them. |
| `keep_empty_strings` | boolean | no | `false` | Keep Empty Strings. Insert empty fields as empty strings instead of the column default. |
| `return_rows` | boolean | no | `false` | Return Inserted Rows. Return inserted rows with generated ids. Needs SELECT permission too. |

Output fields:

- `rows`: Inserted Rows
- `rowCount`: Inserted Row Count (number)

### `update-row`

**Update Row.** Updates every row in a PostgreSQL table whose search column equals a given value, setting the supplied column-to-value pairs, and returns how many rows changed. Use to modify existing records matched by a single column. Enable Return Updated Rows to also get the rows themselves back, but leave it off when the update can match many rows. Idempotent: re-running with the same input writes the same values and has no additional effect. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `values` | object | yes |  | Values. Column names mapped to their new values. |
| `search_column` | string | yes |  | Search Column. The column to match rows on. A value the product loads from the provider, such as an id; write the value itself. |
| `search_value` | string | yes |  | Search Value. Rows whose search column equals this value are updated. |
| `return_rows` | boolean | no | `false` | Return Updated Rows. Return every updated row. The row count is always returned. |

Output fields:

- `rows`: Updated Rows
- `rowCount`: Updated Row Count (number)

### `delete-row`

**Delete Row.** Deletes every row in a PostgreSQL table whose search column equals a given value, and returns how many rows were removed. Use to remove records matched by a single column. Enable Return Deleted Rows to also get the deleted rows back, but leave it off when the delete can match many rows. Idempotent: once the matching rows are gone, re-running with the same input deletes nothing further. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `search_column` | string | yes |  | Search Column. The column to match rows on. A value the product loads from the provider, such as an id; write the value itself. |
| `search_value` | string | yes |  | Search Value. Rows whose search column equals this value are deleted. |
| `return_rows` | boolean | no | `false` | Return Deleted Rows. Return every deleted row. The row count is always returned. |

Output fields:

- `rows`: Deleted Rows
- `rowCount`: Deleted Row Count (number)

### `get-tables`

**Get Tables.** Lists every base table in the connected PostgreSQL database, each with its schema and table name. Use to discover the schema before reading or writing rows. Takes no input; read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `tables`: Tables
- `tables[].table_schema`: Schema
- `tables[].table_name`: Table

### `run-query`

**Run Query.** Executes an arbitrary SQL statement against the connected PostgreSQL database and returns the resulting rows. Use this to read, write, or otherwise operate on a Postgres database when no more specific tool fits. Always pass dynamic values via the args array with $1/$2 placeholders (never string-interpolate them) to avoid SQL injection. Not idempotent: the statement can be a mutation (INSERT/UPDATE/DELETE/DDL), so repeating the same call may change data or have side effects each time. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The SQL to run. Write $1, $2 where each value goes. |
| `args` | array | no |  | Arguments. Values for $1, $2 and so on in the query, in order. |
| `query_timeout` | number | no | `30000` | Query Timeout. Milliseconds to wait for the query before it fails. |
| `connection_timeout_ms` | number | no | `30000` | Connection Timeout. Milliseconds to wait for the connection before it fails. |
| `application_name` | string | no |  | Application Name. A name that identifies this step in the server's activity list. |

### `postgres_list_schemas`

**List Schemas.** Lists the non-system schemas of the connected database with their owner, and marks the one tables resolve to by default (current). Use first to learn where tables live; Get Tables, List Views and List Routines take or return these schema names. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `schemas`: Schemas
- `schemas[].name`: Schema
- `schemas[].owner`: Owner
- `schemas[].current`: Default Schema (boolean)
- `count`: Schema Count (number)

### `postgres_describe_table`

**Describe Table.** Returns every column of a table or view in order: name, type, nullability, default, identity and generated flags, whether it is part of the primary key, and the schema.table.column it references through a foreign key. Use before reading or writing rows to learn column names, required columns, the primary key and how tables join. Table names come from Get Tables or List Views. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |

Output fields:

- `schema`: Schema
- `table`: Table
- `primaryKey`: Primary Key Columns
- `columns`: Columns
- `columns[].name`: Column
- `columns[].type`: Type
- `columns[].nullable`: Nullable (boolean)
- `columns[].defaultValue`: Default
- `columns[].isIdentity`: Identity (boolean)
- `columns[].isGenerated`: Generated (boolean)
- `columns[].comment`: Comment
- `columns[].isPrimaryKey`: Primary Key (boolean)
- `columns[].references`: References
- `count`: Column Count (number)

### `postgres_list_indexes`

**List Indexes.** Lists every index on a table with its key columns, method (btree, gin, ...), whether it is unique or the primary key, and its full CREATE INDEX definition. Use to learn which columns lookups and filters are fast on, and which unique keys Upsert Row can use as conflict columns. Table names come from Get Tables. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |

Output fields:

- `schema`: Schema
- `table`: Table
- `indexes`: Indexes
- `indexes[].name`: Index
- `indexes[].columns`: Key Columns
- `indexes[].method`: Method
- `indexes[].isUnique`: Unique (boolean)
- `indexes[].isPrimary`: Primary Key (boolean)
- `indexes[].definition`: Definition
- `count`: Index Count (number)

### `postgres_list_views`

**List Views.** Lists views and materialized views with their schema, optionally in one schema or matching a LIKE name pattern. Views are read like tables with Find Rows or Run Select Query; Get View Definition shows the SQL behind one. Schema names come from List Schemas. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Only list objects in this schema, as returned by List Schemas. Leave empty for every non-system schema. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `views`: Views
- `views[].schema`: Schema
- `views[].name`: View
- `views[].isMaterialized`: Materialized (boolean)
- `views[].owner`: Owner
- `count`: View Count (number)

### `postgres_get_view_definition`

**Get View Definition.** Returns the SELECT statement behind a view or materialized view, to learn what it computes and which tables it reads. View names come from List Views. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `view` | string | yes |  | View. View name as returned by List Views, written schema.view (e.g. public.active_orders). A bare name is looked up on the search path. |

Output fields:

- `schema`: Schema
- `name`: View
- `isMaterialized`: Materialized (boolean)
- `definition`: Definition

### `postgres_list_routines`

**List Routines.** Lists user-defined functions and procedures (not built-ins or extension functions) with their schema, kind, argument list (with each default, marking the arguments Call Routine may leave out), return type and language, optionally in one schema or matching a LIKE name pattern. Use before Call Routine to learn the name and the arguments to pass in order. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `schema` | string | no |  | Schema. Only list objects in this schema, as returned by List Schemas. Leave empty for every non-system schema. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `routines`: Routines
- `routines[].schema`: Schema
- `routines[].name`: Routine
- `routines[].kind`: Kind
- `routines[].arguments`: Arguments
- `routines[].returns`: Returns
- `routines[].language`: Language
- `count`: Routine Count (number)

### `postgres_find_rows`

**Find Rows.** Returns rows of a table or view matching all given filters (column, operator, value), optionally limited to chosen columns and sorted, with offset paging (hasMore, nextOffset). Values are sent as bound parameters. Use Count Rows for totals and Get Row by Key for one row by its key. Column names come from Describe Table. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, ILIKE, NOT ILIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty for all columns. |
| `sort` | array | no |  | Sort. Sort order; each entry has a column and a direction (ASC or DESC). Set a sort when paging so pages are stable. Each item: { `column`, `direction`? }. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |
| `offset` | number | no | `0` | Offset. Number of rows to skip, for paging. Use nextOffset from the previous call with the same filters and sort. |

Output fields:

- `rows`: Rows
- `count`: Row Count (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `postgres_get_row_by_key`

**Get Row by Key.** Returns the single row whose key column equals the given value, and fails if no row or more than one row matches. Key Column defaults to the table's single-column primary key; name a unique column to look up by it instead. Key values come from Insert Rows, Upsert Row or Find Rows. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `keyValue` | string | yes |  | Key Value. The value of the key column, e.g. the id returned by Insert Rows. |
| `keyColumn` | string | no |  | Key Column. A unique column to look up by. Leave empty to use the primary key. |

Output fields:

- `row`: Row

### `postgres_count_rows`

**Count Rows.** Returns the exact number of rows in a table or view matching all given filters, or every row when no filter is given. Use before Update Rows or Delete Rows to check how many rows a filter hits, or to size paging in Find Rows. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, ILIKE, NOT ILIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |

Output fields:

- `count`: Row Count (number)

### `postgres_insert_rows`

**Insert Rows.** Inserts a list of rows (objects of column name to value) in one statement, so either all rows are inserted or none. Columns a row leaves out get their default, and the stored rows come back with generated ids and defaults. Up to 1000 rows per call. Not idempotent: repeating adds duplicates or fails on a unique key; use Upsert Row to insert-or-update by key. Column names come from Describe Table. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `rows` | JSON | yes |  | Rows. A list of objects, one per row, e.g. [{"email": "ada@example.com", "name": "Ada"}]. For a json or jsonb column holding a list, pass the list as a JSON string. |

Output fields:

- `rows`: Rows
- `rowCount`: Inserted Row Count (number)

### `postgres_upsert_row`

**Upsert Row.** Inserts a row, or when a row with the same Conflict Columns values exists, updates it instead (INSERT ... ON CONFLICT). Conflict Columns must match a primary key or unique index (List Indexes shows them) and be present in Values. Returns the stored row and whether it was inserted. Repeating with the same values leaves the same row, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `values` | object | yes |  | Values. Column names mapped to values, including the conflict columns, e.g. {"email": "ada@example.com", "name": "Ada"}. |
| `conflictColumns` | array | yes |  | Conflict Columns. The columns of a primary key or unique index that identify an existing row, e.g. ["email"]. |
| `updateColumns` | array | no |  | Update Columns. Columns to overwrite when the row already exists. Leave empty to overwrite every column in Values except the conflict columns. |

Output fields:

- `row`: Row
- `inserted`: Inserted (boolean)

### `postgres_update_rows`

**Update Rows.** Sets the given column values on all rows matching every filter (at least one filter required) and returns the updated rows. Runs in a transaction and changes nothing if more than Max Rows match; check with Count Rows first. Setting the same values again leaves the same rows, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, ILIKE, NOT ILIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter… Each item: { `column`, `operator`, `value`? }. |
| `values` | object | yes |  | Values. Column names mapped to new values, e.g. {"status": "archived"}. Columns left out keep their value. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be updated (1-10000). Defaults to 100. |

Output fields:

- `rows`: Rows
- `rowCount`: Updated Row Count (number)

### `postgres_delete_rows`

**Delete Rows.** Permanently deletes all rows matching every filter (at least one filter required) and returns the deleted rows as they were. Runs in a transaction and deletes nothing if more than Max Rows match; check with Count Rows first. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name as returned by Get Tables, written schema.table (e.g. public.orders). A bare name is looked up on the search path. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, ILIKE, NOT ILIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter… Each item: { `column`, `operator`, `value`? }. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be deleted (1-10000). Defaults to 100. |

Output fields:

- `rows`: Rows
- `rowCount`: Deleted Row Count (number)

### `postgres_run_select_query`

**Run Select Query.** Runs a single SELECT, WITH or VALUES statement inside a read-only transaction and returns up to Limit rows, with hasMore when there were more. Use for joins, aggregates and anything Find Rows cannot express; the database rejects any write, and only one statement is accepted. Pass values as $1, $2 placeholders with Arguments. Use Run Query to change data. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. One SELECT, WITH or VALUES statement. Write $1, $2 where each value goes, e.g. SELECT * FROM orders WHERE status = $1. |
| `args` | array | no |  | Arguments. Values for $1, $2 and so on, in order. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |

Output fields:

- `rows`: Rows
- `count`: Row Count (number)
- `hasMore`: Has More (boolean)

### `postgres_explain_query`

**Explain Query.** Returns the planner's estimated execution plan for one statement as JSON (EXPLAIN, never ANALYZE), so the statement itself is not run, even an INSERT, UPDATE or DELETE. Use to check whether a query uses an index or scans a whole table before running it with Run Select Query or Run Query. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The statement to explain. Write $1, $2 where each value goes. |
| `args` | array | no |  | Arguments. Values for $1, $2 and so on, in order. |

Output fields:

- `plan`: Plan
- `plan.Plan`: Root Node
- `plan.Plan.Node Type`: Node Type
- `plan.Plan.Relation Name`: Table
- `plan.Plan.Startup Cost`: Startup Cost (number)
- `plan.Plan.Total Cost`: Total Cost (number)
- `plan.Plan.Plan Rows`: Estimated Rows (number)
- `plan.Plan.Plan Width`: Estimated Row Width (number)
- `plan.Plan.Plans`: Child Nodes
- `plan.Plan.Plans[].Node Type`: Node Type
- `plan.Plan.Plans[].Index Name`: Index
- `plan.Plan.Plans[].Relation Name`: Table
- `plan.Plan.Plans[].Total Cost`: Total Cost (number)
- `plan.Plan.Plans[].Plan Rows`: Estimated Rows (number)

### `postgres_call_routine`

**Call Routine.** Calls a user-defined function (SELECT * FROM fn(...)) or procedure (CALL proc(...)) with the given arguments in order and returns the rows it produces: a function's result, or a procedure's INOUT/OUT values. Routine names and their argument lists come from List Routines. Not idempotent: the routine may change data. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `routine` | string | yes |  | Routine. Function or procedure name as returned by List Routines, written schema.name. A bare name is looked up on the search path. |
| `args` | array | no |  | Arguments. Values for the routine's arguments, in order. Leave out trailing arguments that have defaults. |

Output fields:

- `kind`: Kind
- `rows`: Result Rows
- `rowCount`: Row Count (number)

### `postgres_get_server_info`

**Get Server Info.** Returns the Postgres version, the connected database and user, the session time zone, search path and encoding, and whether the server is a read-only replica. Use to learn which SQL features are available and how unqualified table names resolve. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `version`: Version
- `serverVersion`: Server Version
- `serverVersionNum`: Server Version Number (number)
- `database`: Database
- `user`: User
- `timeZone`: Time Zone
- `searchPath`: Search Path
- `encoding`: Encoding
- `isReplica`: Read Replica (boolean)

### `postgres_list_activity`

**List Activity.** Lists the sessions connected to the current database: process id, user, application, client address, state, the current or last query, when it started, and what it is waiting on. Use to spot long-running or blocked queries. Query text of other users' sessions is hidden unless the connection user has the pg_read_all_stats role. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `sessions`: Sessions
- `sessions[].pid`: Process ID (number)
- `sessions[].user`: User
- `sessions[].application`: Application
- `sessions[].clientAddress`: Client Address
- `sessions[].state`: State
- `sessions[].query`: Query
- `sessions[].backendStart`: Connected At (datetime)
- `sessions[].transactionStart`: Transaction Started At (datetime)
- `sessions[].queryStart`: Query Started At (datetime)
- `sessions[].stateChange`: State Changed At (datetime)
- `sessions[].waitEventType`: Wait Event Type
- `sessions[].waitEvent`: Wait Event
- `sessions[].isCurrentSession`: This Session (boolean)
- `count`: Session Count (number)
