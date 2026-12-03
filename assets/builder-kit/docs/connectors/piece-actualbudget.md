# Actual Budget

Open-source personal finance app with envelope budgeting (self-hosted)

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-actualbudget'
```

Categories: ACCOUNTING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Connect to your self-hosted Actual Budget server (version 26.x recommended; the piece uses the official @actual-app/api 26.10.0, and very old servers may refuse it).
> 1. **Server URL**: the address you open Actual on, e.g. `https://actual.example.com` or `http://localhost:5006`.
> 2. **Password**: the server password you log in to Actual with.
> 3. **Sync ID**: in Actual open **Settings → Show advanced settings → Sync ID**.
> 4. **End-to-end encryption password**: only if you turned on end-to-end encryption for this budget.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `server_url` | string | yes |  | Server URL. The URL of your Actual server, e.g. https://actual.example.com. |
| `password` | string | yes |  | Password. The password you use to log in to the server. |
| `sync_id` | string | yes |  | Sync ID. Settings → Show advanced settings → Sync ID. |
| `encryption_password` | string | no |  | End-to-end encryption password. Only if end-to-end encryption is turned on for this budget. |

## Actions

### `get_budget`

**Get Budget.** Builder version of Get Budget Month with month and year dropdowns. Returns the month totals and every category group with budgeted, spent and balance in integer cents. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `month` | string | yes |  | Month. The month of the budget you want to get. One of `"01"`, `"02"`, `"03"`, `"04"`, `"05"`, `"06"`, `"07"`, `"08"`, `"09"`, `"10"`, `"11"`, `"12"`. |
| `year` | string | yes |  | Year. The year of the budget you want to get. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `month`: Month
- `incomeAvailable`: Income Available (cents) (number)
- `lastMonthOverspent`: Last Month Overspent (cents) (number)
- `forNextMonth`: Held For Next Month (cents) (number)
- `totalBudgeted`: Total Budgeted (cents) (number)
- `toBudget`: To Budget (cents) (number)
- `fromLastMonth`: From Last Month (cents) (number)
- `totalIncome`: Total Income (cents) (number)
- `totalSpent`: Total Spent (cents) (number)
- `totalBalance`: Total Balance (cents) (number)
- `categoryGroups`: Category Groups
- `categoryGroups[].id`: Group ID
- `categoryGroups[].name`: Name
- `categoryGroups[].is_income`: Is Income (boolean)
- `categoryGroups[].hidden`: Hidden (boolean)
- `categoryGroups[].budgeted`: Budgeted (cents) (number)
- `categoryGroups[].spent`: Spent (cents) (number)
- `categoryGroups[].balance`: Balance (cents) (number)
- `categoryGroups[].received`: Received (cents, income) (number)
- `categoryGroups[].categories`: Categories
- `categoryGroups[].categories[].id`: Category ID
- `categoryGroups[].categories[].name`: Name
- `categoryGroups[].categories[].group_id`: Group ID
- `categoryGroups[].categories[].is_income`: Is Income (boolean)
- `categoryGroups[].categories[].hidden`: Hidden (boolean)
- `categoryGroups[].categories[].budgeted`: Budgeted (cents) (number)
- `categoryGroups[].categories[].spent`: Spent (cents) (number)
- `categoryGroups[].categories[].balance`: Balance (cents) (number)
- `categoryGroups[].categories[].carryover`: Rollover Overspending (boolean)
- `categoryGroups[].categories[].received`: Received (cents, income) (number)

### `import_transaction`

**Import Transaction.** Builder version of Add Transaction with account and category dropdowns. Adds one transaction; skipped as a duplicate when the Imported ID was imported before. Not idempotent without an Imported ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | yes |  | Account. The account to add the transaction to. A value the product loads from the provider, such as an id; write the value itself. |
| `date` | ISO date-time string | yes |  | Date. The day the transaction took place. A plain date (YYYY-MM-DD) is kept as is; a date with a time is stored on its UTC day. |
| `payee_name` | string | no |  | Payee Name. Name of the payee. Actual reuses a payee with this name or creates it. |
| `amount` | number | no |  | Amount. Amount in your currency, e.g. -12.50. Negative = money out (expense), positive = money in. |
| `category` | string | no |  | Category. Category of the transaction. A value the product loads from the provider, such as an id; write the value itself. |
| `notes` | string | no |  | Notes. Additional notes about the transaction. |
| `imported_id` | string | no |  | Imported ID. Unique ID from your bank or source system. A second import with the same ID is skipped. |
| `transfer_id` | string | no |  | Transfer ID. Legacy field, ignored by Actual on import. To record a transfer, use the other account's transfer payee as the Payee Name. |
| `cleared` | boolean | no |  | Cleared. Whether the transaction has cleared. |
| `imported_payee` | string | no |  | Imported Payee. Raw description from the bank, kept as the original value. |

Output fields:

- `added`: Added Transaction IDs
- `updated`: Updated Transaction IDs
- `errors`: Errors
- `errors[].message`: Message
- `updatedPreview`: Matched Existing Transactions

### `import_transactions`

**Import Transactions.** Bulk-imports a JSON array of transactions into one account (account ID from List Accounts). Each row: date (YYYY-MM-DD, required), amount (INTEGER cents, negative = expense, e.g. -1250 for -12.50), optional payee_name, category (ID), notes, imported_id, cleared. Actual runs rules and skips rows whose imported_id was imported before, so set imported_id to make retries safe. Fails when no row is imported; partial row errors are returned in errors. Use Add Transaction for a single transaction. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | yes |  | Account ID. ID of the account to import into (from Get Accounts / List Accounts) |
| `transactions` | JSON | yes | `[{"payee_name":"Kroger","date":"2026-12-25","amount":-1200,"imported_id":"kroger-2026-12-25"}]` | Transactions. JSON array of transactions. date = YYYY-MM-DD, amount = integer cents as a number or string like "-1250" (negative = expense, -1250 = -12.50). Optional: payee_name, category (ID), notes, imported_id, cleared. |

Output fields:

- `added`: Added Transaction IDs
- `updated`: Updated Transaction IDs
- `errors`: Errors
- `errors[].message`: Message
- `updatedPreview`: Matched Existing Transactions

### `get_categories`

**Get Categories.** Builder version of List Categories: returns the raw flat array of all categories (id, name, group_id, is_income, hidden). Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `id`: Category ID
- `name`: Name
- `group_id`: Group ID
- `is_income`: Is Income (boolean)
- `hidden`: Hidden (boolean)

### `get_accounts`

**Get Accounts.** Builder version of List Accounts: returns the raw array of all accounts (id, name, offbudget, closed) without balances. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `id`: Account ID
- `name`: Name
- `offbudget`: Off Budget (boolean)
- `closed`: Closed (boolean)
- `balance_current`: Bank Balance (cents, linked accounts only) (number)
- `account_group_id`: Account Group ID

### `get_budget_month`

**Get Budget Month.** Gets the envelope budget for one month: totals (toBudget, totalBudgeted, totalSpent, totalIncome, incomeAvailable) and every category group with each category's budgeted, spent and balance. All amounts are INTEGER cents (12030 = 120.30); spent is negative. Fails when the budget has no data for that month. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `month` | string | yes |  | Month. Month in YYYY-MM format, e.g. 2026-10. |

Output fields:

- `month`: Month
- `incomeAvailable`: Income Available (cents) (number)
- `lastMonthOverspent`: Last Month Overspent (cents) (number)
- `forNextMonth`: Held For Next Month (cents) (number)
- `totalBudgeted`: Total Budgeted (cents) (number)
- `toBudget`: To Budget (cents) (number)
- `fromLastMonth`: From Last Month (cents) (number)
- `totalIncome`: Total Income (cents) (number)
- `totalSpent`: Total Spent (cents) (number)
- `totalBalance`: Total Balance (cents) (number)
- `categoryGroups`: Category Groups
- `categoryGroups[].id`: Group ID
- `categoryGroups[].name`: Name
- `categoryGroups[].is_income`: Is Income (boolean)
- `categoryGroups[].hidden`: Hidden (boolean)
- `categoryGroups[].budgeted`: Budgeted (cents) (number)
- `categoryGroups[].spent`: Spent (cents) (number)
- `categoryGroups[].balance`: Balance (cents) (number)
- `categoryGroups[].received`: Received (cents, income) (number)
- `categoryGroups[].categories`: Categories
- `categoryGroups[].categories[].id`: Category ID
- `categoryGroups[].categories[].name`: Name
- `categoryGroups[].categories[].group_id`: Group ID
- `categoryGroups[].categories[].is_income`: Is Income (boolean)
- `categoryGroups[].categories[].hidden`: Hidden (boolean)
- `categoryGroups[].categories[].budgeted`: Budgeted (cents) (number)
- `categoryGroups[].categories[].spent`: Spent (cents) (number)
- `categoryGroups[].categories[].balance`: Balance (cents) (number)
- `categoryGroups[].categories[].carryover`: Rollover Overspending (boolean)
- `categoryGroups[].categories[].received`: Received (cents, income) (number)

### `add_transaction`

**Add Transaction.** Adds one transaction to an account. amount is in currency units (decimal): negative = expense (-12.50), positive = income. date is YYYY-MM-DD. payee_name reuses or creates a payee; category_id comes from List Categories, account_id from List Accounts. Actual runs the user's rules. Not idempotent: each call adds a new transaction, unless imported_id is set, in which case a repeat call with the same imported_id is skipped and returns the existing transaction_id with duplicate=true. Set imported_id when a retry must not create a second transaction. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | yes |  | Account ID. Account ID from List Accounts. |
| `date` | string | yes |  | Date. YYYY-MM-DD. |
| `amount` | number | yes |  | Amount. Decimal amount in currency units; negative = expense, e.g. -12.50. |
| `payee_name` | string | no |  | Payee Name. Who was paid or who paid. |
| `category_id` | string | no |  | Category ID. Category ID from List Categories. |
| `notes` | string | no |  | Notes. |
| `imported_id` | string | no |  | Imported ID. Optional unique key; a repeat with the same key is skipped instead of added twice. |
| `cleared` | boolean | no |  | Cleared. Mark as cleared. |

Output fields:

- `transaction_id`: Transaction ID
- `created`: Created (boolean)
- `duplicate`: Duplicate (matched Imported ID) (boolean)
- `added`: Added Transaction IDs
- `updated`: Updated Transaction IDs
- `errors`: Errors
- `errors[].message`: Message

### `list_accounts`

**List Accounts.** Lists the budget's accounts with id, name, offbudget, closed and current balance (balance = integer cents, balance_decimal = currency units). Use it to find the account ID other tools need. Closed accounts are left out unless include_closed is true. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `include_closed` | boolean | no | `false` | Include Closed Accounts. Also list closed accounts. |

Output fields:

- `accounts`: Accounts
- `accounts[].id`: Account ID
- `accounts[].name`: Name
- `accounts[].offbudget`: Off Budget (boolean)
- `accounts[].closed`: Closed (boolean)
- `accounts[].balance`: Balance (cents) (number)
- `accounts[].balance_decimal`: Balance (number)
- `count`: Count (number)

### `list_categories`

**List Categories.** Lists every category group (id, name, is_income, hidden) with its categories (id, name, hidden). Use it to find the category ID for Add Transaction, Update Transaction, Find Transactions or Set Budget Amount. Takes no input; read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `groups`: Category Groups
- `groups[].id`: Group ID
- `groups[].name`: Name
- `groups[].is_income`: Is Income (boolean)
- `groups[].hidden`: Hidden (boolean)
- `groups[].categories`: Categories
- `groups[].categories[].id`: Category ID
- `groups[].categories[].name`: Name
- `groups[].categories[].hidden`: Hidden (boolean)

### `find_payees`

**Find Payees.** Finds payees by case-insensitive name substring; empty search returns all payees. Each payee has id, name, category (default category ID or null) and transfer_acct (set when the payee is a transfer to that account). Use it to get a payee ID for Find Transactions or Update Transaction. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Name Contains. Part of the payee name, e.g. "kroger". Leave empty to list all payees. |

Output fields:

- `payees`: Payees
- `payees[].id`: Payee ID
- `payees[].name`: Name
- `payees[].category`: Default Category ID
- `payees[].transfer_acct`: Transfer Account ID
- `count`: Count (number)

### `find_transactions`

**Find Transactions.** Finds transactions between start_date and end_date (YYYY-MM-DD, inclusive; end defaults to no limit), newest first. Optional filters: account_id, payee_id, category_id, min/max amount (decimal currency units, negative = expense) and search text matched against notes, payee name and imported payee. Split transactions come back once with their splits under subtransactions; filters match the parent row. Returns up to limit (default 100, max 500) with truncated=true when more matched. Each transaction has amount (integer cents) and amount_decimal. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `start_date` | string | yes |  | Start Date. YYYY-MM-DD (inclusive) |
| `end_date` | string | no |  | End Date. YYYY-MM-DD (inclusive). Leave empty for no end. |
| `account_id` | string | no |  | Account ID. Only this account. Leave empty for all accounts. |
| `payee_id` | string | no |  | Payee ID. Only this payee (ID from Find Payees) |
| `category_id` | string | no |  | Category ID. Only this category. |
| `min_amount` | number | no |  | Minimum Amount. e.g. -100 (currency units; expenses are negative) |
| `max_amount` | number | no |  | Maximum Amount. e.g. 0 to get only expenses. |
| `search` | string | no |  | Search Text. Matched against notes, payee name and imported payee. |
| `limit` | number | no | `100` | Limit. Max transactions to return (1-500, default 100) |

Output fields:

- `transactions`: Transactions
- `transactions[].id`: Transaction ID
- `transactions[].date`: Date (date)
- `transactions[].amount`: Amount (cents) (number)
- `transactions[].amount_decimal`: Amount (number)
- `transactions[].account`: Account ID
- `transactions[].account_name`: Account
- `transactions[].payee`: Payee ID
- `transactions[].payee_name`: Payee
- `transactions[].imported_payee`: Imported Payee
- `transactions[].category`: Category ID
- `transactions[].category_name`: Category
- `transactions[].notes`: Notes
- `transactions[].imported_id`: Imported ID
- `transactions[].transfer_id`: Transfer Transaction ID
- `transactions[].cleared`: Cleared (boolean)
- `transactions[].reconciled`: Reconciled (boolean)
- `transactions[].is_parent`: Is Split (boolean)
- `transactions[].starting_balance_flag`: Starting Balance (boolean)
- `transactions[].subtransactions`: Splits
- `transactions[].subtransactions[].id`: Split ID
- `transactions[].subtransactions[].amount`: Amount (cents) (number)
- `transactions[].subtransactions[].amount_decimal`: Amount (number)
- `transactions[].subtransactions[].category`: Category ID
- `transactions[].subtransactions[].category_name`: Category
- `transactions[].subtransactions[].payee`: Payee ID
- `transactions[].subtransactions[].payee_name`: Payee
- `transactions[].subtransactions[].notes`: Notes
- `count`: Count (number)
- `truncated`: More Results Exist (boolean)

### `update_transaction`

**Update Transaction.** Updates one transaction by ID (from Find Transactions). Only the fields you pass change: date (YYYY-MM-DD), amount (decimal, negative = expense), payee_id (from Find Payees), category_id (from List Categories), notes, cleared ("true"/"false"). Set clear_notes=true to blank the notes. Fails when the transaction does not exist or nothing to change was given. Returns the updated transaction. Idempotent: repeating it with the same values changes nothing further. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transaction_id` | string | yes |  | Transaction ID. |
| `date` | string | no |  | Date. New date, YYYY-MM-DD. |
| `amount` | number | no |  | Amount. New amount, e.g. -12.50 (negative = expense) |
| `payee_id` | string | no |  | Payee ID. New payee ID (from Find Payees) |
| `category_id` | string | no |  | Category ID. New category ID. |
| `notes` | string | no |  | Notes. New notes. |
| `clear_notes` | boolean | no |  | Clear Notes. Remove the notes. |
| `cleared` | string | no |  | Cleared. Leave empty to keep the current value. One of `"true"`, `"false"`. |

Output fields:

- `id`: Transaction ID
- `updated`: Updated (boolean)
- `transaction`: Transaction
- `transaction.id`: Transaction ID
- `transaction.date`: Date (date)
- `transaction.amount`: Amount (cents) (number)
- `transaction.amount_decimal`: Amount (number)
- `transaction.account`: Account ID
- `transaction.account_name`: Account
- `transaction.payee`: Payee ID
- `transaction.payee_name`: Payee
- `transaction.imported_payee`: Imported Payee
- `transaction.category`: Category ID
- `transaction.category_name`: Category
- `transaction.notes`: Notes
- `transaction.imported_id`: Imported ID
- `transaction.transfer_id`: Transfer Transaction ID
- `transaction.cleared`: Cleared (boolean)
- `transaction.reconciled`: Reconciled (boolean)
- `transaction.is_parent`: Is Split (boolean)
- `transaction.starting_balance_flag`: Starting Balance (boolean)
- `transaction.subtransactions`: Splits
- `transaction.subtransactions[].id`: Split ID
- `transaction.subtransactions[].amount`: Amount (cents) (number)
- `transaction.subtransactions[].amount_decimal`: Amount (number)
- `transaction.subtransactions[].category`: Category ID
- `transaction.subtransactions[].category_name`: Category
- `transaction.subtransactions[].payee`: Payee ID
- `transaction.subtransactions[].payee_name`: Payee
- `transaction.subtransactions[].notes`: Notes

### `delete_transaction`

**Delete Transaction.** Permanently deletes one transaction by ID (from Find Transactions), including its splits. Fails when no transaction has that ID, so a repeated call after success fails instead of silently passing. Not reversible. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transaction_id` | string | yes |  | Transaction ID. |

Output fields:

- `id`: Transaction ID
- `deleted`: Deleted (boolean)

### `set_budget_amount`

**Set Budget Amount.** Sets (replaces, does not add to) the budgeted amount of one category for one month. month is YYYY-MM and must be a month the budget has; category_id from List Categories; amount in decimal currency units (e.g. 250 or 99.90). Returns the new budgeted amount and the category balance in cents. Idempotent: the same call twice leaves the same value. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `month` | string | yes |  | Month. YYYY-MM, e.g. 2026-10. |
| `category_id` | string | yes |  | Category ID. |
| `amount` | number | yes |  | Amount. Budgeted amount in currency units, e.g. 250. |

Output fields:

- `month`: Month
- `category_id`: Category ID
- `category_name`: Category
- `amount`: Budgeted (cents) (number)
- `amount_decimal`: Budgeted (number)
- `balance`: Category Balance (cents) (number)

### `run_bank_sync`

**Run Bank Sync.** Runs bank sync (GoCardless, SimpleFIN or Pluggy, as set up in Actual) for one account_id or, when empty, for every open linked account. New bank transactions are imported into the budget. Fails when the account (or every account) is not linked to a bank. Safe to repeat: Actual matches already-imported bank transactions. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | no |  | Account ID. Linked account to sync. Leave empty to sync all linked accounts. |

Output fields:

- `success`: Success (boolean)
- `synced_accounts`: Synced Accounts
- `synced_accounts[].id`: Account ID
- `synced_accounts[].name`: Name
- `synced_accounts[].sync_source`: Sync Source
