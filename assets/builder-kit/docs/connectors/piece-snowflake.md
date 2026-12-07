# Snowflake

Data warehouse built for the cloud

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-snowflake'
```

Categories: DEVELOPER_TOOLS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: OAuth

> Connect via Snowflake OAuth using a custom security integration.
>
> > **Prerequisite:** You need the `ACCOUNTADMIN` role (or a role with the `CREATE INTEGRATION` privilege).
>
> ---
>
> ### Step 1 — Create a security integration
>
> Open a **SQL Worksheet** in your Snowflake console and run:
>
> ```sql
> CREATE SECURITY INTEGRATION "activepieces"
> TYPE = OAUTH
> OAUTH_CLIENT = CUSTOM
> OAUTH_CLIENT_TYPE = 'CONFIDENTIAL'
> OAUTH_REDIRECT_URI = 'https://cloud.activepieces.com/redirect'
> ENABLED = TRUE
> OAUTH_ISSUE_REFRESH_TOKENS = TRUE
> OAUTH_USE_SECONDARY_ROLES = IMPLICIT;
> ```
>
> > Replace the redirect URI with the one shown on your Activepieces OAuth connection page.
> >
> > `OAUTH_USE_SECONDARY_ROLES = IMPLICIT` lets the access token use any role granted to the user. Without it, the token is bound to the user's default Snowflake role and the **Default Role** field below will be ignored.
>
> ---
>
> ### Step 2 — Retrieve client credentials
>
> Run the following query to get your **Client ID** and **Client Secret**:
>
> ```sql
> SELECT SYSTEM$SHOW_OAUTH_CLIENT_SECRETS('activepieces');
> ```
>
> Copy `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` from the JSON result.
>
> ---
>
> ### Step 3 — Find your Account Identifier
>
> Click the **account icon** at the bottom-left of the Snowflake console → **View account details**.
> Copy the **Account Identifier** (e.g. `xy12345.us-east-1` or `orgname-accountname`).
>
> ---
>
> ### Step 4 — Connect
>
> Enter the **Client ID** and **Client Secret** in the Activepieces OAuth2 settings for this connection, fill in the **Account Identifier** below, then click **Connect**.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account` | string | yes |  | Account Identifier. Account icon (bottom-left) → **View account details** → copy the **Account Identifier**. Examples: `xy12345.us-east-1`, `orgname-accountname`. |
| `database` | string | no |  | Default Database. Optional. Default database for queries. Find names under **Data → Databases**. |
| `warehouse` | string | no |  | Default Warehouse. Optional. Default virtual warehouse. Find names under **Admin → Warehouses**. |
| `role` | string | no |  | Default Role. Optional. Default security role. Find names under **Admin → Users & Roles → Roles**. |

### `CUSTOM_AUTH`: Username & Password / Key Pair

> Connect using your Snowflake username with either a **password** or an **RSA private key**.
>
> ### Finding your Account Identifier
>
> Click the **account icon** at the bottom-left of the Snowflake console → **View account details**.
> Copy the **Account Identifier** (e.g. `xy12345.us-east-1` or `orgname-accountname`).
>
> ---
>
> ### Option A — Password
>
> Use your Snowflake username and the password you use to log in at [app.snowflake.com](https://app.snowflake.com).
> Your username is shown in the profile section at the top-left of the console, or under **Admin → Users & Roles → Users**.
>
> ---
>
> ### Option B — Key Pair *(recommended for automation)*
>
> **1. Generate a key pair** (run in your terminal):
>
> ```bash
> # Unencrypted (no passphrase needed)
> openssl genrsa 2048 | openssl pkcs8 -topk8 -nocrypt -out rsa_key.p8
> openssl rsa -in rsa_key.p8 -pubout -out rsa_key.pub
>
> # Encrypted (you will be prompted for a passphrase)
> openssl genrsa 2048 | openssl pkcs8 -topk8 -out rsa_key_encrypted.p8
> openssl rsa -in rsa_key_encrypted.p8 -pubout -out rsa_key.pub
> ```
>
> **2. Register the public key** with your Snowflake user (run in a SQL Worksheet):
>
> ```sql
> ALTER USER <your_username>
> SET RSA_PUBLIC_KEY='<contents of rsa_key.pub, excluding the BEGIN/END lines>';
> ```
>
> **3. Paste the private key** — copy the full contents of `rsa_key.p8` (including the `-----BEGIN PRIVATE KEY-----` or `-----BEGIN ENCRYPTED PRIVATE KEY-----` header and footer) into the **Private Key** field below. Line breaks may be pasted as spaces.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account` | string | yes |  | Account Identifier. Account icon (bottom-left) → **View account details** → copy the **Account Identifier**. Examples: `xy12345.us-east-1`, `orgname-accountname`. |
| `username` | string | yes |  | Username. Your Snowflake login name. Shown in the profile section (top-left of the console) or under **Admin → Users & Roles → Users**. |
| `password` | string | no |  | Password. Your Snowflake password *(Option A)*. Leave blank if you are using a Private Key. |
| `privateKey` | string | no |  | Private Key. RSA private key in PEM format *(Option B)*. Paste the full contents of your `.p8` file, including the `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----` lines. Leave blank if you are using a Password. |
| `privateKeyPassphrase` | string | no |  | Private Key Passphrase. Passphrase for the private key. Only required if you generated an **encrypted** key pair. |
| `database` | string | no |  | Default Database. Optional. Default database for queries. Find names under **Data → Databases**. |
| `role` | string | no |  | Default Role. Optional. Default security role. Find names under **Admin → Users & Roles → Roles**. |
| `warehouse` | string | no |  | Default Warehouse. Optional. Default virtual warehouse. Find names under **Admin → Warehouses**. |

## Actions

### `runQuery`

**Run Query.** Runs one arbitrary SQL statement (SELECT, DML or DDL) and returns all result rows. Human-only escape hatch; agents should use Run Select Query for reads and the dedicated row actions for writes. Re-running repeats any change the statement makes. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sqlText` | string | yes |  | SQL Query. The SQL statement to execute. Use `:1`, `:2`… or `?` as placeholders for the **Parameters** values below to safely pass dynamic values without SQL injection risk. |
| `binds` | array | no |  | Parameters. Values to bind to the placeholders (`:1`, `:2`…, or `?`) in the SQL query. Provide them in the same order they appear in the query. Using parameters is the safe way to pass dynamic values — never concatenate user input directly into the SQL. |
| `timeout` | number | no | `30000` | Query Timeout (ms). Maximum time in milliseconds the query may run before Snowflake cancels it (applied as STATEMENT_TIMEOUT_IN_SECONDS, capped at 540 seconds). Defaults to 30 000 ms (30 seconds). |
| `application` | string | no | `"ActivePieces"` | Application Name. An optional label sent to Snowflake to identify this client. Visible in query history under **Monitoring → Query History → Client Application**. Useful for auditing which automation triggered a query. |

Output fields:

- `[]`: Row Columns (an object whose keys vary)

### `runMultipleQueries`

**Run Multiple Queries.** Runs an ordered list of SQL statements in one session, optionally inside one transaction that rolls back on failure. Human-only; agents chain the atomic actions instead. Re-running repeats every change. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sqlTexts` | array | yes |  | SQL Queries. List of SQL statements to run in order. Use `:1`, `:2`… placeholders to reference shared **Parameters** values. Avoid `?` placeholders when running multiple queries — use numbered placeholders instead to prevent unexpected behaviour. |
| `binds` | array | no |  | Parameters. Values shared across all queries for the numbered placeholders (`:1`, `:2`…). Provide them in order. Unused parameters are allowed. |
| `useTransaction` | boolean | no | `false` | Use Transaction. When enabled, all queries run inside a single transaction. If any query fails, every preceding change in this batch is rolled back automatically. |
| `timeout` | number | no | `30000` | Query Timeout (ms). Maximum time in milliseconds each query may run before Snowflake cancels it (applied as STATEMENT_TIMEOUT_IN_SECONDS, capped at 540 seconds). Defaults to 30 000 ms (30 seconds). |
| `application` | string | no | `"ActivePieces"` | Application Name. An optional label sent to Snowflake to identify this client. Visible in query history under **Monitoring → Query History → Client Application**. |

Output fields:

- `query`: Query
- `result`: Result Rows

### `insert-row`

**Insert Row.** Inserts one row into a table picked from dropdowns, with one input per column. Human-only; agents use Insert Row (JSON). Each call appends a new row, so retries duplicate it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `table_column_values` | object | yes |  | Row Data. Enter the value for each column in the new row. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `number of rows inserted`: Rows Inserted (number)

### `update_row`

**Update Row.** Runs an UPDATE with a hand-written WHERE condition on a table picked from dropdowns. Human-only; agents use Update Row by Key or Update Rows by Filter. Setting the same values again leaves the rows unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `table_update_values` | object | yes |  | Columns to Update. Only filled columns will be updated. Leave a column empty to keep its existing value. An object whose fields depend on other inputs; the product shows them. |
| `where_clause` | string | no |  | WHERE Condition. A SQL condition to filter which rows to update (e.g. `id = 42` or `status = 'active'`). To update every row, leave this empty and turn on **Update All Rows**. **Security note:** this value is embedded directly in SQL. Only use static values or data from trusted, internal steps — never pass unvalida… |
| `update_all_rows` | boolean | no | `false` | Update All Rows. Confirm that an empty WHERE condition should update every row in the table. |

Output fields:

- `success`: Success (boolean)
- `rows_updated`: Rows Updated (number)

### `delete_row`

**Delete Row.** Runs a DELETE with a hand-written, required WHERE condition on a table picked from dropdowns. Human-only; agents use Delete Row by Key or Delete Rows by Filter. Deleted rows cannot be restored by a retry. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `where_clause` | string | yes |  | WHERE Condition. A SQL condition to filter which rows to delete (e.g. `id = 42` or `status = 'archived'`). This field is required to prevent accidental deletion of all rows. **Security note:** this value is embedded directly in SQL. Only use static values or data from trusted, internal steps — never pass unvalidate… |

Output fields:

- `success`: Success (boolean)
- `rows_deleted`: Rows Deleted (number)

### `upsert_row`

**Upsert Row.** MERGE-based create-or-update on a table and match column picked from dropdowns. Human-only; agents use Upsert Row by Key. Repeating the call with the same values converges to the same row. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `match_column` | string | yes |  | Match Column. The column used to identify whether a row already exists (e.g. the primary key or a unique identifier column). A value the product loads from the provider, such as an id; write the value itself. |
| `table_column_values` | object | yes |  | Row Data. Enter the value for each column in the new row. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `success`: Success (boolean)
- `rows_inserted`: Rows Inserted (number)
- `rows_updated`: Rows Updated (number)

### `insert_multiple_rows`

**Insert Multiple Rows.** Bulk-inserts an array of same-keyed row objects into a table picked from dropdowns, in one INSERT. Human-only; agents use Insert Rows (JSON). Each call appends the rows again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `rows` | array | yes |  | Rows. One item per row. Each item must be a JSON object with column names as keys. Example: `{"name": "Alice", "age": 30}`. When mapping from a previous step, pass the entire array directly. Object or array values are stored as JSON (VARIANT). |

Output fields:

- `success`: Success (boolean)
- `rows_inserted`: Rows Inserted (number)

### `get_row_by_id`

**Get Row by ID.** Returns the first row of a table whose chosen column equals a value; the row columns are spread next to found=true, or only found=false when nothing matches. For free-text table names use Get Row by Key. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `id_column` | string | yes |  | ID Column. The column to search in (e.g. the primary key or unique identifier column). A value the product loads from the provider, such as an id; write the value itself. |
| `id_value` | string | yes |  | ID Value. The value to look up in the ID column. |

Output fields:

- `found`: Found (boolean)

### `search_rows`

**Search Rows.** Returns rows matching a hand-written WHERE and ORDER BY on a table picked from dropdowns. Human-only; agents use Find Rows with structured filters. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `where_clause` | string | no |  | Filter Condition. Optional SQL WHERE condition to narrow down results (e.g. `status = 'active' AND age > 18`). Leave empty to return all rows (subject to the row limit). **Security note:** this value is embedded directly in SQL. Only use static values or data from trusted, internal steps — never pass unvalidated end… |
| `order_by` | string | no |  | Sort By. Optional column(s) to sort results by (SQL ORDER BY clause). Examples: `created_at DESC` sorts newest first; `name ASC, age DESC` sorts by name then age. **Security note:** this value is embedded directly in SQL. Only use static values or data from trusted, internal steps — never pass unvalidated e… |
| `limit` | number | no | `100` | Row Limit. Maximum number of rows to return (1–10 000). Defaults to 100. |

Output fields:

- `[]`: Row Columns (an object whose keys vary)

### `get_table_schema`

**Get Table Schema.** Returns the column definitions (name, type, nullability, default, key flags, comment) of a table chosen from dropdowns. For a free-text table name use Describe Table. Read-only and safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `table`: Table
- `columns`: Columns
- `columns[].column_name`: Column Name
- `columns[].data_type`: Data Type
- `columns[].nullable`: Nullable (Y/N)
- `columns[].default_value`: Default Value
- `columns[].primary_key`: Primary Key (Y/N)
- `columns[].unique_key`: Unique Key (Y/N)
- `columns[].check`: Check
- `columns[].expression`: Expression
- `columns[].comment`: Comment

### `list_tables`

**List Tables.** Lists every table in a database and schema chosen from dropdowns, with kind, row and byte counts, owner and creation time. For free-text names or a name pattern use List Tables (by name). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `table_name`: Table Name
- `database_name`: Database
- `schema_name`: Schema
- `kind`: Kind
- `rows`: Row Count (number)
- `bytes`: Size (filesize)
- `owner`: Owner
- `comment`: Comment
- `created_on`: Created On (datetime)

### `execute_stored_procedure`

**Execute Stored Procedure.** CALLs a stored procedure picked from dropdowns with positional arguments. Human-only; agents use Call Procedure. A procedure may change data on every call. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `procedure_name` | string | yes |  | Stored Procedure. Select the stored procedure to call. A value the product loads from the provider, such as an id; write the value itself. |
| `arguments` | array | no |  | Arguments. Positional arguments to pass to the stored procedure in order. Leave empty if the procedure takes no arguments. |

Output fields:

- `result`: Result Rows

### `create_dynamic_table`

**Create / Refresh Dynamic Table.** CREATE OR REPLACE DYNAMIC TABLE from a SELECT query with a target lag and warehouse. Human-only DDL. Re-running with the same inputs recreates the same definition (REPLACE drops and rebuilds the table). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table_name` | string | yes |  | Dynamic Table Name. The name for the new dynamic table (e.g. `DAILY_SALES_SUMMARY`). Only letters, digits, underscores, and `$` are allowed. |
| `target_lag` | string | yes | `"1 hour"` | Refresh Interval. How up-to-date the dynamic table data should be (called **Target Lag** in Snowflake). Examples: `1 minute`, `5 minutes`, `1 hour`. Use `DOWNSTREAM` to only refresh when a downstream object explicitly requests it. |
| `warehouse` | string | no |  | Warehouse. Select the virtual warehouse to use for this operation. Warehouses are listed under **Admin → Warehouses** in the Snowflake console. Leave empty to use the warehouse set in your connection. A value the product loads from the provider, such as an id; write the value itself. |
| `query` | string | yes |  | Source Query. The SELECT statement that defines the content of the dynamic table. Example: `SELECT user_id, SUM(amount) AS total FROM orders GROUP BY user_id`. |

Output fields:

- `success`: Success (boolean)
- `table`: Table
- `target_lag`: Target Lag
- `warehouse`: Warehouse

### `load_data_from_stage`

**Load Data from Stage.** COPY INTO a table picked from dropdowns from a named stage path. Human-only; agents use Copy Stage Files into Table. Snowflake skips files it already loaded in the last 64 days, but new files in the path are loaded on a re-run. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Select the Snowflake database to use. Databases are listed under **Data → Databases** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `schema` | string | yes |  | Schema. Select the schema within the chosen database. Schemas are listed under **Data → Databases → [your database]** in the Snowflake console. A value the product loads from the provider, such as an id; write the value itself. |
| `table` | string | yes |  | Table. Select the table to work with. A value the product loads from the provider, such as an id; write the value itself. |
| `stage_path` | string | yes |  | Stage Path. Path to the Snowflake stage (a staging area that holds files before loading). For **internal stages**: use `@stage_name` or `@schema.stage_name/folder/`. For **external stages** (S3, GCS, Azure): use `@schema.stage_name/prefix/`. Example: `@my_stage/data/`. You can find your stage names under **Dat… |
| `file_format_type` | string | yes | `"CSV"` | File Format. The file format of the data files in the stage. One of `"CSV"`, `"JSON"`, `"PARQUET"`, `"AVRO"`, `"ORC"`, `"XML"`. |
| `file_pattern` | string | no |  | File Pattern. Optional regular expression to load only files whose names match the pattern (e.g. `.*\.csv` loads only `.csv` files, `sales_2024.*` loads files that start with `sales_2024`). Leave empty to load all files in the stage path. |
| `skip_header` | number | no | `0` | Skip Header Rows. Number of rows to skip at the top of each CSV file (e.g. `1` to skip a column-header row). Only applies to CSV files. Defaults to 0. |
| `error_on_column_count_mismatch` | boolean | no | `true` | Fail on Column Count Mismatch. When enabled, the load fails if the number of columns in a file does not match the number of columns in the target table. Disable to allow files with fewer columns. Only applies to CSV files. |
| `on_error` | string | no | `"ABORT_STATEMENT"` | On Error. What to do when a row fails validation during loading. One of `"ABORT_STATEMENT"`, `"CONTINUE"`, `"SKIP_FILE"`. |

Output fields:

- `success`: Success (boolean)
- `files_processed`: Files Processed (number)
- `rows_loaded`: Rows Loaded (number)
- `files`: Files
- `files[].file`: File
- `files[].status`: Status
- `files[].rows_parsed`: Rows Parsed (number)
- `files[].rows_loaded`: Rows Loaded (number)
- `files[].error_limit`: Error Limit (number)
- `files[].errors_seen`: Errors Seen (number)
- `files[].first_error`: First Error

### `call_procedure`

**Call Procedure.** CALLs a stored procedure by name with positional arguments (objects and arrays are passed as JSON) and returns its return value plus any result rows. Check the signature with List Procedures first. A procedure can change data on every call, so treat retries as repeating its effect. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `procedure` | string | yes |  | Procedure. Procedure name, optionally qualified as DATABASE.SCHEMA.PROCEDURE (no parentheses). |
| `arguments` | array | no |  | Arguments. Positional argument values, in the order of the procedure signature. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `result`: Result
- `rows`: Rows
- `rows[]`: Row Columns (an object whose keys vary)
- `rowCount`: Rows Returned (number)
- `truncated`: Truncated (boolean)
- `queryId`: Query ID

### `cancel_query`

**Cancel Query.** Cancels a running or queued query by query ID (SYSTEM$CANCEL_QUERY) and returns Snowflake's message. Work done by the cancelled statement is rolled back. Cancelling a query that already finished only returns a message, so a retry is harmless. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queryId` | string | yes |  | Query ID. The query ID (UUID) to cancel. |

Output fields:

- `queryId`: Query ID
- `message`: Message

### `copy_stage_into_table`

**Copy Stage Files into Table.** Loads files from a named stage path into an existing table with COPY INTO and returns per-file status and rows loaded. Snowflake skips files it already loaded into this table in the last 64 days, but new files in the path are loaded on a retry. Use List Stage Files first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Target table, optionally qualified as DATABASE.SCHEMA.TABLE. |
| `stage` | string | yes |  | Stage. Named stage, optionally qualified, e.g. `MY_DB.PUBLIC.MY_STAGE`. |
| `path` | string | no |  | Path. Optional folder or file inside the stage. |
| `fileFormat` | string | yes | `"CSV"` | File Format. One of `"CSV"`, `"JSON"`, `"PARQUET"`, `"AVRO"`, `"ORC"`, `"XML"`. |
| `pattern` | string | no |  | Pattern. Optional regular expression on file paths, e.g. `.*\.csv`. |
| `skipHeader` | number | no | `0` | Skip Header Rows. CSV only: header rows to skip per file. |
| `onError` | string | no | `"ABORT_STATEMENT"` | On Error. One of `"ABORT_STATEMENT"`, `"CONTINUE"`, `"SKIP_FILE"`. |

Output fields:

- `filesProcessed`: Files Processed (number)
- `rowsLoaded`: Rows Loaded (number)
- `files`: Files
- `files[].file`: File
- `files[].status`: Status
- `files[].rows_parsed`: Rows Parsed (number)
- `files[].rows_loaded`: Rows Loaded (number)
- `files[].error_limit`: Error Limit (number)
- `files[].errors_seen`: Errors Seen (number)
- `files[].first_error`: First Error

### `count_rows`

**Count Rows.** Returns the number of rows in a table that match all given filters (or all rows when no filter is given). Use before Update/Delete Rows by Filter to check how many rows a filter hits. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, IN, NOT IN, LIKE, ILIKE, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a list or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |

Output fields:

- `count`: Count (number)

### `delete_row_by_key`

**Delete Row by Key.** Permanently deletes the single row whose key column equals Key Value. Returns alreadyDeleted=true when no row matches (so a retry is harmless) and rolls back with an error if more than one row matches. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `keyColumn` | string | yes |  | Key Column. The unique key column, e.g. `ID`. |
| `keyValue` | string | yes |  | Key Value. The key value of the row to delete. |

Output fields:

- `deleted`: Deleted (boolean)
- `alreadyDeleted`: Already Deleted (boolean)

### `delete_rows_by_filter`

**Delete Rows by Filter.** Permanently deletes all rows matching every filter (at least one filter required). Runs in a transaction and rolls back with an error if more than Max Rows would be deleted; check with Count Rows first. A retry deletes nothing more. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, IN, NOT IN, LIKE, ILIKE, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a list or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter is required. Each item: { `column`, `operator`, `value`? }. |
| `maxRows` | number | no | `100` | Max Rows. Refuse (and roll back) if more rows than this would be deleted (1–10000). Defaults to 100. |

Output fields:

- `rowsDeleted`: Rows Deleted (number)

### `describe_table_ai`

**Describe Table.** Returns the columns of a table or view (DESCRIBE TABLE) with name, data type, nullability, default, key flags and comment. Use before inserting, filtering or updating so column names and types are right. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |

Output fields:

- `table`: Table
- `columns`: Columns
- `columns[].name`: Name
- `columns[].type`: Data Type
- `columns[].nullable`: Nullable (boolean)
- `columns[].default`: Default
- `columns[].primaryKey`: Primary Key (boolean)
- `columns[].uniqueKey`: Unique Key (boolean)
- `columns[].comment`: Comment

### `explain_query`

**Explain Query.** Returns the Snowflake execution plan (EXPLAIN USING JSON) of one SELECT or WITH query without running it, to check cost (partitions, bytes) or validity before Run Select Query. Uses no warehouse credits for the query itself. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sql` | string | yes |  | SQL. One SELECT or WITH query. Use ? placeholders for values. |
| `parameters` | array | no |  | Parameters. Values for the ? placeholders, in order. |

Output fields:

- `plan`: Plan (an object whose keys vary)

### `find_rows`

**Find Rows.** Returns rows of a table that match all given filters (column, operator, value), optionally sorted and limited to chosen columns, with offset paging (hasMore, nextOffset). Values are sent as bound parameters. Use Count Rows for totals and Get Row by Key for one row. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `filters` | array | no |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, IN, NOT IN, LIKE, ILIKE, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a list or comma-separated values; IS NULL / IS NOT NULL take no value. Each item: { `column`, `operator`, `value`? }. |
| `columns` | array | no |  | Columns. Columns to return. Leave empty for all columns. |
| `sort` | array | no |  | Sort. Sort order; each entry has a column and a direction (ASC or DESC). Set a sort when paging so pages are stable. Each item: { `column`, `direction`? }. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |
| `offset` | number | no | `0` | Offset. Number of rows to skip, for paging. Use nextOffset from the previous call. |

Output fields:

- `rows`: Rows
- `rows[]`: Row Columns (an object whose keys vary)
- `rowCount`: Rows Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)

### `get_current_session`

**Get Current Session.** Returns the current user, role, warehouse, database, schema, account, region and Snowflake version of the connection. Use first to learn the defaults that unqualified table names resolve against, or to verify the connection works. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `user`: User
- `role`: Role
- `warehouse`: Warehouse
- `database`: Database
- `schema`: Schema
- `account`: Account
- `region`: Region
- `version`: Snowflake Version

### `get_query_status`

**Get Query Status.** Returns the status (RUNNING, SUCCESS, FAILED_WITH_ERROR, ABORTED, …) of a query by query ID, and when Include Results is on and it succeeded, up to Limit result rows via RESULT_SCAN. Only queries run by the same user in the last 24 hours are visible. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `queryId` | string | yes |  | Query ID. The query ID (UUID) from a previous action or from List Query History. |
| `includeResults` | boolean | no | `false` | Include Results. Fetch the result rows when the query succeeded. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `queryId`: Query ID
- `status`: Status
- `isRunning`: Is Running (boolean)
- `isError`: Is Error (boolean)
- `rows`: Rows
- `rows[]`: Row Columns (an object whose keys vary)
- `rowCount`: Rows Returned (number)
- `truncated`: Truncated (boolean)

### `get_row_by_key`

**Get Row by Key.** Returns the row whose key column equals the given value as {found, row}; found is false and row null when nothing matches. Fails if more than one row matches, since the column is then not a unique key; use Find Rows for that. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `keyColumn` | string | yes |  | Key Column. The unique key column, e.g. `ID`. |
| `keyValue` | string | yes |  | Key Value. The key value to look up. |

Output fields:

- `found`: Found (boolean)
- `row`: Row (an object whose keys vary)

### `get_view_definition`

**Get View Definition.** Returns the full CREATE VIEW statement of a view (GET_DDL), to understand how a view is built before querying it. Secure views only return DDL to their owner role. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `view` | string | yes |  | View. View name, optionally qualified as DATABASE.SCHEMA.VIEW. |

Output fields:

- `view`: View
- `ddl`: DDL

### `insert_row_json`

**Insert Row (JSON).** Inserts one row into a table from an object of column names to values; object or array values are stored as JSON (VARIANT). Use Insert Rows (JSON) for several rows and Upsert Row by Key to avoid duplicates. Each call adds a new row, so a retry duplicates it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `row` | JSON | yes |  | Row. Column names mapped to values, e.g. {"ID": 7, "EMAIL": "jo@example.com", "TAGS": ["a", "b"]}. |

Output fields:

- `rowsInserted`: Rows Inserted (number)
- `queryId`: Query ID

### `insert_rows_json`

**Insert Rows (JSON).** Inserts 1–500 rows into a table in one statement; every object must have the same column keys, and object or array values are stored as JSON. All rows are inserted or none. Each call adds the rows again, so a retry duplicates them. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `rows` | JSON | yes |  | Rows. Array of row objects with identical keys, e.g. [{"ID": 1, "NAME": "A"}, {"ID": 2, "NAME": "B"}]. |

Output fields:

- `rowsInserted`: Rows Inserted (number)
- `queryId`: Query ID

### `list_columns`

**List Columns.** Searches INFORMATION_SCHEMA.COLUMNS of one database for columns, optionally narrowed to a schema, a table and a column name pattern (ILIKE). Use to find which tables hold a field such as EMAIL. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | yes |  | Database. Database name, as returned by List Databases. |
| `schema` | string | no |  | Schema. Only columns in this schema. |
| `table` | string | no |  | Table. Only columns of this table. |
| `columnPattern` | string | no |  | Column Pattern. Case-insensitive LIKE pattern on the column name, e.g. `%EMAIL%`. |
| `limit` | number | no | `200` | Limit. Maximum number of items to return (1–1000). Defaults to 200. |

Output fields:

- `items`: Items
- `items[].table_schema`: Schema
- `items[].table_name`: Table
- `items[].column_name`: Column
- `items[].ordinal_position`: Position (number)
- `items[].data_type`: Data Type
- `items[].is_nullable`: Nullable
- `items[].column_default`: Default
- `items[].comment`: Comment
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_databases`

**List Databases.** Lists databases the current role can see (SHOW DATABASES), with owner, kind and comment; filter with a LIKE name pattern. Use to find a database name for other actions. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].owner`: Owner
- `items[].kind`: Kind
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_procedures`

**List Procedures.** Lists stored procedures (SHOW PROCEDURES) in a schema, a whole database, or the connection default schema, with their signature (argument types) and description; filter with a LIKE name pattern. Use before Call Procedure. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `schema` | string | no |  | Schema. Schema name, optionally qualified as DATABASE.SCHEMA (e.g. `ANALYTICS.PUBLIC`). Leave empty to use the connection default. |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].schema_name`: Schema
- `items[].database_name`: Database
- `items[].arguments`: Signature
- `items[].description`: Description
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_query_history`

**List Query History.** Lists recent queries (last 7 days, newest first) from INFORMATION_SCHEMA.QUERY_HISTORY with ID, text, status, user, warehouse, timing and error. Use to find a query ID for Get Query Status or to inspect failures; optionally filter by status. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `status` | string | no |  | Status. Only return queries with this execution status. One of `"SUCCESS"`, `"FAILED_WITH_ERROR"`, `"RUNNING"`, `"QUEUED"`, `"BLOCKED"`, `"FAILED_WITH_INCIDENT"`. |
| `limit` | number | no | `50` | Limit. Maximum number of items to return (1–1000). Defaults to 50. |

Output fields:

- `items`: Items
- `items[].query_id`: Query ID
- `items[].query_text`: Query Text
- `items[].execution_status`: Status
- `items[].user_name`: User
- `items[].role_name`: Role
- `items[].warehouse_name`: Warehouse
- `items[].start_time`: Start Time (datetime)
- `items[].end_time`: End Time (datetime)
- `items[].total_elapsed_time`: Elapsed (ms) (number)
- `items[].rows_produced`: Rows Produced (number)
- `items[].error_message`: Error Message
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_roles`

**List Roles.** Lists roles (SHOW ROLES) with whether each is current or default and how many grants it has; filter with a LIKE name pattern. Read-only: it does not grant or revoke. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].is_current`: Is Current
- `items[].is_default`: Is Default
- `items[].granted_to_roles`: Granted to Roles (number)
- `items[].granted_roles`: Granted Roles (number)
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_schemas`

**List Schemas.** Lists schemas in a database (SHOW SCHEMAS), with owner and comment; filter with a LIKE name pattern. Use to find a schema before listing tables. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].database_name`: Database
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_stage_files`

**List Stage Files.** Lists files in a named stage (LIST @stage) with size, MD5 and last-modified time, optionally under a path and matching a regular expression. Use before Copy Stage Files into Table. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `stage` | string | yes |  | Stage. Named stage, optionally qualified, e.g. `MY_DB.PUBLIC.MY_STAGE` (a leading @ is optional). |
| `path` | string | no |  | Path. Optional folder inside the stage, e.g. `exports/2026/`. |
| `pattern` | string | no |  | Pattern. Optional regular expression on the full file path, e.g. `.*\.csv`. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: File Name
- `items[].size`: Size (filesize)
- `items[].md5`: MD5
- `items[].last_modified`: Last Modified
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_stages`

**List Stages.** Lists named stages (SHOW STAGES) in a schema, a whole database, or the connection default schema, with type (internal/external) and URL; filter with a LIKE name pattern. Use before List Stage Files. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `schema` | string | no |  | Schema. Schema name, optionally qualified as DATABASE.SCHEMA (e.g. `ANALYTICS.PUBLIC`). Leave empty to use the connection default. |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].database_name`: Database
- `items[].schema_name`: Schema
- `items[].type`: Type
- `items[].url`: URL
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_tables_ai`

**List Tables (by Name).** Lists tables (SHOW TABLES) in a schema, a whole database, or the connection default schema, with kind, row and byte counts and owner; filter with a LIKE name pattern. Use to find a table name for the row actions. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `schema` | string | no |  | Schema. Schema name, optionally qualified as DATABASE.SCHEMA (e.g. `ANALYTICS.PUBLIC`). Leave empty to use the connection default. |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].table_name`: Table Name
- `items[].database_name`: Database
- `items[].schema_name`: Schema
- `items[].kind`: Kind
- `items[].rows`: Row Count (number)
- `items[].bytes`: Size (filesize)
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_views`

**List Views.** Lists views (SHOW VIEWS) in a schema, a whole database, or the connection default schema, with owner, secure and materialized flags and definition text; filter with a LIKE name pattern. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `database` | string | no |  | Database. Database name, as returned by List Databases. Leave empty to use the connection default. |
| `schema` | string | no |  | Schema. Schema name, optionally qualified as DATABASE.SCHEMA (e.g. `ANALYTICS.PUBLIC`). Leave empty to use the connection default. |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].view_name`: View Name
- `items[].database_name`: Database
- `items[].schema_name`: Schema
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].text`: Definition
- `items[].is_secure`: Secure
- `items[].is_materialized`: Materialized
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `list_warehouses`

**List Warehouses.** Lists virtual warehouses (SHOW WAREHOUSES) with state, size, auto-suspend and whether each is the current one; filter with a LIKE name pattern. Read-only: it does not start, stop or resize warehouses. Safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `namePattern` | string | no |  | Name Pattern. Optional case-insensitive SQL LIKE pattern on the name, e.g. `%ORDER%`. Leave empty to list all. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `items`: Items
- `items[].name`: Name
- `items[].state`: State
- `items[].type`: Type
- `items[].size`: Size
- `items[].auto_suspend`: Auto Suspend (s) (number)
- `items[].auto_resume`: Auto Resume
- `items[].is_current`: Is Current
- `items[].owner`: Owner
- `items[].comment`: Comment
- `items[].created_on`: Created On (datetime)
- `count`: Count (number)
- `truncated`: Truncated (boolean)

### `run_select_query`

**Run Select Query.** Runs exactly one read-only statement (SELECT, WITH, SHOW, DESCRIBE, EXPLAIN) and returns up to Limit rows plus a truncated flag and the query ID. Statements that change data, multiple statements and SYSTEM$ functions are rejected; use the row actions to write. Pass values through Parameters with ? placeholders. Safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sql` | string | yes |  | SQL. One read-only statement, e.g. `SELECT ID, EMAIL FROM ANALYTICS.PUBLIC.USERS WHERE CREATED_AT > ?`. Use ? placeholders for values. |
| `parameters` | array | no |  | Parameters. Values for the ? placeholders, in order. |
| `limit` | number | no | `100` | Limit. Maximum number of items to return (1–1000). Defaults to 100. |

Output fields:

- `columns`: Columns
- `rows`: Rows
- `rows[]`: Row Columns (an object whose keys vary)
- `rowCount`: Rows Returned (number)
- `totalRows`: Total Rows in Result (number)
- `truncated`: Truncated (boolean)
- `queryId`: Query ID

### `update_row_by_key`

**Update Row by Key.** Sets the given column values on the single row whose key column equals Key Value; returns found=false when no row matches and rolls back with an error if more than one row matches. Setting the same values again changes nothing, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `keyColumn` | string | yes |  | Key Column. The unique key column, e.g. `ID`. |
| `keyValue` | string | yes |  | Key Value. The key value of the row to update. |
| `values` | JSON | yes |  | Values. Column names mapped to new values, e.g. {"STATUS": "shipped"}. |

Output fields:

- `found`: Found (boolean)
- `rowsAffected`: Rows Updated (number)

### `update_rows_by_filter`

**Update Rows by Filter.** Sets the given column values on all rows matching every filter (at least one filter required). Runs in a transaction and rolls back with an error if more than Max Rows would change; check with Count Rows first. Setting the same values again changes nothing, so it is safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `filters` | array | yes |  | Filters. Conditions combined with AND. Each has a column, an operator (=, !=, <, <=, >, >=, IN, NOT IN, LIKE, ILIKE, IS NULL, IS NOT NULL) and a value. For IN / NOT IN pass a list or comma-separated values; IS NULL / IS NOT NULL take no value. At least one filter is required. Each item: { `column`, `operator`, `value`? }. |
| `values` | JSON | yes |  | Values. Column names mapped to new values, e.g. {"STATUS": "archived"}. |
| `maxRows` | number | no | `100` | Max Rows. Refuse (and roll back) if more rows than this would be updated (1–10000). Defaults to 100. |

Output fields:

- `rowsAffected`: Rows Updated (number)

### `upsert_row_by_key`

**Upsert Row by Key.** Creates or updates one row with MERGE, matching on the given key column(s), which must also appear in Row. Returns how many rows were inserted and updated. Running it again with the same values leaves the same row, so it is safe to retry. Key values must not be null. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `table` | string | yes |  | Table. Table name, optionally qualified as DATABASE.SCHEMA.TABLE (e.g. `ANALYTICS.PUBLIC.ORDERS`). An unqualified name uses the connection default database and schema. Unquoted names are case-insensitive; wrap a name in double quotes for exact case. |
| `keyColumns` | array | yes |  | Key Columns. Column(s) that identify the row, e.g. ["ID"]. |
| `row` | JSON | yes |  | Row. Column names mapped to values, including the key column(s). |

Output fields:

- `rowsInserted`: Rows Inserted (number)
- `rowsUpdated`: Rows Updated (number)
- `queryId`: Query ID
