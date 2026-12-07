# Invoice Ninja

Free open-source invoicing tool

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-invoiceninja'
```

Categories: ACCOUNTING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To connect Invoice Ninja (v5):
>
> 1. Log in to Invoice Ninja (https://invoicing.co or your self-hosted server).
> 2. Open **Settings > Account Management > API Tokens** and create a token.
> 3. Paste the token below. Base URL is https://invoicing.co for the hosted service, or the address of your own server (for example https://invoices.example.com).

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes |  | Base URL. https://invoicing.co for the hosted service, or your self-hosted address such as https://invoices.example.com. |
| `access_token` | string | yes |  | API Token. Settings > Account Management > API Tokens in Invoice Ninja. |

## Actions

### `create_task`

**Create Task.** Creates a billable task in Invoice Ninja. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `number` | string | yes |  | Task or Ticket Number. A task or ticket number not used before in Invoice Ninja. |
| `client_id` | string | no |  | Client. The Invoice Ninja client. A value the product loads from the provider, such as an id; write the value itself. |
| `project_id` | string | no |  | Project. The Invoice Ninja project (optional). A value the product loads from the provider, such as an id; write the value itself. |
| `description` | string | yes |  | Description. What the task is about. |
| `rate` | number | no |  | Custom Hourly Rate. Leave empty to use the default rate. |

Output fields:

- `data`: Data
- `data.id`: Task ID
- `data.number`: Number
- `data.description`: Description
- `data.client_id`: Client ID
- `data.project_id`: Project ID
- `data.invoice_id`: Invoice ID
- `data.status_id`: Task Status ID
- `data.rate`: Hourly Rate (number)
- `data.duration`: Stored Duration (seconds) (number)
- `data.is_running`: Timer Running (boolean)
- `data.time_log`: Time Log
- `data.created_at`: Created At (Unix seconds) (number)
- `data.updated_at`: Updated At (Unix seconds) (number)
- `data.archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `data.is_deleted`: Is Deleted (boolean)

### `exists_task`

**Check Task Existence.** Returns 1 if a task with this number exists, 0 if not. Needs authentication.

Kind: read.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `number` | string | yes |  | Task or Ticket Number. The task or ticket number to check. |

### `getclient_task`

**Get Client Details from e-mail.** Gets the client whose contact has this e-mail. Returns false when there is none. Needs authentication.

Kind: read.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Client e-mail address. The e-mail address of one of the client's contacts. |

Output fields:

- `[].client_id`: Client ID
- `[].client_name`: Name
- `[].client_display_name`: Display Name
- `[].client_web`: Website
- `[].client_phone`: Phone
- `[].client_vat`: VAT Number
- `[].client_address1`: Address Line 1
- `[].client_address2`: Address Line 2
- `[].client_city`: City
- `[].client_state`: State
- `[].client_postcode`: Postal Code
- `[].client_balance`: Balance (number)
- `[].client_paid_to_date`: Paid To Date (number)
- `[].client_payment_balance`: Payment Balance (number)
- `[].client_credit_balance`: Credit Balance (number)
- `[].client_public_notes`: Public Notes
- `[].client_private_notes`: Private Notes
- `[].client_no_contacts`: Number Of Contacts (number)
- `[].client_contacts`: Contacts
- `[].client_contacts[].first_name`: First Name
- `[].client_contacts[].last_name`: Last Name
- `[].client_contacts[].email`: Email (email)
- `[].client_contacts[].phone`: Phone

### `getinvoices_task`

**Get Invoices.** Gets invoices by payment status, optionally for one client. Returns false when none match. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceStatus` | string | yes |  | Invoice Status. Select the invoice status for filtering. One of `"unpaid"`, `"paid"`, `"overdue"`, `"all"`. |
| `clientID` | string | no |  | Client. The Invoice Ninja client. A value the product loads from the provider, such as an id; write the value itself. |
| `numberOfResults` | number | no |  | Max Results. Maximum number of invoices to return (1-9999). Default 9999. |

Output fields:

- `[].invoice`: Invoice
- `[].invoice.clientid`: Client ID
- `[].invoice.invoiceno`: Invoice Number
- `[].invoice.ponumber`: PO Number
- `[].invoice.invdate`: Date (date)
- `[].invoice.duedate`: Due Date (date)
- `[].invoice.punote`: Public Notes
- `[].invoice.prnote`: Private Notes
- `[].invoice.reminder1`: Reminder 1 Sent
- `[].invoice.reminder2`: Reminder 2 Sent
- `[].invoice.reminder3`: Reminder 3 Sent
- `[].invoice.lastreminder`: Last Reminder Sent
- `[].invoice.firstsku`: First Line Product Key
- `[].invoice.firstitem`: First Line Description
- `[].invoice.amount`: Amount (number)
- `[].invoice.balance`: Balance (number)
- `[].invoice.paid`: Paid To Date (number)

### `getreport_task`

**Get Report.** Runs an Invoice Ninja report and returns its columns and rows. Needs authentication.

Kind: search.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reportType` | string | yes |  | Report Type. One of `"clients"`, `"contacts"`, `"invoices"`, `"invoice_items"`, `"quotes"`, `"quote_items"`, `"credits"`, `"payments"`, `"recurring_invoices"`, `"expenses"`, `"tasks"`, `"products"`, `"vendors"`. |
| `dateRange` | string | no |  | Date Range. Default: all time. One of `"all"`, `"last7"`, `"last30"`, `"this_month"`, `"last_month"`, `"this_quarter"`, `"last_quarter"`, `"this_year"`, `"last_year"`, `"custom"`. |
| `startDate` | string | no |  | Start Date. YYYY-MM-DD, for a custom range. |
| `endDate` | string | no |  | End Date. YYYY-MM-DD, for a custom range. |
| `clientID` | string | no |  | Client. The Invoice Ninja client. A value the product loads from the provider, such as an id; write the value itself. |
| `numberOfResults` | number | no |  | Max Rows. Return at most this many rows. Empty = all. |

Output fields:

- `reportType`: Report Type
- `columns`: Columns
- `columns[].identifier`: Column Key
- `columns[].display_value`: Column Name
- `rows`: Rows
- `rowCount`: Row Count (number)

### `create_invoice`

**Create Invoice.** Creates an invoice from existing products (price and tax are taken from each product). Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client. The Invoice Ninja client. A value the product loads from the provider, such as an id; write the value itself. |
| `purchase_order_no` | string | no |  | Purchase Order Number. Descriptive text or number (optional). |
| `discount` | number | yes | `0` | Invoice Discount. Discount for the whole invoice. 0 = none. |
| `discount_type` | string | yes | `true` | Type of discount. Amount or percentage. Applies to line items and invoice. One of `true`, `false`. |
| `public_notes` | string | no |  | Public notes. Visible in the client portal (optional). |
| `private_notes` | string | no |  | Private notes. Not visible to the client (optional). |
| `order_items_json` | string | yes |  | Order Items JSON. Each item references an existing product key; price, description and tax come from the product. e.g. [{ "quantity":1,"product_key":"product key", "discount": "0" }]. |
| `send_email` | boolean | yes | `false` | E-mail the invoice to the client. Send the invoice by Invoice Ninja e-mail when it is created. |
| `mark_sent` | boolean | yes | `false` | Mark the invoice as sent. Makes the invoice active; otherwise it stays a draft. |
| `due_date` | ISO date-time string | no |  | Invoice due date. The date part is used, e.g. 2024-01-20. |

Output fields:

- `data`: Data
- `data.id`: Invoice ID
- `data.number`: Number
- `data.client_id`: Client ID
- `data.status_id`: Status ID
- `data.date`: Date (date)
- `data.due_date`: Due Date (date)
- `data.po_number`: PO Number
- `data.amount`: Amount (number)
- `data.balance`: Balance (number)
- `data.paid_to_date`: Paid To Date (number)
- `data.discount`: Discount (number)
- `data.is_amount_discount`: Discount Is Amount (boolean)
- `data.total_taxes`: Total Taxes (number)
- `data.public_notes`: Public Notes
- `data.private_notes`: Private Notes
- `data.terms`: Terms
- `data.project_id`: Project ID
- `data.line_items`: Line Items
- `data.line_items[].product_key`: Product Key
- `data.line_items[].notes`: Description
- `data.line_items[].cost`: Unit Cost (number)
- `data.line_items[].quantity`: Quantity (number)
- `data.line_items[].discount`: Discount (number)
- `data.line_items[].tax_name1`: Tax Name
- `data.line_items[].tax_rate1`: Tax Rate (number)
- `data.line_items[].line_total`: Line Total (number)
- `data.invitations`: Invitations
- `data.invitations[].id`: Invitation ID
- `data.invitations[].client_contact_id`: Contact ID
- `data.invitations[].link`: Client Portal Link (url)
- `data.invitations[].sent_date`: Sent Date
- `data.invitations[].viewed_date`: Viewed Date
- `data.created_at`: Created At (Unix seconds) (number)
- `data.updated_at`: Updated At (Unix seconds) (number)
- `data.archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `data.is_deleted`: Is Deleted (boolean)

### `create_client`

**Create Client.** Creates an Invoice Ninja client with one primary contact. Requires business name, contact email, address line 1 and city; contact names, phone, VAT number, notes, address line 2, state and postcode are optional. Returns {data: client} with the new client id at data.id. Not idempotent: each call creates a new client even if one with the same email exists, so use Find Clients first. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_first_name` | string | no |  | Contact First Name. First name of the client contact (optional). |
| `client_last_name` | string | no |  | Contact Last Name. Last name of the client contact (optional). |
| `client_phone` | string | no |  | Contact Phone. Phone number of the client contact (optional). |
| `client_email` | string | yes |  | Contact Email. E-mail of the client contact. |
| `client_send_email` | boolean | yes | `false` | Send invoices to the client. Should Invoice Ninja e-mail invoices to this contact? |
| `client_business_name` | string | yes |  | Business Name. Name of the business or person. |
| `client_tax_no` | string | no |  | VAT / Tax Number. Leave blank if not a business (optional). |
| `client_private_notes` | string | no |  | Private Notes. Notes not visible to the client (optional). |
| `client_address1` | string | yes |  | Address Line 1. Usually street name and number. |
| `client_address2` | string | no |  | Address Line 2. Additional address details (optional). |
| `client_city` | string | yes |  | City / Town. |
| `client_state` | string | no |  | State / County. Optional. |
| `client_postcode` | string | no |  | Postcode. Optional. |

Output fields:

- `data`: Data
- `data.id`: Client ID
- `data.number`: Client Number
- `data.name`: Name
- `data.display_name`: Display Name
- `data.website`: Website
- `data.phone`: Phone
- `data.vat_number`: VAT Number
- `data.id_number`: ID Number
- `data.address1`: Address Line 1
- `data.address2`: Address Line 2
- `data.city`: City
- `data.state`: State
- `data.postal_code`: Postal Code
- `data.country_id`: Country ID
- `data.balance`: Balance (number)
- `data.paid_to_date`: Paid To Date (number)
- `data.credit_balance`: Credit Balance (number)
- `data.public_notes`: Public Notes
- `data.private_notes`: Private Notes
- `data.settings`: Settings
- `data.settings.currency_id`: Currency ID
- `data.contacts`: Contacts
- `data.contacts[].id`: Contact ID
- `data.contacts[].first_name`: First Name
- `data.contacts[].last_name`: Last Name
- `data.contacts[].email`: Email (email)
- `data.contacts[].phone`: Phone
- `data.contacts[].is_primary`: Is Primary (boolean)
- `data.contacts[].send_email`: Receives Emails (boolean)
- `data.created_at`: Created At (Unix seconds) (number)
- `data.updated_at`: Updated At (Unix seconds) (number)
- `data.archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `data.is_deleted`: Is Deleted (boolean)

### `create_recurring_invoice`

**Create Recurring Invoice.** Creates a recurring invoice from existing products on a billing schedule. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client. The Invoice Ninja client. A value the product loads from the provider, such as an id; write the value itself. |
| `purchase_order_no` | string | no |  | Purchase Order Number. Descriptive text or number (optional). |
| `discount` | number | yes | `0` | Invoice Discount. Discount for the whole invoice. 0 = none. |
| `discount_type` | string | yes | `true` | Type of discount. Amount or percentage. Applies to line items and invoice. One of `true`, `false`. |
| `public_notes` | string | no |  | Public notes. Visible in the client portal (optional). |
| `private_notes` | string | no |  | Private notes. Not visible to the client (optional). |
| `order_items_json` | string | yes |  | Order Items JSON. Each item references an existing product key; price, description and tax come from the product. e.g. [{ "quantity":1,"product_key":"product key", "discount": "0" }]. |
| `frequency` | string | yes | `5` | Frequency of billing. How often an invoice is generated. One of `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`. |
| `nocycles` | number | no |  | Number of billing cycles. How many invoices to generate. Empty = endless. |
| `auto_frequency` | number | no |  | Override Frequency ID. When set, this wins over Frequency: 1-12 (Daily 1, Weekly 2, ...). |
| `due_date` | ISO date-time string | yes |  | Next send date. Date the first invoice is generated, e.g. 2024-01-20. |
| `last_date` | ISO date-time string | no |  | Last sent date. Optional, e.g. 2024-01-20. |

Output fields:

- `data`: Data
- `data.id`: Recurring Invoice ID
- `data.number`: Number
- `data.client_id`: Client ID
- `data.status_id`: Status ID
- `data.date`: Date (date)
- `data.due_date`: Due Date (date)
- `data.po_number`: PO Number
- `data.amount`: Amount (number)
- `data.balance`: Balance (number)
- `data.discount`: Discount (number)
- `data.is_amount_discount`: Discount Is Amount (boolean)
- `data.total_taxes`: Total Taxes (number)
- `data.public_notes`: Public Notes
- `data.private_notes`: Private Notes
- `data.terms`: Terms
- `data.project_id`: Project ID
- `data.line_items`: Line Items
- `data.line_items[].product_key`: Product Key
- `data.line_items[].notes`: Description
- `data.line_items[].cost`: Unit Cost (number)
- `data.line_items[].quantity`: Quantity (number)
- `data.line_items[].discount`: Discount (number)
- `data.line_items[].tax_name1`: Tax Name
- `data.line_items[].tax_rate1`: Tax Rate (number)
- `data.line_items[].line_total`: Line Total (number)
- `data.invitations`: Invitations
- `data.invitations[].id`: Invitation ID
- `data.invitations[].client_contact_id`: Contact ID
- `data.invitations[].link`: Client Portal Link (url)
- `data.invitations[].sent_date`: Sent Date
- `data.invitations[].viewed_date`: Viewed Date
- `data.created_at`: Created At (Unix seconds) (number)
- `data.updated_at`: Updated At (Unix seconds) (number)
- `data.archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `data.is_deleted`: Is Deleted (boolean)
- `data.frequency_id`: Frequency ID
- `data.remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `data.next_send_date`: Next Send Date (date)
- `data.last_sent_date`: Last Sent Date (date)
- `data.auto_bill`: Auto Bill

### `action_recurring_invoice`

**Perform Action on Recurring Invoice.** Start, stop, send now, restore, archive or delete a recurring invoice. Needs authentication.

Kind: destructive.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recurring_id` | string | yes |  | Recurring Invoice ID. The ID of the recurring invoice in Invoice Ninja. |
| `actionRecurring` | string | yes | `"start"` | Action to perform. Choose one. One of `"start"`, `"stop"`, `"send_now"`, `"restore"`, `"archive"`, `"delete"`. |

Output fields:

- `data`: Data
- `data[].id`: Recurring Invoice ID
- `data[].number`: Number
- `data[].client_id`: Client ID
- `data[].status_id`: Status ID
- `data[].date`: Date (date)
- `data[].due_date`: Due Date (date)
- `data[].po_number`: PO Number
- `data[].amount`: Amount (number)
- `data[].balance`: Balance (number)
- `data[].discount`: Discount (number)
- `data[].is_amount_discount`: Discount Is Amount (boolean)
- `data[].total_taxes`: Total Taxes (number)
- `data[].public_notes`: Public Notes
- `data[].private_notes`: Private Notes
- `data[].terms`: Terms
- `data[].project_id`: Project ID
- `data[].line_items`: Line Items
- `data[].line_items[].product_key`: Product Key
- `data[].line_items[].notes`: Description
- `data[].line_items[].cost`: Unit Cost (number)
- `data[].line_items[].quantity`: Quantity (number)
- `data[].line_items[].discount`: Discount (number)
- `data[].line_items[].tax_name1`: Tax Name
- `data[].line_items[].tax_rate1`: Tax Rate (number)
- `data[].line_items[].line_total`: Line Total (number)
- `data[].invitations`: Invitations
- `data[].invitations[].id`: Invitation ID
- `data[].invitations[].client_contact_id`: Contact ID
- `data[].invitations[].link`: Client Portal Link (url)
- `data[].invitations[].sent_date`: Sent Date
- `data[].invitations[].viewed_date`: Viewed Date
- `data[].created_at`: Created At (Unix seconds) (number)
- `data[].updated_at`: Updated At (Unix seconds) (number)
- `data[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `data[].is_deleted`: Is Deleted (boolean)
- `data[].frequency_id`: Frequency ID
- `data[].remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `data[].next_send_date`: Next Send Date (date)
- `data[].last_sent_date`: Last Sent Date (date)
- `data[].auto_bill`: Auto Bill

### `get_client`

**Get Client.** Returns one Invoice Ninja client by its ID, with address, balances and contacts. Use Find Clients first if you only know a name or email. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Client ID. The Invoice Ninja ID of the client (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Client ID
- `number`: Client Number
- `name`: Name
- `display_name`: Display Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `id_number`: ID Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `credit_balance`: Credit Balance (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `settings`: Settings
- `settings.currency_id`: Currency ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].is_primary`: Is Primary (boolean)
- `contacts[].send_email`: Receives Emails (boolean)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `find_clients`

**Find Clients.** Searches Invoice Ninja clients. search matches name, number, contact names and emails; email matches a contact email exactly. Returns {items, page, perPage, total, hasMore}; request the next page while hasMore is true. Active clients only unless status says otherwise. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. Free-text filter. |
| `email` | string | no |  | Contact Email. Exact contact email. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Clients
- `items[].id`: Client ID
- `items[].number`: Client Number
- `items[].name`: Name
- `items[].display_name`: Display Name
- `items[].website`: Website
- `items[].phone`: Phone
- `items[].vat_number`: VAT Number
- `items[].id_number`: ID Number
- `items[].address1`: Address Line 1
- `items[].address2`: Address Line 2
- `items[].city`: City
- `items[].state`: State
- `items[].postal_code`: Postal Code
- `items[].country_id`: Country ID
- `items[].balance`: Balance (number)
- `items[].paid_to_date`: Paid To Date (number)
- `items[].credit_balance`: Credit Balance (number)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].settings`: Settings
- `items[].settings.currency_id`: Currency ID
- `items[].contacts`: Contacts
- `items[].contacts[].id`: Contact ID
- `items[].contacts[].first_name`: First Name
- `items[].contacts[].last_name`: Last Name
- `items[].contacts[].email`: Email (email)
- `items[].contacts[].phone`: Phone
- `items[].contacts[].is_primary`: Is Primary (boolean)
- `items[].contacts[].send_email`: Receives Emails (boolean)
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `update_client`

**Update Client.** Updates an Invoice Ninja client by ID. Only fields you pass are changed; list field names in clear_fields to blank them. Contacts are not changed here. Returns the updated client. Idempotent: repeating the same update gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `name` | string | no |  | Name. |
| `website` | string | no |  | Website. |
| `phone` | string | no |  | Phone. |
| `vat_number` | string | no |  | VAT Number. |
| `id_number` | string | no |  | ID Number. |
| `address1` | string | no |  | Address Line 1. |
| `address2` | string | no |  | Address Line 2. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `postal_code` | string | no |  | Postal Code. |
| `public_notes` | string | no |  | Public Notes. |
| `private_notes` | string | no |  | Private Notes. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out. Fields you leave empty above are not changed. One of `"website"`, `"phone"`, `"vat_number"`, `"id_number"`, `"address1"`, `"address2"`, `"city"`, `"state"`, `"postal_code"`, `"public_notes"`, `"private_notes"`. |

Output fields:

- `id`: Client ID
- `number`: Client Number
- `name`: Name
- `display_name`: Display Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `id_number`: ID Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `credit_balance`: Credit Balance (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `settings`: Settings
- `settings.currency_id`: Currency ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].is_primary`: Is Primary (boolean)
- `contacts[].send_email`: Receives Emails (boolean)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `archive_client`

**Archive Client.** Archives an Invoice Ninja client by ID; it disappears from active lists and can be brought back with Restore Client. Returns the client. Idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Client ID. The Invoice Ninja ID of the client. |

Output fields:

- `id`: Client ID
- `number`: Client Number
- `name`: Name
- `display_name`: Display Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `id_number`: ID Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `credit_balance`: Credit Balance (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `settings`: Settings
- `settings.currency_id`: Currency ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].is_primary`: Is Primary (boolean)
- `contacts[].send_email`: Receives Emails (boolean)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `restore_client`

**Restore Client.** Restores an archived or deleted Invoice Ninja client by ID back to active. Returns the client. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Client ID. The Invoice Ninja ID of the client. |

Output fields:

- `id`: Client ID
- `number`: Client Number
- `name`: Name
- `display_name`: Display Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `id_number`: ID Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `credit_balance`: Credit Balance (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `settings`: Settings
- `settings.currency_id`: Currency ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].is_primary`: Is Primary (boolean)
- `contacts[].send_email`: Receives Emails (boolean)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `delete_client`

**Delete Client.** Deletes an Invoice Ninja client by ID (soft delete: is_deleted becomes true; its existing invoices are not deleted). Can be undone with Restore Client. Returns the client. Ask the user before calling. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Client ID. The Invoice Ninja ID of the client. |

Output fields:

- `id`: Client ID
- `number`: Client Number
- `name`: Name
- `display_name`: Display Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `id_number`: ID Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `credit_balance`: Credit Balance (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `settings`: Settings
- `settings.currency_id`: Currency ID
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].is_primary`: Is Primary (boolean)
- `contacts[].send_email`: Receives Emails (boolean)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_invoice`

**Get Invoice.** Returns one Invoice Ninja invoice by its ID: status, amounts, balance, line items and client portal links. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_invoices`

**List Invoices.** Lists Invoice Ninja invoices, optionally for one client, by payment state (paid, unpaid, overdue) and free-text search (number, PO, notes). Returns {items, page, perPage, total, hasMore}; ask for the next page while hasMore is true. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `payment_state` | string | no |  | Payment State. One of `"all"`, `"draft"`, `"paid"`, `"unpaid"`, `"overdue"`. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Invoices
- `items[].id`: Invoice ID
- `items[].number`: Number
- `items[].client_id`: Client ID
- `items[].status_id`: Status ID
- `items[].date`: Date (date)
- `items[].due_date`: Due Date (date)
- `items[].po_number`: PO Number
- `items[].amount`: Amount (number)
- `items[].balance`: Balance (number)
- `items[].paid_to_date`: Paid To Date (number)
- `items[].discount`: Discount (number)
- `items[].is_amount_discount`: Discount Is Amount (boolean)
- `items[].total_taxes`: Total Taxes (number)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].terms`: Terms
- `items[].project_id`: Project ID
- `items[].line_items`: Line Items
- `items[].line_items[].product_key`: Product Key
- `items[].line_items[].notes`: Description
- `items[].line_items[].cost`: Unit Cost (number)
- `items[].line_items[].quantity`: Quantity (number)
- `items[].line_items[].discount`: Discount (number)
- `items[].line_items[].tax_name1`: Tax Name
- `items[].line_items[].tax_rate1`: Tax Rate (number)
- `items[].line_items[].line_total`: Line Total (number)
- `items[].invitations`: Invitations
- `items[].invitations[].id`: Invitation ID
- `items[].invitations[].client_contact_id`: Contact ID
- `items[].invitations[].link`: Client Portal Link (url)
- `items[].invitations[].sent_date`: Sent Date
- `items[].invitations[].viewed_date`: Viewed Date
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_invoice_ai`

**Create Invoice (from line items).** Creates a draft Invoice Ninja invoice for client_id with the given line_items (each: product_key and/or notes, cost, quantity, optional discount and tax). Dates are YYYY-MM-DD; date defaults to today. Does not send it: use Email Invoice or Mark Invoice Sent afterwards. Not idempotent: every call creates a new invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `line_items` | array | yes |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `update_invoice`

**Update Invoice.** Updates an Invoice Ninja invoice by ID. Only fields you pass change; clear_fields blanks the listed ones. line_items, when given, REPLACES all existing lines. Returns the updated invoice. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. |
| `line_items` | array | no |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out. Fields you leave empty above are not changed. One of `"po_number"`, `"public_notes"`, `"private_notes"`, `"terms"`, `"due_date"`. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `email_invoice`

**Email Invoice.** Emails an Invoice Ninja invoice to the client contacts that receive email, using the company template, and marks a draft as sent. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `mark_invoice_sent`

**Mark Invoice Sent.** Marks an Invoice Ninja draft invoice as sent (status 2) without sending email, which makes its balance due. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `mark_invoice_paid`

**Mark Invoice Paid.** Marks an Invoice Ninja invoice as paid by creating a manual payment for its whole remaining balance (status 4). Use Create Payment for partial amounts. Calling it on an invoice that is already paid fails with "cannot be marked as paid" and creates nothing. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `archive_invoice`

**Archive Invoice.** Archives an Invoice Ninja invoice by ID; restore it with Restore Invoice. Idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `restore_invoice`

**Restore Invoice.** Restores an archived or deleted Invoice Ninja invoice by ID back to active. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `delete_invoice`

**Delete Invoice.** Deletes an Invoice Ninja invoice by ID (soft delete, is_deleted true). Restore Invoice brings it back. Ask the user before calling. Deleting an already deleted invoice fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Invoice ID. The Invoice Ninja ID of the invoice. |

Output fields:

- `id`: Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_quote`

**Get Quote.** Returns one Invoice Ninja quote by its ID: status, amount, line items, portal links and, once converted, invoice_id. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Quote ID. The Invoice Ninja ID of the quote (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `list_quotes`

**List Quotes.** Lists Invoice Ninja quotes, optionally for one client, by quote state and free-text search. Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `quote_state` | string | no |  | Quote State. One of `"all"`, `"draft"`, `"sent"`, `"approved"`, `"converted"`, `"expired"`. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Quotes
- `items[].id`: Quote ID
- `items[].number`: Number
- `items[].client_id`: Client ID
- `items[].status_id`: Status ID
- `items[].date`: Date (date)
- `items[].due_date`: Due Date (date)
- `items[].po_number`: PO Number
- `items[].amount`: Amount (number)
- `items[].balance`: Balance (number)
- `items[].paid_to_date`: Paid To Date (number)
- `items[].discount`: Discount (number)
- `items[].is_amount_discount`: Discount Is Amount (boolean)
- `items[].total_taxes`: Total Taxes (number)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].terms`: Terms
- `items[].project_id`: Project ID
- `items[].line_items`: Line Items
- `items[].line_items[].product_key`: Product Key
- `items[].line_items[].notes`: Description
- `items[].line_items[].cost`: Unit Cost (number)
- `items[].line_items[].quantity`: Quantity (number)
- `items[].line_items[].discount`: Discount (number)
- `items[].line_items[].tax_name1`: Tax Name
- `items[].line_items[].tax_rate1`: Tax Rate (number)
- `items[].line_items[].line_total`: Line Total (number)
- `items[].invitations`: Invitations
- `items[].invitations[].id`: Invitation ID
- `items[].invitations[].client_contact_id`: Contact ID
- `items[].invitations[].link`: Client Portal Link (url)
- `items[].invitations[].sent_date`: Sent Date
- `items[].invitations[].viewed_date`: Viewed Date
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `items[].invoice_id`: Converted Invoice ID
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_quote`

**Create Quote.** Creates a draft Invoice Ninja quote for client_id from line_items (product_key and/or notes, cost, quantity). due_date is the valid-until date (YYYY-MM-DD). Send it with Email Quote. Not idempotent: each call creates a new quote. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `line_items` | array | yes |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `update_quote`

**Update Quote.** Updates an Invoice Ninja quote by ID. Only fields you pass change; clear_fields blanks the listed ones; line_items, when given, REPLACES all lines. Returns the updated quote. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. |
| `line_items` | array | no |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out. Fields you leave empty above are not changed. One of `"po_number"`, `"public_notes"`, `"private_notes"`, `"terms"`, `"due_date"`. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `email_quote`

**Email Quote.** Emails an Invoice Ninja quote to the client contacts that receive email and marks a draft as sent. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Quote ID. The Invoice Ninja ID of the quote. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `approve_quote`

**Approve Quote.** Approves an Invoice Ninja quote (status 3) on the client's behalf, including a draft quote. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Quote ID. The Invoice Ninja ID of the quote. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `convert_quote_to_invoice`

**Convert Quote to Invoice.** Converts an Invoice Ninja quote into a new draft invoice; the returned quote has status 4 and invoice_id set to the new invoice (fetch it with Get Invoice). Calling it again on a converted quote fails and creates nothing. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Quote ID. The Invoice Ninja ID of the quote. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `delete_quote`

**Delete Quote.** Deletes an Invoice Ninja quote by ID (soft delete, is_deleted true). Ask the user before calling. Deleting an already deleted quote fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Quote ID. The Invoice Ninja ID of the quote. |

Output fields:

- `id`: Quote ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `invoice_id`: Converted Invoice ID

### `get_recurring_invoice`

**Get Recurring Invoice.** Returns one Invoice Ninja recurring invoice by ID: status, frequency, next send date, remaining cycles and line items. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Recurring Invoice ID. The Invoice Ninja ID of the recurring invoice (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `list_recurring_invoices`

**List Recurring Invoices.** Lists Invoice Ninja recurring invoices, optionally for one client or by schedule state (active, paused, completed). Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `schedule_state` | string | no |  | Schedule State. One of `"all"`, `"active"`, `"paused"`, `"completed"`. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Recurring Invoices
- `items[].id`: Recurring Invoice ID
- `items[].number`: Number
- `items[].client_id`: Client ID
- `items[].status_id`: Status ID
- `items[].date`: Date (date)
- `items[].due_date`: Due Date (date)
- `items[].po_number`: PO Number
- `items[].amount`: Amount (number)
- `items[].balance`: Balance (number)
- `items[].discount`: Discount (number)
- `items[].is_amount_discount`: Discount Is Amount (boolean)
- `items[].total_taxes`: Total Taxes (number)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].terms`: Terms
- `items[].project_id`: Project ID
- `items[].line_items`: Line Items
- `items[].line_items[].product_key`: Product Key
- `items[].line_items[].notes`: Description
- `items[].line_items[].cost`: Unit Cost (number)
- `items[].line_items[].quantity`: Quantity (number)
- `items[].line_items[].discount`: Discount (number)
- `items[].line_items[].tax_name1`: Tax Name
- `items[].line_items[].tax_rate1`: Tax Rate (number)
- `items[].line_items[].line_total`: Line Total (number)
- `items[].invitations`: Invitations
- `items[].invitations[].id`: Invitation ID
- `items[].invitations[].client_contact_id`: Contact ID
- `items[].invitations[].link`: Client Portal Link (url)
- `items[].invitations[].sent_date`: Sent Date
- `items[].invitations[].viewed_date`: Viewed Date
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `items[].frequency_id`: Frequency ID
- `items[].remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `items[].next_send_date`: Next Send Date (date)
- `items[].last_sent_date`: Last Sent Date (date)
- `items[].auto_bill`: Auto Bill
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_recurring_invoice_ai`

**Create Recurring Invoice (from line items).** Creates a draft Invoice Ninja recurring invoice for client_id from line_items, billing every frequency_id (1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 quarterly, 8 four months, 9 six months, 10 annually, 11 two years, 12 three years) starting next_send_date (YYYY-MM-DD) for remaining_cycles (-1 or empty = endless). It stays a draft until Start Recurring Invoice. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `line_items` | array | yes |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `frequency_id` | number | yes |  | Frequency ID. 1-12, see the description. 5 = monthly. |
| `next_send_date` | string | yes |  | Next Send Date. YYYY-MM-DD, today or later. |
| `remaining_cycles` | number | no |  | Remaining Cycles. How many invoices to generate; -1 or empty = endless. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `start_recurring_invoice`

**Start Recurring Invoice.** Starts or resumes an Invoice Ninja recurring invoice so it generates invoices on its schedule (status 2 active). Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Recurring Invoice ID. The Invoice Ninja ID of the recurring invoice. |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `stop_recurring_invoice`

**Pause Recurring Invoice.** Pauses an Invoice Ninja recurring invoice (status 3 paused); no invoices are generated until Start Recurring Invoice. Idempotent. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Recurring Invoice ID. The Invoice Ninja ID of the recurring invoice. |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `send_recurring_invoice_now`

**Send Recurring Invoice Now.** Generates the next invoice from an Invoice Ninja recurring invoice immediately (and emails it if the schedule sends emails), then moves next_send_date forward. Not idempotent: each call creates another invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Recurring Invoice ID. The Invoice Ninja ID of the recurring invoice. |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `delete_recurring_invoice`

**Delete Recurring Invoice.** Deletes an Invoice Ninja recurring invoice by ID (soft delete) so it stops generating invoices; invoices it already created are kept. Ask the user before calling. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Recurring Invoice ID. The Invoice Ninja ID of the recurring invoice. |

Output fields:

- `id`: Recurring Invoice ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)
- `frequency_id`: Frequency ID
- `remaining_cycles`: Remaining Cycles (-1 = endless) (number)
- `next_send_date`: Next Send Date (date)
- `last_sent_date`: Last Sent Date (date)
- `auto_bill`: Auto Bill

### `get_payment`

**Get Payment.** Returns one Invoice Ninja payment by ID with amount, refunded amount and the invoices it is applied to. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Payment ID. The Invoice Ninja ID of the payment (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Payment ID
- `number`: Number
- `client_id`: Client ID
- `amount`: Amount (number)
- `applied`: Applied (number)
- `refunded`: Refunded (number)
- `date`: Date (date)
- `status_id`: Status ID
- `type_id`: Payment Type ID
- `transaction_reference`: Transaction Reference
- `private_notes`: Private Notes
- `currency_id`: Currency ID
- `paymentables`: Allocations
- `paymentables[].invoice_id`: Invoice ID
- `paymentables[].amount`: Amount (number)
- `paymentables[].refunded`: Refunded (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_payments`

**List Payments.** Lists Invoice Ninja payments, optionally for one client and by free-text search (number, reference). Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Payments
- `items[].id`: Payment ID
- `items[].number`: Number
- `items[].client_id`: Client ID
- `items[].amount`: Amount (number)
- `items[].applied`: Applied (number)
- `items[].refunded`: Refunded (number)
- `items[].date`: Date (date)
- `items[].status_id`: Status ID
- `items[].type_id`: Payment Type ID
- `items[].transaction_reference`: Transaction Reference
- `items[].private_notes`: Private Notes
- `items[].currency_id`: Currency ID
- `items[].paymentables`: Allocations
- `items[].paymentables[].invoice_id`: Invoice ID
- `items[].paymentables[].amount`: Amount (number)
- `items[].paymentables[].refunded`: Refunded (number)
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_payment`

**Create Payment.** Records a manual payment for client_id in Invoice Ninja. With invoice_id the whole amount is applied to that invoice (it must not exceed the invoice balance); without it the amount becomes unapplied client credit. date is YYYY-MM-DD (default today). Not idempotent: each call records another payment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `amount` | number | yes |  | Amount. |
| `invoice_id` | string | no |  | Invoice ID. Apply the payment to this invoice. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today. |
| `transaction_reference` | string | no |  | Transaction Reference. |
| `private_notes` | string | no |  | Private Notes. |

Output fields:

- `id`: Payment ID
- `number`: Number
- `client_id`: Client ID
- `amount`: Amount (number)
- `applied`: Applied (number)
- `refunded`: Refunded (number)
- `date`: Date (date)
- `status_id`: Status ID
- `type_id`: Payment Type ID
- `transaction_reference`: Transaction Reference
- `private_notes`: Private Notes
- `currency_id`: Currency ID
- `paymentables`: Allocations
- `paymentables[].invoice_id`: Invoice ID
- `paymentables[].amount`: Amount (number)
- `paymentables[].refunded`: Refunded (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `refund_payment`

**Refund Payment.** Records a refund on an Invoice Ninja payment: amount (default: everything not yet refunded) is taken back from the invoices the payment was applied to, oldest allocation first, and their balances reopen. If part of the payment is unapplied credit, refund the invoice part first; the call fails with the amounts to use, and a second call refunds the credit. It never refunds through a payment gateway and sends no email. Not idempotent: each call refunds again until nothing is left. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `payment_id` | string | yes |  | Payment ID. |
| `amount` | number | no |  | Amount. Default: the whole unrefunded amount. |

Output fields:

- `id`: Payment ID
- `number`: Number
- `client_id`: Client ID
- `amount`: Amount (number)
- `applied`: Applied (number)
- `refunded`: Refunded (number)
- `date`: Date (date)
- `status_id`: Status ID
- `type_id`: Payment Type ID
- `transaction_reference`: Transaction Reference
- `private_notes`: Private Notes
- `currency_id`: Currency ID
- `paymentables`: Allocations
- `paymentables[].invoice_id`: Invoice ID
- `paymentables[].amount`: Amount (number)
- `paymentables[].refunded`: Refunded (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `delete_payment`

**Delete Payment.** Deletes an Invoice Ninja payment by ID (soft delete); invoices it paid get their balance back. Use Refund Payment to record money returned instead. Ask the user before calling. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Payment ID. The Invoice Ninja ID of the payment. |

Output fields:

- `id`: Payment ID
- `number`: Number
- `client_id`: Client ID
- `amount`: Amount (number)
- `applied`: Applied (number)
- `refunded`: Refunded (number)
- `date`: Date (date)
- `status_id`: Status ID
- `type_id`: Payment Type ID
- `transaction_reference`: Transaction Reference
- `private_notes`: Private Notes
- `currency_id`: Currency ID
- `paymentables`: Allocations
- `paymentables[].invoice_id`: Invoice ID
- `paymentables[].amount`: Amount (number)
- `paymentables[].refunded`: Refunded (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_credit`

**Get Credit.** Returns one Invoice Ninja credit note by ID with amount, remaining balance and line items. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Credit ID. The Invoice Ninja ID of the credit (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Credit ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_credits`

**List Credits.** Lists Invoice Ninja credit notes, optionally for one client and by free-text search. Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Credits
- `items[].id`: Credit ID
- `items[].number`: Number
- `items[].client_id`: Client ID
- `items[].status_id`: Status ID
- `items[].date`: Date (date)
- `items[].due_date`: Due Date (date)
- `items[].po_number`: PO Number
- `items[].amount`: Amount (number)
- `items[].balance`: Balance (number)
- `items[].paid_to_date`: Paid To Date (number)
- `items[].discount`: Discount (number)
- `items[].is_amount_discount`: Discount Is Amount (boolean)
- `items[].total_taxes`: Total Taxes (number)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].terms`: Terms
- `items[].project_id`: Project ID
- `items[].line_items`: Line Items
- `items[].line_items[].product_key`: Product Key
- `items[].line_items[].notes`: Description
- `items[].line_items[].cost`: Unit Cost (number)
- `items[].line_items[].quantity`: Quantity (number)
- `items[].line_items[].discount`: Discount (number)
- `items[].line_items[].tax_name1`: Tax Name
- `items[].line_items[].tax_rate1`: Tax Rate (number)
- `items[].line_items[].line_total`: Line Total (number)
- `items[].invitations`: Invitations
- `items[].invitations[].id`: Invitation ID
- `items[].invitations[].client_contact_id`: Contact ID
- `items[].invitations[].link`: Client Portal Link (url)
- `items[].invitations[].sent_date`: Sent Date
- `items[].invitations[].viewed_date`: Viewed Date
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_credit`

**Create Credit.** Creates a draft Invoice Ninja credit note for client_id from line_items (product_key and/or notes, cost, quantity). It can later be applied to invoices in Invoice Ninja. Not idempotent: each call creates a new credit. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | yes |  | Client ID. |
| `line_items` | array | yes |  | Line Items. One entry per line. Give a product key and/or description, the unit cost and the quantity. Values are used as given (no product price lookup). Each item: { `product_key`?, `notes`?, `cost`, `quantity`?, `discount`?, `tax_name1`?, `tax_rate1`? }. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today (company time zone). |
| `po_number` | string | no |  | PO Number. |
| `discount` | number | no |  | Discount. Whole-document discount. |
| `is_amount_discount` | boolean | no |  | Discount Is Amount. On = discount is an amount, off = percent. Default off (percent). |
| `public_notes` | string | no |  | Public Notes. Visible to the client. |
| `private_notes` | string | no |  | Private Notes. Internal only. |
| `terms` | string | no |  | Terms. |
| `project_id` | string | no |  | Project ID. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |

Output fields:

- `id`: Credit ID
- `number`: Number
- `client_id`: Client ID
- `status_id`: Status ID
- `date`: Date (date)
- `due_date`: Due Date (date)
- `po_number`: PO Number
- `amount`: Amount (number)
- `balance`: Balance (number)
- `paid_to_date`: Paid To Date (number)
- `discount`: Discount (number)
- `is_amount_discount`: Discount Is Amount (boolean)
- `total_taxes`: Total Taxes (number)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `terms`: Terms
- `project_id`: Project ID
- `line_items`: Line Items
- `line_items[].product_key`: Product Key
- `line_items[].notes`: Description
- `line_items[].cost`: Unit Cost (number)
- `line_items[].quantity`: Quantity (number)
- `line_items[].discount`: Discount (number)
- `line_items[].tax_name1`: Tax Name
- `line_items[].tax_rate1`: Tax Rate (number)
- `line_items[].line_total`: Line Total (number)
- `invitations`: Invitations
- `invitations[].id`: Invitation ID
- `invitations[].client_contact_id`: Contact ID
- `invitations[].link`: Client Portal Link (url)
- `invitations[].sent_date`: Sent Date
- `invitations[].viewed_date`: Viewed Date
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_product`

**Get Product.** Returns one Invoice Ninja product by ID: product key, description, price, cost and tax. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Product ID. The Invoice Ninja ID of the product (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Product ID
- `product_key`: Product Key
- `notes`: Description
- `price`: Price (number)
- `cost`: Cost (number)
- `quantity`: Default Quantity (number)
- `tax_name1`: Tax Name
- `tax_rate1`: Tax Rate (number)
- `in_stock_quantity`: In Stock (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_products`

**List Products.** Lists Invoice Ninja products; search matches product key and description. Returns {items, page, perPage, total, hasMore}. Use the returned price/notes to build invoice line items. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Products
- `items[].id`: Product ID
- `items[].product_key`: Product Key
- `items[].notes`: Description
- `items[].price`: Price (number)
- `items[].cost`: Cost (number)
- `items[].quantity`: Default Quantity (number)
- `items[].tax_name1`: Tax Name
- `items[].tax_rate1`: Tax Rate (number)
- `items[].in_stock_quantity`: In Stock (number)
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_product`

**Create Product.** Creates an Invoice Ninja product with a product_key (its name/SKU), description, price and optional cost and tax. Product keys are not forced unique, so check List Products first. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `product_key` | string | yes |  | Product Key. Product name or SKU. |
| `notes` | string | no |  | Description. |
| `price` | number | no |  | Price. |
| `cost` | number | no |  | Cost. Your purchase cost. |
| `quantity` | number | no |  | Default Quantity. |
| `tax_name1` | string | no |  | Tax Name. |
| `tax_rate1` | number | no |  | Tax Rate (%). |

Output fields:

- `id`: Product ID
- `product_key`: Product Key
- `notes`: Description
- `price`: Price (number)
- `cost`: Cost (number)
- `quantity`: Default Quantity (number)
- `tax_name1`: Tax Name
- `tax_rate1`: Tax Rate (number)
- `in_stock_quantity`: In Stock (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `update_product`

**Update Product.** Updates an Invoice Ninja product by ID. Only fields you pass change; clear_fields blanks the listed ones. Existing invoices are not changed. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `product_id` | string | yes |  | Product ID. |
| `product_key` | string | no |  | Product Key. Product name or SKU. |
| `notes` | string | no |  | Description. |
| `price` | number | no |  | Price. |
| `cost` | number | no |  | Cost. Your purchase cost. |
| `quantity` | number | no |  | Default Quantity. |
| `tax_name1` | string | no |  | Tax Name. |
| `tax_rate1` | number | no |  | Tax Rate (%). |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out. Fields you leave empty above are not changed. One of `"notes"`, `"tax_name1"`. |

Output fields:

- `id`: Product ID
- `product_key`: Product Key
- `notes`: Description
- `price`: Price (number)
- `cost`: Cost (number)
- `quantity`: Default Quantity (number)
- `tax_name1`: Tax Name
- `tax_rate1`: Tax Rate (number)
- `in_stock_quantity`: In Stock (number)
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_expense`

**Get Expense.** Returns one Invoice Ninja expense by ID: amount, date, vendor, client, project and whether it should be invoiced. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Expense ID. The Invoice Ninja ID of the expense (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Expense ID
- `number`: Number
- `amount`: Amount (number)
- `date`: Date (date)
- `client_id`: Client ID
- `vendor_id`: Vendor ID
- `project_id`: Project ID
- `category_id`: Category ID
- `invoice_id`: Invoice ID
- `currency_id`: Currency ID
- `should_be_invoiced`: Should Be Invoiced (boolean)
- `transaction_reference`: Transaction Reference
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_expenses`

**List Expenses.** Lists Invoice Ninja expenses, optionally for one client or vendor and by free-text search. Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `vendor_id` | string | no |  | Vendor ID. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Expenses
- `items[].id`: Expense ID
- `items[].number`: Number
- `items[].amount`: Amount (number)
- `items[].date`: Date (date)
- `items[].client_id`: Client ID
- `items[].vendor_id`: Vendor ID
- `items[].project_id`: Project ID
- `items[].category_id`: Category ID
- `items[].invoice_id`: Invoice ID
- `items[].currency_id`: Currency ID
- `items[].should_be_invoiced`: Should Be Invoiced (boolean)
- `items[].transaction_reference`: Transaction Reference
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_expense`

**Create Expense.** Records an Invoice Ninja expense of amount on date (YYYY-MM-DD, default today), optionally linked to a vendor, a client and a project, with should_be_invoiced to bill it to the client later. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | number | yes |  | Amount. |
| `date` | string | no |  | Date. YYYY-MM-DD. Default today. |
| `vendor_id` | string | no |  | Vendor ID. |
| `client_id` | string | no |  | Client ID. |
| `project_id` | string | no |  | Project ID. |
| `category_id` | string | no |  | Expense Category ID. |
| `should_be_invoiced` | boolean | no |  | Should Be Invoiced. |
| `transaction_reference` | string | no |  | Transaction Reference. |
| `public_notes` | string | no |  | Public Notes. |
| `private_notes` | string | no |  | Private Notes. |

Output fields:

- `id`: Expense ID
- `number`: Number
- `amount`: Amount (number)
- `date`: Date (date)
- `client_id`: Client ID
- `vendor_id`: Vendor ID
- `project_id`: Project ID
- `category_id`: Category ID
- `invoice_id`: Invoice ID
- `currency_id`: Currency ID
- `should_be_invoiced`: Should Be Invoiced (boolean)
- `transaction_reference`: Transaction Reference
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_task`

**Get Task.** Returns one Invoice Ninja task (time entry) by ID: description, client, project, rate, duration and time log. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Task ID. The Invoice Ninja ID of the task (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Task ID
- `number`: Number
- `description`: Description
- `client_id`: Client ID
- `project_id`: Project ID
- `invoice_id`: Invoice ID
- `status_id`: Task Status ID
- `rate`: Hourly Rate (number)
- `duration`: Stored Duration (seconds) (number)
- `is_running`: Timer Running (boolean)
- `time_log`: Time Log
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_tasks`

**List Tasks.** Lists Invoice Ninja tasks, optionally for one client or project, by exact task number, or by free-text search on the description. Use number to check whether a task number already exists (total 0 = no). Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `project_id` | string | no |  | Project ID. |
| `number` | string | no |  | Task Number. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `sort` | string | no |  | Sort. Sort order. Default: Invoice Ninja default (newest first for most records). One of `"created_at\|desc"`, `"created_at\|asc"`, `"updated_at\|desc"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Tasks
- `items[].id`: Task ID
- `items[].number`: Number
- `items[].description`: Description
- `items[].client_id`: Client ID
- `items[].project_id`: Project ID
- `items[].invoice_id`: Invoice ID
- `items[].status_id`: Task Status ID
- `items[].rate`: Hourly Rate (number)
- `items[].duration`: Stored Duration (seconds) (number)
- `items[].is_running`: Timer Running (boolean)
- `items[].time_log`: Time Log
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_task_ai`

**Create Task (by IDs).** Creates an Invoice Ninja task with description, optional client_id, project_id, hourly rate and number (must be unique; empty = auto). Pass start_time and end_time (ISO 8601) to log a finished time block, or start_time alone to leave a timer running. Not idempotent unless number is given (a duplicate number is rejected). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `description` | string | yes |  | Description. |
| `client_id` | string | no |  | Client ID. |
| `project_id` | string | no |  | Project ID. |
| `rate` | number | no |  | Hourly Rate. |
| `number` | string | no |  | Task Number. |
| `start_time` | string | no |  | Start Time. ISO 8601, e.g. 2026-01-31T09:00:00Z. |
| `end_time` | string | no |  | End Time. ISO 8601. Empty with a start time = timer keeps running. |

Output fields:

- `id`: Task ID
- `number`: Number
- `description`: Description
- `client_id`: Client ID
- `project_id`: Project ID
- `invoice_id`: Invoice ID
- `status_id`: Task Status ID
- `rate`: Hourly Rate (number)
- `duration`: Stored Duration (seconds) (number)
- `is_running`: Timer Running (boolean)
- `time_log`: Time Log
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `update_task`

**Update Task.** Updates an Invoice Ninja task by ID: description, client, project or hourly rate. Only fields you pass change; clear_fields blanks description or project_id. Use Start Task / Stop Task for the timer. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. |
| `description` | string | no |  | Description. |
| `client_id` | string | no |  | Client ID. |
| `project_id` | string | no |  | Project ID. |
| `rate` | number | no |  | Hourly Rate. |
| `clear_fields` | array | no |  | Clear Fields. Fields to blank out. Fields you leave empty above are not changed. One of `"description"`, `"project_id"`. |

Output fields:

- `id`: Task ID
- `number`: Number
- `description`: Description
- `client_id`: Client ID
- `project_id`: Project ID
- `invoice_id`: Invoice ID
- `status_id`: Task Status ID
- `rate`: Hourly Rate (number)
- `duration`: Stored Duration (seconds) (number)
- `is_running`: Timer Running (boolean)
- `time_log`: Time Log
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `start_task`

**Start Task Timer.** Starts the timer of an Invoice Ninja task by adding a running time-log entry from now. A task that is already running is left as is. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Task ID. The Invoice Ninja ID of the task. |

Output fields:

- `id`: Task ID
- `number`: Number
- `description`: Description
- `client_id`: Client ID
- `project_id`: Project ID
- `invoice_id`: Invoice ID
- `status_id`: Task Status ID
- `rate`: Hourly Rate (number)
- `duration`: Stored Duration (seconds) (number)
- `is_running`: Timer Running (boolean)
- `time_log`: Time Log
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `stop_task`

**Stop Task Timer.** Stops the running timer of an Invoice Ninja task, closing its open time-log entry at now; duration grows accordingly. A stopped task is left as is. Idempotent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Task ID. The Invoice Ninja ID of the task. |

Output fields:

- `id`: Task ID
- `number`: Number
- `description`: Description
- `client_id`: Client ID
- `project_id`: Project ID
- `invoice_id`: Invoice ID
- `status_id`: Task Status ID
- `rate`: Hourly Rate (number)
- `duration`: Stored Duration (seconds) (number)
- `is_running`: Timer Running (boolean)
- `time_log`: Time Log
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_project`

**Get Project.** Returns one Invoice Ninja project by ID: name, client, task rate, budgeted hours and due date. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Project ID. The Invoice Ninja ID of the project (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Project ID
- `number`: Number
- `name`: Name
- `client_id`: Client ID
- `task_rate`: Task Rate (number)
- `budgeted_hours`: Budgeted Hours (number)
- `due_date`: Due Date (date)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_projects`

**List Projects.** Lists Invoice Ninja projects, optionally for one client and by free-text search on the name. Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `client_id` | string | no |  | Client ID. |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Projects
- `items[].id`: Project ID
- `items[].number`: Number
- `items[].name`: Name
- `items[].client_id`: Client ID
- `items[].task_rate`: Task Rate (number)
- `items[].budgeted_hours`: Budgeted Hours (number)
- `items[].due_date`: Due Date (date)
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_project`

**Create Project.** Creates an Invoice Ninja project named name for client_id, with optional hourly task_rate, budgeted_hours and due_date (YYYY-MM-DD). Tasks can then be logged against it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `client_id` | string | yes |  | Client ID. |
| `task_rate` | number | no |  | Task Rate. Hourly rate for tasks of this project. |
| `budgeted_hours` | number | no |  | Budgeted Hours. |
| `due_date` | string | no |  | Due Date. YYYY-MM-DD. |
| `public_notes` | string | no |  | Public Notes. |
| `private_notes` | string | no |  | Private Notes. |

Output fields:

- `id`: Project ID
- `number`: Number
- `name`: Name
- `client_id`: Client ID
- `task_rate`: Task Rate (number)
- `budgeted_hours`: Budgeted Hours (number)
- `due_date`: Due Date (date)
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `get_vendor`

**Get Vendor.** Returns one Invoice Ninja vendor (supplier) by ID with address and contacts. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Vendor ID. The Invoice Ninja ID of the vendor (letters and digits, e.g. VolejRejNm). |

Output fields:

- `id`: Vendor ID
- `number`: Number
- `name`: Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `currency_id`: Currency ID
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `list_vendors`

**List Vendors.** Lists Invoice Ninja vendors (suppliers); search matches name, number and contacts. Returns {items, page, perPage, total, hasMore}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search` | string | no |  | Search. |
| `status` | string | no |  | Record State. Which records to include. Default: active only. One of `"active"`, `"archived"`, `"deleted"`, `"active,archived"`, `"active,archived,deleted"`. |
| `page` | number | no |  | Page. Page number, starting at 1. Default 1. |
| `per_page` | number | no |  | Per Page. Results per page (1-100). Default 20. |

Output fields:

- `items`: Vendors
- `items[].id`: Vendor ID
- `items[].number`: Number
- `items[].name`: Name
- `items[].website`: Website
- `items[].phone`: Phone
- `items[].vat_number`: VAT Number
- `items[].address1`: Address Line 1
- `items[].address2`: Address Line 2
- `items[].city`: City
- `items[].state`: State
- `items[].postal_code`: Postal Code
- `items[].country_id`: Country ID
- `items[].currency_id`: Currency ID
- `items[].public_notes`: Public Notes
- `items[].private_notes`: Private Notes
- `items[].contacts`: Contacts
- `items[].contacts[].id`: Contact ID
- `items[].contacts[].first_name`: First Name
- `items[].contacts[].last_name`: Last Name
- `items[].contacts[].email`: Email (email)
- `items[].contacts[].phone`: Phone
- `items[].created_at`: Created At (Unix seconds) (number)
- `items[].updated_at`: Updated At (Unix seconds) (number)
- `items[].archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `items[].is_deleted`: Is Deleted (boolean)
- `page`: Page (number)
- `perPage`: Per Page (number)
- `total`: Total Matching (number)
- `hasMore`: Has More Pages (boolean)

### `create_vendor`

**Create Vendor.** Creates an Invoice Ninja vendor (supplier) named name with optional address, website, VAT number and one contact (contact_first_name, contact_last_name, contact_email, contact_phone). Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `website` | string | no |  | Website. |
| `phone` | string | no |  | Phone. |
| `vat_number` | string | no |  | VAT Number. |
| `address1` | string | no |  | Address Line 1. |
| `city` | string | no |  | City. |
| `postal_code` | string | no |  | Postal Code. |
| `contact_first_name` | string | no |  | Contact First Name. |
| `contact_last_name` | string | no |  | Contact Last Name. |
| `contact_email` | string | no |  | Contact Email. |
| `contact_phone` | string | no |  | Contact Phone. |
| `private_notes` | string | no |  | Private Notes. |

Output fields:

- `id`: Vendor ID
- `number`: Number
- `name`: Name
- `website`: Website
- `phone`: Phone
- `vat_number`: VAT Number
- `address1`: Address Line 1
- `address2`: Address Line 2
- `city`: City
- `state`: State
- `postal_code`: Postal Code
- `country_id`: Country ID
- `currency_id`: Currency ID
- `public_notes`: Public Notes
- `private_notes`: Private Notes
- `contacts`: Contacts
- `contacts[].id`: Contact ID
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `created_at`: Created At (Unix seconds) (number)
- `updated_at`: Updated At (Unix seconds) (number)
- `archived_at`: Archived At (Unix seconds, 0 = not archived) (number)
- `is_deleted`: Is Deleted (boolean)

### `run_report`

**Run Report.** Runs an Invoice Ninja report (clients, contacts, invoices, invoice_items, quotes, quote_items, credits, payments, recurring_invoices, expenses, tasks, products, vendors) for a date range (all, last7, last30, this_month, last_month, this_quarter, last_quarter, this_year, last_year, or custom with start_date and end_date) and optionally one client. Waits up to 60 seconds for the result and returns {columns, rows (keyed by column identifier), rowCount}. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `report_type` | string | yes |  | Report Type. One of `"clients"`, `"contacts"`, `"invoices"`, `"invoice_items"`, `"quotes"`, `"quote_items"`, `"credits"`, `"payments"`, `"recurring_invoices"`, `"expenses"`, `"tasks"`, `"products"`, `"vendors"`. |
| `date_range` | string | no |  | Date Range. Default: all time. One of `"all"`, `"last7"`, `"last30"`, `"this_month"`, `"last_month"`, `"this_quarter"`, `"last_quarter"`, `"this_year"`, `"last_year"`, `"custom"`. |
| `start_date` | string | no |  | Start Date. YYYY-MM-DD, for a custom range. |
| `end_date` | string | no |  | End Date. YYYY-MM-DD, for a custom range. |
| `client_id` | string | no |  | Client ID. Only this client (optional). |

Output fields:

- `reportType`: Report Type
- `columns`: Columns
- `columns[].identifier`: Column Key
- `columns[].display_value`: Column Name
- `rows`: Rows
- `rowCount`: Row Count (number)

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
