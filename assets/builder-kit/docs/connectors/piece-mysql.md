# MySQL

The world's most popular open-source database

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-mysql'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `host` | string | yes |  | Host. The server's hostname or IP address. |
| `port` | number | yes | `3306` | Port. The port the server listens on, usually 3306. |
| `user` | string | yes |  | Username. The database user to sign in as. |
| `password` | string | yes |  | Password. The password for that user. |
| `database` | string | no |  | Database. The database to use. Only Run Query works without one. |

## Actions

### `find_rows`

**Find Rows.** Reads rows from a MySQL table that match a SQL WHERE condition, optionally limited to specific columns. Use to look up or filter records by arbitrary criteria. The condition is required and is interpolated raw into the query, so pass dynamic values through the args array (referenced as ? placeholders) to avoid SQL injection. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `condition` | string | yes |  | Condition. The SQL after WHERE. Write ? where each value goes. |
| `args` | array | no |  | Arguments. Values for each ? in the condition, in order. |
| `columns` | array | no |  | Columns. Leave empty to return every column. |

Output fields:

- `results`: Rows

### `insert_row`

**Insert Row.** Inserts a new row into a MySQL table from a map of column names to values. Use to add a record. Not idempotent: each call performs a fresh INSERT, so repeating it adds duplicate rows (or errors on a unique-key collision). Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `values` | object | yes |  | Values. Column names and the values to store in them. |

Output fields:

- `affectedRows`: Affected Rows (number)
- `insertId`: Insert ID (number)
- `warningCount`: Warning Count (number)
- `message`: Message

### `insert_rows`

**Insert Multiple Rows.** Inserts an array of rows into a MySQL table, each row a map of column names to values, using multi-row INSERT statements inside one transaction: if any row fails, none are inserted (InnoDB tables only). Columns a row omits get the column default. Returns the inserted row count and the auto-increment id of the first inserted row. Use instead of repeated single inserts for bulk loads. Not idempotent: each call appends new rows, so repeating it adds duplicates or errors on a unique-key collision. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `batch` | object | yes |  | Rows. An object whose fields depend on other inputs; the product shows them. |
| `keep_empty_strings` | boolean | no | `false` | Keep Empty Strings. Insert empty fields as empty strings instead of the column default. |

Output fields:

- `affectedRows`: Inserted Rows (number)
- `firstInsertId`: First Insert ID (number)

### `update_row`

**Update Row.** Updates every row in a MySQL table whose search column equals a given value, setting the supplied column-to-value pairs. Use to modify existing records matched by a single column. Idempotent: re-running with the same input writes the same values and has no additional effect. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `search_column` | string | yes |  | Search Column. The column to match rows on. |
| `search_value` | string | yes |  | Search Value. The value that column must equal. |
| `values` | object | yes |  | Values. Columns to change and their new values. |

Output fields:

- `affectedRows`: Matched Rows (number)
- `changedRows`: Changed Rows (number)
- `warningCount`: Warning Count (number)
- `message`: Message

### `delete_row`

**Delete Row.** Deletes every row in a MySQL table whose search column equals a given value. Use to remove records matched by a single column. Idempotent: once the matching rows are gone, re-running with the same input deletes nothing further. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `table` | string | yes |  | Table. A value the product loads from the provider, such as an id; write the value itself. |
| `search_column` | string | yes |  | Search Column. The column to match rows on. |
| `search_value` | string | yes |  | Search Value. The value that column must equal. |

Output fields:

- `affectedRows`: Deleted Rows (number)
- `warningCount`: Warning Count (number)
- `message`: Message

### `get_tables`

**Get Tables.** Lists the names of all tables in the connected MySQL database (SHOW TABLES). Use to discover the schema before reading or writing rows. Takes no input; read-only and idempotent. Needs authentication.

Kind: safe to repeat.

No inputs.

Output fields:

- `tables`: Tables

### `execute_query`

**Run Query.** Runs an arbitrary SQL statement against the MySQL database and returns its results. Use as the escape hatch when the dedicated find/insert/update/delete actions cannot express the operation (joins, DDL, multi-table writes, aggregates). Pass dynamic values through the args array as ? placeholders to avoid SQL injection. Not idempotent in general: the effect and repeat-safety depend entirely on the SQL you supply (a SELECT is safe to repeat, an INSERT or UPDATE may not be). Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timezone` | string | no |  | Timezone. Timezone of dates on the server: Z for UTC, or an offset like +02:00. |
| `query` | string | yes |  | Query. The SQL to run. Write ? where each value goes. |
| `args` | array | no |  | Arguments. Values for each ? in the query, in order. |

### `mysql_list_databases`

**List Databases.** Lists the databases visible to the connection user (SHOW DATABASES), optionally filtered by a LIKE pattern. Use to find the database name that Describe Table, List Views and List Routines take. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `databases`: Databases
- `count`: Count (number)

### `mysql_describe_table`

**Describe Table.** Returns every column of a table in order: name, data and column type, nullability, default, key (PRI, UNI, MUL) and extra (auto_increment, generated). Use before reading or writing rows to learn column names, required columns and the primary key. Table names come from Get Tables. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection database. |

Output fields:

- `table`: Table
- `columns`: Columns
- `columns[].name`: Name
- `columns[].dataType`: Data Type
- `columns[].columnType`: Column Type
- `columns[].nullable`: Nullable (boolean)
- `columns[].defaultValue`: Default Value
- `columns[].columnKey`: Key
- `columns[].extra`: Extra
- `columns[].comment`: Comment
- `count`: Count (number)

### `mysql_list_indexes`

**List Indexes.** Returns the indexes of a table (PRIMARY first), each with whether it is unique, its type and its columns in order. Use to find the primary or unique key that Get Row by Key and Upsert Row rely on, or which filters are indexed. Table names come from Get Tables. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection database. |

Output fields:

- `table`: Table
- `indexes`: Indexes
- `indexes[].name`: Name
- `indexes[].unique`: Unique (boolean)
- `indexes[].type`: Type
- `indexes[].columns`: Columns
- `count`: Count (number)

### `mysql_list_views`

**List Views.** Lists the views in a database with whether each is updatable and its security type, optionally filtered by a LIKE pattern on the name. Views can be read with Find Rows like tables; use Get View Definition for the SQL behind one. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection database. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `views`: Views
- `views[].name`: Name
- `views[].updatable`: Updatable (boolean)
- `views[].securityType`: Security Type
- `views[].definer`: Definer
- `count`: Count (number)

### `mysql_get_view_definition`

**Get View Definition.** Returns the CREATE VIEW statement behind a view (SHOW CREATE VIEW), to see which tables and joins it reads. View names come from List Views. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `view` | string | yes |  | View. View name, as returned by List Views. Use database.view for a view outside the connection database. |

Output fields:

- `view`: View
- `definition`: Definition
- `characterSetClient`: Character Set Client
- `collationConnection`: Collation Connection

### `mysql_list_routines`

**List Routines.** Lists stored procedures and functions in a database, each with its type, return type (functions), comment and ordered parameters (mode, name, type), optionally filtered by a LIKE pattern on the name. Use to find a procedure and its argument order for Call Procedure. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection database. |
| `namePattern` | string | no |  | Name Pattern. Optional SQL LIKE pattern on the name, e.g. %order%. Leave empty to list all. |

Output fields:

- `routines`: Routines
- `routines[].name`: Name
- `routines[].type`: Type
- `routines[].returns`: Returns
- `routines[].comment`: Comment
- `routines[].parameters`: Parameters
- `routines[].parameters[].mode`: Mode
- `routines[].parameters[].name`: Name
- `routines[].parameters[].type`: Type
- `count`: Count (number)

### `mysql_find_rows`

**Find Rows.** Returns rows of a table or view matching all given filters (column, operator, value), optionally limited to chosen columns and sorted, with offset paging (hasMore, nextOffset). Values are sent as bound parameters. Use Count Rows for totals and Get Row by Key for one row by its key. Column names come from Describe Table. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty for all columns. |
| `sort` | array | no |  | Sort. Sort order; each entry has a column and a direction (ASC or DESC). Set a sort when paging so pages are stable. Each item: { `column`, `direction`? }. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |
| `offset` | number | no | `0` | Offset. Number of rows to skip, for paging. Use nextOffset from the previous call with the same filters and sort. |

Output fields:

- `rows`: Rows
- `count`: Count (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `mysql_get_row_by_key`

**Get Row by Key.** Returns the single row whose key column equals the given value, usually the primary key (see List Indexes or Describe Table). Fails if no row matches, or if more than one does because the column is not unique; use Find Rows for those cases. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `keyColumn` | string | yes |  | Key Column. A primary-key or unique column, e.g. id. |
| `keyValue` | string | yes |  | Key Value. The value of the key column, e.g. the insertId returned by Insert Row. |

Output fields:

- `row`: Row

### `mysql_count_rows`

**Count Rows.** Returns the number of rows in a table or view matching all given filters, or the whole table without filters. Use before Update Rows or Delete Rows to check how many rows a filter hits, or instead of paging through Find Rows for a total. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |

Output fields:

- `count`: Count (number)

### `mysql_insert_rows`

**Insert Rows.** Inserts a list of rows, each an object of column names to values, in one transaction: on InnoDB tables, if any row fails none are inserted. Columns a row omits get the column default; objects and arrays are stored as JSON text. Returns the inserted row count and the auto-increment id of the first row. Use Upsert Row to insert-or-update by key. Not idempotent: repeating it inserts the rows again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `rows` | JSON | yes |  | Rows. A list of objects, one per row, e.g. [{"name": "Ada", "age": 36}]. Column names come from Describe Table. |

Output fields:

- `affectedRows`: Inserted Rows (number)
- `firstInsertId`: First Insert ID (number)

### `mysql_upsert_row`

**Upsert Row.** Inserts a row, or updates the row that already has the same primary or unique key (INSERT ... ON DUPLICATE KEY UPDATE). Values must give a non-null value for every column of at least one primary or unique key (see List Indexes); it fails otherwise. Update Columns limits which columns change on an existing row. affectedRows is 1 for an insert and 2 for an update. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `values` | object | yes |  | Values. Column names mapped to values, including the key columns, e.g. {"email": "ada@example.com", "name": "Ada"}. |
| `updateColumns` | array | no |  | Update Columns. Columns to overwrite when the row already exists. Leave empty to overwrite every column in Values. |

Output fields:

- `affectedRows`: Affected Rows (number)
- `insertId`: Insert ID (number)

### `mysql_update_rows`

**Update Rows.** Sets the given column values on all rows matching every filter (at least one filter required). Runs in a transaction and changes nothing if more than Max Rows match; check with Count Rows first. matchedRows counts rows the filters hit, changedRows those whose values actually changed. Setting the same values again changes nothing, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter is required. Each item: { `column`, `operator`, `value`? }. |
| `values` | object | yes |  | Values. Column names mapped to new values, e.g. {"status": "archived"}. Columns left out keep their value. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be updated (1-10000). Defaults to 100. |

Output fields:

- `matchedRows`: Matched Rows (number)
- `changedRows`: Changed Rows (number)

### `mysql_delete_rows`

**Delete Rows.** Permanently deletes all rows matching every filter (at least one filter required); this cannot be undone. Runs in a transaction and deletes nothing if more than Max Rows match; check with Count Rows first. Not idempotent: a repeat may delete rows added since. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, as returned by Get Tables. Use database.table to reach a table outside the connection database. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, LIKE, NOT LIKE, IN, NOT IN, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a JSON list such as ["a", "b"] or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter is required. Each item: { `column`, `operator`, `value`? }. |
| `maxRows` | number | no | `100` | Max Rows. Refuse, changing nothing, if more rows than this would be deleted (1-10000). Defaults to 100. |

Output fields:

- `deletedRows`: Deleted Rows (number)

### `mysql_run_select_query`

**Run Select Query.** Runs one read-only statement (SELECT, WITH, SHOW, DESCRIBE, EXPLAIN, TABLE, VALUES) inside a read-only transaction and returns up to Limit rows, with hasMore when the query produced more; add your own LIMIT for large tables. Pass dynamic values as ? placeholders in Arguments. Use for joins and aggregates that Find Rows cannot express; use Run Query to change data. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. One read-only SQL statement. Write ? where each value goes, e.g. SELECT * FROM orders WHERE status = ? |
| `args` | array | no |  | Arguments. Values for each ? in the query, in order. |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |

Output fields:

- `rows`: Rows
- `count`: Count (number)
- `hasMore`: Has More (boolean)

### `mysql_explain_query`

**Explain Query.** Returns the execution plan of a SELECT, INSERT, UPDATE, DELETE or REPLACE statement as JSON (EXPLAIN FORMAT=JSON) without running it: tables read, access type, indexes used and estimated rows. Use to check a slow or risky query before Run Query or Run Select Query. Pass the statement without EXPLAIN. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. The statement to explain, without the EXPLAIN keyword. Write ? where each value goes. |
| `args` | array | no |  | Arguments. Values for each ? in the query, in order. |

Output fields:

- `plan`: Plan
- `plan.query_block`: Query Block
- `plan.query_block.select_id`: Select ID (number)
- `plan.query_block.cost_info`: Cost Info
- `plan.query_block.cost_info.query_cost`: Query Cost

### `mysql_call_procedure`

**Call Procedure.** Calls a stored procedure. Arguments are the values for its IN and INOUT parameters in order, skipping OUT parameters; returns every result set it selects, the affected-row count and the final OUT and INOUT values by name. Procedure names and parameters come from List Routines. Not idempotent: the effect depends on the procedure. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `procedure` | string | yes |  | Procedure. Procedure name, as returned by List Routines. Use database.procedure for one outside the connection database. |
| `args` | array | no |  | Arguments. Values for the IN and INOUT parameters, in order. Leave out OUT parameters. |

Output fields:

- `resultSets`: Result Sets
- `affectedRows`: Affected Rows (number)
- `outParams`: OUT Parameters

### `mysql_get_server_info`

**Get Server Info.** Returns the MySQL server version, the connection database and user, the server and session time zones, the SQL mode and whether the server is read-only. Use to check which SQL features are available or why a write is refused. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `version`: Version
- `versionComment`: Version Comment
- `database`: Database
- `currentUser`: Current User
- `systemTimeZone`: System Time Zone
- `timeZone`: Time Zone
- `sqlMode`: SQL Mode
- `readOnly`: Read Only (boolean)

### `mysql_list_processes`

**List Processes.** Lists server connections, longest-running first: id, user, host, database, command, seconds in the current state, state and the statement being run. Without the PROCESS privilege only the connection user's own sessions are listed. Use to find long-running or blocking queries. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `100` | Limit. Maximum number of rows to return (1-1000). Defaults to 100. |

Output fields:

- `processes`: Processes
- `processes[].id`: ID (number)
- `processes[].user`: User
- `processes[].host`: Host
- `processes[].database`: Database
- `processes[].command`: Command
- `processes[].seconds`: Seconds (number)
- `processes[].state`: State
- `processes[].statement`: Statement
- `count`: Count (number)
