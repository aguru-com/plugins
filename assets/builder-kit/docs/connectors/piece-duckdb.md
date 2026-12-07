# DuckDB

Run SQL queries on an in-memory DuckDB database.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-duckdb'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

None.

## Actions

### `createAndQueryDB`

**Create and Query DB.** Create DB from data and run query.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tables` | array | yes |  | Tables. List of tables to create in the database. Each item: { `name`, `data`?, `file`?, `schema`?, `keepNestedFields`? }. |
| `query` | string | yes |  | Query. Please use $1, $2, etc. for parameterized queries to avoid SQL injection. |
| `args` | array | no |  | Arguments. Arguments to be used in the query. |

### `duckdb_run_query`

**Run SQL Query.** Runs one SQL statement (DuckDB dialect) over JSON data you already have, loaded as named tables in a throwaway in-memory database with no file or network access. Use for joins, filters, aggregations, window functions and reshaping across one or more datasets; use duckdb_compare_datasets or duckdb_deduplicate_rows instead when you only need a diff or de-duplication. Pass user-supplied values as $1, $2, … in params rather than inside the SQL.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `tables` | JSON | yes |  | Tables. A JSON object mapping each table name to its rows, e.g. {"orders": [{"id": 1, "total": 9.5}], "customers": [{"id": 1, "name": "Ann"}]}. Columns come from the row keys and types are detected from the values; a nested object stays one STRUCT column, queried with dot notation (meta.city). Each table n… |
| `query` | string | yes |  | SQL Query. One DuckDB SQL statement over the tables above, e.g. SELECT c.name, sum(o.total) AS spent FROM orders o JOIN customers c ON c.id = o.customer_id GROUP BY ALL. Quote table or column names that are not plain identifiers with double quotes. |
| `params` | JSON | no |  | Parameters. A JSON array of values bound to $1, $2, … in the query, in order, e.g. ["IN", 10, null]. Strings, numbers, booleans or null. |

Output fields:

- `rows`: Rows
- `row_count`: Row Count (number)
- `columns`: Columns
- `columns[].name`: Column Name
- `columns[].type`: DuckDB Type

### `duckdb_describe_data`

**Describe Data.** Loads a JSON array of row objects into a throwaway in-memory DuckDB and returns each column with the type DuckDB detected, plus the row count. Use before writing SQL for duckdb_run_query to learn column names and types; use duckdb_summarize_data when you also need per-column statistics.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `rows` | JSON | yes |  | Rows. A JSON array of row objects, e.g. [{"id": 1, "email": "a@b.co"}]. At least one row. |

Output fields:

- `columns`: Columns
- `columns[].name`: Column Name
- `columns[].type`: DuckDB Type
- `row_count`: Row Count (number)

### `duckdb_summarize_data`

**Summarize Data.** Runs DuckDB SUMMARIZE over a JSON array of row objects and returns, for every column, its type, min, max, approximate distinct count, average, standard deviation, 25/50/75th percentiles, value count and null percentage. Use to profile or sanity-check a dataset; use duckdb_describe_data when column names and types are enough.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `rows` | JSON | yes |  | Rows. A JSON array of row objects, e.g. [{"id": 1, "amount": 12.5}]. At least one row. |

Output fields:

- `columns`: Column Statistics
- `columns[].column_name`: Column Name
- `columns[].column_type`: DuckDB Type
- `columns[].min`: Minimum
- `columns[].max`: Maximum
- `columns[].approx_unique`: Approximate Distinct Values (number)
- `columns[].avg`: Average
- `columns[].std`: Standard Deviation
- `columns[].q25`: 25th Percentile
- `columns[].q50`: Median
- `columns[].q75`: 75th Percentile
- `columns[].count`: Value Count (number)
- `columns[].null_percentage`: Null Percentage
- `row_count`: Row Count (number)

### `duckdb_compare_datasets`

**Compare Datasets.** Matches rows of two JSON arrays (an older "before" and a newer "after" snapshot) on the key columns and returns rows only in after (added), rows only in before (removed), and matched rows whose other values differ (changed, with the changed column names). Use to find what changed between two exports or syncs without writing SQL. Fails if a key repeats within one side; run duckdb_deduplicate_rows on that side first.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `before` | JSON | yes |  | Before. The older dataset: a JSON array of row objects. May be empty. |
| `after` | JSON | yes |  | After. The newer dataset: a JSON array of row objects. May be empty. |
| `key_columns` | array | yes |  | Key Columns. Column names that identify a row on both sides, e.g. ["id"] or ["order_id", "line"]. Values must be unique within each side. |

Output fields:

- `added`: Added Rows
- `removed`: Removed Rows
- `changed`: Changed Rows
- `changed[].key`: Key
- `changed[].changed_columns`: Changed Columns
- `changed[].before`: Before
- `changed[].after`: After
- `unchanged_count`: Unchanged Rows (number)

### `duckdb_deduplicate_rows`

**Deduplicate Rows.** Removes duplicates from a JSON array of row objects and returns the remaining rows unchanged, in their original order, plus how many were removed. Rows are duplicates when their key columns are equal, or when every value is equal if no key columns are given; keep chooses whether the first or last occurrence survives. Use before duckdb_compare_datasets when a key repeats.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `rows` | JSON | yes |  | Rows. A JSON array of row objects. May be empty. |
| `key_columns` | array | no |  | Key Columns. Column names that identify a duplicate, e.g. ["email"]. Leave empty to treat only fully identical rows as duplicates. |
| `keep` | string | no | `"first"` | Keep. Which occurrence of each duplicate group to keep, by position in rows. Defaults to first. One of `"first"`, `"last"`. |

Output fields:

- `rows`: Rows
- `removed_count`: Removed Rows (number)
