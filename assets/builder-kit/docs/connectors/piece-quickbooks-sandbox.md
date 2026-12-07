# QuickBooks Online (Sandbox)

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-quickbooks-sandbox'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connects a QuickBooks **Sandbox** company. You can find Company ID under **settings->Additional Info**.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `companyId` | string | yes |  | Company ID. |

## Actions

### `find_invoice`

**Find Invoice.** Look up a single QuickBooks invoice by its document number (DocNumber), returning the first match. Use to resolve an invoice reference to its full record before reading or acting on it; the document number is required. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_number` | string | yes |  | Invoice Number. The document number (DocNumber) of the invoice to search for. |

Output fields:

- `found`: Found (boolean)
- `result`: Result

### `find_customer`

**Find Customer.** Look up a single QuickBooks customer by exact display name, returning the first match. Use to resolve a customer name to its full record (including its Id) before referencing it elsewhere; the match is exact, not fuzzy. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_term` | string | yes |  | Customer Name. The display name of the customer to search for. |

Output fields:

- `found`: Found (boolean)
- `result`: Result
- `result.Taxable`: Taxable (boolean)
- `result.Notes`: Notes
- `result.Job`: Job (boolean)
- `result.BillWithParent`: Bill With Parent (boolean)
- `result.Balance`: Balance (currency)
- `result.BalanceWithJobs`: Balance With Jobs (currency)
- `result.CurrencyRef`: Currency
- `result.CurrencyRef.value`: ID
- `result.CurrencyRef.name`: Name
- `result.PreferredDeliveryMethod`: Preferred Delivery Method
- `result.IsProject`: Is Project (boolean)
- `result.domain`: Domain
- `result.sparse`: Sparse Update (boolean)
- `result.Id`: ID
- `result.SyncToken`: Sync Token
- `result.MetaData`: Metadata
- `result.MetaData.CreateTime`: Create Time (datetime)
- `result.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `result.GivenName`: Given Name
- `result.FamilyName`: Family Name
- `result.FullyQualifiedName`: Fully Qualified Name
- `result.DisplayName`: Display Name
- `result.PrintOnCheckName`: Print On Check Name
- `result.Active`: Active (boolean)
- `result.V4IDPseudonym`: V4 ID Pseudonym
- `result.PrimaryEmailAddr`: Primary Email Address
- `result.PrimaryEmailAddr.Address`: Email Address (email)
- `result.DefaultTaxCodeRef`: Default Tax Code
- `result.DefaultTaxCodeRef.value`: ID

### `find_payment`

**Find Payment.** List all QuickBooks payments belonging to a given customer, identified by the customer Id (not name). Use to retrieve a customer's payment history or to check whether they have any payments on record. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. The ID of the customer to find payments for. |

Output fields:

- `found`: Found (boolean)
- `result`: Result
- `result[].CustomerRef`: Customer
- `result[].CustomerRef.value`: ID
- `result[].CustomerRef.name`: Name
- `result[].DepositToAccountRef`: Deposit To Account
- `result[].DepositToAccountRef.value`: ID
- `result[].TotalAmt`: Total Amount (currency)
- `result[].UnappliedAmt`: Unapplied Amount (currency)
- `result[].ProcessPayment`: Process Payment (boolean)
- `result[].domain`: Domain
- `result[].sparse`: Sparse Update (boolean)
- `result[].Id`: ID
- `result[].SyncToken`: Sync Token
- `result[].MetaData`: Metadata
- `result[].MetaData.CreateTime`: Create Time (datetime)
- `result[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `result[].TxnDate`: Transaction Date (date)
- `result[].CurrencyRef`: Currency
- `result[].CurrencyRef.value`: ID
- `result[].CurrencyRef.name`: Name
- `result[].Line`: Line Items
- `result[].Line[].Amount`: Amount (currency)
- `result[].Line[].LinkedTxn`: Linked Transactions
- `result[].Line[].LinkedTxn[].TxnId`: Transaction ID
- `result[].Line[].LinkedTxn[].TxnType`: Transaction Type
- `result[].Line[].LineEx`: Line Details
- `result[].Line[].LineEx.any`: Any
- `result[].Line[].LineEx.any[].name`: Name
- `result[].Line[].LineEx.any[].declaredType`: Declared Type
- `result[].Line[].LineEx.any[].scope`: Scope
- `result[].Line[].LineEx.any[].value`: Value
- `result[].Line[].LineEx.any[].value.Name`: Name
- `result[].Line[].LineEx.any[].value.Value`: Value
- `result[].Line[].LineEx.any[].nil`: Nil (boolean)
- `result[].Line[].LineEx.any[].globalScope`: Global Scope (boolean)
- `result[].Line[].LineEx.any[].typeSubstituted`: Type Substituted (boolean)
- `result[].PrivateNote`: Private Note

### `create_invoice`

**Create Invoice.** Create a new QuickBooks invoice for a customer with one or more line items (each line needs an amount and an Item/product Id). Optionally set due date, transaction date, invoice number, memos, and email status; setting email status to "Needs To Be Sent" requires a billing email. Not idempotent: each call creates a new invoice, so guard against duplicates. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerRef` | string | yes |  | Customer. A value the product loads from the provider, such as an id; write the value itself. |
| `lineItems` | array | yes |  | Line Items. Line items for the invoice. Each item: { `description`?, `amount`, `detailType`, `itemId`, `quantity`?, `unitPrice`? }. |
| `emailStatus` | string | no | `"NotSet"` | Email Status. Specify whether the invoice should be emailed after creation. One of `"NotSet"`, `"NeedToSend"`. |
| `billEmail` | string | no |  | Billing Email Address. Email address to send the invoice to. Required if Email Status is "Needs To Be Sent". Overrides customer default. |
| `dueDate` | ISO date-time string | no |  | Due Date. The date when the payment for the invoice is due. If not provided, default term from customer or company is used. |
| `docNumber` | string | no |  | Invoice Number. Optional reference number for the invoice. If not provided, QuickBooks assigns the next sequential number. |
| `txnDate` | ISO date-time string | no |  | Transaction Date. The date entered on the transaction. Defaults to the current date if not specified. |
| `privateNote` | string | no |  | Private Note (Memo). Note to self. Does not appear on the invoice sent to the customer. |
| `customerMemo` | string | no |  | Customer Memo (Statement Memo). Memo to be displayed on the invoice sent to the customer (appears on statement). |

Output fields:

- `AllowIPNPayment`: Allow IPN Payment (boolean)
- `AllowOnlinePayment`: Allow Online Payment (boolean)
- `AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastModifiedByRef`: Last Modified By
- `MetaData.LastModifiedByRef.value`: ID
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CustomField`: Custom Fields
- `DocNumber`: Document Number
- `TxnDate`: Transaction Date (date)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `TxnTaxDetail`: Transaction Tax Detail
- `TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CustomerRef`: Customer
- `CustomerRef.value`: ID
- `CustomerRef.name`: Name
- `ShipFromAddr`: Ship-From Address
- `ShipFromAddr.Id`: ID
- `ShipFromAddr.Line1`: Address Line 1
- `ShipFromAddr.Line2`: Address Line 2
- `DueDate`: Due Date (date)
- `TotalAmt`: Total Amount (currency)
- `ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `PrintStatus`: Print Status
- `EmailStatus`: Email Status
- `BillEmail`: Billing Email
- `BillEmail.Address`: Email Address (email)
- `Balance`: Balance (currency)
- `InvoiceLink`: Invoice Link (url)
- `LinkedTxn`: Linked Transactions
- `Line`: Line Items
- `Line[].Id`: ID
- `Line[].LineNum`: Line Number (number)
- `Line[].Description`: Description
- `Line[].Amount`: Amount (currency)
- `Line[].DetailType`: Detail Type
- `Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Line[].SalesItemLineDetail.ItemRef`: Item
- `Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Line[].CustomExtensions`: Custom Extensions
- `Line[].SubTotalLineDetail`: Sub Total Line Detail

### `create_expense`

**Create Expense.** Record a new expense (purchase) paid from a chosen bank or credit-card account, with one or more account-based line items (each needs an amount and an expense account Id) and a payment type of cash, check, or credit card. Optionally attach a payee/vendor, payment date, and memo. Not idempotent: each call creates a new purchase, so guard against duplicates. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountRef` | string | yes |  | Bank/Credit Card Account. The account from which the expense was paid. A value the product loads from the provider, such as an id; write the value itself. |
| `paymentType` | string | yes | `"Cash"` | Payment Type. One of `"Cash"`, `"Check"`, `"CreditCard"`. |
| `entityRef` | string | no |  | Payee (Vendor). Optional - The vendor the expense was paid to. A value the product loads from the provider, such as an id; write the value itself. |
| `txnDate` | ISO date-time string | no |  | Payment Date. The date the expense occurred. |
| `lineItems` | array | yes |  | Line Items. Details of the expense (e.g., categories or items purchased). At least one line is required. Each item: { `amount`, `description`?, `detailType`, `expenseAccountId` }. |
| `privateNote` | string | no |  | Memo (Private Note). Internal note about the expense. |

Output fields:

- `AccountRef`: Account
- `AccountRef.value`: ID
- `AccountRef.name`: Name
- `PaymentType`: Payment Type
- `EntityRef`: Entity
- `EntityRef.value`: ID
- `EntityRef.name`: Name
- `EntityRef.type`: Type
- `TotalAmt`: Total Amount (currency)
- `PurchaseEx`: Purchase Details
- `PurchaseEx.any`: Any
- `PurchaseEx.any[].name`: Name
- `PurchaseEx.any[].declaredType`: Declared Type
- `PurchaseEx.any[].scope`: Scope
- `PurchaseEx.any[].value`: Value
- `PurchaseEx.any[].value.Name`: Name
- `PurchaseEx.any[].value.Value`: Value
- `PurchaseEx.any[].nil`: Nil (boolean)
- `PurchaseEx.any[].globalScope`: Global Scope (boolean)
- `PurchaseEx.any[].typeSubstituted`: Type Substituted (boolean)
- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TxnDate`: Transaction Date (date)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `Line`: Line Items
- `Line[].Id`: ID
- `Line[].Description`: Description
- `Line[].Amount`: Amount (currency)
- `Line[].DetailType`: Detail Type
- `Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Line[].CustomExtensions`: Custom Extensions
- `CustomField`: Custom Fields

### `create_bill`

**Create Bill.** Record a new bill owed to a vendor, with one or more account-based line items (each needs an amount and an expense account Id, and optionally a Class Id on QuickBooks Plus/Advanced). Optionally set the bill date, due date, bill number, and memo. Not idempotent: each call creates a new bill, so guard against duplicates. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorRef` | string | yes |  | Vendor. A value the product loads from the provider, such as an id; write the value itself. |
| `lineItems` | array | yes |  | Line Items. Details of the bill (expense categories). At least one line is required. Each item: { `amount`, `description`?, `detailType`, `expenseAccountId`, `classId`? }. |
| `txnDate` | ISO date-time string | no |  | Bill Date. The date of the bill. Defaults to today if empty. |
| `dueDate` | ISO date-time string | no |  | Due Date. The date the payment is due. If empty, the vendor/company term is used. |
| `docNumber` | string | no |  | Bill Number. Reference number for the bill. |
| `privateNote` | string | no |  | Memo (Private Note). Internal note about the bill. |

Output fields:

- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `DueDate`: Due Date (date)
- `Balance`: Balance (currency)
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastModifiedByRef`: Last Modified By
- `MetaData.LastModifiedByRef.value`: ID
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `DocNumber`: Document Number
- `TxnDate`: Transaction Date (date)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `LinkedTxn`: Linked Transactions
- `Line`: Line Items
- `Line[].Id`: ID
- `Line[].LineNum`: Line Number (number)
- `Line[].Description`: Description
- `Line[].Amount`: Amount (currency)
- `Line[].LinkedTxn`: Linked Transactions
- `Line[].DetailType`: Detail Type
- `Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Line[].CustomExtensions`: Custom Extensions
- `VendorRef`: Vendor
- `VendorRef.value`: ID
- `VendorRef.name`: Name
- `APAccountRef`: AP Account
- `APAccountRef.value`: ID
- `APAccountRef.name`: Name
- `TotalAmt`: Total Amount (currency)

### `create_vendor`

**Create Vendor.** Create a new QuickBooks vendor with a display name and optional company name, email, phone, billing address, 1099 tracking flag, tax identifier, account number, and payment term. Not idempotent: each call creates a new vendor, so guard against duplicates (e.g. with Find Vendor first). Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Vendor Display Name. The name QuickBooks will show for this vendor. Must be unique across all vendors, customers, and employees. |
| `companyName` | string | no |  | Company Name. |
| `email` | string | no |  | Email Address. |
| `phone` | string | no |  | Phone Number. |
| `billAddrLine1` | string | no |  | Billing Address Line 1. |
| `billAddrCity` | string | no |  | Billing Address City. |
| `billAddrState` | string | no |  | Billing Address State. State or province code, e.g. CA. |
| `billAddrPostalCode` | string | no |  | Billing Address Postal Code. |
| `vendor1099` | boolean | no | `false` | Track for 1099. Whether this vendor should be tracked for 1099 reporting. |
| `taxIdentifier` | string | no |  | Tax ID (SSN or EIN). |
| `acctNum` | string | no |  | Account Number. Your own reference/account number for this vendor (external ID). Shown on checks. |
| `termRef` | string | no |  | Payment Term. Optional. The default payment term for bills from this vendor. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `Balance`: Balance (currency)
- `BillRate`: Bill Rate (currency)
- `Vendor1099`: Vendor 1099 (boolean)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `CostRate`: Cost Rate (currency)
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `DisplayName`: Display Name
- `PrintOnCheckName`: Print On Check Name
- `Active`: Active (boolean)
- `V4IDPseudonym`: V4 ID Pseudonym
- `PrimaryEmailAddr`: Primary Email Address
- `PrimaryEmailAddr.Address`: Email Address (email)

### `find_vendor`

**Find Vendor.** Look up a single QuickBooks vendor by exact display name, email address, or account number (external ID), returning the first match. Use to resolve a vendor to its full record (including its Id) before referencing it elsewhere; the match is exact, not fuzzy. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchBy` | string | no | `"DisplayName"` | Search By. One of `"DisplayName"`, `"Email"`, `"AcctNum"`. |
| `search_term` | string | yes |  | Search Value. The exact vendor display name, email address, or account number to search for, depending on Search By. |

Output fields:

- `found`: Found (boolean)
- `result`: Result
- `result.BillAddr`: Billing Address
- `result.BillAddr.Id`: ID
- `result.Balance`: Balance (currency)
- `result.Vendor1099`: Vendor 1099 (boolean)
- `result.CurrencyRef`: Currency
- `result.CurrencyRef.value`: ID
- `result.CurrencyRef.name`: Name
- `result.domain`: Domain
- `result.sparse`: Sparse Update (boolean)
- `result.Id`: ID
- `result.SyncToken`: Sync Token
- `result.MetaData`: Metadata
- `result.MetaData.CreateTime`: Create Time (datetime)
- `result.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `result.CompanyName`: Company Name
- `result.DisplayName`: Display Name
- `result.PrintOnCheckName`: Print On Check Name
- `result.Active`: Active (boolean)
- `result.V4IDPseudonym`: V4 ID Pseudonym
- `result.PrimaryPhone`: Primary Phone
- `result.PrimaryPhone.FreeFormNumber`: Free Form Number
- `result.PrimaryEmailAddr`: Primary Email Address
- `result.PrimaryEmailAddr.Address`: Email Address (email)

### `find_account`

**Find Account.** List QuickBooks chart-of-accounts entries to resolve an account name to its Id. Optionally filter by a name substring and/or account type (e.g. Expense, Bank, Accounts Payable). Use this to find the expense-account Id required by Create Bill / Create Expense line items. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_term` | string | no |  | Account Name Contains. Optional. Filter accounts whose name contains this text. |
| `accountType` | string | no |  | Account Type. Optional. Filter by account type. One of `"Bank"`, `"Accounts Receivable"`, `"Other Current Asset"`, `"Fixed Asset"`, `"Other Asset"`, `"Accounts Payable"`, `"Credit Card"`, `"Other Current Liability"`, `"Long Term Liability"`, `"Equity"`, `"Income"`, `"Cost of Goods Sold"`, `"Expense"`, `"Other Income"`, `"Other Expense"`. |

Output fields:

- `found`: Found (boolean)
- `result`: Result
- `result[].Name`: Name
- `result[].SubAccount`: Sub Account (boolean)
- `result[].FullyQualifiedName`: Fully Qualified Name
- `result[].Active`: Active (boolean)
- `result[].Classification`: Classification
- `result[].AccountType`: Account Type
- `result[].AccountSubType`: Account Sub Type
- `result[].CurrentBalance`: Current Balance (currency)
- `result[].CurrentBalanceWithSubAccounts`: Current Balance With Sub Accounts (currency)
- `result[].CurrencyRef`: Currency
- `result[].CurrencyRef.value`: ID
- `result[].CurrencyRef.name`: Name
- `result[].domain`: Domain
- `result[].sparse`: Sparse Update (boolean)
- `result[].Id`: ID
- `result[].SyncToken`: Sync Token
- `result[].MetaData`: Metadata
- `result[].MetaData.CreateTime`: Create Time (datetime)
- `result[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)

### `record_payment`

**Record Payment.** Record a payment received from a customer for a given total amount. Optionally apply the payment to one or more specific invoices by their transaction Id, set the deposit-to account, payment date, and reference number. If no invoices are specified, QuickBooks leaves the amount unapplied. Not idempotent: each call creates a new payment, so guard against duplicates. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerRef` | string | yes |  | Customer. A value the product loads from the provider, such as an id; write the value itself. |
| `totalAmount` | number | yes |  | Total Amount. The total amount of the payment received. |
| `lineItems` | array | no |  | Apply to Invoices. Optional. Apply this payment to specific invoices. Leave empty to keep the amount unapplied. Each item: { `invoiceId`, `amount` }. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. Optional. The account to deposit the payment into. Defaults to Undeposited Funds if empty. |
| `txnDate` | ISO date-time string | no |  | Payment Date. The date the payment was received. Defaults to today if empty. |
| `paymentRefNum` | string | no |  | Reference Number. Optional reference number for the payment (e.g. check number). |
| `privateNote` | string | no |  | Memo (Private Note). Internal note about the payment. |

Output fields:

- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `CustomerRef`: Customer
- `CustomerRef.value`: ID
- `CustomerRef.name`: Name
- `DepositToAccountRef`: Deposit To Account
- `DepositToAccountRef.value`: ID
- `TotalAmt`: Total Amount (currency)
- `UnappliedAmt`: Unapplied Amount (currency)
- `ProcessPayment`: Process Payment (boolean)
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TxnDate`: Transaction Date (date)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `Line`: Line Items
- `Line[].Amount`: Amount (currency)
- `Line[].LinkedTxn`: Linked Transactions
- `Line[].LinkedTxn[].TxnId`: Transaction ID
- `Line[].LinkedTxn[].TxnType`: Transaction Type
- `Line[].LineEx`: Line Details
- `Line[].LineEx.any`: Any
- `Line[].LineEx.any[].name`: Name
- `Line[].LineEx.any[].declaredType`: Declared Type
- `Line[].LineEx.any[].scope`: Scope
- `Line[].LineEx.any[].value`: Value
- `Line[].LineEx.any[].value.Name`: Name
- `Line[].LineEx.any[].value.Value`: Value
- `Line[].LineEx.any[].nil`: Nil (boolean)
- `Line[].LineEx.any[].globalScope`: Global Scope (boolean)
- `Line[].LineEx.any[].typeSubstituted`: Type Substituted (boolean)

### `record_bill_payment`

**Record Bill Payment (AP).** Record a payment made to a vendor to settle one or more outstanding bills, by check or credit card. Each bill line takes the amount applied so partial payments and paying several bills in a single payment are both supported. Not idempotent: each call creates a new bill payment, so guard against duplicates. Needs authentication.

Kind: not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorRef` | string | yes |  | Vendor. A value the product loads from the provider, such as an id; write the value itself. |
| `payType` | string | yes | `"Check"` | Pay With. One of `"Check"`, `"CreditCard"`. |
| `payFromAccountRef` | string | yes |  | Pay From Account. The checking/savings account (for Check) or credit card account (for Credit Card) the payment is made from. A value the product loads from the provider, such as an id; write the value itself. |
| `billLines` | array | yes |  | Bills To Pay. One or more bills this payment applies to. Amounts can be less than the bill balance for a partial payment. Each item: { `billId`, `amount` }. |
| `txnDate` | ISO date-time string | no |  | Payment Date. Defaults to today if empty. |
| `docNumber` | string | no |  | Reference / Check Number. |
| `privateNote` | string | no |  | Memo (Private Note). |

Output fields:

- `VendorRef`: Vendor
- `VendorRef.value`: ID
- `VendorRef.name`: Name
- `PayType`: Pay Type
- `TotalAmt`: Total Amount (currency)
- `domain`: Domain
- `sparse`: Sparse Update (boolean)
- `Id`: ID
- `SyncToken`: Sync Token
- `MetaData`: Metadata
- `MetaData.CreateTime`: Create Time (datetime)
- `MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TxnDate`: Transaction Date (date)
- `CurrencyRef`: Currency
- `CurrencyRef.value`: ID
- `CurrencyRef.name`: Name
- `CheckPayment`: Check Payment
- `CheckPayment.BankAccountRef`: Bank Account
- `CheckPayment.BankAccountRef.value`: ID
- `CheckPayment.BankAccountRef.name`: Name
- `CheckPayment.PrintStatus`: Print Status
- `Line`: Line Items
- `Line[].Amount`: Amount (currency)
- `Line[].LinkedTxn`: Linked Transactions
- `Line[].LinkedTxn[].TxnId`: Transaction ID
- `Line[].LinkedTxn[].TxnType`: Transaction Type

### `read_aging_report`

**Read AR/AP Aging.** Fetch an aging report showing outstanding receivables (money owed to the company) or payables (money the company owes), bucketed by how overdue they are. Choose the report type, optionally set the as-of date, the number of days per aging bucket, the number of buckets, the aging method, and a minimum past-due days filter. Returns both the raw QuickBooks report and a flattened "rows" array (one object per report line, columns as keys) ready for reconciliation or spreadsheet export. Read-only and idempotent. Needs authentication.

Kind: safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reportType` | string | yes | `"AgedReceivables"` | Report. One of `"AgedReceivables"`, `"AgedReceivableDetail"`, `"AgedPayables"`, `"AgedPayableDetail"`. |
| `reportDate` | ISO date-time string | no |  | As Of Date. The date to age balances against. Defaults to today if empty. |
| `agingPeriod` | number | no |  | Days Per Period. Number of days in each aging bucket (e.g. 30). |
| `numPeriods` | number | no |  | Number of Periods. How many aging buckets to include. |
| `agingMethod` | string | no |  | Aging Method. Whether buckets are calculated from the report date or from each transaction's due date. One of `"Report_Date"`, `"Current"`. |
| `pastDue` | number | no |  | Minimum Days Past Due. Only include transactions overdue by at least this many days. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group
- `rows`: Rows
- `rows[].row_type`: Row Type
- `rows[].column_0`: Name
- `rows[].column_0_id`: Name ID
- `rows[].current`: Current
- `rows[].1_30`: 1-30 Days
- `rows[].31_60`: 31-60 Days
- `rows[].61_90`: 61-90 Days
- `rows[].91_and_over`: 91 Days and Over
- `rows[].total`: Total

### `quickbooks_sandbox_create_attachable_note`

**Create Attachable Note.** Creates a text-only attachable note, linked to one record when Linked Entity Type and Linked Entity ID are both set (e.g. Invoice and an id from List Invoices). To attach a file, use Upload Attachable instead. Not idempotent: each call creates a new note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note` | string | yes |  | Note. Text of the note. |
| `linkedEntityType` | string | no |  | Linked Entity Type. QuickBooks type of the record to attach the note to, e.g. Invoice, Bill, Purchase, Estimate, Customer or Vendor. Set together with Linked Entity ID. |
| `linkedEntityId` | string | no |  | Linked Entity ID. Id of the record to attach the note to, from that record's List action (e.g. List Invoices). Set together with Linked Entity Type. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Attachable fields, in QuickBooks' own field names, e.g. {"AttachableRef": [{"EntityRef": {"type": "Invoice", "value": "130"}, "IncludeOnSend": false}, {"EntityRef": {"type": "Customer", "value": "58"}}]} to link several records. The dedicated inputs override the … |

Output fields:

- `Attachable`: Attachment
- `Attachable.Note`: Note
- `Attachable.documentId`: Document ID
- `Attachable.domain`: Domain
- `Attachable.sparse`: Sparse Update (boolean)
- `Attachable.Id`: ID
- `Attachable.SyncToken`: Sync Token
- `Attachable.MetaData`: Metadata
- `Attachable.MetaData.CreateTime`: Create Time (datetime)
- `Attachable.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Attachable.AttachableRef`: Attached To
- `Attachable.AttachableRef[].EntityRef`: Entity
- `Attachable.AttachableRef[].EntityRef.value`: ID
- `Attachable.AttachableRef[].EntityRef.type`: Type
- `Attachable.AttachableRef[].IncludeOnSend`: Include On Send (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_attachable`

**Delete Attachable.** Permanently deletes one attachable (file or note) and removes it from every record it was linked to; it cannot be restored. To only unlink it from a record, use Update Attachable. Get the id from List Attachables. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachableId` | string | yes |  | Attachable ID. QuickBooks attachable id. Use List Attachables to find it. |

Output fields:

- `Attachable`: Attachment
- `Attachable.domain`: Domain
- `Attachable.sparse`: Sparse Update (boolean)
- `Attachable.Id`: ID
- `Attachable.status`: Status
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_attachable_download_url`

**Get Attachable Download URL.** Returns a temporary, pre-signed URL that downloads the file of one uploaded attachable without QuickBooks credentials; the link expires after a short time, so call again for a fresh one. Notes without a file have nothing to download. Get the id from List Attachables or Upload Attachable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachableId` | string | yes |  | Attachable ID. QuickBooks attachable id of an uploaded file. Use List Attachables to find it. |

Output fields:

- `url`: Download URL (url)

### `quickbooks_sandbox_get_attachable`

**Get Attachable.** Reads one attachable (file or note) with its file name, content type, size, note, linked records and SyncToken. For a link to the file itself, use Get Attachable Download URL. Get the id from List Attachables, Upload Attachable or Create Attachable Note. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachableId` | string | yes |  | Attachable ID. QuickBooks attachable id. Use List Attachables to find it. |

Output fields:

- `Attachable`: Attachment
- `Attachable.FileName`: File Name
- `Attachable.FileAccessUri`: File Access URI (url)
- `Attachable.TempDownloadUri`: Temp Download URI (url)
- `Attachable.Size`: Size (filesize)
- `Attachable.ContentType`: Content Type
- `Attachable.Note`: Note
- `Attachable.documentId`: Document ID
- `Attachable.domain`: Domain
- `Attachable.sparse`: Sparse Update (boolean)
- `Attachable.Id`: ID
- `Attachable.SyncToken`: Sync Token
- `Attachable.MetaData`: Metadata
- `Attachable.MetaData.CreateTime`: Create Time (datetime)
- `Attachable.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Attachable.AttachableRef`: Attached To
- `Attachable.AttachableRef[].EntityRef`: Entity
- `Attachable.AttachableRef[].EntityRef.value`: ID
- `Attachable.AttachableRef[].EntityRef.type`: Type
- `Attachable.AttachableRef[].IncludeOnSend`: Include On Send (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_attachables`

**List Attachables.** Lists attachables (uploaded files and notes) one page at a time, with an optional QuickBooks query filter and sort; filter by the linked record with e.g. "AttachableRef.EntityRef.Type = 'Invoice' AND AttachableRef.EntityRef.value = '130'". Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Attachable`: Attachment
- `Attachable[].FileAccessUri`: File Access URI (url)
- `Attachable[].TempDownloadUri`: Temp Download URI (url)
- `Attachable[].Note`: Note
- `Attachable[].documentId`: Document ID
- `Attachable[].domain`: Domain
- `Attachable[].sparse`: Sparse Update (boolean)
- `Attachable[].Id`: ID
- `Attachable[].SyncToken`: Sync Token
- `Attachable[].MetaData`: Metadata
- `Attachable[].MetaData.CreateTime`: Create Time (datetime)
- `Attachable[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Attachable[].AttachableRef`: Attached To
- `Attachable[].AttachableRef[].EntityRef`: Entity
- `Attachable[].AttachableRef[].EntityRef.value`: ID
- `Attachable[].AttachableRef[].EntityRef.type`: Type
- `Attachable[].AttachableRef[].IncludeOnSend`: Include On Send (boolean)
- `Attachable[].FileName`: File Name
- `Attachable[].Size`: Size (filesize)
- `Attachable[].ContentType`: Content Type
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_update_attachable`

**Update Attachable.** Changes the fields you set on one attachable and keeps the rest: it reads the current attachable, merges your changes and sends the whole record back. Setting Linked Entity Type and ID replaces all existing links with that one record; pass AttachableRef in Additional Fields to keep several. The file content cannot be changed; upload a new one with Upload Attachable. Get the id from List Attachables. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachableId` | string | yes |  | Attachable ID. QuickBooks attachable id. Use List Attachables to find it. |
| `note` | string | no |  | Note. New note text. |
| `fileName` | string | no |  | File Name. New file name, with its extension, for an uploaded file. |
| `linkedEntityType` | string | no |  | Linked Entity Type. QuickBooks type of the record to link to instead of the current links, e.g. Invoice, Bill, Purchase, Customer or Vendor. Set together with Linked Entity ID. |
| `linkedEntityId` | string | no |  | Linked Entity ID. Id of the record to link to, from that record's List action. Set together with Linked Entity Type. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Attachable fields, in QuickBooks' own field names, e.g. {"AttachableRef": [{"EntityRef": {"type": "Invoice", "value": "130"}, "IncludeOnSend": true}]}. The dedicated inputs override the same fields here. |

Output fields:

- `Attachable`: Attachment
- `Attachable.Note`: Note
- `Attachable.documentId`: Document ID
- `Attachable.domain`: Domain
- `Attachable.sparse`: Sparse Update (boolean)
- `Attachable.Id`: ID
- `Attachable.SyncToken`: Sync Token
- `Attachable.MetaData`: Metadata
- `Attachable.MetaData.CreateTime`: Create Time (datetime)
- `Attachable.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Attachable.AttachableRef`: Attached To
- `Attachable.AttachableRef[].EntityRef`: Entity
- `Attachable.AttachableRef[].EntityRef.value`: ID
- `Attachable.AttachableRef[].EntityRef.type`: Type
- `Attachable.AttachableRef[].IncludeOnSend`: Include On Send (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_upload_attachable`

**Upload Attachable.** Uploads one file (receipt, contract, image) to QuickBooks as an attachable, linked to one record when Linked Entity Type and Linked Entity ID are both set (e.g. Bill and an id from List Bills). For a text-only note, use Create Attachable Note. Not idempotent: each call uploads another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The file to upload. QuickBooks accepts common document and image types such as PDF, JPEG, PNG, DOCX, XLSX, CSV and TXT. Files are not supported; an action that needs one fails. |
| `contentType` | string | yes |  | Content Type. MIME type of the file, e.g. application/pdf, image/jpeg, image/png or text/plain. |
| `fileName` | string | no |  | File Name. File name with its extension, as shown in QuickBooks. Defaults to the uploaded file's name. |
| `note` | string | no |  | Note. Note stored with the file. |
| `linkedEntityType` | string | no |  | Linked Entity Type. QuickBooks type of the record to attach the file to, e.g. Invoice, Bill, Purchase, Estimate, Customer or Vendor. Set together with Linked Entity ID. |
| `linkedEntityId` | string | no |  | Linked Entity ID. Id of the record to attach the file to, from that record's List action (e.g. List Bills). Set together with Linked Entity Type. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Attachable metadata fields, in QuickBooks' own field names, e.g. {"AttachableRef": [{"EntityRef": {"type": "Invoice", "value": "130"}, "IncludeOnSend": true}]} to link several records or send the file with the invoice. The dedicated inputs override the same field… |

Output fields:

- `AttachableResponse`: Attachment Response
- `AttachableResponse[].Attachable`: Attachment
- `AttachableResponse[].Attachable.FileName`: File Name
- `AttachableResponse[].Attachable.FileAccessUri`: File Access URI (url)
- `AttachableResponse[].Attachable.TempDownloadUri`: Temp Download URI (url)
- `AttachableResponse[].Attachable.Size`: Size (filesize)
- `AttachableResponse[].Attachable.ContentType`: Content Type
- `AttachableResponse[].Attachable.Note`: Note
- `AttachableResponse[].Attachable.documentId`: Document ID
- `AttachableResponse[].Attachable.domain`: Domain
- `AttachableResponse[].Attachable.sparse`: Sparse Update (boolean)
- `AttachableResponse[].Attachable.Id`: ID
- `AttachableResponse[].Attachable.SyncToken`: Sync Token
- `AttachableResponse[].Attachable.MetaData`: Metadata
- `AttachableResponse[].Attachable.MetaData.CreateTime`: Create Time (datetime)
- `AttachableResponse[].Attachable.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `AttachableResponse[].Attachable.AttachableRef`: Attached To
- `AttachableResponse[].Attachable.AttachableRef[].EntityRef`: Entity
- `AttachableResponse[].Attachable.AttachableRef[].EntityRef.value`: ID
- `AttachableResponse[].Attachable.AttachableRef[].EntityRef.type`: Type
- `AttachableResponse[].Attachable.AttachableRef[].IncludeOnSend`: Include On Send (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_deposit`

**Create Deposit.** Records a bank deposit into one account (id from List Accounts), from income lines or from received payments sitting in Undeposited Funds (payment ids from List Payments, linked through LinkedTxn). Not idempotent: each call records another deposit. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `depositToAccountId` | string | yes |  | Deposit To Account ID. Bank or other current asset account the money goes into. Use List Accounts to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks deposit lines, e.g. [{"DetailType": "DepositLineDetail", "Amount": 200, "Description": "Cash sale", "DepositLineDetail": {"AccountRef": {"value": "79"}}}]. To deposit a received payment, link it instead: [{"Amount": 50, "LinkedTxn": [{"TxnId": "123", "TxnType": "Payment", "… |
| `txnDate` | string | no |  | Transaction Date. Date of the deposit, YYYY-MM-DD. Defaults to today. |
| `privateNote` | string | no |  | Memo. Internal memo on the deposit. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Deposit`: Deposit
- `Deposit.DepositToAccountRef`: Deposit To Account
- `Deposit.DepositToAccountRef.value`: ID
- `Deposit.DepositToAccountRef.name`: Name
- `Deposit.TotalAmt`: Total Amount (currency)
- `Deposit.domain`: Domain
- `Deposit.sparse`: Sparse Update (boolean)
- `Deposit.Id`: ID
- `Deposit.SyncToken`: Sync Token
- `Deposit.MetaData`: Metadata
- `Deposit.MetaData.CreateTime`: Create Time (datetime)
- `Deposit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Deposit.TxnDate`: Transaction Date (date)
- `Deposit.CurrencyRef`: Currency
- `Deposit.CurrencyRef.value`: ID
- `Deposit.CurrencyRef.name`: Name
- `Deposit.PrivateNote`: Private Note
- `Deposit.TxnTaxDetail`: Transaction Tax Detail
- `Deposit.Line`: Line Items
- `Deposit.Line[].Id`: ID
- `Deposit.Line[].LineNum`: Line Number (number)
- `Deposit.Line[].Description`: Description
- `Deposit.Line[].Amount`: Amount (currency)
- `Deposit.Line[].DetailType`: Detail Type
- `Deposit.Line[].CustomExtensions`: Custom Extensions
- `Deposit.Line[].DepositLineDetail`: Deposit Line Detail
- `Deposit.Line[].DepositLineDetail.AccountRef`: Account
- `Deposit.Line[].DepositLineDetail.AccountRef.value`: ID
- `Deposit.Line[].DepositLineDetail.AccountRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_journal_entry`

**Create Journal Entry.** Creates a journal entry that posts debits and credits directly to accounts (ids from List Accounts); total debits must equal total credits. A line on an Accounts Receivable or Accounts Payable account needs an Entity naming the customer (List Customers) or vendor (List Vendors). Not idempotent: each call posts another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks journal lines, debits and credits balancing, e.g. [{"DetailType": "JournalEntryLineDetail", "Amount": 100, "Description": "Accrual", "JournalEntryLineDetail": {"PostingType": "Debit", "AccountRef": {"value": "39"}}}, {"DetailType": "JournalEntryLineDetail", "Amount": 100, "… |
| `txnDate` | string | no |  | Transaction Date. Date of the entry, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Journal Number. Reference number of the entry. |
| `privateNote` | string | no |  | Memo. Internal memo on the entry. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `JournalEntry`: Journal Entry
- `JournalEntry.Adjustment`: Adjustment (boolean)
- `JournalEntry.TotalAmt`: Total Amount (currency)
- `JournalEntry.domain`: Domain
- `JournalEntry.sparse`: Sparse Update (boolean)
- `JournalEntry.Id`: ID
- `JournalEntry.SyncToken`: Sync Token
- `JournalEntry.MetaData`: Metadata
- `JournalEntry.MetaData.CreateTime`: Create Time (datetime)
- `JournalEntry.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `JournalEntry.DocNumber`: Document Number
- `JournalEntry.TxnDate`: Transaction Date (date)
- `JournalEntry.CurrencyRef`: Currency
- `JournalEntry.CurrencyRef.value`: ID
- `JournalEntry.CurrencyRef.name`: Name
- `JournalEntry.Line`: Line Items
- `JournalEntry.Line[].Id`: ID
- `JournalEntry.Line[].Description`: Description
- `JournalEntry.Line[].Amount`: Amount (currency)
- `JournalEntry.Line[].DetailType`: Detail Type
- `JournalEntry.Line[].JournalEntryLineDetail`: Journal Entry Line Detail
- `JournalEntry.Line[].JournalEntryLineDetail.PostingType`: Posting Type
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef`: Account
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.value`: ID
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.name`: Name
- `JournalEntry.Line[].CustomExtensions`: Custom Extensions
- `JournalEntry.TxnTaxDetail`: Transaction Tax Detail
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_transfer`

**Create Transfer.** Records a transfer of an amount from one balance sheet account to another, such as between two bank accounts or from a bank to a credit card. Both account ids come from List Accounts. Not idempotent: each call records another transfer. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `fromAccountId` | string | yes |  | From Account ID. Account the money leaves. Use List Accounts to find it. |
| `toAccountId` | string | yes |  | To Account ID. Account the money goes into. Use List Accounts to find it. |
| `amount` | number | yes |  | Amount. Amount transferred, a positive number. |
| `txnDate` | string | no |  | Transaction Date. Date of the transfer, YYYY-MM-DD. Defaults to today. |
| `privateNote` | string | no |  | Memo. Internal memo on the transfer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Transfer`: Transfer
- `Transfer.FromAccountRef`: From Account
- `Transfer.FromAccountRef.value`: ID
- `Transfer.FromAccountRef.name`: Name
- `Transfer.ToAccountRef`: To Account
- `Transfer.ToAccountRef.value`: ID
- `Transfer.ToAccountRef.name`: Name
- `Transfer.Amount`: Amount (currency)
- `Transfer.domain`: Domain
- `Transfer.sparse`: Sparse Update (boolean)
- `Transfer.Id`: ID
- `Transfer.SyncToken`: Sync Token
- `Transfer.MetaData`: Metadata
- `Transfer.MetaData.CreateTime`: Create Time (datetime)
- `Transfer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Transfer.TxnDate`: Transaction Date (date)
- `Transfer.CurrencyRef`: Currency
- `Transfer.CurrencyRef.value`: ID
- `Transfer.CurrencyRef.name`: Name
- `Transfer.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_deposit`

**Delete Deposit.** Permanently deletes one deposit; it cannot be restored. Reads the latest SyncToken first. Get the id from List Deposits. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `depositId` | string | yes |  | Deposit ID. QuickBooks deposit id. Use List Deposits to find it. |

Output fields:

- `Deposit`: Deposit
- `Deposit.domain`: Domain
- `Deposit.status`: Status
- `Deposit.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_journal_entry`

**Delete Journal Entry.** Permanently deletes one journal entry; it cannot be restored. Reads the latest SyncToken first. Get the id from List Journal Entries. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `journalEntryId` | string | yes |  | Journal Entry ID. QuickBooks journal entry id. Use List Journal Entries to find it. |

Output fields:

- `JournalEntry`: Journal Entry
- `JournalEntry.domain`: Domain
- `JournalEntry.status`: Status
- `JournalEntry.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_transfer`

**Delete Transfer.** Permanently deletes one transfer; it cannot be restored. Reads the latest SyncToken first. Get the id from List Transfers. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transferId` | string | yes |  | Transfer ID. QuickBooks transfer id. Use List Transfers to find it. |

Output fields:

- `Transfer`: Transfer
- `Transfer.domain`: Domain
- `Transfer.status`: Status
- `Transfer.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_deposit`

**Get Deposit.** Reads one deposit with its deposit-to account, lines, linked payments, total and SyncToken. Get the id from List Deposits or Create Deposit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `depositId` | string | yes |  | Deposit ID. QuickBooks deposit id. Use List Deposits to find it. |

Output fields:

- `Deposit`: Deposit
- `Deposit.DepositToAccountRef`: Deposit To Account
- `Deposit.DepositToAccountRef.value`: ID
- `Deposit.DepositToAccountRef.name`: Name
- `Deposit.TotalAmt`: Total Amount (currency)
- `Deposit.domain`: Domain
- `Deposit.sparse`: Sparse Update (boolean)
- `Deposit.Id`: ID
- `Deposit.SyncToken`: Sync Token
- `Deposit.MetaData`: Metadata
- `Deposit.MetaData.CreateTime`: Create Time (datetime)
- `Deposit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Deposit.TxnDate`: Transaction Date (date)
- `Deposit.CurrencyRef`: Currency
- `Deposit.CurrencyRef.value`: ID
- `Deposit.CurrencyRef.name`: Name
- `Deposit.PrivateNote`: Private Note
- `Deposit.TxnTaxDetail`: Transaction Tax Detail
- `Deposit.Line`: Line Items
- `Deposit.Line[].Id`: ID
- `Deposit.Line[].LineNum`: Line Number (number)
- `Deposit.Line[].Description`: Description
- `Deposit.Line[].Amount`: Amount (currency)
- `Deposit.Line[].DetailType`: Detail Type
- `Deposit.Line[].CustomExtensions`: Custom Extensions
- `Deposit.Line[].DepositLineDetail`: Deposit Line Detail
- `Deposit.Line[].DepositLineDetail.AccountRef`: Account
- `Deposit.Line[].DepositLineDetail.AccountRef.value`: ID
- `Deposit.Line[].DepositLineDetail.AccountRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_journal_entry`

**Get Journal Entry.** Reads one journal entry with its debit and credit lines, total and SyncToken. Get the id from List Journal Entries or Create Journal Entry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `journalEntryId` | string | yes |  | Journal Entry ID. QuickBooks journal entry id. Use List Journal Entries to find it. |

Output fields:

- `JournalEntry`: Journal Entry
- `JournalEntry.Adjustment`: Adjustment (boolean)
- `JournalEntry.TotalAmt`: Total Amount (currency)
- `JournalEntry.domain`: Domain
- `JournalEntry.sparse`: Sparse Update (boolean)
- `JournalEntry.Id`: ID
- `JournalEntry.SyncToken`: Sync Token
- `JournalEntry.MetaData`: Metadata
- `JournalEntry.MetaData.CreateTime`: Create Time (datetime)
- `JournalEntry.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `JournalEntry.DocNumber`: Document Number
- `JournalEntry.TxnDate`: Transaction Date (date)
- `JournalEntry.CurrencyRef`: Currency
- `JournalEntry.CurrencyRef.value`: ID
- `JournalEntry.CurrencyRef.name`: Name
- `JournalEntry.Line`: Line Items
- `JournalEntry.Line[].Id`: ID
- `JournalEntry.Line[].Description`: Description
- `JournalEntry.Line[].Amount`: Amount (currency)
- `JournalEntry.Line[].DetailType`: Detail Type
- `JournalEntry.Line[].JournalEntryLineDetail`: Journal Entry Line Detail
- `JournalEntry.Line[].JournalEntryLineDetail.PostingType`: Posting Type
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef`: Account
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.value`: ID
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.name`: Name
- `JournalEntry.Line[].CustomExtensions`: Custom Extensions
- `JournalEntry.TxnTaxDetail`: Transaction Tax Detail
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_transfer`

**Get Transfer.** Reads one transfer with its from and to accounts, amount and SyncToken. Get the id from List Transfers or Create Transfer. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transferId` | string | yes |  | Transfer ID. QuickBooks transfer id. Use List Transfers to find it. |

Output fields:

- `Transfer`: Transfer
- `Transfer.FromAccountRef`: From Account
- `Transfer.FromAccountRef.value`: ID
- `Transfer.FromAccountRef.name`: Name
- `Transfer.ToAccountRef`: To Account
- `Transfer.ToAccountRef.value`: ID
- `Transfer.ToAccountRef.name`: Name
- `Transfer.Amount`: Amount (currency)
- `Transfer.domain`: Domain
- `Transfer.sparse`: Sparse Update (boolean)
- `Transfer.Id`: ID
- `Transfer.SyncToken`: Sync Token
- `Transfer.MetaData`: Metadata
- `Transfer.MetaData.CreateTime`: Create Time (datetime)
- `Transfer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Transfer.TxnDate`: Transaction Date (date)
- `Transfer.CurrencyRef`: Currency
- `Transfer.CurrencyRef.value`: ID
- `Transfer.CurrencyRef.name`: Name
- `Transfer.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_deposits`

**List Deposits.** Lists deposits one page at a time, with an optional QuickBooks query filter (e.g. "TxnDate >= '2025-01-01'" or "TotalAmt > '100'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Deposit`: Deposit
- `Deposit[].DepositToAccountRef`: Deposit To Account
- `Deposit[].DepositToAccountRef.value`: ID
- `Deposit[].DepositToAccountRef.name`: Name
- `Deposit[].TotalAmt`: Total Amount (currency)
- `Deposit[].domain`: Domain
- `Deposit[].sparse`: Sparse Update (boolean)
- `Deposit[].Id`: ID
- `Deposit[].SyncToken`: Sync Token
- `Deposit[].MetaData`: Metadata
- `Deposit[].MetaData.CreateTime`: Create Time (datetime)
- `Deposit[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Deposit[].TxnDate`: Transaction Date (date)
- `Deposit[].CurrencyRef`: Currency
- `Deposit[].CurrencyRef.value`: ID
- `Deposit[].CurrencyRef.name`: Name
- `Deposit[].PrivateNote`: Private Note
- `Deposit[].TxnTaxDetail`: Transaction Tax Detail
- `Deposit[].Line`: Line Items
- `Deposit[].Line[].Id`: ID
- `Deposit[].Line[].LineNum`: Line Number (number)
- `Deposit[].Line[].Description`: Description
- `Deposit[].Line[].Amount`: Amount (currency)
- `Deposit[].Line[].DetailType`: Detail Type
- `Deposit[].Line[].CustomExtensions`: Custom Extensions
- `Deposit[].Line[].DepositLineDetail`: Deposit Line Detail
- `Deposit[].Line[].DepositLineDetail.AccountRef`: Account
- `Deposit[].Line[].DepositLineDetail.AccountRef.value`: ID
- `Deposit[].Line[].DepositLineDetail.AccountRef.name`: Name
- `Deposit[].Line[].DepositLineDetail.PaymentMethodRef`: Payment Method
- `Deposit[].Line[].DepositLineDetail.PaymentMethodRef.value`: ID
- `Deposit[].Line[].DepositLineDetail.CheckNum`: Check Number
- `Deposit[].Line[].LinkedTxn`: Linked Transactions
- `Deposit[].Line[].LinkedTxn[].TxnId`: Transaction ID
- `Deposit[].Line[].LinkedTxn[].TxnType`: Transaction Type
- `Deposit[].Line[].LinkedTxn[].TxnLineId`: Transaction Line ID
- `Deposit[].CashBack`: Cash Back
- `Deposit[].CashBack.AccountRef`: Account
- `Deposit[].CashBack.AccountRef.value`: ID
- `Deposit[].CashBack.AccountRef.name`: Name
- `Deposit[].CashBack.Amount`: Amount (currency)
- `Deposit[].CashBack.Memo`: Memo
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_journal_entries`

**List Journal Entries.** Lists journal entries one page at a time, with an optional QuickBooks query filter (e.g. "TxnDate >= '2025-01-01'" or "DocNumber = 'JE-12'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `JournalEntry`: Journal Entry
- `JournalEntry[].Adjustment`: Adjustment (boolean)
- `JournalEntry[].TotalAmt`: Total Amount (currency)
- `JournalEntry[].domain`: Domain
- `JournalEntry[].sparse`: Sparse Update (boolean)
- `JournalEntry[].Id`: ID
- `JournalEntry[].SyncToken`: Sync Token
- `JournalEntry[].MetaData`: Metadata
- `JournalEntry[].MetaData.CreateTime`: Create Time (datetime)
- `JournalEntry[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `JournalEntry[].DocNumber`: Document Number
- `JournalEntry[].TxnDate`: Transaction Date (date)
- `JournalEntry[].CurrencyRef`: Currency
- `JournalEntry[].CurrencyRef.value`: ID
- `JournalEntry[].CurrencyRef.name`: Name
- `JournalEntry[].Line`: Line Items
- `JournalEntry[].Line[].Id`: ID
- `JournalEntry[].Line[].Description`: Description
- `JournalEntry[].Line[].Amount`: Amount (currency)
- `JournalEntry[].Line[].DetailType`: Detail Type
- `JournalEntry[].Line[].JournalEntryLineDetail`: Journal Entry Line Detail
- `JournalEntry[].Line[].JournalEntryLineDetail.PostingType`: Posting Type
- `JournalEntry[].Line[].JournalEntryLineDetail.AccountRef`: Account
- `JournalEntry[].Line[].JournalEntryLineDetail.AccountRef.value`: ID
- `JournalEntry[].Line[].JournalEntryLineDetail.AccountRef.name`: Name
- `JournalEntry[].Line[].CustomExtensions`: Custom Extensions
- `JournalEntry[].TxnTaxDetail`: Transaction Tax Detail
- `JournalEntry[].PrivateNote`: Private Note
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_transfers`

**List Transfers.** Lists transfers one page at a time, with an optional QuickBooks query filter (e.g. "TxnDate >= '2025-01-01'" or "Amount > '100'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Transfer`: Transfer
- `Transfer[].FromAccountRef`: From Account
- `Transfer[].FromAccountRef.value`: ID
- `Transfer[].FromAccountRef.name`: Name
- `Transfer[].ToAccountRef`: To Account
- `Transfer[].ToAccountRef.value`: ID
- `Transfer[].ToAccountRef.name`: Name
- `Transfer[].Amount`: Amount (currency)
- `Transfer[].domain`: Domain
- `Transfer[].sparse`: Sparse Update (boolean)
- `Transfer[].Id`: ID
- `Transfer[].SyncToken`: Sync Token
- `Transfer[].MetaData`: Metadata
- `Transfer[].MetaData.CreateTime`: Create Time (datetime)
- `Transfer[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Transfer[].TxnDate`: Transaction Date (date)
- `Transfer[].CurrencyRef`: Currency
- `Transfer[].CurrencyRef.value`: ID
- `Transfer[].CurrencyRef.name`: Name
- `Transfer[].PrivateNote`: Private Note
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_update_deposit`

**Update Deposit.** Changes only the fields you set on one deposit (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Deposit) with your changes. Get the id from List Deposits. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `depositId` | string | yes |  | Deposit ID. QuickBooks deposit id. Use List Deposits to find it. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. New bank or other current asset account. Use List Accounts to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks deposit line format, e.g. [{"DetailType": "DepositLineDetail", "Amount": 200, "DepositLineDetail": {"AccountRef": {"value": "79"}}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `privateNote` | string | no |  | Memo. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Deposit`: Deposit
- `Deposit.DepositToAccountRef`: Deposit To Account
- `Deposit.DepositToAccountRef.value`: ID
- `Deposit.DepositToAccountRef.name`: Name
- `Deposit.TotalAmt`: Total Amount (currency)
- `Deposit.domain`: Domain
- `Deposit.sparse`: Sparse Update (boolean)
- `Deposit.Id`: ID
- `Deposit.SyncToken`: Sync Token
- `Deposit.MetaData`: Metadata
- `Deposit.MetaData.CreateTime`: Create Time (datetime)
- `Deposit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Deposit.TxnDate`: Transaction Date (date)
- `Deposit.CurrencyRef`: Currency
- `Deposit.CurrencyRef.value`: ID
- `Deposit.CurrencyRef.name`: Name
- `Deposit.PrivateNote`: Private Note
- `Deposit.TxnTaxDetail`: Transaction Tax Detail
- `Deposit.Line`: Line Items
- `Deposit.Line[].Id`: ID
- `Deposit.Line[].LineNum`: Line Number (number)
- `Deposit.Line[].Description`: Description
- `Deposit.Line[].Amount`: Amount (currency)
- `Deposit.Line[].DetailType`: Detail Type
- `Deposit.Line[].CustomExtensions`: Custom Extensions
- `Deposit.Line[].DepositLineDetail`: Deposit Line Detail
- `Deposit.Line[].DepositLineDetail.AccountRef`: Account
- `Deposit.Line[].DepositLineDetail.AccountRef.value`: ID
- `Deposit.Line[].DepositLineDetail.AccountRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_journal_entry`

**Update Journal Entry.** Changes only the fields you set on one journal entry (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full balanced list (from Get Journal Entry) with your changes. Get the id from List Journal Entries. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `journalEntryId` | string | yes |  | Journal Entry ID. QuickBooks journal entry id. Use List Journal Entries to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line; debits must equal credits, e.g. [{"DetailType": "JournalEntryLineDetail", "Amount": 100, "JournalEntryLineDetail": {"PostingType": "Debit", "AccountRef": {"value": "39"}}}, {"DetailType": "JournalEntryLineDetail", "Amount": 100, "JournalEntryLineDetail": {"Posti… |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Journal Number. New reference number. |
| `privateNote` | string | no |  | Memo. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `JournalEntry`: Journal Entry
- `JournalEntry.Adjustment`: Adjustment (boolean)
- `JournalEntry.TotalAmt`: Total Amount (currency)
- `JournalEntry.domain`: Domain
- `JournalEntry.sparse`: Sparse Update (boolean)
- `JournalEntry.Id`: ID
- `JournalEntry.SyncToken`: Sync Token
- `JournalEntry.MetaData`: Metadata
- `JournalEntry.MetaData.CreateTime`: Create Time (datetime)
- `JournalEntry.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `JournalEntry.DocNumber`: Document Number
- `JournalEntry.TxnDate`: Transaction Date (date)
- `JournalEntry.CurrencyRef`: Currency
- `JournalEntry.CurrencyRef.value`: ID
- `JournalEntry.CurrencyRef.name`: Name
- `JournalEntry.Line`: Line Items
- `JournalEntry.Line[].Id`: ID
- `JournalEntry.Line[].Description`: Description
- `JournalEntry.Line[].Amount`: Amount (currency)
- `JournalEntry.Line[].DetailType`: Detail Type
- `JournalEntry.Line[].JournalEntryLineDetail`: Journal Entry Line Detail
- `JournalEntry.Line[].JournalEntryLineDetail.PostingType`: Posting Type
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef`: Account
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.value`: ID
- `JournalEntry.Line[].JournalEntryLineDetail.AccountRef.name`: Name
- `JournalEntry.Line[].CustomExtensions`: Custom Extensions
- `JournalEntry.TxnTaxDetail`: Transaction Tax Detail
- `JournalEntry.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_transfer`

**Update Transfer.** Changes only the fields you set on one transfer (a sparse update); the latest SyncToken is read first. Get the id from List Transfers and account ids from List Accounts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transferId` | string | yes |  | Transfer ID. QuickBooks transfer id. Use List Transfers to find it. |
| `fromAccountId` | string | no |  | From Account ID. New account the money leaves. Use List Accounts to find it. |
| `toAccountId` | string | no |  | To Account ID. New account the money goes into. Use List Accounts to find it. |
| `amount` | number | no |  | Amount. New amount, a positive number. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `privateNote` | string | no |  | Memo. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Transfer`: Transfer
- `Transfer.FromAccountRef`: From Account
- `Transfer.FromAccountRef.value`: ID
- `Transfer.FromAccountRef.name`: Name
- `Transfer.ToAccountRef`: To Account
- `Transfer.ToAccountRef.value`: ID
- `Transfer.ToAccountRef.name`: Name
- `Transfer.Amount`: Amount (currency)
- `Transfer.domain`: Domain
- `Transfer.sparse`: Sparse Update (boolean)
- `Transfer.Id`: ID
- `Transfer.SyncToken`: Sync Token
- `Transfer.MetaData`: Metadata
- `Transfer.MetaData.CreateTime`: Create Time (datetime)
- `Transfer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Transfer.TxnDate`: Transaction Date (date)
- `Transfer.CurrencyRef`: Currency
- `Transfer.CurrencyRef.value`: ID
- `Transfer.CurrencyRef.name`: Name
- `Transfer.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_company_info`

**Get Company Info.** Reads the connected company's profile: names, addresses, email, phone, country, fiscal year start and SyncToken. Takes no input; the company is the one on the connection. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `CompanyInfo`: Company Info
- `CompanyInfo.CompanyName`: Company Name
- `CompanyInfo.LegalName`: Legal Name
- `CompanyInfo.CompanyAddr`: Company Address
- `CompanyInfo.CompanyAddr.Id`: ID
- `CompanyInfo.CompanyAddr.Line1`: Address Line 1
- `CompanyInfo.CompanyAddr.City`: City
- `CompanyInfo.CompanyAddr.CountrySubDivisionCode`: State or Region
- `CompanyInfo.CompanyAddr.PostalCode`: Postal Code
- `CompanyInfo.CustomerCommunicationAddr`: Customer Communication Address
- `CompanyInfo.CustomerCommunicationAddr.Id`: ID
- `CompanyInfo.CustomerCommunicationAddr.Line1`: Address Line 1
- `CompanyInfo.CustomerCommunicationAddr.City`: City
- `CompanyInfo.CustomerCommunicationAddr.CountrySubDivisionCode`: State or Region
- `CompanyInfo.CustomerCommunicationAddr.PostalCode`: Postal Code
- `CompanyInfo.LegalAddr`: Legal Address
- `CompanyInfo.LegalAddr.Id`: ID
- `CompanyInfo.LegalAddr.Line1`: Address Line 1
- `CompanyInfo.LegalAddr.City`: City
- `CompanyInfo.LegalAddr.CountrySubDivisionCode`: State or Region
- `CompanyInfo.LegalAddr.PostalCode`: Postal Code
- `CompanyInfo.CustomerCommunicationEmailAddr`: Customer Communication Email Address
- `CompanyInfo.CustomerCommunicationEmailAddr.Address`: Email Address (email)
- `CompanyInfo.PrimaryPhone`: Primary Phone
- `CompanyInfo.CompanyStartDate`: Company Start Date (date)
- `CompanyInfo.FiscalYearStartMonth`: Fiscal Year Start Month
- `CompanyInfo.Country`: Country
- `CompanyInfo.Email`: Email
- `CompanyInfo.Email.Address`: Email Address (email)
- `CompanyInfo.WebAddr`: Web Address
- `CompanyInfo.SupportedLanguages`: Supported Languages
- `CompanyInfo.DefaultTimeZone`: Default Time Zone
- `CompanyInfo.NameValue`: Name-Value Pairs
- `CompanyInfo.NameValue[].Name`: Name
- `CompanyInfo.NameValue[].Value`: Value
- `CompanyInfo.domain`: Domain
- `CompanyInfo.sparse`: Sparse Update (boolean)
- `CompanyInfo.Id`: ID
- `CompanyInfo.SyncToken`: Sync Token
- `CompanyInfo.MetaData`: Metadata
- `CompanyInfo.MetaData.CreateTime`: Create Time (datetime)
- `CompanyInfo.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_exchange_rate`

**Get Exchange Rate.** Reads the exchange rate from one currency to the home currency on a date (today when no date is set). Needs multicurrency on; use List Exchange Rates to see many currencies or dates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sourceCurrencyCode` | string | yes |  | Source Currency Code. Three-letter ISO 4217 code of the currency to convert from, e.g. EUR. |
| `asOfDate` | string | no |  | As Of Date. Date of the rate, YYYY-MM-DD. Defaults to today. |

Output fields:

- `ExchangeRate`: Exchange Rate
- `ExchangeRate.SourceCurrencyCode`: Source Currency Code
- `ExchangeRate.TargetCurrencyCode`: Target Currency Code
- `ExchangeRate.Rate`: Rate (number)
- `ExchangeRate.AsOfDate`: As Of Date (date)
- `ExchangeRate.MetaData`: Metadata
- `ExchangeRate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `ExchangeRate.domain`: Domain
- `ExchangeRate.sparse`: Sparse Update (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_preferences`

**Get Preferences.** Reads the connected company's settings: accounting (class and location tracking), sales forms, products and services, vendors and purchases, time tracking, tax, currency and email messages. Use it to check whether a feature is on before calling actions that need it. Takes no input. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `Preferences`: Preferences
- `Preferences.AccountingInfoPrefs`: Accounting Info Preferences
- `Preferences.AccountingInfoPrefs.UseAccountNumbers`: Use Account Numbers (boolean)
- `Preferences.AccountingInfoPrefs.TrackDepartments`: Track Departments (boolean)
- `Preferences.AccountingInfoPrefs.ClassTrackingPerTxn`: Class Tracking Per Transaction (boolean)
- `Preferences.AccountingInfoPrefs.ClassTrackingPerTxnLine`: Class Tracking Per Transaction Line (boolean)
- `Preferences.AccountingInfoPrefs.FirstMonthOfFiscalYear`: First Month Of Fiscal Year
- `Preferences.AccountingInfoPrefs.TaxYearMonth`: Tax Year Month
- `Preferences.AccountingInfoPrefs.TaxForm`: Tax Form
- `Preferences.AccountingInfoPrefs.CustomerTerminology`: Customer Terminology
- `Preferences.ProductAndServicesPrefs`: Product And Services Preferences
- `Preferences.ProductAndServicesPrefs.ForSales`: For Sales (boolean)
- `Preferences.ProductAndServicesPrefs.ForPurchase`: For Purchase (boolean)
- `Preferences.ProductAndServicesPrefs.QuantityWithPriceAndRate`: Quantity With Price And Rate (boolean)
- `Preferences.ProductAndServicesPrefs.QuantityOnHand`: Quantity On Hand (boolean)
- `Preferences.ProductAndServicesPrefs.RevenueRecognition`: Revenue Recognition (boolean)
- `Preferences.ProductAndServicesPrefs.RevenueRecognitionFrequency`: Revenue Recognition Frequency
- `Preferences.SalesFormsPrefs`: Sales Forms Preferences
- `Preferences.SalesFormsPrefs.UsingProgressInvoicing`: Using Progress Invoicing (boolean)
- `Preferences.SalesFormsPrefs.CustomField`: Custom Fields
- `Preferences.SalesFormsPrefs.CustomField[].CustomField`: Custom Fields
- `Preferences.SalesFormsPrefs.CustomField[].CustomField[].Name`: Name
- `Preferences.SalesFormsPrefs.CustomField[].CustomField[].Type`: Type
- `Preferences.SalesFormsPrefs.CustomField[].CustomField[].BooleanValue`: Boolean Value (boolean)
- `Preferences.SalesFormsPrefs.CustomTxnNumbers`: Custom Transaction Numbers (boolean)
- `Preferences.SalesFormsPrefs.EmailCopyToCompany`: Email Copy To Company (boolean)
- `Preferences.SalesFormsPrefs.AllowDeposit`: Allow Deposit (boolean)
- `Preferences.SalesFormsPrefs.AllowDiscount`: Allow Discount (boolean)
- `Preferences.SalesFormsPrefs.DefaultDiscountAccount`: Default Discount Account
- `Preferences.SalesFormsPrefs.AllowEstimates`: Allow Estimates (boolean)
- `Preferences.SalesFormsPrefs.ETransactionEnabledStatus`: E-Transaction Status
- `Preferences.SalesFormsPrefs.ETransactionAttachPDF`: Attach PDF to E-Transactions (boolean)
- `Preferences.SalesFormsPrefs.ETransactionPaymentEnabled`: E-Transaction Payments Enabled (boolean)
- `Preferences.SalesFormsPrefs.IPNSupportEnabled`: IPN Support Enabled (boolean)
- `Preferences.SalesFormsPrefs.AllowServiceDate`: Allow Service Date (boolean)
- `Preferences.SalesFormsPrefs.AllowShipping`: Allow Shipping (boolean)
- `Preferences.SalesFormsPrefs.DefaultTerms`: Default Terms
- `Preferences.SalesFormsPrefs.DefaultTerms.value`: Value
- `Preferences.SalesFormsPrefs.AutoApplyCredit`: Auto Apply Credit (boolean)
- `Preferences.SalesFormsPrefs.AutoApplyPayments`: Auto Apply Payments (boolean)
- `Preferences.SalesFormsPrefs.UsingPriceLevels`: Using Price Levels (boolean)
- `Preferences.SalesFormsPrefs.DefaultCustomerMessage`: Default Customer Message
- `Preferences.EmailMessagesPrefs`: Email Messages Preferences
- `Preferences.EmailMessagesPrefs.InvoiceMessage`: Invoice Message
- `Preferences.EmailMessagesPrefs.InvoiceMessage.Subject`: Subject
- `Preferences.EmailMessagesPrefs.InvoiceMessage.Message`: Message
- `Preferences.EmailMessagesPrefs.EstimateMessage`: Estimate Message
- `Preferences.EmailMessagesPrefs.EstimateMessage.Subject`: Subject
- `Preferences.EmailMessagesPrefs.EstimateMessage.Message`: Message
- `Preferences.EmailMessagesPrefs.SalesReceiptMessage`: Sales Receipt Message
- `Preferences.EmailMessagesPrefs.SalesReceiptMessage.Subject`: Subject
- `Preferences.EmailMessagesPrefs.SalesReceiptMessage.Message`: Message
- `Preferences.EmailMessagesPrefs.StatementMessage`: Statement Message
- `Preferences.EmailMessagesPrefs.StatementMessage.Subject`: Subject
- `Preferences.EmailMessagesPrefs.StatementMessage.Message`: Message
- `Preferences.VendorAndPurchasesPrefs`: Vendor And Purchases Preferences
- `Preferences.VendorAndPurchasesPrefs.TrackingByCustomer`: Tracking By Customer (boolean)
- `Preferences.VendorAndPurchasesPrefs.BillableExpenseTracking`: Billable Expense Tracking (boolean)
- `Preferences.VendorAndPurchasesPrefs.POCustomField`: PO Custom Field
- `Preferences.VendorAndPurchasesPrefs.POCustomField[].CustomField`: Custom Fields
- `Preferences.VendorAndPurchasesPrefs.POCustomField[].CustomField[].Name`: Name
- `Preferences.VendorAndPurchasesPrefs.POCustomField[].CustomField[].Type`: Type
- `Preferences.VendorAndPurchasesPrefs.POCustomField[].CustomField[].BooleanValue`: Boolean Value (boolean)
- `Preferences.TimeTrackingPrefs`: Time Tracking Preferences
- `Preferences.TimeTrackingPrefs.UseServices`: Use Services (boolean)
- `Preferences.TimeTrackingPrefs.DefaultTimeItem`: Default Time Item
- `Preferences.TimeTrackingPrefs.DefaultTimeItem.value`: Value
- `Preferences.TimeTrackingPrefs.BillCustomers`: Bill Customers (boolean)
- `Preferences.TimeTrackingPrefs.ShowBillRateToAll`: Show Bill Rate To All (boolean)
- `Preferences.TimeTrackingPrefs.WorkWeekStartDate`: Work Week Start Date
- `Preferences.TimeTrackingPrefs.MarkTimeEntriesBillable`: Mark Time Entries Billable (boolean)
- `Preferences.TaxPrefs`: Tax Preferences
- `Preferences.TaxPrefs.UsingSalesTax`: Using Sales Tax (boolean)
- `Preferences.TaxPrefs.TaxGroupCodeRef`: Tax Group Code
- `Preferences.TaxPrefs.TaxGroupCodeRef.value`: ID
- `Preferences.CurrencyPrefs`: Currency Preferences
- `Preferences.CurrencyPrefs.MultiCurrencyEnabled`: Multi Currency Enabled (boolean)
- `Preferences.CurrencyPrefs.HomeCurrency`: Home Currency
- `Preferences.CurrencyPrefs.HomeCurrency.value`: Value
- `Preferences.ReportPrefs`: Report Preferences
- `Preferences.ReportPrefs.ReportBasis`: Report Basis
- `Preferences.ReportPrefs.CalcAgingReportFromTxnDate`: Calc Aging Report From Transaction Date (boolean)
- `Preferences.OtherPrefs`: Other Preferences
- `Preferences.OtherPrefs.NameValue`: Name-Value Pairs
- `Preferences.OtherPrefs.NameValue[].Name`: Name
- `Preferences.OtherPrefs.NameValue[].Value`: Value
- `Preferences.domain`: Domain
- `Preferences.sparse`: Sparse Update (boolean)
- `Preferences.Id`: ID
- `Preferences.SyncToken`: Sync Token
- `Preferences.MetaData`: Metadata
- `Preferences.MetaData.CreateTime`: Create Time (datetime)
- `Preferences.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_exchange_rates`

**List Exchange Rates.** Lists currency exchange rates against the home currency, with an optional QuickBooks query filter (e.g. "SourceCurrencyCode = 'EUR'" or "AsOfDate = '2025-01-01'") and sort. Needs multicurrency on, which can't be turned off once enabled; use Get Exchange Rate for one currency on one date. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `ExchangeRate`: Exchange Rate
- `ExchangeRate[].SourceCurrencyCode`: Source Currency Code
- `ExchangeRate[].TargetCurrencyCode`: Target Currency Code
- `ExchangeRate[].Rate`: Rate (number)
- `ExchangeRate[].AsOfDate`: As Of Date (date)
- `ExchangeRate[].MetaData`: Metadata
- `ExchangeRate[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_create_bill_payment`

**Create Bill Payment.** Records a payment to a vendor by check (from a bank account) or credit card, applied to the bills in Lines. Needs the vendor id (from List Vendors), bill ids (from List Bills) and the paying account id (from List Accounts). Not idempotent: each call records a new payment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |
| `payType` | string | yes |  | Pay Type. Check pays from a bank account, CreditCard from a credit card account. One of `"Check"`, `"CreditCard"`. |
| `paymentAccountId` | string | yes |  | Payment Account ID. Bank account id for Check, or credit card account id for CreditCard. Use List Accounts to find it. |
| `totalAmt` | number | yes |  | Total Amount. Total amount paid. Must equal the sum of the line amounts. |
| `lines` | JSON | yes |  | Lines. JSON array of the bills being paid, e.g. [{"Amount": 200, "LinkedTxn": [{"TxnId": "145", "TxnType": "Bill"}]}]. A vendor credit can be applied with "TxnType": "VendorCredit". |
| `txnDate` | string | no |  | Transaction Date. Date of the payment, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Reference Number. Check number or other reference for the payment. |
| `privateNote` | string | no |  | Private Note. Internal memo, not shown to the vendor. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment.VendorRef`: Vendor
- `BillPayment.VendorRef.value`: ID
- `BillPayment.VendorRef.name`: Name
- `BillPayment.PayType`: Pay Type
- `BillPayment.TotalAmt`: Total Amount (currency)
- `BillPayment.domain`: Domain
- `BillPayment.sparse`: Sparse Update (boolean)
- `BillPayment.Id`: ID
- `BillPayment.SyncToken`: Sync Token
- `BillPayment.MetaData`: Metadata
- `BillPayment.MetaData.CreateTime`: Create Time (datetime)
- `BillPayment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `BillPayment.TxnDate`: Transaction Date (date)
- `BillPayment.CurrencyRef`: Currency
- `BillPayment.CurrencyRef.value`: ID
- `BillPayment.CurrencyRef.name`: Name
- `BillPayment.CheckPayment`: Check Payment
- `BillPayment.CheckPayment.BankAccountRef`: Bank Account
- `BillPayment.CheckPayment.BankAccountRef.value`: ID
- `BillPayment.CheckPayment.BankAccountRef.name`: Name
- `BillPayment.CheckPayment.PrintStatus`: Print Status
- `BillPayment.Line`: Line Items
- `BillPayment.Line[].Amount`: Amount (currency)
- `BillPayment.Line[].LinkedTxn`: Linked Transactions
- `BillPayment.Line[].LinkedTxn[].TxnId`: Transaction ID
- `BillPayment.Line[].LinkedTxn[].TxnType`: Transaction Type
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_bill`

**Create Bill.** Creates a bill, an amount owed to a vendor (accounts payable). Needs the vendor id (from List Vendors) and at least one line; expense account ids come from List Accounts and item ids from List Items. Pay it with Create Bill Payment. Not idempotent: each call creates a new bill. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 200, "Description": "Office rent", "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "7"}}}]. For items use "ItemBasedExpenseLineDetail": {"ItemRef": {"value": "1"}, "Qty": 2, "UnitPrice":… |
| `txnDate` | string | no |  | Transaction Date. Date of the bill, YYYY-MM-DD. Defaults to today. |
| `dueDate` | string | no |  | Due Date. Date the bill is due, YYYY-MM-DD. Defaults from the terms or the transaction date. |
| `docNumber` | string | no |  | Bill Number. The vendor's reference number for the bill. |
| `salesTermId` | string | no |  | Term ID. Payment terms id. Use List Terms to find it. |
| `apAccountId` | string | no |  | AP Account ID. Accounts payable account id, when the company has more than one. Use List Accounts to find it. |
| `privateNote` | string | no |  | Private Note. Internal memo, not shown to the vendor. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Bill`: Bill
- `Bill.SalesTermRef`: Sales Term
- `Bill.SalesTermRef.value`: ID
- `Bill.DueDate`: Due Date (date)
- `Bill.Balance`: Balance (currency)
- `Bill.domain`: Domain
- `Bill.sparse`: Sparse Update (boolean)
- `Bill.Id`: ID
- `Bill.SyncToken`: Sync Token
- `Bill.MetaData`: Metadata
- `Bill.MetaData.CreateTime`: Create Time (datetime)
- `Bill.MetaData.LastModifiedByRef`: Last Modified By
- `Bill.MetaData.LastModifiedByRef.value`: ID
- `Bill.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Bill.TxnDate`: Transaction Date (date)
- `Bill.CurrencyRef`: Currency
- `Bill.CurrencyRef.value`: ID
- `Bill.CurrencyRef.name`: Name
- `Bill.Line`: Line Items
- `Bill.Line[].Id`: ID
- `Bill.Line[].LineNum`: Line Number (number)
- `Bill.Line[].Description`: Description
- `Bill.Line[].Amount`: Amount (currency)
- `Bill.Line[].LinkedTxn`: Linked Transactions
- `Bill.Line[].DetailType`: Detail Type
- `Bill.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Bill.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Bill.Line[].CustomExtensions`: Custom Extensions
- `Bill.VendorRef`: Vendor
- `Bill.VendorRef.value`: ID
- `Bill.VendorRef.name`: Name
- `Bill.APAccountRef`: AP Account
- `Bill.APAccountRef.value`: ID
- `Bill.APAccountRef.name`: Name
- `Bill.TotalAmt`: Total Amount (currency)
- `Bill.LinkedTxn`: Linked Transactions
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_credit_card_payment`

**Create Credit Card Payment.** Records a payment from a bank account toward a credit card account's balance; for a charge on the card use Create Purchase instead. Both account ids come from List Accounts. Not idempotent: each call records a new payment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditCardAccountId` | string | yes |  | Credit Card Account ID. Id of the credit card account being paid. Use List Accounts (AccountType = 'Credit Card') to find it. |
| `bankAccountId` | string | yes |  | Bank Account ID. Id of the bank account the payment comes from. Use List Accounts (AccountType = 'Bank') to find it. |
| `amount` | number | yes |  | Amount. Amount paid to the credit card. |
| `txnDate` | string | no |  | Transaction Date. Date of the payment, YYYY-MM-DD. Defaults to today. |
| `privateNote` | string | no |  | Private Note. Internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `CreditCardPaymentTxn`: Credit Card Payment Transaction
- `CreditCardPaymentTxn.CreditCardAccountRef`: Credit Card Account
- `CreditCardPaymentTxn.CreditCardAccountRef.value`: ID
- `CreditCardPaymentTxn.CreditCardAccountRef.name`: Name
- `CreditCardPaymentTxn.BankAccountRef`: Bank Account
- `CreditCardPaymentTxn.BankAccountRef.value`: ID
- `CreditCardPaymentTxn.BankAccountRef.name`: Name
- `CreditCardPaymentTxn.Amount`: Amount (currency)
- `CreditCardPaymentTxn.PrintStatus`: Print Status
- `CreditCardPaymentTxn.domain`: Domain
- `CreditCardPaymentTxn.sparse`: Sparse Update (boolean)
- `CreditCardPaymentTxn.Id`: ID
- `CreditCardPaymentTxn.SyncToken`: Sync Token
- `CreditCardPaymentTxn.MetaData`: Metadata
- `CreditCardPaymentTxn.MetaData.CreateTime`: Create Time (datetime)
- `CreditCardPaymentTxn.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditCardPaymentTxn.TxnDate`: Transaction Date (date)
- `CreditCardPaymentTxn.CurrencyRef`: Currency
- `CreditCardPaymentTxn.CurrencyRef.value`: ID
- `CreditCardPaymentTxn.CurrencyRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_purchase_order`

**Create Purchase Order.** Creates a purchase order, an order to a vendor that does not affect the books until it becomes a bill. Needs the vendor id (from List Vendors) and at least one line; item ids come from List Items and account ids from List Accounts. Email it with Send Purchase Order. Not idempotent: each call creates a new purchase order. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "ItemBasedExpenseLineDetail", "Amount": 100, "Description": "Widgets", "ItemBasedExpenseLineDetail": {"ItemRef": {"value": "1"}, "Qty": 10, "UnitPrice": 10}}]. Amount must equal Qty x UnitPrice. For an account line use "AccountBasedExpense… |
| `txnDate` | string | no |  | Transaction Date. Date of the purchase order, YYYY-MM-DD. Defaults to today. |
| `dueDate` | string | no |  | Due Date. Date the order is expected, YYYY-MM-DD. |
| `docNumber` | string | no |  | PO Number. Reference number shown on the purchase order. QuickBooks assigns one when empty and custom numbering is off. |
| `poEmail` | string | no |  | Vendor Email. Email address the purchase order is sent to with Send Purchase Order. |
| `apAccountId` | string | no |  | AP Account ID. Accounts payable account id, when the company has more than one. Use List Accounts to find it. |
| `memo` | string | no |  | Vendor Message. Message to the vendor, shown on the purchase order. |
| `privateNote` | string | no |  | Private Note. Internal memo, not shown to the vendor. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder.POEmail`: Purchase Order Email
- `PurchaseOrder.POEmail.Address`: Email Address (email)
- `PurchaseOrder.EmailStatus`: Email Status
- `PurchaseOrder.POStatus`: PO Status
- `PurchaseOrder.domain`: Domain
- `PurchaseOrder.sparse`: Sparse Update (boolean)
- `PurchaseOrder.Id`: ID
- `PurchaseOrder.SyncToken`: Sync Token
- `PurchaseOrder.MetaData`: Metadata
- `PurchaseOrder.MetaData.CreateTime`: Create Time (datetime)
- `PurchaseOrder.MetaData.LastModifiedByRef`: Last Modified By
- `PurchaseOrder.MetaData.LastModifiedByRef.value`: ID
- `PurchaseOrder.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `PurchaseOrder.CustomField`: Custom Fields
- `PurchaseOrder.DocNumber`: Document Number
- `PurchaseOrder.TxnDate`: Transaction Date (date)
- `PurchaseOrder.CurrencyRef`: Currency
- `PurchaseOrder.CurrencyRef.value`: ID
- `PurchaseOrder.CurrencyRef.name`: Name
- `PurchaseOrder.LinkedTxn`: Linked Transactions
- `PurchaseOrder.Line`: Line Items
- `PurchaseOrder.Line[].Id`: ID
- `PurchaseOrder.Line[].LineNum`: Line Number (number)
- `PurchaseOrder.Line[].Amount`: Amount (currency)
- `PurchaseOrder.Line[].DetailType`: Detail Type
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail`: Item Based Expense Line Detail
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.BillableStatus`: Billable Status
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef`: Item
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.value`: ID
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.name`: Name
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.UnitPrice`: Unit Price (currency)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.Qty`: Quantity (number)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `PurchaseOrder.Line[].CustomExtensions`: Custom Extensions
- `PurchaseOrder.VendorRef`: Vendor
- `PurchaseOrder.VendorRef.value`: ID
- `PurchaseOrder.VendorRef.name`: Name
- `PurchaseOrder.APAccountRef`: AP Account
- `PurchaseOrder.APAccountRef.value`: ID
- `PurchaseOrder.APAccountRef.name`: Name
- `PurchaseOrder.TotalAmt`: Total Amount (currency)
- `PurchaseOrder.Memo`: Memo
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_purchase`

**Create Purchase.** Records money already spent (a cash expense, a check or a credit card charge) from a bank or credit card account; for an amount owed to pay later use Create Bill. Account ids come from List Accounts, payee ids from List Vendors, List Customers or List Employees. Not idempotent: each call records a new purchase. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentType` | string | yes |  | Payment Type. How it was paid. Cash and Check need a bank account, CreditCard a credit card account. One of `"Cash"`, `"Check"`, `"CreditCard"`. |
| `accountId` | string | yes |  | Payment Account ID. Bank or credit card account the money came from. Use List Accounts to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 45.5, "Description": "Team lunch", "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "13"}}}]. For items use "ItemBasedExpenseLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice"… |
| `payeeId` | string | no |  | Payee ID. Id of who was paid; set Payee Type with it. Use List Vendors, List Customers or List Employees to find it. |
| `payeeType` | string | no |  | Payee Type. Kind of payee that Payee ID refers to. One of `"Vendor"`, `"Customer"`, `"Employee"`. |
| `txnDate` | string | no |  | Transaction Date. Date of the purchase, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Reference Number. Check number or other reference. |
| `paymentMethodId` | string | no |  | Payment Method ID. Payment method id. Use List Payment Methods to find it. |
| `privateNote` | string | no |  | Private Note. Internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Purchase`: Purchase
- `Purchase.AccountRef`: Account
- `Purchase.AccountRef.value`: ID
- `Purchase.AccountRef.name`: Name
- `Purchase.PaymentType`: Payment Type
- `Purchase.EntityRef`: Entity
- `Purchase.EntityRef.value`: ID
- `Purchase.EntityRef.name`: Name
- `Purchase.EntityRef.type`: Type
- `Purchase.TotalAmt`: Total Amount (currency)
- `Purchase.PurchaseEx`: Purchase Details
- `Purchase.PurchaseEx.any`: Any
- `Purchase.PurchaseEx.any[].name`: Name
- `Purchase.PurchaseEx.any[].declaredType`: Declared Type
- `Purchase.PurchaseEx.any[].scope`: Scope
- `Purchase.PurchaseEx.any[].value`: Value
- `Purchase.PurchaseEx.any[].value.Name`: Name
- `Purchase.PurchaseEx.any[].value.Value`: Value
- `Purchase.PurchaseEx.any[].nil`: Nil (boolean)
- `Purchase.PurchaseEx.any[].globalScope`: Global Scope (boolean)
- `Purchase.PurchaseEx.any[].typeSubstituted`: Type Substituted (boolean)
- `Purchase.domain`: Domain
- `Purchase.sparse`: Sparse Update (boolean)
- `Purchase.Id`: ID
- `Purchase.SyncToken`: Sync Token
- `Purchase.MetaData`: Metadata
- `Purchase.MetaData.CreateTime`: Create Time (datetime)
- `Purchase.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Purchase.TxnDate`: Transaction Date (date)
- `Purchase.CurrencyRef`: Currency
- `Purchase.CurrencyRef.value`: ID
- `Purchase.CurrencyRef.name`: Name
- `Purchase.Line`: Line Items
- `Purchase.Line[].Id`: ID
- `Purchase.Line[].Description`: Description
- `Purchase.Line[].Amount`: Amount (currency)
- `Purchase.Line[].DetailType`: Detail Type
- `Purchase.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Purchase.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Purchase.Line[].CustomExtensions`: Custom Extensions
- `Purchase.CustomField`: Custom Fields
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_vendor_credit`

**Create Vendor Credit.** Creates a vendor credit, a refund or credit a vendor owes you that reduces what you owe on bills. Needs the vendor id (from List Vendors) and at least one line; expense account ids come from List Accounts and item ids from List Items. Not idempotent: each call creates a new vendor credit. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 50, "Description": "Returned supplies", "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "7"}}}]. For items use "ItemBasedExpenseLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPr… |
| `txnDate` | string | no |  | Transaction Date. Date of the vendor credit, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Reference Number. Reference number for the vendor credit. |
| `apAccountId` | string | no |  | AP Account ID. Accounts payable account id, when the company has more than one. Use List Accounts to find it. |
| `privateNote` | string | no |  | Private Note. Internal memo, not shown to the vendor. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `VendorCredit`: Vendor Credit
- `VendorCredit.Balance`: Balance (currency)
- `VendorCredit.domain`: Domain
- `VendorCredit.sparse`: Sparse Update (boolean)
- `VendorCredit.Id`: ID
- `VendorCredit.SyncToken`: Sync Token
- `VendorCredit.MetaData`: Metadata
- `VendorCredit.MetaData.CreateTime`: Create Time (datetime)
- `VendorCredit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `VendorCredit.TxnDate`: Transaction Date (date)
- `VendorCredit.CurrencyRef`: Currency
- `VendorCredit.CurrencyRef.value`: ID
- `VendorCredit.CurrencyRef.name`: Name
- `VendorCredit.Line`: Line Items
- `VendorCredit.Line[].Id`: ID
- `VendorCredit.Line[].LineNum`: Line Number (number)
- `VendorCredit.Line[].Description`: Description
- `VendorCredit.Line[].Amount`: Amount (currency)
- `VendorCredit.Line[].DetailType`: Detail Type
- `VendorCredit.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `VendorCredit.Line[].CustomExtensions`: Custom Extensions
- `VendorCredit.VendorRef`: Vendor
- `VendorCredit.VendorRef.value`: ID
- `VendorCredit.VendorRef.name`: Name
- `VendorCredit.APAccountRef`: AP Account
- `VendorCredit.APAccountRef.value`: ID
- `VendorCredit.APAccountRef.name`: Name
- `VendorCredit.TotalAmt`: Total Amount (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_bill_payment`

**Delete Bill Payment.** Permanently deletes one bill payment; it cannot be restored. Reads the latest SyncToken first. The bills it paid become open again; use Void Bill Payment instead to keep the payment on record at zero. Get the id from List Bill Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billPaymentId` | string | yes |  | Bill Payment ID. QuickBooks bill payment id. Use List Bill Payments to find it. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment.domain`: Domain
- `BillPayment.status`: Status
- `BillPayment.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_bill`

**Delete Bill.** Permanently deletes one bill; it cannot be restored. Reads the latest SyncToken first. Get the id from List Bills. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billId` | string | yes |  | Bill ID. QuickBooks bill id. Use List Bills to find it. |

Output fields:

- `Bill`: Bill
- `Bill.domain`: Domain
- `Bill.status`: Status
- `Bill.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_credit_card_payment`

**Delete Credit Card Payment.** Permanently deletes one credit card payment; it cannot be restored. Reads the latest SyncToken first. Get the id from List Credit Card Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditCardPaymentId` | string | yes |  | Credit Card Payment ID. QuickBooks credit card payment id. Use List Credit Card Payments to find it. |

Output fields:

- `CreditCardPaymentTxn`: Credit Card Payment Transaction
- `CreditCardPaymentTxn.domain`: Domain
- `CreditCardPaymentTxn.status`: Status
- `CreditCardPaymentTxn.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_purchase_order`

**Delete Purchase Order.** Permanently deletes one purchase order; it cannot be restored. Reads the latest SyncToken first. Get the id from List Purchase Orders. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | string | yes |  | Purchase Order ID. QuickBooks purchase order id. Use List Purchase Orders to find it. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder.domain`: Domain
- `PurchaseOrder.status`: Status
- `PurchaseOrder.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_purchase`

**Delete Purchase.** Permanently deletes one purchase; it cannot be restored. Reads the latest SyncToken first. Get the id from List Purchases. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseId` | string | yes |  | Purchase ID. QuickBooks purchase id. Use List Purchases to find it. |

Output fields:

- `Purchase`: Purchase
- `Purchase.domain`: Domain
- `Purchase.status`: Status
- `Purchase.Id`: ID
- `Purchase.CustomField`: Custom Fields
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_vendor_credit`

**Delete Vendor Credit.** Permanently deletes one vendor credit; it cannot be restored. Reads the latest SyncToken first. Get the id from List Vendor Credits. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorCreditId` | string | yes |  | Vendor Credit ID. QuickBooks vendor credit id. Use List Vendor Credits to find it. |

Output fields:

- `VendorCredit`: Vendor Credit
- `VendorCredit.domain`: Domain
- `VendorCredit.status`: Status
- `VendorCredit.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_bill_payment`

**Get Bill Payment.** Reads one bill payment with its pay type, the bills it pays (Line LinkedTxn) and SyncToken. Get the id from List Bill Payments or Create Bill Payment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billPaymentId` | string | yes |  | Bill Payment ID. QuickBooks bill payment id. Use List Bill Payments to find it. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment.VendorRef`: Vendor
- `BillPayment.VendorRef.value`: ID
- `BillPayment.VendorRef.name`: Name
- `BillPayment.PayType`: Pay Type
- `BillPayment.TotalAmt`: Total Amount (currency)
- `BillPayment.domain`: Domain
- `BillPayment.sparse`: Sparse Update (boolean)
- `BillPayment.Id`: ID
- `BillPayment.SyncToken`: Sync Token
- `BillPayment.MetaData`: Metadata
- `BillPayment.MetaData.CreateTime`: Create Time (datetime)
- `BillPayment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `BillPayment.TxnDate`: Transaction Date (date)
- `BillPayment.CurrencyRef`: Currency
- `BillPayment.CurrencyRef.value`: ID
- `BillPayment.CurrencyRef.name`: Name
- `BillPayment.CheckPayment`: Check Payment
- `BillPayment.CheckPayment.BankAccountRef`: Bank Account
- `BillPayment.CheckPayment.BankAccountRef.value`: ID
- `BillPayment.CheckPayment.BankAccountRef.name`: Name
- `BillPayment.CheckPayment.PrintStatus`: Print Status
- `BillPayment.Line`: Line Items
- `BillPayment.Line[].Amount`: Amount (currency)
- `BillPayment.Line[].LinkedTxn`: Linked Transactions
- `BillPayment.Line[].LinkedTxn[].TxnId`: Transaction ID
- `BillPayment.Line[].LinkedTxn[].TxnType`: Transaction Type
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_bill`

**Get Bill.** Reads one bill with its lines, balance, due date and SyncToken. Get the id from List Bills or Create Bill. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billId` | string | yes |  | Bill ID. QuickBooks bill id. Use List Bills to find it. |

Output fields:

- `Bill`: Bill
- `Bill.SalesTermRef`: Sales Term
- `Bill.SalesTermRef.value`: ID
- `Bill.DueDate`: Due Date (date)
- `Bill.Balance`: Balance (currency)
- `Bill.domain`: Domain
- `Bill.sparse`: Sparse Update (boolean)
- `Bill.Id`: ID
- `Bill.SyncToken`: Sync Token
- `Bill.MetaData`: Metadata
- `Bill.MetaData.CreateTime`: Create Time (datetime)
- `Bill.MetaData.LastModifiedByRef`: Last Modified By
- `Bill.MetaData.LastModifiedByRef.value`: ID
- `Bill.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Bill.TxnDate`: Transaction Date (date)
- `Bill.CurrencyRef`: Currency
- `Bill.CurrencyRef.value`: ID
- `Bill.CurrencyRef.name`: Name
- `Bill.Line`: Line Items
- `Bill.Line[].Id`: ID
- `Bill.Line[].LineNum`: Line Number (number)
- `Bill.Line[].Description`: Description
- `Bill.Line[].Amount`: Amount (currency)
- `Bill.Line[].LinkedTxn`: Linked Transactions
- `Bill.Line[].DetailType`: Detail Type
- `Bill.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Bill.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Bill.Line[].CustomExtensions`: Custom Extensions
- `Bill.VendorRef`: Vendor
- `Bill.VendorRef.value`: ID
- `Bill.VendorRef.name`: Name
- `Bill.APAccountRef`: AP Account
- `Bill.APAccountRef.value`: ID
- `Bill.APAccountRef.name`: Name
- `Bill.TotalAmt`: Total Amount (currency)
- `Bill.LinkedTxn`: Linked Transactions
- `Bill.LinkedTxn[].TxnId`: Transaction ID
- `Bill.LinkedTxn[].TxnType`: Transaction Type
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_credit_card_payment`

**Get Credit Card Payment.** Reads one credit card payment with its credit card and bank accounts, amount and SyncToken. Get the id from List Credit Card Payments or Create Credit Card Payment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditCardPaymentId` | string | yes |  | Credit Card Payment ID. QuickBooks credit card payment id. Use List Credit Card Payments to find it. |

Output fields:

- `CreditCardPaymentTxn`: Credit Card Payment Transaction
- `CreditCardPaymentTxn.CreditCardAccountRef`: Credit Card Account
- `CreditCardPaymentTxn.CreditCardAccountRef.value`: ID
- `CreditCardPaymentTxn.CreditCardAccountRef.name`: Name
- `CreditCardPaymentTxn.BankAccountRef`: Bank Account
- `CreditCardPaymentTxn.BankAccountRef.value`: ID
- `CreditCardPaymentTxn.BankAccountRef.name`: Name
- `CreditCardPaymentTxn.Amount`: Amount (currency)
- `CreditCardPaymentTxn.PrintStatus`: Print Status
- `CreditCardPaymentTxn.domain`: Domain
- `CreditCardPaymentTxn.sparse`: Sparse Update (boolean)
- `CreditCardPaymentTxn.Id`: ID
- `CreditCardPaymentTxn.SyncToken`: Sync Token
- `CreditCardPaymentTxn.MetaData`: Metadata
- `CreditCardPaymentTxn.MetaData.CreateTime`: Create Time (datetime)
- `CreditCardPaymentTxn.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditCardPaymentTxn.TxnDate`: Transaction Date (date)
- `CreditCardPaymentTxn.CurrencyRef`: Currency
- `CreditCardPaymentTxn.CurrencyRef.value`: ID
- `CreditCardPaymentTxn.CurrencyRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_purchase_order_pdf`

**Get Purchase Order PDF.** Downloads one purchase order as a PDF and returns it as a file reference. Get the id from List Purchase Orders. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | string | yes |  | Purchase Order ID. QuickBooks purchase order id. Use List Purchase Orders to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_purchase_order`

**Get Purchase Order.** Reads one purchase order with its lines, status (POStatus), totals and SyncToken. Get the id from List Purchase Orders or Create Purchase Order. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | string | yes |  | Purchase Order ID. QuickBooks purchase order id. Use List Purchase Orders to find it. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder.POEmail`: Purchase Order Email
- `PurchaseOrder.POEmail.Address`: Email Address (email)
- `PurchaseOrder.EmailStatus`: Email Status
- `PurchaseOrder.POStatus`: PO Status
- `PurchaseOrder.domain`: Domain
- `PurchaseOrder.sparse`: Sparse Update (boolean)
- `PurchaseOrder.Id`: ID
- `PurchaseOrder.SyncToken`: Sync Token
- `PurchaseOrder.MetaData`: Metadata
- `PurchaseOrder.MetaData.CreateTime`: Create Time (datetime)
- `PurchaseOrder.MetaData.LastModifiedByRef`: Last Modified By
- `PurchaseOrder.MetaData.LastModifiedByRef.value`: ID
- `PurchaseOrder.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `PurchaseOrder.CustomField`: Custom Fields
- `PurchaseOrder.DocNumber`: Document Number
- `PurchaseOrder.TxnDate`: Transaction Date (date)
- `PurchaseOrder.CurrencyRef`: Currency
- `PurchaseOrder.CurrencyRef.value`: ID
- `PurchaseOrder.CurrencyRef.name`: Name
- `PurchaseOrder.LinkedTxn`: Linked Transactions
- `PurchaseOrder.Line`: Line Items
- `PurchaseOrder.Line[].Id`: ID
- `PurchaseOrder.Line[].LineNum`: Line Number (number)
- `PurchaseOrder.Line[].Amount`: Amount (currency)
- `PurchaseOrder.Line[].DetailType`: Detail Type
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail`: Item Based Expense Line Detail
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.BillableStatus`: Billable Status
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef`: Item
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.value`: ID
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.name`: Name
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.UnitPrice`: Unit Price (currency)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.Qty`: Quantity (number)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `PurchaseOrder.Line[].CustomExtensions`: Custom Extensions
- `PurchaseOrder.VendorRef`: Vendor
- `PurchaseOrder.VendorRef.value`: ID
- `PurchaseOrder.VendorRef.name`: Name
- `PurchaseOrder.APAccountRef`: AP Account
- `PurchaseOrder.APAccountRef.value`: ID
- `PurchaseOrder.APAccountRef.name`: Name
- `PurchaseOrder.TotalAmt`: Total Amount (currency)
- `PurchaseOrder.Memo`: Memo
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_purchase`

**Get Purchase.** Reads one purchase (an expense, check or credit card charge) with its payment type, account, lines and SyncToken. Get the id from List Purchases or Create Purchase. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseId` | string | yes |  | Purchase ID. QuickBooks purchase id. Use List Purchases to find it. |

Output fields:

- `Purchase`: Purchase
- `Purchase.AccountRef`: Account
- `Purchase.AccountRef.value`: ID
- `Purchase.AccountRef.name`: Name
- `Purchase.PaymentType`: Payment Type
- `Purchase.EntityRef`: Entity
- `Purchase.EntityRef.value`: ID
- `Purchase.EntityRef.name`: Name
- `Purchase.EntityRef.type`: Type
- `Purchase.TotalAmt`: Total Amount (currency)
- `Purchase.PurchaseEx`: Purchase Details
- `Purchase.PurchaseEx.any`: Any
- `Purchase.PurchaseEx.any[].name`: Name
- `Purchase.PurchaseEx.any[].declaredType`: Declared Type
- `Purchase.PurchaseEx.any[].scope`: Scope
- `Purchase.PurchaseEx.any[].value`: Value
- `Purchase.PurchaseEx.any[].value.Name`: Name
- `Purchase.PurchaseEx.any[].value.Value`: Value
- `Purchase.PurchaseEx.any[].nil`: Nil (boolean)
- `Purchase.PurchaseEx.any[].globalScope`: Global Scope (boolean)
- `Purchase.PurchaseEx.any[].typeSubstituted`: Type Substituted (boolean)
- `Purchase.domain`: Domain
- `Purchase.sparse`: Sparse Update (boolean)
- `Purchase.Id`: ID
- `Purchase.SyncToken`: Sync Token
- `Purchase.MetaData`: Metadata
- `Purchase.MetaData.CreateTime`: Create Time (datetime)
- `Purchase.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Purchase.TxnDate`: Transaction Date (date)
- `Purchase.CurrencyRef`: Currency
- `Purchase.CurrencyRef.value`: ID
- `Purchase.CurrencyRef.name`: Name
- `Purchase.Line`: Line Items
- `Purchase.Line[].Id`: ID
- `Purchase.Line[].Description`: Description
- `Purchase.Line[].Amount`: Amount (currency)
- `Purchase.Line[].DetailType`: Detail Type
- `Purchase.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Purchase.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Purchase.Line[].CustomExtensions`: Custom Extensions
- `Purchase.CustomField`: Custom Fields
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_vendor_credit`

**Get Vendor Credit.** Reads one vendor credit with its lines, remaining balance and SyncToken. Get the id from List Vendor Credits or Create Vendor Credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorCreditId` | string | yes |  | Vendor Credit ID. QuickBooks vendor credit id. Use List Vendor Credits to find it. |

Output fields:

- `VendorCredit`: Vendor Credit
- `VendorCredit.Balance`: Balance (currency)
- `VendorCredit.domain`: Domain
- `VendorCredit.sparse`: Sparse Update (boolean)
- `VendorCredit.Id`: ID
- `VendorCredit.SyncToken`: Sync Token
- `VendorCredit.MetaData`: Metadata
- `VendorCredit.MetaData.CreateTime`: Create Time (datetime)
- `VendorCredit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `VendorCredit.TxnDate`: Transaction Date (date)
- `VendorCredit.CurrencyRef`: Currency
- `VendorCredit.CurrencyRef.value`: ID
- `VendorCredit.CurrencyRef.name`: Name
- `VendorCredit.Line`: Line Items
- `VendorCredit.Line[].Id`: ID
- `VendorCredit.Line[].LineNum`: Line Number (number)
- `VendorCredit.Line[].Description`: Description
- `VendorCredit.Line[].Amount`: Amount (currency)
- `VendorCredit.Line[].DetailType`: Detail Type
- `VendorCredit.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `VendorCredit.Line[].CustomExtensions`: Custom Extensions
- `VendorCredit.VendorRef`: Vendor
- `VendorCredit.VendorRef.value`: ID
- `VendorCredit.VendorRef.name`: Name
- `VendorCredit.APAccountRef`: AP Account
- `VendorCredit.APAccountRef.value`: ID
- `VendorCredit.APAccountRef.name`: Name
- `VendorCredit.TotalAmt`: Total Amount (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_bill_payments`

**List Bill Payments.** Lists bill payments one page at a time, with an optional QuickBooks query filter (e.g. "VendorRef = '56'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment[].VendorRef`: Vendor
- `BillPayment[].VendorRef.value`: ID
- `BillPayment[].VendorRef.name`: Name
- `BillPayment[].PayType`: Pay Type
- `BillPayment[].TotalAmt`: Total Amount (currency)
- `BillPayment[].domain`: Domain
- `BillPayment[].sparse`: Sparse Update (boolean)
- `BillPayment[].Id`: ID
- `BillPayment[].SyncToken`: Sync Token
- `BillPayment[].MetaData`: Metadata
- `BillPayment[].MetaData.CreateTime`: Create Time (datetime)
- `BillPayment[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `BillPayment[].TxnDate`: Transaction Date (date)
- `BillPayment[].CurrencyRef`: Currency
- `BillPayment[].CurrencyRef.value`: ID
- `BillPayment[].CurrencyRef.name`: Name
- `BillPayment[].CheckPayment`: Check Payment
- `BillPayment[].CheckPayment.BankAccountRef`: Bank Account
- `BillPayment[].CheckPayment.BankAccountRef.value`: ID
- `BillPayment[].CheckPayment.BankAccountRef.name`: Name
- `BillPayment[].CheckPayment.PrintStatus`: Print Status
- `BillPayment[].Line`: Line Items
- `BillPayment[].Line[].Amount`: Amount (currency)
- `BillPayment[].Line[].LinkedTxn`: Linked Transactions
- `BillPayment[].Line[].LinkedTxn[].TxnId`: Transaction ID
- `BillPayment[].Line[].LinkedTxn[].TxnType`: Transaction Type
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_bills`

**List Bills.** Lists bills one page at a time, with an optional QuickBooks query filter (e.g. "VendorRef = '56'" or "Balance > '0'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Bill`: Bill
- `Bill[].SalesTermRef`: Sales Term
- `Bill[].SalesTermRef.value`: ID
- `Bill[].DueDate`: Due Date (date)
- `Bill[].Balance`: Balance (currency)
- `Bill[].domain`: Domain
- `Bill[].sparse`: Sparse Update (boolean)
- `Bill[].Id`: ID
- `Bill[].SyncToken`: Sync Token
- `Bill[].MetaData`: Metadata
- `Bill[].MetaData.CreateTime`: Create Time (datetime)
- `Bill[].MetaData.LastModifiedByRef`: Last Modified By
- `Bill[].MetaData.LastModifiedByRef.value`: ID
- `Bill[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Bill[].TxnDate`: Transaction Date (date)
- `Bill[].CurrencyRef`: Currency
- `Bill[].CurrencyRef.value`: ID
- `Bill[].CurrencyRef.name`: Name
- `Bill[].Line`: Line Items
- `Bill[].Line[].Id`: ID
- `Bill[].Line[].LineNum`: Line Number (number)
- `Bill[].Line[].Description`: Description
- `Bill[].Line[].Amount`: Amount (currency)
- `Bill[].Line[].LinkedTxn`: Linked Transactions
- `Bill[].Line[].DetailType`: Detail Type
- `Bill[].Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Bill[].Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Bill[].Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Bill[].Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Bill[].Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Bill[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Bill[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Bill[].Line[].CustomExtensions`: Custom Extensions
- `Bill[].VendorRef`: Vendor
- `Bill[].VendorRef.value`: ID
- `Bill[].VendorRef.name`: Name
- `Bill[].APAccountRef`: AP Account
- `Bill[].APAccountRef.value`: ID
- `Bill[].APAccountRef.name`: Name
- `Bill[].TotalAmt`: Total Amount (currency)
- `Bill[].LinkedTxn`: Linked Transactions
- `Bill[].LinkedTxn[].TxnId`: Transaction ID
- `Bill[].LinkedTxn[].TxnType`: Transaction Type
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_credit_card_payments`

**List Credit Card Payments.** Lists credit card payments one page at a time, with an optional QuickBooks query filter (e.g. "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `CreditCardPayment`: Credit Card Payment
- `CreditCardPayment[].CreditCardAccountRef`: Credit Card Account
- `CreditCardPayment[].CreditCardAccountRef.value`: ID
- `CreditCardPayment[].CreditCardAccountRef.name`: Name
- `CreditCardPayment[].BankAccountRef`: Bank Account
- `CreditCardPayment[].BankAccountRef.value`: ID
- `CreditCardPayment[].BankAccountRef.name`: Name
- `CreditCardPayment[].Amount`: Amount (currency)
- `CreditCardPayment[].PrintStatus`: Print Status
- `CreditCardPayment[].domain`: Domain
- `CreditCardPayment[].sparse`: Sparse Update (boolean)
- `CreditCardPayment[].Id`: ID
- `CreditCardPayment[].SyncToken`: Sync Token
- `CreditCardPayment[].MetaData`: Metadata
- `CreditCardPayment[].MetaData.CreateTime`: Create Time (datetime)
- `CreditCardPayment[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditCardPayment[].TxnDate`: Transaction Date (date)
- `CreditCardPayment[].CurrencyRef`: Currency
- `CreditCardPayment[].CurrencyRef.value`: ID
- `CreditCardPayment[].CurrencyRef.name`: Name
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_purchase_orders`

**List Purchase Orders.** Lists purchase orders one page at a time, with an optional QuickBooks query filter (e.g. "VendorRef = '56'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder[].POEmail`: Purchase Order Email
- `PurchaseOrder[].POEmail.Address`: Email Address (email)
- `PurchaseOrder[].EmailStatus`: Email Status
- `PurchaseOrder[].POStatus`: PO Status
- `PurchaseOrder[].domain`: Domain
- `PurchaseOrder[].sparse`: Sparse Update (boolean)
- `PurchaseOrder[].Id`: ID
- `PurchaseOrder[].SyncToken`: Sync Token
- `PurchaseOrder[].MetaData`: Metadata
- `PurchaseOrder[].MetaData.CreateTime`: Create Time (datetime)
- `PurchaseOrder[].MetaData.LastModifiedByRef`: Last Modified By
- `PurchaseOrder[].MetaData.LastModifiedByRef.value`: ID
- `PurchaseOrder[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `PurchaseOrder[].CustomField`: Custom Fields
- `PurchaseOrder[].DocNumber`: Document Number
- `PurchaseOrder[].TxnDate`: Transaction Date (date)
- `PurchaseOrder[].CurrencyRef`: Currency
- `PurchaseOrder[].CurrencyRef.value`: ID
- `PurchaseOrder[].CurrencyRef.name`: Name
- `PurchaseOrder[].LinkedTxn`: Linked Transactions
- `PurchaseOrder[].Line`: Line Items
- `PurchaseOrder[].Line[].Id`: ID
- `PurchaseOrder[].Line[].LineNum`: Line Number (number)
- `PurchaseOrder[].Line[].Amount`: Amount (currency)
- `PurchaseOrder[].Line[].DetailType`: Detail Type
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail`: Item Based Expense Line Detail
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.BillableStatus`: Billable Status
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.ItemRef`: Item
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.ItemRef.value`: ID
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.ItemRef.name`: Name
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.UnitPrice`: Unit Price (currency)
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.Qty`: Quantity (number)
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `PurchaseOrder[].Line[].ItemBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `PurchaseOrder[].Line[].CustomExtensions`: Custom Extensions
- `PurchaseOrder[].VendorRef`: Vendor
- `PurchaseOrder[].VendorRef.value`: ID
- `PurchaseOrder[].VendorRef.name`: Name
- `PurchaseOrder[].APAccountRef`: AP Account
- `PurchaseOrder[].APAccountRef.value`: ID
- `PurchaseOrder[].APAccountRef.name`: Name
- `PurchaseOrder[].TotalAmt`: Total Amount (currency)
- `PurchaseOrder[].Memo`: Memo
- `PurchaseOrder[].PrivateNote`: Private Note
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_purchases`

**List Purchases.** Lists purchases (expenses, checks and credit card charges) one page at a time, with an optional QuickBooks query filter (e.g. "PaymentType = 'Check'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Purchase`: Purchase
- `Purchase[].AccountRef`: Account
- `Purchase[].AccountRef.value`: ID
- `Purchase[].AccountRef.name`: Name
- `Purchase[].PaymentType`: Payment Type
- `Purchase[].EntityRef`: Entity
- `Purchase[].EntityRef.value`: ID
- `Purchase[].EntityRef.name`: Name
- `Purchase[].EntityRef.type`: Type
- `Purchase[].TotalAmt`: Total Amount (currency)
- `Purchase[].PurchaseEx`: Purchase Details
- `Purchase[].PurchaseEx.any`: Any
- `Purchase[].PurchaseEx.any[].name`: Name
- `Purchase[].PurchaseEx.any[].declaredType`: Declared Type
- `Purchase[].PurchaseEx.any[].scope`: Scope
- `Purchase[].PurchaseEx.any[].value`: Value
- `Purchase[].PurchaseEx.any[].value.Name`: Name
- `Purchase[].PurchaseEx.any[].value.Value`: Value
- `Purchase[].PurchaseEx.any[].nil`: Nil (boolean)
- `Purchase[].PurchaseEx.any[].globalScope`: Global Scope (boolean)
- `Purchase[].PurchaseEx.any[].typeSubstituted`: Type Substituted (boolean)
- `Purchase[].domain`: Domain
- `Purchase[].sparse`: Sparse Update (boolean)
- `Purchase[].Id`: ID
- `Purchase[].SyncToken`: Sync Token
- `Purchase[].MetaData`: Metadata
- `Purchase[].MetaData.CreateTime`: Create Time (datetime)
- `Purchase[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Purchase[].TxnDate`: Transaction Date (date)
- `Purchase[].CurrencyRef`: Currency
- `Purchase[].CurrencyRef.value`: ID
- `Purchase[].CurrencyRef.name`: Name
- `Purchase[].Line`: Line Items
- `Purchase[].Line[].Id`: ID
- `Purchase[].Line[].Description`: Description
- `Purchase[].Line[].Amount`: Amount (currency)
- `Purchase[].Line[].DetailType`: Detail Type
- `Purchase[].Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Purchase[].Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Purchase[].Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Purchase[].Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Purchase[].Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Purchase[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Purchase[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Purchase[].Line[].CustomExtensions`: Custom Extensions
- `Purchase[].Credit`: Credit (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_vendor_credits`

**List Vendor Credits.** Lists vendor credits one page at a time, with an optional QuickBooks query filter (e.g. "VendorRef = '56'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `VendorCredit`: Vendor Credit
- `VendorCredit[].Balance`: Balance (currency)
- `VendorCredit[].domain`: Domain
- `VendorCredit[].sparse`: Sparse Update (boolean)
- `VendorCredit[].Id`: ID
- `VendorCredit[].SyncToken`: Sync Token
- `VendorCredit[].MetaData`: Metadata
- `VendorCredit[].MetaData.CreateTime`: Create Time (datetime)
- `VendorCredit[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `VendorCredit[].TxnDate`: Transaction Date (date)
- `VendorCredit[].CurrencyRef`: Currency
- `VendorCredit[].CurrencyRef.value`: ID
- `VendorCredit[].CurrencyRef.name`: Name
- `VendorCredit[].Line`: Line Items
- `VendorCredit[].Line[].Id`: ID
- `VendorCredit[].Line[].LineNum`: Line Number (number)
- `VendorCredit[].Line[].Description`: Description
- `VendorCredit[].Line[].Amount`: Amount (currency)
- `VendorCredit[].Line[].DetailType`: Detail Type
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `VendorCredit[].Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `VendorCredit[].Line[].CustomExtensions`: Custom Extensions
- `VendorCredit[].VendorRef`: Vendor
- `VendorCredit[].VendorRef.value`: ID
- `VendorCredit[].VendorRef.name`: Name
- `VendorCredit[].APAccountRef`: AP Account
- `VendorCredit[].APAccountRef.value`: ID
- `VendorCredit[].APAccountRef.name`: Name
- `VendorCredit[].TotalAmt`: Total Amount (currency)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_send_purchase_order`

**Send Purchase Order.** Emails one purchase order as a PDF, to Send To or, when empty, to the PO email on the purchase order. Each call sends another email. Get the id from List Purchase Orders. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | string | yes |  | Purchase Order ID. QuickBooks purchase order id. Use List Purchase Orders to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder.POEmail`: Purchase Order Email
- `PurchaseOrder.POEmail.Address`: Email Address (email)
- `PurchaseOrder.EmailStatus`: Email Status
- `PurchaseOrder.POStatus`: PO Status
- `PurchaseOrder.domain`: Domain
- `PurchaseOrder.sparse`: Sparse Update (boolean)
- `PurchaseOrder.Id`: ID
- `PurchaseOrder.SyncToken`: Sync Token
- `PurchaseOrder.MetaData`: Metadata
- `PurchaseOrder.MetaData.CreateTime`: Create Time (datetime)
- `PurchaseOrder.MetaData.LastModifiedByRef`: Last Modified By
- `PurchaseOrder.MetaData.LastModifiedByRef.value`: ID
- `PurchaseOrder.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `PurchaseOrder.CustomField`: Custom Fields
- `PurchaseOrder.DocNumber`: Document Number
- `PurchaseOrder.TxnDate`: Transaction Date (date)
- `PurchaseOrder.CurrencyRef`: Currency
- `PurchaseOrder.CurrencyRef.value`: ID
- `PurchaseOrder.CurrencyRef.name`: Name
- `PurchaseOrder.LinkedTxn`: Linked Transactions
- `PurchaseOrder.Line`: Line Items
- `PurchaseOrder.Line[].Id`: ID
- `PurchaseOrder.Line[].LineNum`: Line Number (number)
- `PurchaseOrder.Line[].Amount`: Amount (currency)
- `PurchaseOrder.Line[].DetailType`: Detail Type
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail`: Item Based Expense Line Detail
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.BillableStatus`: Billable Status
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef`: Item
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.value`: ID
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.name`: Name
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.UnitPrice`: Unit Price (currency)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.Qty`: Quantity (number)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `PurchaseOrder.Line[].CustomExtensions`: Custom Extensions
- `PurchaseOrder.VendorRef`: Vendor
- `PurchaseOrder.VendorRef.value`: ID
- `PurchaseOrder.VendorRef.name`: Name
- `PurchaseOrder.APAccountRef`: AP Account
- `PurchaseOrder.APAccountRef.value`: ID
- `PurchaseOrder.APAccountRef.name`: Name
- `PurchaseOrder.TotalAmt`: Total Amount (currency)
- `PurchaseOrder.Memo`: Memo
- `PurchaseOrder.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_bill_payment`

**Update Bill Payment.** Changes only the fields you set on one bill payment (a sparse update); the latest SyncToken is read first. Setting Lines replaces every applied bill, so pass the full list (from Get Bill Payment) and keep Total Amount equal to their sum. Get the id from List Bill Payments; to cancel a payment use Void Bill Payment. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billPaymentId` | string | yes |  | Bill Payment ID. QuickBooks bill payment id. Use List Bill Payments to find it. |
| `vendorId` | string | no |  | Vendor ID. New vendor id. Use List Vendors to find it. |
| `payType` | string | no |  | Pay Type. Check or CreditCard. Required when Payment Account ID is set. One of `"Check"`, `"CreditCard"`. |
| `paymentAccountId` | string | no |  | Payment Account ID. New bank account id for Check, or credit card account id for CreditCard. Use List Accounts to find it. |
| `totalAmt` | number | no |  | Total Amount. New total amount paid. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every applied bill, e.g. [{"Amount": 200, "LinkedTxn": [{"TxnId": "145", "TxnType": "Bill"}]}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Reference Number. New reference number. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment.VendorRef`: Vendor
- `BillPayment.VendorRef.value`: ID
- `BillPayment.VendorRef.name`: Name
- `BillPayment.PayType`: Pay Type
- `BillPayment.TotalAmt`: Total Amount (currency)
- `BillPayment.domain`: Domain
- `BillPayment.sparse`: Sparse Update (boolean)
- `BillPayment.Id`: ID
- `BillPayment.SyncToken`: Sync Token
- `BillPayment.MetaData`: Metadata
- `BillPayment.MetaData.CreateTime`: Create Time (datetime)
- `BillPayment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `BillPayment.TxnDate`: Transaction Date (date)
- `BillPayment.CurrencyRef`: Currency
- `BillPayment.CurrencyRef.value`: ID
- `BillPayment.CurrencyRef.name`: Name
- `BillPayment.CheckPayment`: Check Payment
- `BillPayment.CheckPayment.BankAccountRef`: Bank Account
- `BillPayment.CheckPayment.BankAccountRef.value`: ID
- `BillPayment.CheckPayment.BankAccountRef.name`: Name
- `BillPayment.CheckPayment.PrintStatus`: Print Status
- `BillPayment.PrivateNote`: Private Note
- `BillPayment.Line`: Line Items
- `BillPayment.Line[].Amount`: Amount (currency)
- `BillPayment.Line[].LinkedTxn`: Linked Transactions
- `BillPayment.Line[].LinkedTxn[].TxnId`: Transaction ID
- `BillPayment.Line[].LinkedTxn[].TxnType`: Transaction Type
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_bill`

**Update Bill.** Changes only the fields you set on one bill (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Bill) with your changes. Get the id from List Bills. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billId` | string | yes |  | Bill ID. QuickBooks bill id. Use List Bills to find it. |
| `vendorId` | string | no |  | Vendor ID. New vendor id. Use List Vendors to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 200, "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "7"}}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `dueDate` | string | no |  | Due Date. New due date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Bill Number. New vendor reference number. |
| `salesTermId` | string | no |  | Term ID. New payment terms id. Use List Terms to find it. |
| `apAccountId` | string | no |  | AP Account ID. New accounts payable account id. Use List Accounts to find it. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Bill`: Bill
- `Bill.SalesTermRef`: Sales Term
- `Bill.SalesTermRef.value`: ID
- `Bill.DueDate`: Due Date (date)
- `Bill.Balance`: Balance (currency)
- `Bill.domain`: Domain
- `Bill.sparse`: Sparse Update (boolean)
- `Bill.Id`: ID
- `Bill.SyncToken`: Sync Token
- `Bill.MetaData`: Metadata
- `Bill.MetaData.CreateTime`: Create Time (datetime)
- `Bill.MetaData.LastModifiedByRef`: Last Modified By
- `Bill.MetaData.LastModifiedByRef.value`: ID
- `Bill.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Bill.TxnDate`: Transaction Date (date)
- `Bill.CurrencyRef`: Currency
- `Bill.CurrencyRef.value`: ID
- `Bill.CurrencyRef.name`: Name
- `Bill.Line`: Line Items
- `Bill.Line[].Id`: ID
- `Bill.Line[].LineNum`: Line Number (number)
- `Bill.Line[].Description`: Description
- `Bill.Line[].Amount`: Amount (currency)
- `Bill.Line[].LinkedTxn`: Linked Transactions
- `Bill.Line[].DetailType`: Detail Type
- `Bill.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Bill.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Bill.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Bill.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Bill.Line[].CustomExtensions`: Custom Extensions
- `Bill.VendorRef`: Vendor
- `Bill.VendorRef.value`: ID
- `Bill.VendorRef.name`: Name
- `Bill.APAccountRef`: AP Account
- `Bill.APAccountRef.value`: ID
- `Bill.APAccountRef.name`: Name
- `Bill.TotalAmt`: Total Amount (currency)
- `Bill.PrivateNote`: Private Note
- `Bill.LinkedTxn`: Linked Transactions
- `Bill.LinkedTxn[].TxnId`: Transaction ID
- `Bill.LinkedTxn[].TxnType`: Transaction Type
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_credit_card_payment`

**Update Credit Card Payment.** Changes only the fields you set on one credit card payment (a sparse update); the latest SyncToken is read first. Get the id from List Credit Card Payments and account ids from List Accounts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditCardPaymentId` | string | yes |  | Credit Card Payment ID. QuickBooks credit card payment id. Use List Credit Card Payments to find it. |
| `creditCardAccountId` | string | no |  | Credit Card Account ID. New credit card account id. Use List Accounts to find it. |
| `bankAccountId` | string | no |  | Bank Account ID. New bank account id. Use List Accounts to find it. |
| `amount` | number | no |  | Amount. New amount. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `CreditCardPaymentTxn`: Credit Card Payment Transaction
- `CreditCardPaymentTxn.CreditCardAccountRef`: Credit Card Account
- `CreditCardPaymentTxn.CreditCardAccountRef.value`: ID
- `CreditCardPaymentTxn.CreditCardAccountRef.name`: Name
- `CreditCardPaymentTxn.BankAccountRef`: Bank Account
- `CreditCardPaymentTxn.BankAccountRef.value`: ID
- `CreditCardPaymentTxn.BankAccountRef.name`: Name
- `CreditCardPaymentTxn.Amount`: Amount (currency)
- `CreditCardPaymentTxn.PrintStatus`: Print Status
- `CreditCardPaymentTxn.domain`: Domain
- `CreditCardPaymentTxn.sparse`: Sparse Update (boolean)
- `CreditCardPaymentTxn.Id`: ID
- `CreditCardPaymentTxn.SyncToken`: Sync Token
- `CreditCardPaymentTxn.MetaData`: Metadata
- `CreditCardPaymentTxn.MetaData.CreateTime`: Create Time (datetime)
- `CreditCardPaymentTxn.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditCardPaymentTxn.TxnDate`: Transaction Date (date)
- `CreditCardPaymentTxn.CurrencyRef`: Currency
- `CreditCardPaymentTxn.CurrencyRef.value`: ID
- `CreditCardPaymentTxn.CurrencyRef.name`: Name
- `CreditCardPaymentTxn.Memo`: Memo
- `CreditCardPaymentTxn.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_purchase_order`

**Update Purchase Order.** Changes only the fields you set on one purchase order (a sparse update), including closing it with Status; the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Purchase Order) with your changes. Get the id from List Purchase Orders. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | string | yes |  | Purchase Order ID. QuickBooks purchase order id. Use List Purchase Orders to find it. |
| `vendorId` | string | no |  | Vendor ID. New vendor id. Use List Vendors to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "ItemBasedExpenseLineDetail", "Amount": 100, "ItemBasedExpenseLineDetail": {"ItemRef": {"value": "1"}, "Qty": 10, "UnitPrice": 10}}]. |
| `poStatus` | string | no |  | Status. Open or Closed. One of `"Open"`, `"Closed"`. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `dueDate` | string | no |  | Due Date. New expected date, YYYY-MM-DD. |
| `docNumber` | string | no |  | PO Number. New reference number. |
| `poEmail` | string | no |  | Vendor Email. New vendor email address. |
| `apAccountId` | string | no |  | AP Account ID. New accounts payable account id. Use List Accounts to find it. |
| `memo` | string | no |  | Vendor Message. New message to the vendor. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `PurchaseOrder`: Purchase Order
- `PurchaseOrder.POEmail`: Purchase Order Email
- `PurchaseOrder.POEmail.Address`: Email Address (email)
- `PurchaseOrder.EmailStatus`: Email Status
- `PurchaseOrder.POStatus`: PO Status
- `PurchaseOrder.domain`: Domain
- `PurchaseOrder.sparse`: Sparse Update (boolean)
- `PurchaseOrder.Id`: ID
- `PurchaseOrder.SyncToken`: Sync Token
- `PurchaseOrder.MetaData`: Metadata
- `PurchaseOrder.MetaData.CreateTime`: Create Time (datetime)
- `PurchaseOrder.MetaData.LastModifiedByRef`: Last Modified By
- `PurchaseOrder.MetaData.LastModifiedByRef.value`: ID
- `PurchaseOrder.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `PurchaseOrder.CustomField`: Custom Fields
- `PurchaseOrder.DocNumber`: Document Number
- `PurchaseOrder.TxnDate`: Transaction Date (date)
- `PurchaseOrder.CurrencyRef`: Currency
- `PurchaseOrder.CurrencyRef.value`: ID
- `PurchaseOrder.CurrencyRef.name`: Name
- `PurchaseOrder.LinkedTxn`: Linked Transactions
- `PurchaseOrder.Line`: Line Items
- `PurchaseOrder.Line[].Id`: ID
- `PurchaseOrder.Line[].LineNum`: Line Number (number)
- `PurchaseOrder.Line[].Amount`: Amount (currency)
- `PurchaseOrder.Line[].DetailType`: Detail Type
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail`: Item Based Expense Line Detail
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.BillableStatus`: Billable Status
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef`: Item
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.value`: ID
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.ItemRef.name`: Name
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.UnitPrice`: Unit Price (currency)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.Qty`: Quantity (number)
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `PurchaseOrder.Line[].ItemBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `PurchaseOrder.Line[].CustomExtensions`: Custom Extensions
- `PurchaseOrder.VendorRef`: Vendor
- `PurchaseOrder.VendorRef.value`: ID
- `PurchaseOrder.VendorRef.name`: Name
- `PurchaseOrder.APAccountRef`: AP Account
- `PurchaseOrder.APAccountRef.value`: ID
- `PurchaseOrder.APAccountRef.name`: Name
- `PurchaseOrder.TotalAmt`: Total Amount (currency)
- `PurchaseOrder.Memo`: Memo
- `PurchaseOrder.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_purchase`

**Update Purchase.** Changes only the fields you set on one purchase (expense, check or credit card charge) as a sparse update; the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Purchase) with your changes. Get the id from List Purchases. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `purchaseId` | string | yes |  | Purchase ID. QuickBooks purchase id. Use List Purchases to find it. |
| `paymentType` | string | no |  | Payment Type. New payment type. Cash and Check need a bank account, CreditCard a credit card account. One of `"Cash"`, `"Check"`, `"CreditCard"`. |
| `accountId` | string | no |  | Payment Account ID. New bank or credit card account id. Use List Accounts to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 45.5, "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "13"}}}]. |
| `payeeId` | string | no |  | Payee ID. New payee id; set Payee Type with it. Use List Vendors, List Customers or List Employees to find it. |
| `payeeType` | string | no |  | Payee Type. Kind of payee that Payee ID refers to. One of `"Vendor"`, `"Customer"`, `"Employee"`. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Reference Number. New reference number. |
| `paymentMethodId` | string | no |  | Payment Method ID. New payment method id. Use List Payment Methods to find it. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Purchase`: Purchase
- `Purchase.AccountRef`: Account
- `Purchase.AccountRef.value`: ID
- `Purchase.AccountRef.name`: Name
- `Purchase.PaymentType`: Payment Type
- `Purchase.EntityRef`: Entity
- `Purchase.EntityRef.value`: ID
- `Purchase.EntityRef.name`: Name
- `Purchase.EntityRef.type`: Type
- `Purchase.TotalAmt`: Total Amount (currency)
- `Purchase.PurchaseEx`: Purchase Details
- `Purchase.PurchaseEx.any`: Any
- `Purchase.PurchaseEx.any[].name`: Name
- `Purchase.PurchaseEx.any[].declaredType`: Declared Type
- `Purchase.PurchaseEx.any[].scope`: Scope
- `Purchase.PurchaseEx.any[].value`: Value
- `Purchase.PurchaseEx.any[].value.Name`: Name
- `Purchase.PurchaseEx.any[].value.Value`: Value
- `Purchase.PurchaseEx.any[].nil`: Nil (boolean)
- `Purchase.PurchaseEx.any[].globalScope`: Global Scope (boolean)
- `Purchase.PurchaseEx.any[].typeSubstituted`: Type Substituted (boolean)
- `Purchase.domain`: Domain
- `Purchase.sparse`: Sparse Update (boolean)
- `Purchase.Id`: ID
- `Purchase.SyncToken`: Sync Token
- `Purchase.MetaData`: Metadata
- `Purchase.MetaData.CreateTime`: Create Time (datetime)
- `Purchase.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Purchase.TxnDate`: Transaction Date (date)
- `Purchase.CurrencyRef`: Currency
- `Purchase.CurrencyRef.value`: ID
- `Purchase.CurrencyRef.name`: Name
- `Purchase.Line`: Line Items
- `Purchase.Line[].Id`: ID
- `Purchase.Line[].Description`: Description
- `Purchase.Line[].Amount`: Amount (currency)
- `Purchase.Line[].DetailType`: Detail Type
- `Purchase.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `Purchase.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `Purchase.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `Purchase.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `Purchase.Line[].CustomExtensions`: Custom Extensions
- `Purchase.CustomField`: Custom Fields
- `Purchase.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_vendor_credit`

**Update Vendor Credit.** Changes only the fields you set on one vendor credit (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Vendor Credit) with your changes. Get the id from List Vendor Credits. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorCreditId` | string | yes |  | Vendor Credit ID. QuickBooks vendor credit id. Use List Vendor Credits to find it. |
| `vendorId` | string | no |  | Vendor ID. New vendor id. Use List Vendors to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 50, "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "7"}}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Reference Number. New reference number. |
| `apAccountId` | string | no |  | AP Account ID. New accounts payable account id. Use List Accounts to find it. |
| `privateNote` | string | no |  | Private Note. New internal memo. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `VendorCredit`: Vendor Credit
- `VendorCredit.Balance`: Balance (currency)
- `VendorCredit.domain`: Domain
- `VendorCredit.sparse`: Sparse Update (boolean)
- `VendorCredit.Id`: ID
- `VendorCredit.SyncToken`: Sync Token
- `VendorCredit.MetaData`: Metadata
- `VendorCredit.MetaData.CreateTime`: Create Time (datetime)
- `VendorCredit.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `VendorCredit.TxnDate`: Transaction Date (date)
- `VendorCredit.CurrencyRef`: Currency
- `VendorCredit.CurrencyRef.value`: ID
- `VendorCredit.CurrencyRef.name`: Name
- `VendorCredit.Line`: Line Items
- `VendorCredit.Line[].Id`: ID
- `VendorCredit.Line[].LineNum`: Line Number (number)
- `VendorCredit.Line[].Description`: Description
- `VendorCredit.Line[].Amount`: Amount (currency)
- `VendorCredit.Line[].DetailType`: Detail Type
- `VendorCredit.Line[].AccountBasedExpenseLineDetail`: Account Based Expense Line Detail
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef`: Account
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.value`: ID
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.AccountRef.name`: Name
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.BillableStatus`: Billable Status
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef`: Tax Code
- `VendorCredit.Line[].AccountBasedExpenseLineDetail.TaxCodeRef.value`: ID
- `VendorCredit.Line[].CustomExtensions`: Custom Extensions
- `VendorCredit.VendorRef`: Vendor
- `VendorCredit.VendorRef.value`: ID
- `VendorCredit.VendorRef.name`: Name
- `VendorCredit.APAccountRef`: AP Account
- `VendorCredit.APAccountRef.value`: ID
- `VendorCredit.APAccountRef.name`: Name
- `VendorCredit.TotalAmt`: Total Amount (currency)
- `VendorCredit.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_void_bill_payment`

**Void Bill Payment.** Voids one bill payment: it stays on record with a zero amount and the bills it paid become open again. Cannot be undone; pick it over Delete Bill Payment to keep an audit trail. Get the id from List Bill Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `billPaymentId` | string | yes |  | Bill Payment ID. QuickBooks bill payment id. Use List Bill Payments to find it. |

Output fields:

- `BillPayment`: Bill Payment
- `BillPayment.VendorRef`: Vendor
- `BillPayment.VendorRef.value`: ID
- `BillPayment.VendorRef.name`: Name
- `BillPayment.PayType`: Pay Type
- `BillPayment.TotalAmt`: Total Amount (currency)
- `BillPayment.domain`: Domain
- `BillPayment.sparse`: Sparse Update (boolean)
- `BillPayment.Id`: ID
- `BillPayment.SyncToken`: Sync Token
- `BillPayment.MetaData`: Metadata
- `BillPayment.MetaData.CreateTime`: Create Time (datetime)
- `BillPayment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `BillPayment.TxnDate`: Transaction Date (date)
- `BillPayment.CurrencyRef`: Currency
- `BillPayment.CurrencyRef.value`: ID
- `BillPayment.CurrencyRef.name`: Name
- `BillPayment.CheckPayment`: Check Payment
- `BillPayment.CheckPayment.PrintStatus`: Print Status
- `BillPayment.PrivateNote`: Private Note
- `BillPayment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_account`

**Create Account.** Creates a chart-of-accounts entry (e.g. a bank, expense or income account). Needs a unique name and an account type or sub-type; for a sub-account pass the parent id from List Accounts. Not idempotent: each call creates a new account, and a duplicate name is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Account name, unique among accounts. No colons or double quotes. |
| `accountType` | string | no |  | Account Type. QuickBooks account type. Set this or Account Sub-Type. One of `"Bank"`, `"Accounts Receivable"`, `"Other Current Asset"`, `"Fixed Asset"`, `"Other Asset"`, `"Accounts Payable"`, `"Credit Card"`, `"Other Current Liability"`, `"Long Term Liability"`, `"Equity"`, `"Income"`, `"Other Income"`, `"Cost of Goods Sold"`, `"Expense"`, `"Other Expense"`. |
| `accountSubType` | string | no |  | Account Sub-Type. QuickBooks account sub-type matching the type, e.g. "Checking", "Savings", "OfficeGeneralAdministrativeExpenses", "SalesOfProductIncome". |
| `acctNum` | string | no |  | Account Number. User-defined account number, unique among accounts. |
| `description` | string | no |  | Description. Description of the account. |
| `parentAccountId` | string | no |  | Parent Account ID. Makes this a sub-account of the given account, which must have the same type. Use List Accounts to find it. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Account`: Account
- `Account.Name`: Name
- `Account.SubAccount`: Sub Account (boolean)
- `Account.Description`: Description
- `Account.FullyQualifiedName`: Fully Qualified Name
- `Account.Active`: Active (boolean)
- `Account.Classification`: Classification
- `Account.AccountType`: Account Type
- `Account.AccountSubType`: Account Sub Type
- `Account.CurrentBalance`: Current Balance (currency)
- `Account.CurrentBalanceWithSubAccounts`: Current Balance With Sub Accounts (currency)
- `Account.CurrencyRef`: Currency
- `Account.CurrencyRef.value`: ID
- `Account.CurrencyRef.name`: Name
- `Account.domain`: Domain
- `Account.sparse`: Sparse Update (boolean)
- `Account.Id`: ID
- `Account.SyncToken`: Sync Token
- `Account.MetaData`: Metadata
- `Account.MetaData.CreateTime`: Create Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_budget`

**Create Budget.** Creates a budget for a date range with planned amounts per account and period; account ids come from List Accounts. Needs QuickBooks Online Plus or Advanced. Not idempotent: each call creates a new budget. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Budget name, e.g. "FY2025 Operating Budget". |
| `startDate` | string | yes |  | Start Date. First day of the budget, YYYY-MM-DD. |
| `endDate` | string | yes |  | End Date. Last day of the budget, YYYY-MM-DD. |
| `budgetType` | string | no |  | Budget Type. Profit and loss (income and expense accounts) or balance sheet. One of `"ProfitAndLoss"`, `"BalanceSheet"`. |
| `budgetEntryType` | string | no |  | Entry Period. Length of each budget period. One of `"Monthly"`, `"Quarterly"`, `"Annually"`. |
| `budgetDetails` | JSON | no |  | Budget Details. JSON array with one amount per account and period, e.g. [{"BudgetDate": "2025-01-01", "Amount": 1000, "AccountRef": {"value": "7"}}]. BudgetDate is the first day of the period. Optional CustomerRef, ClassRef and DepartmentRef narrow an amount. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Budget`: Budget
- `Budget.Name`: Name
- `Budget.StartDate`: Start Date (date)
- `Budget.EndDate`: End Date (date)
- `Budget.BudgetType`: Budget Type
- `Budget.BudgetEntryType`: Budget Entry Type
- `Budget.Active`: Active (boolean)
- `Budget.BudgetDetail`: Budget Detail
- `Budget.BudgetDetail[].BudgetDate`: Budget Date (date)
- `Budget.BudgetDetail[].Amount`: Amount (currency)
- `Budget.BudgetDetail[].AccountRef`: Account
- `Budget.BudgetDetail[].AccountRef.value`: ID
- `Budget.BudgetDetail[].AccountRef.name`: Name
- `Budget.domain`: Domain
- `Budget.sparse`: Sparse Update (boolean)
- `Budget.Id`: ID
- `Budget.SyncToken`: Sync Token
- `Budget.MetaData`: Metadata
- `Budget.MetaData.CreateTime`: Create Time (datetime)
- `Budget.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_class`

**Create Class.** Creates a class, a tag for grouping transactions (e.g. by business segment) set via ClassRef on lines. Needs QuickBooks Online Plus or Advanced with class tracking on; for a sub-class pass the parent id from List Classes. Not idempotent: each call creates a new class, and a duplicate name is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Class name, unique among classes. |
| `parentClassId` | string | no |  | Parent Class ID. Makes this a sub-class of the given class. Use List Classes to find it. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Class`: Class
- `Class.Name`: Name
- `Class.SubClass`: Sub Class (boolean)
- `Class.FullyQualifiedName`: Fully Qualified Name
- `Class.Active`: Active (boolean)
- `Class.domain`: Domain
- `Class.sparse`: Sparse Update (boolean)
- `Class.Id`: ID
- `Class.SyncToken`: Sync Token
- `Class.MetaData`: Metadata
- `Class.MetaData.CreateTime`: Create Time (datetime)
- `Class.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_department`

**Create Department.** Creates a department, shown as a location in QuickBooks, for tagging whole transactions via DepartmentRef. Needs QuickBooks Online Plus or Advanced with location tracking on; for a sub-department pass the parent id from List Departments. Not idempotent: each call creates a new department, and a duplicate name is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Department name, unique among departments. |
| `parentDepartmentId` | string | no |  | Parent Department ID. Makes this a sub-department of the given department. Use List Departments to find it. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Department`: Department
- `Department.Name`: Name
- `Department.SubDepartment`: Sub Department (boolean)
- `Department.FullyQualifiedName`: Fully Qualified Name
- `Department.Active`: Active (boolean)
- `Department.domain`: Domain
- `Department.sparse`: Sparse Update (boolean)
- `Department.Id`: ID
- `Department.SyncToken`: Sync Token
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_payment_method`

**Create Payment Method.** Creates a payment method (e.g. Cash, Check, Visa), referenced by PaymentMethodRef on payments and sales receipts. Not idempotent: each call creates a new payment method, and a duplicate name is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Payment method name, unique among payment methods. |
| `type` | string | no |  | Type. Whether this is a credit card. Defaults to not a credit card. One of `"CREDIT_CARD"`, `"NON_CREDIT_CARD"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `PaymentMethod`: Payment Method
- `PaymentMethod.Name`: Name
- `PaymentMethod.Active`: Active (boolean)
- `PaymentMethod.Type`: Type
- `PaymentMethod.domain`: Domain
- `PaymentMethod.sparse`: Sparse Update (boolean)
- `PaymentMethod.Id`: ID
- `PaymentMethod.SyncToken`: Sync Token
- `PaymentMethod.MetaData`: Metadata
- `PaymentMethod.MetaData.CreateTime`: Create Time (datetime)
- `PaymentMethod.MetaData.LastModifiedByRef`: Last Modified By
- `PaymentMethod.MetaData.LastModifiedByRef.value`: ID
- `PaymentMethod.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_recurring_transaction`

**Create Recurring Transaction.** Creates a recurring template for one transaction type (e.g. a monthly Bill or Invoice): the transaction body is what each occurrence copies, and the schedule inputs fill its RecurringInfo. Automated templates post on schedule, Reminded ones remind you, UnScheduled ones need no schedule. Needs QuickBooks Online Essentials or higher; refs in the body come from the matching List actions (e.g. List Customers, List Accounts). Not idempotent: each call creates a new template. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `transactionType` | string | yes |  | Transaction Type. QuickBooks transaction type the template creates. One of `"Bill"`, `"CreditMemo"`, `"Deposit"`, `"Estimate"`, `"Invoice"`, `"JournalEntry"`, `"Purchase"`, `"PurchaseOrder"`, `"RefundReceipt"`, `"SalesReceipt"`, `"Transfer"`, `"VendorCredit"`. |
| `transaction` | JSON | yes |  | Transaction. JSON body of the template transaction, in QuickBooks' own field names for that type, e.g. for a Bill {"VendorRef": {"value": "56"}, "Line": [{"DetailType": "AccountBasedExpenseLineDetail", "Amount": 200, "AccountBasedExpenseLineDetail": {"AccountRef": {"value": "7"}}}]}. Omit TxnDate. RecurringInfo… |
| `recurringName` | string | yes |  | Template Name. Name of the recurring template, unique among templates. |
| `recurType` | string | yes |  | Recurrence Type. Automated creates each transaction on schedule; Reminded reminds you to create it; UnScheduled is a saved template with no schedule. One of `"Automated"`, `"Reminded"`, `"UnScheduled"`. |
| `intervalType` | string | no |  | Interval. How often the transaction repeats. Required unless the recurrence type is Unscheduled. One of `"Daily"`, `"Weekly"`, `"Monthly"`, `"Yearly"`. |
| `numInterval` | number | no |  | Every. Repeat every this many intervals, e.g. 2 with Monthly is every other month. Defaults to 1. |
| `dayOfMonth` | number | no |  | Day of Month. Monthly: the day of the month (1-31) each transaction is dated. |
| `dayOfWeek` | string | no |  | Day of Week. Weekly: the weekday each transaction is dated. One of `"Sunday"`, `"Monday"`, `"Tuesday"`, `"Wednesday"`, `"Thursday"`, `"Friday"`, `"Saturday"`. |
| `startDate` | string | no |  | Start Date. Date of the first occurrence, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. Date after which no more occurrences are created, YYYY-MM-DD. Leave empty to repeat with no end. |
| `maxOccurrences` | number | no |  | Max Occurrences. Stop after this many occurrences, instead of an end date. |

Output fields:

- `RecurringTransaction`: Recurring Transaction (an object whose keys vary)
- `RecurringTransaction.Id`: ID
- `RecurringTransaction.SyncToken`: Sync Token
- `RecurringTransaction.MetaData`: Metadata
- `RecurringTransaction.MetaData.CreateTime`: Create Time (datetime)
- `RecurringTransaction.MetaData.LastModifiedByRef`: Last Modified By
- `RecurringTransaction.MetaData.LastModifiedByRef.value`: ID
- `RecurringTransaction.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RecurringTransaction.RecurringInfo`: Recurring Info
- `RecurringTransaction.RecurringInfo.Name`: Name
- `RecurringTransaction.RecurringInfo.RecurType`: Recur Type
- `RecurringTransaction.RecurringInfo.Active`: Active (boolean)
- `RecurringTransaction.RecurringInfo.ScheduleInfo`: Schedule Info
- `RecurringTransaction.RecurringInfo.ScheduleInfo.IntervalType`: Interval Type
- `RecurringTransaction.RecurringInfo.ScheduleInfo.NumInterval`: Number Interval (number)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.DayOfMonth`: Day Of Month (number)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.StartDate`: Start Date (date)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.NextDate`: Next Date (date)
- `RecurringTransaction.TotalAmt`: Total Amount (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_term`

**Create Term.** Creates a payment term, referenced by SalesTermRef on invoices and bills. Set either Due Days (a standard term, e.g. Net 30) or Day of Month Due (a date-driven term), not both. Not idempotent: each call creates a new term, and a duplicate name is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Term name, unique among terms, e.g. "Net 45". |
| `dueDays` | number | no |  | Due Days. Standard term: payment is due this many days after the transaction date. |
| `discountDays` | number | no |  | Discount Days. Standard term: the early-payment discount applies when paid within this many days. |
| `dayOfMonthDue` | number | no |  | Day of Month Due. Date-driven term: payment is due on this day of the month (1-31). |
| `dueNextMonthDays` | number | no |  | Due Next Month Days. Date-driven term: a transaction dated within this many days of the due date is due the following month. |
| `discountDayOfMonth` | number | no |  | Discount Day of Month. Date-driven term: the early-payment discount applies when paid by this day of the month. |
| `discountPercent` | number | no |  | Discount Percent. Early-payment discount, as a percentage, e.g. 2 for 2%. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Term`: Term
- `Term.Name`: Name
- `Term.Active`: Active (boolean)
- `Term.Type`: Type
- `Term.DueDays`: Due Days (number)
- `Term.domain`: Domain
- `Term.sparse`: Sparse Update (boolean)
- `Term.Id`: ID
- `Term.SyncToken`: Sync Token
- `Term.MetaData`: Metadata
- `Term.MetaData.CreateTime`: Create Time (datetime)
- `Term.MetaData.LastModifiedByRef`: Last Modified By
- `Term.MetaData.LastModifiedByRef.value`: ID
- `Term.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_budget`

**Delete Budget.** Deletes one budget; it cannot be restored, though Get Budget still returns it with Active false and status Deleted. Reads the latest SyncToken first. Needs QuickBooks Online Plus or Advanced. Get the id from List Budgets. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget ID. QuickBooks budget id. Use List Budgets to find it. |

Output fields:

- `Budget`: Budget
- `Budget.domain`: Domain
- `Budget.status`: Status
- `Budget.sparse`: Sparse Update (boolean)
- `Budget.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_recurring_transaction`

**Delete Recurring Transaction.** Permanently deletes one recurring template so no further occurrences are created; transactions it already created stay. Reads the latest SyncToken first. Needs QuickBooks Online Essentials or higher. Get the id and its transaction type (the key wrapping it, e.g. Bill) from List Recurring Transactions. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recurringTransactionId` | string | yes |  | Recurring Transaction ID. QuickBooks recurring transaction id. Use List Recurring Transactions to find it. |
| `transactionType` | string | yes |  | Transaction Type. Transaction type of the template, the key that wraps it in List Recurring Transactions, e.g. Bill. One of `"Bill"`, `"CreditMemo"`, `"Deposit"`, `"Estimate"`, `"Invoice"`, `"JournalEntry"`, `"Purchase"`, `"PurchaseOrder"`, `"RefundReceipt"`, `"SalesReceipt"`, `"Transfer"`, `"VendorCredit"`. |

Output fields:

- `RecurringTransaction`: Recurring Transaction
- `RecurringTransaction.status`: Status
- `RecurringTransaction.domain`: Domain
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_account`

**Get Account.** Reads one account with its type, sub-type, current balance and SyncToken. Get the id from List Accounts or Create Account. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account ID. QuickBooks account id. Use List Accounts to find it. |

Output fields:

- `Account`: Account
- `Account.Name`: Name
- `Account.SubAccount`: Sub Account (boolean)
- `Account.Description`: Description
- `Account.FullyQualifiedName`: Fully Qualified Name
- `Account.Active`: Active (boolean)
- `Account.Classification`: Classification
- `Account.AccountType`: Account Type
- `Account.AccountSubType`: Account Sub Type
- `Account.CurrentBalance`: Current Balance (currency)
- `Account.CurrentBalanceWithSubAccounts`: Current Balance With Sub Accounts (currency)
- `Account.CurrencyRef`: Currency
- `Account.CurrencyRef.value`: ID
- `Account.CurrencyRef.name`: Name
- `Account.domain`: Domain
- `Account.sparse`: Sparse Update (boolean)
- `Account.Id`: ID
- `Account.SyncToken`: Sync Token
- `Account.MetaData`: Metadata
- `Account.MetaData.CreateTime`: Create Time (datetime)
- `Account.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_budget`

**Get Budget.** Reads one budget with its period, type, per-account amounts (BudgetDetail) and SyncToken. Needs QuickBooks Online Plus or Advanced. Get the id from List Budgets or Create Budget. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget ID. QuickBooks budget id. Use List Budgets to find it. |

Output fields:

- `Budget`: Budget
- `Budget.Name`: Name
- `Budget.StartDate`: Start Date (date)
- `Budget.EndDate`: End Date (date)
- `Budget.BudgetType`: Budget Type
- `Budget.BudgetEntryType`: Budget Entry Type
- `Budget.Active`: Active (boolean)
- `Budget.BudgetDetail`: Budget Detail
- `Budget.BudgetDetail[].BudgetDate`: Budget Date (date)
- `Budget.BudgetDetail[].Amount`: Amount (currency)
- `Budget.BudgetDetail[].AccountRef`: Account
- `Budget.BudgetDetail[].AccountRef.value`: ID
- `Budget.BudgetDetail[].AccountRef.name`: Name
- `Budget.domain`: Domain
- `Budget.sparse`: Sparse Update (boolean)
- `Budget.Id`: ID
- `Budget.SyncToken`: Sync Token
- `Budget.MetaData`: Metadata
- `Budget.MetaData.CreateTime`: Create Time (datetime)
- `Budget.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Budget.status`: Status
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_class`

**Get Class.** Reads one class with its parent, full name and SyncToken. Needs QuickBooks Online Plus or Advanced with class tracking on. Get the id from List Classes or Create Class. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `classId` | string | yes |  | Class ID. QuickBooks class id. Use List Classes to find it. |

Output fields:

- `Class`: Class
- `Class.Name`: Name
- `Class.SubClass`: Sub Class (boolean)
- `Class.FullyQualifiedName`: Fully Qualified Name
- `Class.Active`: Active (boolean)
- `Class.domain`: Domain
- `Class.sparse`: Sparse Update (boolean)
- `Class.Id`: ID
- `Class.SyncToken`: Sync Token
- `Class.MetaData`: Metadata
- `Class.MetaData.CreateTime`: Create Time (datetime)
- `Class.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_department`

**Get Department.** Reads one department (a location in QuickBooks) with its parent, full name and SyncToken. Needs QuickBooks Online Plus or Advanced with location tracking on. Get the id from List Departments or Create Department. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `departmentId` | string | yes |  | Department ID. QuickBooks department id. Use List Departments to find it. |

Output fields:

- `Department`: Department
- `Department.Name`: Name
- `Department.SubDepartment`: Sub Department (boolean)
- `Department.FullyQualifiedName`: Fully Qualified Name
- `Department.Active`: Active (boolean)
- `Department.domain`: Domain
- `Department.sparse`: Sparse Update (boolean)
- `Department.Id`: ID
- `Department.SyncToken`: Sync Token
- `Department.MetaData`: Metadata
- `Department.MetaData.CreateTime`: Create Time (datetime)
- `Department.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_payment_method`

**Get Payment Method.** Reads one payment method with its name, type and SyncToken. Get the id from List Payment Methods or Create Payment Method. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentMethodId` | string | yes |  | Payment Method ID. QuickBooks payment method id. Use List Payment Methods to find it. |

Output fields:

- `PaymentMethod`: Payment Method
- `PaymentMethod.Name`: Name
- `PaymentMethod.Active`: Active (boolean)
- `PaymentMethod.Type`: Type
- `PaymentMethod.domain`: Domain
- `PaymentMethod.sparse`: Sparse Update (boolean)
- `PaymentMethod.Id`: ID
- `PaymentMethod.SyncToken`: Sync Token
- `PaymentMethod.MetaData`: Metadata
- `PaymentMethod.MetaData.CreateTime`: Create Time (datetime)
- `PaymentMethod.MetaData.LastModifiedByRef`: Last Modified By
- `PaymentMethod.MetaData.LastModifiedByRef.value`: ID
- `PaymentMethod.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_recurring_transaction`

**Get Recurring Transaction.** Reads one recurring transaction template, wrapped in its transaction type (e.g. {"Bill": {..., "RecurringInfo": {...}}}), with its schedule and SyncToken. Needs QuickBooks Online Essentials or higher. Get the id from List Recurring Transactions or Create Recurring Transaction. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recurringTransactionId` | string | yes |  | Recurring Transaction ID. QuickBooks recurring transaction id. Use List Recurring Transactions to find it. |

Output fields:

- `RecurringTransaction`: Recurring Transaction (an object whose keys vary)
- `RecurringTransaction.Id`: ID
- `RecurringTransaction.SyncToken`: Sync Token
- `RecurringTransaction.MetaData`: Metadata
- `RecurringTransaction.MetaData.CreateTime`: Create Time (datetime)
- `RecurringTransaction.MetaData.LastModifiedByRef`: Last Modified By
- `RecurringTransaction.MetaData.LastModifiedByRef.value`: ID
- `RecurringTransaction.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RecurringTransaction.RecurringInfo`: Recurring Info
- `RecurringTransaction.RecurringInfo.Name`: Name
- `RecurringTransaction.RecurringInfo.RecurType`: Recur Type
- `RecurringTransaction.RecurringInfo.Active`: Active (boolean)
- `RecurringTransaction.RecurringInfo.ScheduleInfo`: Schedule Info
- `RecurringTransaction.RecurringInfo.ScheduleInfo.IntervalType`: Interval Type
- `RecurringTransaction.RecurringInfo.ScheduleInfo.NumInterval`: Number Interval (number)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.DayOfMonth`: Day Of Month (number)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.StartDate`: Start Date (date)
- `RecurringTransaction.RecurringInfo.ScheduleInfo.NextDate`: Next Date (date)
- `RecurringTransaction.TotalAmt`: Total Amount (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_term`

**Get Term.** Reads one payment term with its due days, discount and SyncToken. Get the id from List Terms or Create Term. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `termId` | string | yes |  | Term ID. QuickBooks term id. Use List Terms to find it. |

Output fields:

- `Term`: Term
- `Term.Name`: Name
- `Term.Active`: Active (boolean)
- `Term.Type`: Type
- `Term.DueDays`: Due Days (number)
- `Term.domain`: Domain
- `Term.sparse`: Sparse Update (boolean)
- `Term.Id`: ID
- `Term.SyncToken`: Sync Token
- `Term.MetaData`: Metadata
- `Term.MetaData.CreateTime`: Create Time (datetime)
- `Term.MetaData.LastModifiedByRef`: Last Modified By
- `Term.MetaData.LastModifiedByRef.value`: ID
- `Term.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_accounts`

**List Accounts.** Lists chart-of-accounts entries one page at a time, with an optional QuickBooks query filter (e.g. "AccountType = 'Bank'" or "Name LIKE 'Office%'") and sort. Inactive accounts are left out unless the filter asks for them (e.g. "Active = false"). Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Account`: Account
- `Account[].Name`: Name
- `Account[].SubAccount`: Sub Account (boolean)
- `Account[].Description`: Description
- `Account[].FullyQualifiedName`: Fully Qualified Name
- `Account[].Active`: Active (boolean)
- `Account[].Classification`: Classification
- `Account[].AccountType`: Account Type
- `Account[].AccountSubType`: Account Sub Type
- `Account[].CurrentBalance`: Current Balance (currency)
- `Account[].CurrentBalanceWithSubAccounts`: Current Balance With Sub Accounts (currency)
- `Account[].CurrencyRef`: Currency
- `Account[].CurrencyRef.value`: ID
- `Account[].CurrencyRef.name`: Name
- `Account[].domain`: Domain
- `Account[].sparse`: Sparse Update (boolean)
- `Account[].Id`: ID
- `Account[].SyncToken`: Sync Token
- `Account[].MetaData`: Metadata
- `Account[].MetaData.CreateTime`: Create Time (datetime)
- `Account[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_budgets`

**List Budgets.** Lists budgets one page at a time, with an optional QuickBooks query filter (e.g. "Name LIKE '2025%'") and sort. Needs QuickBooks Online Plus or Advanced. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Budget`: Budget
- `Budget[].Name`: Name
- `Budget[].StartDate`: Start Date (date)
- `Budget[].EndDate`: End Date (date)
- `Budget[].BudgetType`: Budget Type
- `Budget[].BudgetEntryType`: Budget Entry Type
- `Budget[].Active`: Active (boolean)
- `Budget[].BudgetDetail`: Budget Detail
- `Budget[].BudgetDetail[].BudgetDate`: Budget Date (date)
- `Budget[].BudgetDetail[].Amount`: Amount (currency)
- `Budget[].BudgetDetail[].AccountRef`: Account
- `Budget[].BudgetDetail[].AccountRef.value`: ID
- `Budget[].BudgetDetail[].AccountRef.name`: Name
- `Budget[].domain`: Domain
- `Budget[].sparse`: Sparse Update (boolean)
- `Budget[].Id`: ID
- `Budget[].SyncToken`: Sync Token
- `Budget[].MetaData`: Metadata
- `Budget[].MetaData.CreateTime`: Create Time (datetime)
- `Budget[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_classes`

**List Classes.** Lists classes one page at a time, with an optional QuickBooks query filter (e.g. "Name LIKE 'East%'") and sort. Needs QuickBooks Online Plus or Advanced with class tracking on. Inactive classes are left out unless the filter asks for them (e.g. "Active = false"). Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Class`: Class
- `Class[].Name`: Name
- `Class[].SubClass`: Sub Class (boolean)
- `Class[].FullyQualifiedName`: Fully Qualified Name
- `Class[].Active`: Active (boolean)
- `Class[].domain`: Domain
- `Class[].sparse`: Sparse Update (boolean)
- `Class[].Id`: ID
- `Class[].SyncToken`: Sync Token
- `Class[].MetaData`: Metadata
- `Class[].MetaData.CreateTime`: Create Time (datetime)
- `Class[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_departments`

**List Departments.** Lists departments (shown as locations in QuickBooks) one page at a time, with an optional QuickBooks query filter (e.g. "Name LIKE 'North%'") and sort. Needs QuickBooks Online Plus or Advanced with location tracking on. Inactive departments are left out unless the filter asks for them (e.g. "Active = false"). Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Department`: Department
- `Department[].Name`: Name
- `Department[].SubDepartment`: Sub Department (boolean)
- `Department[].FullyQualifiedName`: Fully Qualified Name
- `Department[].Active`: Active (boolean)
- `Department[].domain`: Domain
- `Department[].sparse`: Sparse Update (boolean)
- `Department[].Id`: ID
- `Department[].SyncToken`: Sync Token
- `Department[].MetaData`: Metadata
- `Department[].MetaData.CreateTime`: Create Time (datetime)
- `Department[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_payment_methods`

**List Payment Methods.** Lists payment methods (e.g. Cash, Check, Visa) one page at a time, with an optional QuickBooks query filter (e.g. "Type = 'CREDIT_CARD'") and sort. Inactive payment methods are left out unless the filter asks for them (e.g. "Active = false"). Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `PaymentMethod`: Payment Method
- `PaymentMethod[].Name`: Name
- `PaymentMethod[].Active`: Active (boolean)
- `PaymentMethod[].Type`: Type
- `PaymentMethod[].domain`: Domain
- `PaymentMethod[].sparse`: Sparse Update (boolean)
- `PaymentMethod[].Id`: ID
- `PaymentMethod[].SyncToken`: Sync Token
- `PaymentMethod[].MetaData`: Metadata
- `PaymentMethod[].MetaData.CreateTime`: Create Time (datetime)
- `PaymentMethod[].MetaData.LastModifiedByRef`: Last Modified By
- `PaymentMethod[].MetaData.LastModifiedByRef.value`: ID
- `PaymentMethod[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_recurring_transactions`

**List Recurring Transactions.** Lists recurring transaction templates one page at a time, each wrapped in its transaction type (e.g. {"Invoice": {..., "RecurringInfo": {...}}}), with an optional QuickBooks query filter and sort. Needs QuickBooks Online Essentials or higher. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `RecurringTransaction`: Recurring Transactions
- `RecurringTransaction[]`: Template (an object whose keys vary)
- `RecurringTransaction[].Id`: ID
- `RecurringTransaction[].SyncToken`: Sync Token
- `RecurringTransaction[].MetaData`: Metadata
- `RecurringTransaction[].MetaData.CreateTime`: Create Time (datetime)
- `RecurringTransaction[].MetaData.LastModifiedByRef`: Last Modified By
- `RecurringTransaction[].MetaData.LastModifiedByRef.value`: ID
- `RecurringTransaction[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RecurringTransaction[].RecurringInfo`: Recurring Info
- `RecurringTransaction[].RecurringInfo.Name`: Name
- `RecurringTransaction[].RecurringInfo.RecurType`: Recur Type
- `RecurringTransaction[].RecurringInfo.Active`: Active (boolean)
- `RecurringTransaction[].RecurringInfo.ScheduleInfo`: Schedule Info
- `RecurringTransaction[].RecurringInfo.ScheduleInfo.IntervalType`: Interval Type
- `RecurringTransaction[].RecurringInfo.ScheduleInfo.NumInterval`: Number Interval (number)
- `RecurringTransaction[].RecurringInfo.ScheduleInfo.DayOfMonth`: Day Of Month (number)
- `RecurringTransaction[].RecurringInfo.ScheduleInfo.StartDate`: Start Date (date)
- `RecurringTransaction[].RecurringInfo.ScheduleInfo.NextDate`: Next Date (date)
- `RecurringTransaction[].TotalAmt`: Total Amount (currency)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_terms`

**List Terms.** Lists payment terms (e.g. Net 30) one page at a time, with an optional QuickBooks query filter (e.g. "Name LIKE 'Net%'") and sort. Inactive terms are left out unless the filter asks for them (e.g. "Active = false"). Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Term`: Term
- `Term[].Name`: Name
- `Term[].Active`: Active (boolean)
- `Term[].Type`: Type
- `Term[].DueDays`: Due Days (number)
- `Term[].domain`: Domain
- `Term[].sparse`: Sparse Update (boolean)
- `Term[].Id`: ID
- `Term[].SyncToken`: Sync Token
- `Term[].MetaData`: Metadata
- `Term[].MetaData.CreateTime`: Create Time (datetime)
- `Term[].MetaData.LastModifiedByRef`: Last Modified By
- `Term[].MetaData.LastModifiedByRef.value`: ID
- `Term[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Term[].DiscountDays`: Discount Days (number)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_update_account`

**Update Account.** Changes only the fields you set on one account: it reads the current account and sends it back with your changes, so unset fields keep their values. Accounts cannot be deleted; set Active to No to deactivate one (it must have a zero balance). Get the id from List Accounts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account ID. QuickBooks account id. Use List Accounts to find it. |
| `name` | string | no |  | Name. New account name, unique among accounts. |
| `accountType` | string | no |  | Account Type. New QuickBooks account type. One of `"Bank"`, `"Accounts Receivable"`, `"Other Current Asset"`, `"Fixed Asset"`, `"Other Asset"`, `"Accounts Payable"`, `"Credit Card"`, `"Other Current Liability"`, `"Long Term Liability"`, `"Equity"`, `"Income"`, `"Other Income"`, `"Cost of Goods Sold"`, `"Expense"`, `"Other Expense"`. |
| `accountSubType` | string | no |  | Account Sub-Type. New account sub-type matching the type, e.g. "Checking". |
| `acctNum` | string | no |  | Account Number. New account number. |
| `description` | string | no |  | Description. New description. |
| `parentAccountId` | string | no |  | Parent Account ID. Moves this account under the given parent account. Use List Accounts to find it. |
| `active` | string | no |  | Active. No deactivates the account (the way to remove it); Yes reactivates it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Account`: Account
- `Account.Name`: Name
- `Account.SubAccount`: Sub Account (boolean)
- `Account.Description`: Description
- `Account.FullyQualifiedName`: Fully Qualified Name
- `Account.Active`: Active (boolean)
- `Account.Classification`: Classification
- `Account.AccountType`: Account Type
- `Account.AccountSubType`: Account Sub Type
- `Account.CurrentBalance`: Current Balance (currency)
- `Account.CurrentBalanceWithSubAccounts`: Current Balance With Sub Accounts (currency)
- `Account.CurrencyRef`: Currency
- `Account.CurrencyRef.value`: ID
- `Account.CurrencyRef.name`: Name
- `Account.domain`: Domain
- `Account.sparse`: Sparse Update (boolean)
- `Account.Id`: ID
- `Account.SyncToken`: Sync Token
- `Account.MetaData`: Metadata
- `Account.MetaData.CreateTime`: Create Time (datetime)
- `Account.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_budget`

**Update Budget.** Changes only the fields you set on one budget: it reads the current budget and sends it back with your changes, so unset fields keep their values. Setting Budget Details replaces every amount, so pass the full list (from Get Budget) with your changes. Needs QuickBooks Online Plus or Advanced. Get the id from List Budgets. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `budgetId` | string | yes |  | Budget ID. QuickBooks budget id. Use List Budgets to find it. |
| `name` | string | no |  | Name. New budget name. |
| `startDate` | string | no |  | Start Date. New first day of the budget, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. New last day of the budget, YYYY-MM-DD. |
| `budgetType` | string | no |  | Budget Type. New budget type. One of `"ProfitAndLoss"`, `"BalanceSheet"`. |
| `budgetEntryType` | string | no |  | Entry Period. New length of each budget period. One of `"Monthly"`, `"Quarterly"`, `"Annually"`. |
| `budgetDetails` | JSON | no |  | Budget Details. JSON array that replaces every amount, e.g. [{"BudgetDate": "2025-01-01", "Amount": 1000, "AccountRef": {"value": "7"}}]. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Budget`: Budget
- `Budget.Name`: Name
- `Budget.StartDate`: Start Date (date)
- `Budget.EndDate`: End Date (date)
- `Budget.BudgetType`: Budget Type
- `Budget.BudgetEntryType`: Budget Entry Type
- `Budget.Active`: Active (boolean)
- `Budget.BudgetDetail`: Budget Detail
- `Budget.BudgetDetail[].BudgetDate`: Budget Date (date)
- `Budget.BudgetDetail[].Amount`: Amount (currency)
- `Budget.BudgetDetail[].AccountRef`: Account
- `Budget.BudgetDetail[].AccountRef.value`: ID
- `Budget.BudgetDetail[].AccountRef.name`: Name
- `Budget.domain`: Domain
- `Budget.sparse`: Sparse Update (boolean)
- `Budget.Id`: ID
- `Budget.SyncToken`: Sync Token
- `Budget.MetaData`: Metadata
- `Budget.MetaData.CreateTime`: Create Time (datetime)
- `Budget.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_class`

**Update Class.** Changes only the fields you set on one class: it reads the current class and sends it back with your changes, so unset fields keep their values. Classes cannot be deleted; set Active to No to deactivate one. Needs QuickBooks Online Plus or Advanced with class tracking on. Get the id from List Classes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `classId` | string | yes |  | Class ID. QuickBooks class id. Use List Classes to find it. |
| `name` | string | no |  | Name. New class name, unique among classes. |
| `parentClassId` | string | no |  | Parent Class ID. Moves this class under the given parent class. Use List Classes to find it. |
| `active` | string | no |  | Active. No deactivates the class (the way to remove it); Yes reactivates it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Class`: Class
- `Class.Name`: Name
- `Class.SubClass`: Sub Class (boolean)
- `Class.FullyQualifiedName`: Fully Qualified Name
- `Class.Active`: Active (boolean)
- `Class.domain`: Domain
- `Class.sparse`: Sparse Update (boolean)
- `Class.Id`: ID
- `Class.SyncToken`: Sync Token
- `Class.MetaData`: Metadata
- `Class.MetaData.CreateTime`: Create Time (datetime)
- `Class.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_department`

**Update Department.** Changes only the fields you set on one department (a location in QuickBooks): it reads the current department and sends it back with your changes, so unset fields keep their values. Departments cannot be deleted; set Active to No to deactivate one. Needs QuickBooks Online Plus or Advanced with location tracking on. Get the id from List Departments. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `departmentId` | string | yes |  | Department ID. QuickBooks department id. Use List Departments to find it. |
| `name` | string | no |  | Name. New department name, unique among departments. |
| `parentDepartmentId` | string | no |  | Parent Department ID. Moves this department under the given parent department. Use List Departments to find it. |
| `active` | string | no |  | Active. No deactivates the department (the way to remove it); Yes reactivates it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Department`: Department
- `Department.Name`: Name
- `Department.SubDepartment`: Sub Department (boolean)
- `Department.FullyQualifiedName`: Fully Qualified Name
- `Department.Active`: Active (boolean)
- `Department.domain`: Domain
- `Department.sparse`: Sparse Update (boolean)
- `Department.Id`: ID
- `Department.SyncToken`: Sync Token
- `Department.MetaData`: Metadata
- `Department.MetaData.CreateTime`: Create Time (datetime)
- `Department.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_payment_method`

**Update Payment Method.** Changes only the fields you set on one payment method: it reads the current payment method and sends it back with your changes, so unset fields keep their values. Payment methods cannot be deleted; set Active to No to deactivate one. Get the id from List Payment Methods. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentMethodId` | string | yes |  | Payment Method ID. QuickBooks payment method id. Use List Payment Methods to find it. |
| `name` | string | no |  | Name. New payment method name. |
| `type` | string | no |  | Type. Whether this is a credit card. One of `"CREDIT_CARD"`, `"NON_CREDIT_CARD"`. |
| `active` | string | no |  | Active. No deactivates the payment method (the way to remove it); Yes reactivates it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `PaymentMethod`: Payment Method
- `PaymentMethod.Name`: Name
- `PaymentMethod.Active`: Active (boolean)
- `PaymentMethod.Type`: Type
- `PaymentMethod.domain`: Domain
- `PaymentMethod.sparse`: Sparse Update (boolean)
- `PaymentMethod.Id`: ID
- `PaymentMethod.SyncToken`: Sync Token
- `PaymentMethod.MetaData`: Metadata
- `PaymentMethod.MetaData.CreateTime`: Create Time (datetime)
- `PaymentMethod.MetaData.LastModifiedByRef`: Last Modified By
- `PaymentMethod.MetaData.LastModifiedByRef.value`: ID
- `PaymentMethod.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_term`

**Update Term.** Changes only the fields you set on one payment term: it reads the current term and sends it back with your changes, so unset fields keep their values. Terms cannot be deleted; set Active to No to deactivate one. Get the id from List Terms. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `termId` | string | yes |  | Term ID. QuickBooks term id. Use List Terms to find it. |
| `name` | string | no |  | Name. New term name. |
| `dueDays` | number | no |  | Due Days. Standard term: new days until due. |
| `discountDays` | number | no |  | Discount Days. Standard term: new early-payment discount window, in days. |
| `dayOfMonthDue` | number | no |  | Day of Month Due. Date-driven term: new day of the month payment is due (1-31). |
| `dueNextMonthDays` | number | no |  | Due Next Month Days. Date-driven term: new cutoff, in days before the due date, after which a transaction is due next month. |
| `discountDayOfMonth` | number | no |  | Discount Day of Month. Date-driven term: new day of the month by which the discount applies. |
| `discountPercent` | number | no |  | Discount Percent. New early-payment discount, as a percentage. |
| `active` | string | no |  | Active. No deactivates the term (the way to remove it); Yes reactivates it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Term`: Term
- `Term.Name`: Name
- `Term.Active`: Active (boolean)
- `Term.Type`: Type
- `Term.DueDays`: Due Days (number)
- `Term.domain`: Domain
- `Term.sparse`: Sparse Update (boolean)
- `Term.Id`: ID
- `Term.SyncToken`: Sync Token
- `Term.MetaData`: Metadata
- `Term.MetaData.CreateTime`: Create Time (datetime)
- `Term.MetaData.LastModifiedByRef`: Last Modified By
- `Term.MetaData.LastModifiedByRef.value`: ID
- `Term.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_customer`

**Create Customer.** Creates a customer. Display Name must be unique across all customers, vendors and employees, so check List Customers first; a sub-customer or job goes in Additional Fields with ParentRef and Job. Customer type ids come from List Customer Types. Not idempotent: each call creates a new customer. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Display Name. Name shown in QuickBooks lists. Must be unique across customers, vendors and employees. |
| `givenName` | string | no |  | First Name. First name of the contact person. |
| `familyName` | string | no |  | Last Name. Last name of the contact person. |
| `companyName` | string | no |  | Company Name. Name of the customer's company. |
| `email` | string | no |  | Email. Primary email address. |
| `phone` | string | no |  | Phone. Primary phone number, in any format. |
| `customerTypeId` | string | no |  | Customer Type ID. QuickBooks customer type id. Use List Customer Types to find it. |
| `notes` | string | no |  | Notes. Free-form notes about the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Customer fields, in QuickBooks' own field names, e.g. {"BillAddr": {"Line1": "123 Main St", "City": "Mountain View", "CountrySubDivisionCode": "CA", "PostalCode": "94042"}, "ParentRef": {"value": "58"}, "Job": true}. The dedicated inputs override the same fields … |

Output fields:

- `Customer`: Customer
- `Customer.Taxable`: Taxable (boolean)
- `Customer.Notes`: Notes
- `Customer.Job`: Job (boolean)
- `Customer.BillWithParent`: Bill With Parent (boolean)
- `Customer.Balance`: Balance (currency)
- `Customer.BalanceWithJobs`: Balance With Jobs (currency)
- `Customer.CurrencyRef`: Currency
- `Customer.CurrencyRef.value`: ID
- `Customer.CurrencyRef.name`: Name
- `Customer.PreferredDeliveryMethod`: Preferred Delivery Method
- `Customer.IsProject`: Is Project (boolean)
- `Customer.domain`: Domain
- `Customer.sparse`: Sparse Update (boolean)
- `Customer.Id`: ID
- `Customer.SyncToken`: Sync Token
- `Customer.MetaData`: Metadata
- `Customer.MetaData.CreateTime`: Create Time (datetime)
- `Customer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Customer.GivenName`: Given Name
- `Customer.FamilyName`: Family Name
- `Customer.FullyQualifiedName`: Fully Qualified Name
- `Customer.DisplayName`: Display Name
- `Customer.PrintOnCheckName`: Print On Check Name
- `Customer.Active`: Active (boolean)
- `Customer.PrimaryEmailAddr`: Primary Email Address
- `Customer.PrimaryEmailAddr.Address`: Email Address (email)
- `Customer.DefaultTaxCodeRef`: Default Tax Code
- `Customer.DefaultTaxCodeRef.value`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_employee`

**Create Employee.** Creates an employee, needing at least a first or last name; the display name must be unique across customers, vendors and employees. With QuickBooks Payroll on, Display Name is read-only and Bill Rate is not supported. Not idempotent: each call creates a new employee. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `givenName` | string | no |  | First Name. Employee's first name. |
| `familyName` | string | no |  | Last Name. Employee's last name. |
| `displayName` | string | no |  | Display Name. Name shown in QuickBooks lists. Built from the name parts when empty. Read-only with Payroll on. |
| `email` | string | no |  | Email. Primary email address. |
| `phone` | string | no |  | Phone. Primary phone number, in any format. |
| `employeeNumber` | string | no |  | Employee Number. Your own id for the employee. |
| `hiredDate` | string | no |  | Hired Date. Hire date, YYYY-MM-DD. |
| `billableTime` | string | no |  | Billable Time. Yes if this employee's time is billed to customers by default. One of `"true"`, `"false"`. |
| `billRate` | number | no |  | Bill Rate. Default hourly rate billed for this employee. Not supported with Payroll on. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Employee fields, in QuickBooks' own field names, e.g. {"PrimaryAddr": {"Line1": "45 Oak Ave", "City": "Bayshore", "CountrySubDivisionCode": "CA", "PostalCode": "94326"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Employee`: Employee
- `Employee.BillableTime`: Billable Time (boolean)
- `Employee.domain`: Domain
- `Employee.sparse`: Sparse Update (boolean)
- `Employee.Id`: ID
- `Employee.SyncToken`: Sync Token
- `Employee.MetaData`: Metadata
- `Employee.MetaData.CreateTime`: Create Time (datetime)
- `Employee.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Employee.GivenName`: Given Name
- `Employee.FamilyName`: Family Name
- `Employee.DisplayName`: Display Name
- `Employee.PrintOnCheckName`: Print On Check Name
- `Employee.Active`: Active (boolean)
- `Employee.V4IDPseudonym`: V4 ID Pseudonym
- `Employee.PrimaryEmailAddr`: Primary Email Address
- `Employee.PrimaryEmailAddr.Address`: Email Address (email)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_time_activity`

**Create Time Activity.** Records time worked by an employee (id from List Employees) or vendor (id from List Vendors), optionally for a customer (List Customers) and service item (List Items). Give the duration as Hours and Minutes or as Start Time and End Time. Not idempotent: each call records another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `nameOf` | string | yes |  | Name Of. Who did the work: Employee (set Employee ID) or Vendor (set Vendor ID). One of `"Employee"`, `"Vendor"`. |
| `employeeId` | string | no |  | Employee ID. QuickBooks employee id, when Name Of is Employee. Use List Employees to find it. |
| `vendorId` | string | no |  | Vendor ID. QuickBooks vendor id, when Name Of is Vendor. Use List Vendors to find it. |
| `customerId` | string | no |  | Customer ID. Customer the time was worked for. Use List Customers to find it. |
| `itemId` | string | no |  | Service Item ID. Service item the time is billed as. Use List Items to find it. |
| `txnDate` | string | no |  | Date. Day the work was done, YYYY-MM-DD. Defaults to today. |
| `hours` | number | no |  | Hours. Whole hours worked. Use with Minutes, or set Start Time and End Time instead. |
| `minutes` | number | no |  | Minutes. Extra minutes worked (0-59). |
| `startTime` | string | no |  | Start Time. Start of the work, ISO 8601 with offset, e.g. 2025-05-01T09:00:00-07:00. Use with End Time instead of Hours. |
| `endTime` | string | no |  | End Time. End of the work, ISO 8601 with offset, e.g. 2025-05-01T17:00:00-07:00. |
| `billableStatus` | string | no |  | Billable Status. Whether the time can be billed to the customer. Billable time needs a Customer ID. One of `"Billable"`, `"NotBillable"`, `"HasBeenBilled"`. |
| `hourlyRate` | number | no |  | Hourly Rate. Rate billed per hour for billable time. |
| `description` | string | no |  | Description. Description of the work done. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `TimeActivity`: Time Activity
- `TimeActivity.TxnDate`: Transaction Date (date)
- `TimeActivity.NameOf`: Applies To
- `TimeActivity.EmployeeRef`: Employee
- `TimeActivity.EmployeeRef.value`: ID
- `TimeActivity.EmployeeRef.name`: Name
- `TimeActivity.CustomerRef`: Customer
- `TimeActivity.CustomerRef.value`: ID
- `TimeActivity.CustomerRef.name`: Name
- `TimeActivity.ItemRef`: Item
- `TimeActivity.ItemRef.value`: ID
- `TimeActivity.ItemRef.name`: Name
- `TimeActivity.BillableStatus`: Billable Status
- `TimeActivity.Taxable`: Taxable (boolean)
- `TimeActivity.HourlyRate`: Hourly Rate (currency)
- `TimeActivity.CostRate`: Cost Rate (currency)
- `TimeActivity.Hours`: Hours (number)
- `TimeActivity.Minutes`: Minutes (number)
- `TimeActivity.Seconds`: Seconds (number)
- `TimeActivity.Description`: Description
- `TimeActivity.domain`: Domain
- `TimeActivity.sparse`: Sparse Update (boolean)
- `TimeActivity.Id`: ID
- `TimeActivity.SyncToken`: Sync Token
- `TimeActivity.MetaData`: Metadata
- `TimeActivity.MetaData.CreateTime`: Create Time (datetime)
- `TimeActivity.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_vendor`

**Create Vendor.** Creates a vendor (a supplier you pay). Display Name must be unique across all customers, vendors and employees, so check List Vendors first. Not idempotent: each call creates a new vendor. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Display Name. Name shown in QuickBooks lists. Must be unique across customers, vendors and employees. |
| `givenName` | string | no |  | First Name. First name of the contact person. |
| `familyName` | string | no |  | Last Name. Last name of the contact person. |
| `companyName` | string | no |  | Company Name. Name of the vendor's company. |
| `email` | string | no |  | Email. Primary email address. |
| `phone` | string | no |  | Phone. Primary phone number, in any format. |
| `accountNumber` | string | no |  | Account Number. Your account number with this vendor, printed on checks. |
| `vendor1099` | string | no |  | Track 1099. Yes if this vendor is tracked for 1099 reporting (US). One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Vendor fields, in QuickBooks' own field names, e.g. {"BillAddr": {"Line1": "123 Main St", "City": "Mountain View", "CountrySubDivisionCode": "CA", "PostalCode": "94042"}, "TermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Vendor`: Vendor
- `Vendor.Balance`: Balance (currency)
- `Vendor.Vendor1099`: Vendor 1099 (boolean)
- `Vendor.CurrencyRef`: Currency
- `Vendor.CurrencyRef.value`: ID
- `Vendor.CurrencyRef.name`: Name
- `Vendor.domain`: Domain
- `Vendor.sparse`: Sparse Update (boolean)
- `Vendor.Id`: ID
- `Vendor.SyncToken`: Sync Token
- `Vendor.MetaData`: Metadata
- `Vendor.MetaData.CreateTime`: Create Time (datetime)
- `Vendor.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Vendor.CompanyName`: Company Name
- `Vendor.DisplayName`: Display Name
- `Vendor.PrintOnCheckName`: Print On Check Name
- `Vendor.Active`: Active (boolean)
- `Vendor.V4IDPseudonym`: V4 ID Pseudonym
- `Vendor.PrimaryEmailAddr`: Primary Email Address
- `Vendor.PrimaryEmailAddr.Address`: Email Address (email)
- `Vendor.BillRate`: Bill Rate (currency)
- `Vendor.CostRate`: Cost Rate (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_time_activity`

**Delete Time Activity.** Permanently deletes one time activity; it cannot be restored. Reads the latest SyncToken first. Get the id from List Time Activities. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timeActivityId` | string | yes |  | Time Activity ID. QuickBooks time activity id. Use List Time Activities to find it. |

Output fields:

- `TimeActivity`: Time Activity
- `TimeActivity.domain`: Domain
- `TimeActivity.status`: Status
- `TimeActivity.sparse`: Sparse Update (boolean)
- `TimeActivity.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_customer_type`

**Get Customer Type.** Reads one customer type with its name and Active status. Get the id from List Customer Types. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerTypeId` | string | yes |  | Customer Type ID. QuickBooks customer type id. Use List Customer Types to find it. |

Output fields:

- `CustomerType`: Customer Type
- `CustomerType.Id`: ID
- `CustomerType.SyncToken`: Sync Token
- `CustomerType.Name`: Name
- `CustomerType.Active`: Active (boolean)
- `CustomerType.MetaData`: Metadata
- `CustomerType.MetaData.CreateTime`: Create Time (datetime)
- `CustomerType.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_customer`

**Get Customer.** Reads one customer with its contact details, addresses, balance and SyncToken. Get the id from List Customers or Create Customer. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id. Use List Customers to find it. |

Output fields:

- `Customer`: Customer
- `Customer.Taxable`: Taxable (boolean)
- `Customer.Notes`: Notes
- `Customer.Job`: Job (boolean)
- `Customer.BillWithParent`: Bill With Parent (boolean)
- `Customer.Balance`: Balance (currency)
- `Customer.BalanceWithJobs`: Balance With Jobs (currency)
- `Customer.CurrencyRef`: Currency
- `Customer.CurrencyRef.value`: ID
- `Customer.CurrencyRef.name`: Name
- `Customer.PreferredDeliveryMethod`: Preferred Delivery Method
- `Customer.IsProject`: Is Project (boolean)
- `Customer.domain`: Domain
- `Customer.sparse`: Sparse Update (boolean)
- `Customer.Id`: ID
- `Customer.SyncToken`: Sync Token
- `Customer.MetaData`: Metadata
- `Customer.MetaData.CreateTime`: Create Time (datetime)
- `Customer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Customer.GivenName`: Given Name
- `Customer.FamilyName`: Family Name
- `Customer.FullyQualifiedName`: Fully Qualified Name
- `Customer.DisplayName`: Display Name
- `Customer.PrintOnCheckName`: Print On Check Name
- `Customer.Active`: Active (boolean)
- `Customer.PrimaryEmailAddr`: Primary Email Address
- `Customer.PrimaryEmailAddr.Address`: Email Address (email)
- `Customer.DefaultTaxCodeRef`: Default Tax Code
- `Customer.DefaultTaxCodeRef.value`: ID
- `Customer.V4IDPseudonym`: V4 ID Pseudonym
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_employee`

**Get Employee.** Reads one employee with its name, contact details, hire date and SyncToken. Get the id from List Employees or Create Employee. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `employeeId` | string | yes |  | Employee ID. QuickBooks employee id. Use List Employees to find it. |

Output fields:

- `Employee`: Employee
- `Employee.BillableTime`: Billable Time (boolean)
- `Employee.domain`: Domain
- `Employee.sparse`: Sparse Update (boolean)
- `Employee.Id`: ID
- `Employee.SyncToken`: Sync Token
- `Employee.MetaData`: Metadata
- `Employee.MetaData.CreateTime`: Create Time (datetime)
- `Employee.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Employee.GivenName`: Given Name
- `Employee.FamilyName`: Family Name
- `Employee.DisplayName`: Display Name
- `Employee.PrintOnCheckName`: Print On Check Name
- `Employee.Active`: Active (boolean)
- `Employee.V4IDPseudonym`: V4 ID Pseudonym
- `Employee.PrimaryEmailAddr`: Primary Email Address
- `Employee.PrimaryEmailAddr.Address`: Email Address (email)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_time_activity`

**Get Time Activity.** Reads one time activity with its worker, customer, hours, billable status and SyncToken. Get the id from List Time Activities or Create Time Activity. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timeActivityId` | string | yes |  | Time Activity ID. QuickBooks time activity id. Use List Time Activities to find it. |

Output fields:

- `TimeActivity`: Time Activity
- `TimeActivity.TxnDate`: Transaction Date (date)
- `TimeActivity.NameOf`: Applies To
- `TimeActivity.EmployeeRef`: Employee
- `TimeActivity.EmployeeRef.value`: ID
- `TimeActivity.EmployeeRef.name`: Name
- `TimeActivity.CustomerRef`: Customer
- `TimeActivity.CustomerRef.value`: ID
- `TimeActivity.CustomerRef.name`: Name
- `TimeActivity.ItemRef`: Item
- `TimeActivity.ItemRef.value`: ID
- `TimeActivity.ItemRef.name`: Name
- `TimeActivity.BillableStatus`: Billable Status
- `TimeActivity.Taxable`: Taxable (boolean)
- `TimeActivity.HourlyRate`: Hourly Rate (currency)
- `TimeActivity.CostRate`: Cost Rate (currency)
- `TimeActivity.Hours`: Hours (number)
- `TimeActivity.Minutes`: Minutes (number)
- `TimeActivity.Seconds`: Seconds (number)
- `TimeActivity.Description`: Description
- `TimeActivity.domain`: Domain
- `TimeActivity.sparse`: Sparse Update (boolean)
- `TimeActivity.Id`: ID
- `TimeActivity.SyncToken`: Sync Token
- `TimeActivity.MetaData`: Metadata
- `TimeActivity.MetaData.CreateTime`: Create Time (datetime)
- `TimeActivity.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_vendor`

**Get Vendor.** Reads one vendor with its contact details, addresses, balance and SyncToken. Get the id from List Vendors or Create Vendor. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |

Output fields:

- `Vendor`: Vendor
- `Vendor.Balance`: Balance (currency)
- `Vendor.Vendor1099`: Vendor 1099 (boolean)
- `Vendor.CurrencyRef`: Currency
- `Vendor.CurrencyRef.value`: ID
- `Vendor.CurrencyRef.name`: Name
- `Vendor.domain`: Domain
- `Vendor.sparse`: Sparse Update (boolean)
- `Vendor.Id`: ID
- `Vendor.SyncToken`: Sync Token
- `Vendor.MetaData`: Metadata
- `Vendor.MetaData.CreateTime`: Create Time (datetime)
- `Vendor.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Vendor.CompanyName`: Company Name
- `Vendor.DisplayName`: Display Name
- `Vendor.PrintOnCheckName`: Print On Check Name
- `Vendor.Active`: Active (boolean)
- `Vendor.V4IDPseudonym`: V4 ID Pseudonym
- `Vendor.PrimaryEmailAddr`: Primary Email Address
- `Vendor.PrimaryEmailAddr.Address`: Email Address (email)
- `Vendor.BillRate`: Bill Rate (currency)
- `Vendor.CostRate`: Cost Rate (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_customer_types`

**List Customer Types.** Lists customer types one page at a time, with an optional QuickBooks query filter (e.g. "Name LIKE '%Retail%'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `CustomerType`: Customer Type
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_customers`

**List Customers.** Lists customers one page at a time, with an optional QuickBooks query filter (e.g. "DisplayName LIKE '%Acme%'" or "PrimaryEmailAddr = 'jo@example.com'") and sort. Only active customers are returned unless the filter includes "Active = false". Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Customer`: Customer
- `Customer[].Taxable`: Taxable (boolean)
- `Customer[].Notes`: Notes
- `Customer[].Job`: Job (boolean)
- `Customer[].BillWithParent`: Bill With Parent (boolean)
- `Customer[].Balance`: Balance (currency)
- `Customer[].BalanceWithJobs`: Balance With Jobs (currency)
- `Customer[].CurrencyRef`: Currency
- `Customer[].CurrencyRef.value`: ID
- `Customer[].CurrencyRef.name`: Name
- `Customer[].PreferredDeliveryMethod`: Preferred Delivery Method
- `Customer[].IsProject`: Is Project (boolean)
- `Customer[].domain`: Domain
- `Customer[].sparse`: Sparse Update (boolean)
- `Customer[].Id`: ID
- `Customer[].SyncToken`: Sync Token
- `Customer[].MetaData`: Metadata
- `Customer[].MetaData.CreateTime`: Create Time (datetime)
- `Customer[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Customer[].GivenName`: Given Name
- `Customer[].FamilyName`: Family Name
- `Customer[].FullyQualifiedName`: Fully Qualified Name
- `Customer[].DisplayName`: Display Name
- `Customer[].PrintOnCheckName`: Print On Check Name
- `Customer[].Active`: Active (boolean)
- `Customer[].PrimaryEmailAddr`: Primary Email Address
- `Customer[].PrimaryEmailAddr.Address`: Email Address (email)
- `Customer[].DefaultTaxCodeRef`: Default Tax Code
- `Customer[].DefaultTaxCodeRef.value`: ID
- `Customer[].V4IDPseudonym`: V4 ID Pseudonym
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_employees`

**List Employees.** Lists employees one page at a time, with an optional QuickBooks query filter (e.g. "GivenName = 'Emily'" or "DisplayName LIKE '%Platt%'") and sort. Only active employees are returned unless the filter includes "Active = false". Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Employee`: Employee
- `Employee[].BillableTime`: Billable Time (boolean)
- `Employee[].domain`: Domain
- `Employee[].sparse`: Sparse Update (boolean)
- `Employee[].Id`: ID
- `Employee[].SyncToken`: Sync Token
- `Employee[].MetaData`: Metadata
- `Employee[].MetaData.CreateTime`: Create Time (datetime)
- `Employee[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Employee[].GivenName`: Given Name
- `Employee[].FamilyName`: Family Name
- `Employee[].DisplayName`: Display Name
- `Employee[].PrintOnCheckName`: Print On Check Name
- `Employee[].Active`: Active (boolean)
- `Employee[].V4IDPseudonym`: V4 ID Pseudonym
- `Employee[].PrimaryEmailAddr`: Primary Email Address
- `Employee[].PrimaryEmailAddr.Address`: Email Address (email)
- `Employee[].HiredDate`: Hired Date (date)
- `Employee[].PrimaryPhone`: Primary Phone
- `Employee[].PrimaryPhone.FreeFormNumber`: Free Form Number
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_time_activities`

**List Time Activities.** Lists time activities one page at a time, with an optional QuickBooks query filter (e.g. "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `TimeActivity`: Time Activity
- `TimeActivity[].TxnDate`: Transaction Date (date)
- `TimeActivity[].NameOf`: Applies To
- `TimeActivity[].EmployeeRef`: Employee
- `TimeActivity[].EmployeeRef.value`: ID
- `TimeActivity[].EmployeeRef.name`: Name
- `TimeActivity[].CustomerRef`: Customer
- `TimeActivity[].CustomerRef.value`: ID
- `TimeActivity[].CustomerRef.name`: Name
- `TimeActivity[].ItemRef`: Item
- `TimeActivity[].ItemRef.value`: ID
- `TimeActivity[].ItemRef.name`: Name
- `TimeActivity[].BillableStatus`: Billable Status
- `TimeActivity[].Taxable`: Taxable (boolean)
- `TimeActivity[].HourlyRate`: Hourly Rate (currency)
- `TimeActivity[].CostRate`: Cost Rate (currency)
- `TimeActivity[].Hours`: Hours (number)
- `TimeActivity[].Minutes`: Minutes (number)
- `TimeActivity[].Seconds`: Seconds (number)
- `TimeActivity[].Description`: Description
- `TimeActivity[].domain`: Domain
- `TimeActivity[].sparse`: Sparse Update (boolean)
- `TimeActivity[].Id`: ID
- `TimeActivity[].SyncToken`: Sync Token
- `TimeActivity[].MetaData`: Metadata
- `TimeActivity[].MetaData.CreateTime`: Create Time (datetime)
- `TimeActivity[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TimeActivity[].TimeChargeId`: Time Charge ID (number)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_vendors`

**List Vendors.** Lists vendors one page at a time, with an optional QuickBooks query filter (e.g. "DisplayName LIKE '%Supply%'" or "PrimaryEmailAddr = 'ap@example.com'") and sort. Only active vendors are returned unless the filter includes "Active = false". Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Vendor`: Vendor
- `Vendor[].Balance`: Balance (currency)
- `Vendor[].Vendor1099`: Vendor 1099 (boolean)
- `Vendor[].CurrencyRef`: Currency
- `Vendor[].CurrencyRef.value`: ID
- `Vendor[].CurrencyRef.name`: Name
- `Vendor[].domain`: Domain
- `Vendor[].sparse`: Sparse Update (boolean)
- `Vendor[].Id`: ID
- `Vendor[].SyncToken`: Sync Token
- `Vendor[].MetaData`: Metadata
- `Vendor[].MetaData.CreateTime`: Create Time (datetime)
- `Vendor[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Vendor[].CompanyName`: Company Name
- `Vendor[].DisplayName`: Display Name
- `Vendor[].PrintOnCheckName`: Print On Check Name
- `Vendor[].Active`: Active (boolean)
- `Vendor[].V4IDPseudonym`: V4 ID Pseudonym
- `Vendor[].PrimaryEmailAddr`: Primary Email Address
- `Vendor[].PrimaryEmailAddr.Address`: Email Address (email)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_update_customer`

**Update Customer.** Changes only the fields you set on one customer (a sparse update); the latest SyncToken is read first. Customers cannot be deleted in QuickBooks: set Active to No to deactivate one. Get the id from List Customers. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id. Use List Customers to find it. |
| `displayName` | string | no |  | Display Name. New display name. Must be unique across customers, vendors and employees. |
| `givenName` | string | no |  | First Name. New first name. |
| `familyName` | string | no |  | Last Name. New last name. |
| `companyName` | string | no |  | Company Name. New company name. |
| `email` | string | no |  | Email. New primary email address. |
| `phone` | string | no |  | Phone. New primary phone number. |
| `customerTypeId` | string | no |  | Customer Type ID. New customer type id. Use List Customer Types to find it. |
| `notes` | string | no |  | Notes. New notes. |
| `active` | string | no |  | Active. Set to No to deactivate the customer, Yes to reactivate it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Customer`: Customer
- `Customer.Taxable`: Taxable (boolean)
- `Customer.Notes`: Notes
- `Customer.Job`: Job (boolean)
- `Customer.BillWithParent`: Bill With Parent (boolean)
- `Customer.Balance`: Balance (currency)
- `Customer.BalanceWithJobs`: Balance With Jobs (currency)
- `Customer.CurrencyRef`: Currency
- `Customer.CurrencyRef.value`: ID
- `Customer.CurrencyRef.name`: Name
- `Customer.PreferredDeliveryMethod`: Preferred Delivery Method
- `Customer.IsProject`: Is Project (boolean)
- `Customer.domain`: Domain
- `Customer.sparse`: Sparse Update (boolean)
- `Customer.Id`: ID
- `Customer.SyncToken`: Sync Token
- `Customer.MetaData`: Metadata
- `Customer.MetaData.CreateTime`: Create Time (datetime)
- `Customer.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Customer.GivenName`: Given Name
- `Customer.FamilyName`: Family Name
- `Customer.FullyQualifiedName`: Fully Qualified Name
- `Customer.DisplayName`: Display Name
- `Customer.PrintOnCheckName`: Print On Check Name
- `Customer.Active`: Active (boolean)
- `Customer.PrimaryEmailAddr`: Primary Email Address
- `Customer.PrimaryEmailAddr.Address`: Email Address (email)
- `Customer.DefaultTaxCodeRef`: Default Tax Code
- `Customer.DefaultTaxCodeRef.value`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_employee`

**Update Employee.** Changes the fields you set on one employee: reads the employee, applies your changes and sends the whole record back, so unset fields keep their values. Employees cannot be deleted in QuickBooks: set Active to No to deactivate one. With Payroll on, Display Name is read-only and Bill Rate is not supported. Get the id from List Employees. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `employeeId` | string | yes |  | Employee ID. QuickBooks employee id. Use List Employees to find it. |
| `givenName` | string | no |  | First Name. New first name. |
| `familyName` | string | no |  | Last Name. New last name. |
| `displayName` | string | no |  | Display Name. New display name. Must be unique across customers, vendors and employees. Read-only with Payroll on. |
| `email` | string | no |  | Email. New primary email address. |
| `phone` | string | no |  | Phone. New primary phone number. |
| `employeeNumber` | string | no |  | Employee Number. New employee number. |
| `hiredDate` | string | no |  | Hired Date. New hire date, YYYY-MM-DD. |
| `billableTime` | string | no |  | Billable Time. Yes if this employee's time is billed to customers by default. One of `"true"`, `"false"`. |
| `billRate` | number | no |  | Bill Rate. New default hourly bill rate. Not supported with Payroll on. |
| `active` | string | no |  | Active. Set to No to deactivate the employee, Yes to reactivate it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Employee`: Employee
- `Employee.BillableTime`: Billable Time (boolean)
- `Employee.domain`: Domain
- `Employee.sparse`: Sparse Update (boolean)
- `Employee.Id`: ID
- `Employee.SyncToken`: Sync Token
- `Employee.MetaData`: Metadata
- `Employee.MetaData.CreateTime`: Create Time (datetime)
- `Employee.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Employee.GivenName`: Given Name
- `Employee.FamilyName`: Family Name
- `Employee.DisplayName`: Display Name
- `Employee.PrintOnCheckName`: Print On Check Name
- `Employee.Active`: Active (boolean)
- `Employee.V4IDPseudonym`: V4 ID Pseudonym
- `Employee.PrimaryEmailAddr`: Primary Email Address
- `Employee.PrimaryEmailAddr.Address`: Email Address (email)
- `Employee.PrimaryPhone`: Primary Phone
- `Employee.PrimaryPhone.FreeFormNumber`: Free Form Number
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_time_activity`

**Update Time Activity.** Changes the fields you set on one time activity: reads it, applies your changes and sends the whole record back, so unset fields keep their values. Get the id from List Time Activities. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timeActivityId` | string | yes |  | Time Activity ID. QuickBooks time activity id. Use List Time Activities to find it. |
| `nameOf` | string | no |  | Name Of. New worker type: Employee (set Employee ID) or Vendor (set Vendor ID). One of `"Employee"`, `"Vendor"`. |
| `employeeId` | string | no |  | Employee ID. QuickBooks employee id, when Name Of is Employee. Use List Employees to find it. |
| `vendorId` | string | no |  | Vendor ID. QuickBooks vendor id, when Name Of is Vendor. Use List Vendors to find it. |
| `customerId` | string | no |  | Customer ID. Customer the time was worked for. Use List Customers to find it. |
| `itemId` | string | no |  | Service Item ID. Service item the time is billed as. Use List Items to find it. |
| `txnDate` | string | no |  | Date. New date of the work, YYYY-MM-DD. |
| `hours` | number | no |  | Hours. Whole hours worked. Use with Minutes, or set Start Time and End Time instead. |
| `minutes` | number | no |  | Minutes. Extra minutes worked (0-59). |
| `startTime` | string | no |  | Start Time. Start of the work, ISO 8601 with offset, e.g. 2025-05-01T09:00:00-07:00. Use with End Time instead of Hours. |
| `endTime` | string | no |  | End Time. End of the work, ISO 8601 with offset, e.g. 2025-05-01T17:00:00-07:00. |
| `billableStatus` | string | no |  | Billable Status. Whether the time can be billed to the customer. Billable time needs a Customer ID. One of `"Billable"`, `"NotBillable"`, `"HasBeenBilled"`. |
| `hourlyRate` | number | no |  | Hourly Rate. Rate billed per hour for billable time. |
| `description` | string | no |  | Description. Description of the work done. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `TimeActivity`: Time Activity
- `TimeActivity.TxnDate`: Transaction Date (date)
- `TimeActivity.NameOf`: Applies To
- `TimeActivity.EmployeeRef`: Employee
- `TimeActivity.EmployeeRef.value`: ID
- `TimeActivity.EmployeeRef.name`: Name
- `TimeActivity.CustomerRef`: Customer
- `TimeActivity.CustomerRef.value`: ID
- `TimeActivity.CustomerRef.name`: Name
- `TimeActivity.ItemRef`: Item
- `TimeActivity.ItemRef.value`: ID
- `TimeActivity.ItemRef.name`: Name
- `TimeActivity.BillableStatus`: Billable Status
- `TimeActivity.Taxable`: Taxable (boolean)
- `TimeActivity.HourlyRate`: Hourly Rate (currency)
- `TimeActivity.CostRate`: Cost Rate (currency)
- `TimeActivity.Hours`: Hours (number)
- `TimeActivity.Minutes`: Minutes (number)
- `TimeActivity.Seconds`: Seconds (number)
- `TimeActivity.Description`: Description
- `TimeActivity.domain`: Domain
- `TimeActivity.sparse`: Sparse Update (boolean)
- `TimeActivity.Id`: ID
- `TimeActivity.SyncToken`: Sync Token
- `TimeActivity.MetaData`: Metadata
- `TimeActivity.MetaData.CreateTime`: Create Time (datetime)
- `TimeActivity.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_vendor`

**Update Vendor.** Changes the fields you set on one vendor: reads the vendor, applies your changes and sends the whole record back, so unset fields keep their values. Vendors cannot be deleted in QuickBooks: set Active to No to deactivate one. Get the id from List Vendors. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendorId` | string | yes |  | Vendor ID. QuickBooks vendor id. Use List Vendors to find it. |
| `displayName` | string | no |  | Display Name. New display name. Must be unique across customers, vendors and employees. |
| `givenName` | string | no |  | First Name. New first name. |
| `familyName` | string | no |  | Last Name. New last name. |
| `companyName` | string | no |  | Company Name. New company name. |
| `email` | string | no |  | Email. New primary email address. |
| `phone` | string | no |  | Phone. New primary phone number. |
| `accountNumber` | string | no |  | Account Number. New account number. |
| `vendor1099` | string | no |  | Track 1099. Yes if this vendor is tracked for 1099 reporting (US). One of `"true"`, `"false"`. |
| `active` | string | no |  | Active. Set to No to deactivate the vendor, Yes to reactivate it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Vendor`: Vendor
- `Vendor.Balance`: Balance (currency)
- `Vendor.Vendor1099`: Vendor 1099 (boolean)
- `Vendor.CurrencyRef`: Currency
- `Vendor.CurrencyRef.value`: ID
- `Vendor.CurrencyRef.name`: Name
- `Vendor.domain`: Domain
- `Vendor.sparse`: Sparse Update (boolean)
- `Vendor.Id`: ID
- `Vendor.SyncToken`: Sync Token
- `Vendor.MetaData`: Metadata
- `Vendor.MetaData.CreateTime`: Create Time (datetime)
- `Vendor.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Vendor.CompanyName`: Company Name
- `Vendor.DisplayName`: Display Name
- `Vendor.PrintOnCheckName`: Print On Check Name
- `Vendor.Active`: Active (boolean)
- `Vendor.V4IDPseudonym`: V4 ID Pseudonym
- `Vendor.PrimaryEmailAddr`: Primary Email Address
- `Vendor.PrimaryEmailAddr.Address`: Email Address (email)
- `Vendor.BillRate`: Bill Rate (currency)
- `Vendor.CostRate`: Cost Rate (currency)
- `Vendor.PrimaryPhone`: Primary Phone
- `Vendor.PrimaryPhone.FreeFormNumber`: Free Form Number
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_changed_entities`

**List Changed Entities.** Lists every record of the given entity types created, changed or deleted since a time (change data capture); deleted records come back with status "Deleted". The time must be within the last 30 days, and each entity type returns at most 1000 records. Use Run Query for older changes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entities` | string | yes |  | Entities. Comma-separated QuickBooks entity names, e.g. "Invoice,Customer,Payment". |
| `changedSince` | string | yes |  | Changed Since. ISO 8601 date-time to look back to, within the last 30 days, e.g. 2025-01-15T09:00:00-08:00. |

Output fields:

- `CDCResponse`: Changed Entities Response
- `CDCResponse[].QueryResponse`: Changes per Entity
- `CDCResponse[].QueryResponse[]`: Changes (an object whose keys vary)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_run_batch`

**Run Batch.** Runs up to 30 operations (create, update, delete, void or query on any entity) in one call; each item needs a unique bId. Items run independently, so when some fail the others are still applied, and the error lists the failed bIds. Not idempotent: retrying re-runs the creates. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `batchItems` | JSON | yes |  | Batch Items. JSON array of 1-30 BatchItemRequest objects, e.g. [{"bId": "1", "operation": "create", "Vendor": {"DisplayName": "Acme"}}, {"bId": "2", "operation": "delete", "Invoice": {"Id": "130", "SyncToken": "0"}}, {"bId": "3", "Query": "SELECT * FROM Customer MAXRESULTS 10"}]. Updates and deletes need the cu… |

Output fields:

- `BatchItemResponse`: Batch Item Responses
- `BatchItemResponse[].bId`: Batch Item ID
- `BatchItemResponse[]`: Result (an object whose keys vary)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_run_query`

**Run Query.** Runs one raw QuickBooks query statement against any entity, including SELECT COUNT(*) and selected columns. Pick it over a List action for counts or entities with no List action. Returns QuickBooks' QueryResponse as-is: an array named after the entity (e.g. QueryResponse.Invoice) with startPosition and maxResults, or totalCount for a COUNT(*). Results are capped at 1000 rows per call; page with STARTPOSITION and MAXRESULTS in the statement. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Query. QuickBooks query statement, e.g. "SELECT * FROM Invoice WHERE Balance > '0' ORDERBY TxnDate DESC STARTPOSITION 1 MAXRESULTS 100" or "SELECT COUNT(*) FROM Customer". Strings and dates go in single quotes; filters join with AND only. |

Output fields:

- `QueryResponse`: Query Results (an object whose keys vary)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_inventory_adjustment`

**Create Inventory Adjustment.** Records a change in stock (shrinkage, damage, a count correction) for one or more Inventory items, booked against an adjustment account. Needs QuickBooks Plus or Advanced (US) with inventory tracking on; item ids come from List Items (Type = 'Inventory') and the account id from List Accounts. Not idempotent: each call adjusts the quantity again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `adjustAccountId` | string | yes |  | Adjustment Account ID. Account the value change is booked to, usually "Inventory Shrinkage" or another expense account. Use List Accounts to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of adjustment lines, one per item, e.g. [{"DetailType": "ItemAdjustmentLineDetail", "ItemAdjustmentLineDetail": {"ItemRef": {"value": "11"}, "QtyDiff": -2}}]. QtyDiff is the change in quantity: negative removes stock, positive adds it. |
| `txnDate` | string | no |  | Adjustment Date. Date of the adjustment, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Reference Number. Reference number of the adjustment. |
| `privateNote` | string | no |  | Memo. Internal note on the adjustment. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `InventoryAdjustment`: Inventory Adjustment
- `InventoryAdjustment.AdjustAccountRef`: Adjust Account
- `InventoryAdjustment.AdjustAccountRef.value`: ID
- `InventoryAdjustment.AdjustAccountRef.name`: Name
- `InventoryAdjustment.domain`: Domain
- `InventoryAdjustment.sparse`: Sparse Update (boolean)
- `InventoryAdjustment.Id`: ID
- `InventoryAdjustment.SyncToken`: Sync Token
- `InventoryAdjustment.MetaData`: Metadata
- `InventoryAdjustment.MetaData.CreateTime`: Create Time (datetime)
- `InventoryAdjustment.MetaData.LastModifiedByRef`: Last Modified By
- `InventoryAdjustment.MetaData.LastModifiedByRef.value`: ID
- `InventoryAdjustment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `InventoryAdjustment.DocNumber`: Document Number
- `InventoryAdjustment.TxnDate`: Transaction Date (date)
- `InventoryAdjustment.PrivateNote`: Private Note
- `InventoryAdjustment.Line`: Line Items
- `InventoryAdjustment.Line[].Id`: ID
- `InventoryAdjustment.Line[].DetailType`: Detail Type
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail`: Item Adjustment Line Detail
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef`: Item
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.value`: ID
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.name`: Name
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.QtyDiff`: Quantity Diff (number)
- `InventoryAdjustment.Line[].CustomExtensions`: Custom Extensions
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_item`

**Create Item.** Creates an item of type Service, NonInventory or Inventory. Service and NonInventory need an income account id; Inventory needs QuickBooks Plus or Advanced and the income, expense and asset account ids, Track Quantity On Hand = Yes, Quantity On Hand and Inventory Start Date. Account ids come from List Accounts; bundles cannot be created through the API. Not idempotent: each call creates a new item, and names must be unique. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Item name, unique across all items. |
| `type` | string | yes |  | Type. Service, NonInventory or Inventory. Inventory tracks quantity and needs QuickBooks Plus or Advanced. One of `"Service"`, `"NonInventory"`, `"Inventory"`. |
| `incomeAccountId` | string | no |  | Income Account ID. Account id that records sales of this item, usually an Income account. Required for Service, NonInventory and Inventory items. Use List Accounts to find it. |
| `expenseAccountId` | string | no |  | Expense Account ID. Account id that records purchases of this item; for Inventory items the Cost of Goods Sold account. Required for Inventory. Use List Accounts to find it. |
| `assetAccountId` | string | no |  | Asset Account ID. Inventory asset account id (an Other Current Asset account). Required for Inventory. Use List Accounts to find it. |
| `trackQtyOnHand` | string | no |  | Track Quantity On Hand. Whether QuickBooks tracks the quantity. Must be Yes for Inventory items. One of `"true"`, `"false"`. |
| `qtyOnHand` | number | no |  | Quantity On Hand. Starting quantity in stock. Required for Inventory. |
| `invStartDate` | string | no |  | Inventory Start Date. Date the starting quantity applies from, YYYY-MM-DD. Required for Inventory. |
| `sku` | string | no |  | SKU. Stock keeping unit. |
| `description` | string | no |  | Description. Sales description shown on invoices and receipts. |
| `unitPrice` | number | no |  | Unit Price. Sales price per unit. |
| `purchaseDescription` | string | no |  | Purchase Description. Description shown on purchase orders and bills. |
| `purchaseCost` | number | no |  | Purchase Cost. Cost per unit when bought. |
| `taxable` | string | no |  | Taxable. Whether sales of this item are taxable (US companies). One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Item fields, in QuickBooks' own field names, e.g. {"SubItem": true, "ParentRef": {"value": "5"}, "ReorderPoint": 10}. The dedicated inputs override the same fields here. |

Output fields:

- `Item`: Item
- `Item.Name`: Name
- `Item.Sku`: SKU
- `Item.Active`: Active (boolean)
- `Item.FullyQualifiedName`: Fully Qualified Name
- `Item.Taxable`: Taxable (boolean)
- `Item.UnitPrice`: Unit Price (currency)
- `Item.Type`: Type
- `Item.IncomeAccountRef`: Income Account
- `Item.IncomeAccountRef.value`: ID
- `Item.IncomeAccountRef.name`: Name
- `Item.PurchaseCost`: Purchase Cost (currency)
- `Item.ExpenseAccountRef`: Expense Account
- `Item.ExpenseAccountRef.value`: ID
- `Item.ExpenseAccountRef.name`: Name
- `Item.AssetAccountRef`: Asset Account
- `Item.AssetAccountRef.value`: ID
- `Item.AssetAccountRef.name`: Name
- `Item.TrackQtyOnHand`: Track Quantity On Hand (boolean)
- `Item.QtyOnHand`: Quantity On Hand (number)
- `Item.InvStartDate`: Inventory Start Date (date)
- `Item.domain`: Domain
- `Item.sparse`: Sparse Update (boolean)
- `Item.Id`: ID
- `Item.SyncToken`: Sync Token
- `Item.MetaData`: Metadata
- `Item.MetaData.CreateTime`: Create Time (datetime)
- `Item.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Item.DeferredRevenue`: Deferred Revenue (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_inventory_adjustment`

**Delete Inventory Adjustment.** Permanently deletes one inventory adjustment, reversing its quantity change; it cannot be restored. Reads the latest SyncToken first. Get the id from Create Inventory Adjustment or Run Query. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inventoryAdjustmentId` | string | yes |  | Inventory Adjustment ID. QuickBooks inventory adjustment id, from Create Inventory Adjustment or Run Query. |

Output fields:

- `InventoryAdjustment`: Inventory Adjustment
- `InventoryAdjustment.domain`: Domain
- `InventoryAdjustment.status`: Status
- `InventoryAdjustment.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_inventory_adjustment`

**Get Inventory Adjustment.** Reads one inventory adjustment with its account, item lines and SyncToken. Needs QuickBooks Plus or Advanced (US) with inventory tracking on. Get the id from Create Inventory Adjustment or Run Query ("SELECT * FROM InventoryAdjustment"). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inventoryAdjustmentId` | string | yes |  | Inventory Adjustment ID. QuickBooks inventory adjustment id, from Create Inventory Adjustment or Run Query. |

Output fields:

- `InventoryAdjustment`: Inventory Adjustment
- `InventoryAdjustment.AdjustAccountRef`: Adjust Account
- `InventoryAdjustment.AdjustAccountRef.value`: ID
- `InventoryAdjustment.AdjustAccountRef.name`: Name
- `InventoryAdjustment.domain`: Domain
- `InventoryAdjustment.sparse`: Sparse Update (boolean)
- `InventoryAdjustment.Id`: ID
- `InventoryAdjustment.SyncToken`: Sync Token
- `InventoryAdjustment.MetaData`: Metadata
- `InventoryAdjustment.MetaData.CreateTime`: Create Time (datetime)
- `InventoryAdjustment.MetaData.LastModifiedByRef`: Last Modified By
- `InventoryAdjustment.MetaData.LastModifiedByRef.value`: ID
- `InventoryAdjustment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `InventoryAdjustment.DocNumber`: Document Number
- `InventoryAdjustment.TxnDate`: Transaction Date (date)
- `InventoryAdjustment.PrivateNote`: Private Note
- `InventoryAdjustment.Line`: Line Items
- `InventoryAdjustment.Line[].Id`: ID
- `InventoryAdjustment.Line[].DetailType`: Detail Type
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail`: Item Adjustment Line Detail
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef`: Item
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.value`: ID
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.name`: Name
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.QtyDiff`: Quantity Diff (number)
- `InventoryAdjustment.Line[].CustomExtensions`: Custom Extensions
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_item`

**Get Item.** Reads one item (product, service or category) with its type, prices, accounts, quantity on hand and SyncToken. Get the id from List Items or Create Item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. QuickBooks item id. Use List Items to find it. |

Output fields:

- `Item`: Item
- `Item.Name`: Name
- `Item.Sku`: SKU
- `Item.Active`: Active (boolean)
- `Item.FullyQualifiedName`: Fully Qualified Name
- `Item.Taxable`: Taxable (boolean)
- `Item.UnitPrice`: Unit Price (currency)
- `Item.Type`: Type
- `Item.IncomeAccountRef`: Income Account
- `Item.IncomeAccountRef.value`: ID
- `Item.IncomeAccountRef.name`: Name
- `Item.PurchaseCost`: Purchase Cost (currency)
- `Item.ExpenseAccountRef`: Expense Account
- `Item.ExpenseAccountRef.value`: ID
- `Item.ExpenseAccountRef.name`: Name
- `Item.AssetAccountRef`: Asset Account
- `Item.AssetAccountRef.value`: ID
- `Item.AssetAccountRef.name`: Name
- `Item.TrackQtyOnHand`: Track Quantity On Hand (boolean)
- `Item.QtyOnHand`: Quantity On Hand (number)
- `Item.InvStartDate`: Inventory Start Date (date)
- `Item.domain`: Domain
- `Item.sparse`: Sparse Update (boolean)
- `Item.Id`: ID
- `Item.SyncToken`: Sync Token
- `Item.MetaData`: Metadata
- `Item.MetaData.CreateTime`: Create Time (datetime)
- `Item.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Item.DeferredRevenue`: Deferred Revenue (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_items`

**List Items.** Lists items (products and services) one page at a time, with an optional QuickBooks query filter (e.g. "Type = 'Inventory'", "Name LIKE '%Widget%'" or "Active = false") and sort. Only active items are returned unless the filter names Active. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Item`: Item
- `Item[].Name`: Name
- `Item[].Sku`: SKU
- `Item[].Active`: Active (boolean)
- `Item[].FullyQualifiedName`: Fully Qualified Name
- `Item[].Taxable`: Taxable (boolean)
- `Item[].UnitPrice`: Unit Price (currency)
- `Item[].Type`: Type
- `Item[].IncomeAccountRef`: Income Account
- `Item[].IncomeAccountRef.value`: ID
- `Item[].IncomeAccountRef.name`: Name
- `Item[].PurchaseCost`: Purchase Cost (currency)
- `Item[].ExpenseAccountRef`: Expense Account
- `Item[].ExpenseAccountRef.value`: ID
- `Item[].ExpenseAccountRef.name`: Name
- `Item[].AssetAccountRef`: Asset Account
- `Item[].AssetAccountRef.value`: ID
- `Item[].AssetAccountRef.name`: Name
- `Item[].TrackQtyOnHand`: Track Quantity On Hand (boolean)
- `Item[].QtyOnHand`: Quantity On Hand (number)
- `Item[].InvStartDate`: Inventory Start Date (date)
- `Item[].domain`: Domain
- `Item[].sparse`: Sparse Update (boolean)
- `Item[].Id`: ID
- `Item[].SyncToken`: Sync Token
- `Item[].MetaData`: Metadata
- `Item[].MetaData.CreateTime`: Create Time (datetime)
- `Item[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_update_inventory_adjustment`

**Update Inventory Adjustment.** Changes the fields you set on one inventory adjustment and keeps the rest: it reads the current adjustment, merges your changes and sends the whole record back. Setting Lines replaces all existing lines, so pass the full list (from Get Inventory Adjustment) with your changes. Needs QuickBooks Plus or Advanced (US) with inventory tracking on; get the id from Create Inventory Adjustment or Run Query. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `inventoryAdjustmentId` | string | yes |  | Inventory Adjustment ID. QuickBooks inventory adjustment id, from Create Inventory Adjustment or Run Query. |
| `adjustAccountId` | string | no |  | Adjustment Account ID. New adjustment account id. Use List Accounts to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, e.g. [{"DetailType": "ItemAdjustmentLineDetail", "ItemAdjustmentLineDetail": {"ItemRef": {"value": "11"}, "QtyDiff": -3}}]. |
| `txnDate` | string | no |  | Adjustment Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Reference Number. New reference number. |
| `privateNote` | string | no |  | Memo. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `InventoryAdjustment`: Inventory Adjustment
- `InventoryAdjustment.AdjustAccountRef`: Adjust Account
- `InventoryAdjustment.AdjustAccountRef.value`: ID
- `InventoryAdjustment.AdjustAccountRef.name`: Name
- `InventoryAdjustment.domain`: Domain
- `InventoryAdjustment.sparse`: Sparse Update (boolean)
- `InventoryAdjustment.Id`: ID
- `InventoryAdjustment.SyncToken`: Sync Token
- `InventoryAdjustment.MetaData`: Metadata
- `InventoryAdjustment.MetaData.CreateTime`: Create Time (datetime)
- `InventoryAdjustment.MetaData.LastModifiedByRef`: Last Modified By
- `InventoryAdjustment.MetaData.LastModifiedByRef.value`: ID
- `InventoryAdjustment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `InventoryAdjustment.DocNumber`: Document Number
- `InventoryAdjustment.TxnDate`: Transaction Date (date)
- `InventoryAdjustment.PrivateNote`: Private Note
- `InventoryAdjustment.Line`: Line Items
- `InventoryAdjustment.Line[].Id`: ID
- `InventoryAdjustment.Line[].DetailType`: Detail Type
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail`: Item Adjustment Line Detail
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef`: Item
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.value`: ID
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.ItemRef.name`: Name
- `InventoryAdjustment.Line[].ItemAdjustmentLineDetail.QtyDiff`: Quantity Diff (number)
- `InventoryAdjustment.Line[].CustomExtensions`: Custom Extensions
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_item`

**Update Item.** Changes only the fields you set on one item (a sparse update); the latest SyncToken is read first. Items cannot be deleted: set Active to No to deactivate one, Yes to restore it. The same type rules as Create Item apply (Inventory needs Plus or Advanced and its three accounts). Get the id from List Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. QuickBooks item id. Use List Items to find it. |
| `active` | string | no |  | Active. No deactivates the item (QuickBooks has no item delete); Yes reactivates it. One of `"true"`, `"false"`. |
| `name` | string | no |  | Name. New item name, unique across all items. |
| `type` | string | no |  | Type. New type: Service, NonInventory or Inventory. One of `"Service"`, `"NonInventory"`, `"Inventory"`. |
| `incomeAccountId` | string | no |  | Income Account ID. New income account id. Use List Accounts to find it. |
| `expenseAccountId` | string | no |  | Expense Account ID. New expense or Cost of Goods Sold account id. Use List Accounts to find it. |
| `assetAccountId` | string | no |  | Asset Account ID. New inventory asset account id. Use List Accounts to find it. |
| `trackQtyOnHand` | string | no |  | Track Quantity On Hand. Whether QuickBooks tracks the quantity. Must be Yes for Inventory items. One of `"true"`, `"false"`. |
| `qtyOnHand` | number | no |  | Quantity On Hand. New quantity in stock. To record a stock change with an offset account, use Create Inventory Adjustment instead. |
| `invStartDate` | string | no |  | Inventory Start Date. New inventory start date, YYYY-MM-DD. |
| `sku` | string | no |  | SKU. New stock keeping unit. |
| `description` | string | no |  | Description. New sales description. |
| `unitPrice` | number | no |  | Unit Price. New sales price per unit. |
| `purchaseDescription` | string | no |  | Purchase Description. New purchase description. |
| `purchaseCost` | number | no |  | Purchase Cost. New cost per unit. |
| `taxable` | string | no |  | Taxable. Whether sales of this item are taxable (US companies). One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other Item fields, in QuickBooks' own field names, e.g. {"ReorderPoint": 10, "ParentRef": {"value": "5"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Item`: Item
- `Item.Name`: Name
- `Item.Sku`: SKU
- `Item.Active`: Active (boolean)
- `Item.FullyQualifiedName`: Fully Qualified Name
- `Item.Taxable`: Taxable (boolean)
- `Item.UnitPrice`: Unit Price (currency)
- `Item.Type`: Type
- `Item.IncomeAccountRef`: Income Account
- `Item.IncomeAccountRef.value`: ID
- `Item.IncomeAccountRef.name`: Name
- `Item.PurchaseCost`: Purchase Cost (currency)
- `Item.ExpenseAccountRef`: Expense Account
- `Item.ExpenseAccountRef.value`: ID
- `Item.ExpenseAccountRef.name`: Name
- `Item.AssetAccountRef`: Asset Account
- `Item.AssetAccountRef.value`: ID
- `Item.AssetAccountRef.name`: Name
- `Item.TrackQtyOnHand`: Track Quantity On Hand (boolean)
- `Item.QtyOnHand`: Quantity On Hand (number)
- `Item.InvStartDate`: Inventory Start Date (date)
- `Item.domain`: Domain
- `Item.sparse`: Sparse Update (boolean)
- `Item.Id`: ID
- `Item.SyncToken`: Sync Token
- `Item.MetaData`: Metadata
- `Item.MetaData.CreateTime`: Create Time (datetime)
- `Item.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Item.Description`: Description
- `Item.DeferredRevenue`: Deferred Revenue (boolean)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_reimburse_charge`

**Get Reimburse Charge.** Reads one reimburse charge (a billable expense not yet invoiced) with its customer, amount and linked expense. Needs billable expense tracking on. Get the id from List Reimburse Charges. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reimburseChargeId` | string | yes |  | Reimburse Charge ID. QuickBooks reimburse charge id. Use List Reimburse Charges to find it. |

Output fields:

- `ReimburseCharge`: Reimburse Charge
- `ReimburseCharge.CustomerRef`: Customer
- `ReimburseCharge.CustomerRef.value`: ID
- `ReimburseCharge.CustomerRef.name`: Name
- `ReimburseCharge.HasBeenInvoiced`: Has Been Invoiced (boolean)
- `ReimburseCharge.Amount`: Amount (currency)
- `ReimburseCharge.domain`: Domain
- `ReimburseCharge.sparse`: Sparse Update (boolean)
- `ReimburseCharge.Id`: ID
- `ReimburseCharge.SyncToken`: Sync Token
- `ReimburseCharge.MetaData`: Metadata
- `ReimburseCharge.MetaData.CreateTime`: Create Time (datetime)
- `ReimburseCharge.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `ReimburseCharge.TxnDate`: Transaction Date (date)
- `ReimburseCharge.CurrencyRef`: Currency
- `ReimburseCharge.CurrencyRef.value`: ID
- `ReimburseCharge.CurrencyRef.name`: Name
- `ReimburseCharge.PrivateNote`: Private Note
- `ReimburseCharge.LinkedTxn`: Linked Transactions
- `ReimburseCharge.LinkedTxn[].TxnId`: Transaction ID
- `ReimburseCharge.LinkedTxn[].TxnType`: Transaction Type
- `ReimburseCharge.Line`: Line Items
- `ReimburseCharge.Line[].Id`: ID
- `ReimburseCharge.Line[].LineNum`: Line Number (number)
- `ReimburseCharge.Line[].Description`: Description
- `ReimburseCharge.Line[].Amount`: Amount (currency)
- `ReimburseCharge.Line[].LinkedTxn`: Linked Transactions
- `ReimburseCharge.Line[].LinkedTxn[].TxnId`: Transaction ID
- `ReimburseCharge.Line[].LinkedTxn[].TxnType`: Transaction Type
- `ReimburseCharge.Line[].DetailType`: Detail Type
- `ReimburseCharge.Line[].ReimburseLineDetail`: Reimburse Line Detail
- `ReimburseCharge.Line[].ReimburseLineDetail.ItemAccountRef`: Item Account
- `ReimburseCharge.Line[].ReimburseLineDetail.ItemAccountRef.value`: ID
- `ReimburseCharge.Line[].ReimburseLineDetail.ItemAccountRef.name`: Name
- `ReimburseCharge.Line[].ReimburseLineDetail.TaxCodeRef`: Tax Code
- `ReimburseCharge.Line[].ReimburseLineDetail.TaxCodeRef.value`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_reimburse_charges`

**List Reimburse Charges.** Lists reimburse charges, the billable expenses waiting to be added to a customer invoice, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'") and sort. Needs billable expense tracking on. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `ReimburseCharge`: Reimburse Charge
- `ReimburseCharge[].CustomerRef`: Customer
- `ReimburseCharge[].CustomerRef.value`: ID
- `ReimburseCharge[].CustomerRef.name`: Name
- `ReimburseCharge[].HasBeenInvoiced`: Has Been Invoiced (boolean)
- `ReimburseCharge[].Amount`: Amount (currency)
- `ReimburseCharge[].domain`: Domain
- `ReimburseCharge[].sparse`: Sparse Update (boolean)
- `ReimburseCharge[].Id`: ID
- `ReimburseCharge[].SyncToken`: Sync Token
- `ReimburseCharge[].MetaData`: Metadata
- `ReimburseCharge[].MetaData.CreateTime`: Create Time (datetime)
- `ReimburseCharge[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `ReimburseCharge[].TxnDate`: Transaction Date (date)
- `ReimburseCharge[].CurrencyRef`: Currency
- `ReimburseCharge[].CurrencyRef.value`: ID
- `ReimburseCharge[].CurrencyRef.name`: Name
- `ReimburseCharge[].PrivateNote`: Private Note
- `ReimburseCharge[].LinkedTxn`: Linked Transactions
- `ReimburseCharge[].LinkedTxn[].TxnId`: Transaction ID
- `ReimburseCharge[].LinkedTxn[].TxnType`: Transaction Type
- `ReimburseCharge[].Line`: Line Items
- `ReimburseCharge[].Line[].Id`: ID
- `ReimburseCharge[].Line[].LineNum`: Line Number (number)
- `ReimburseCharge[].Line[].Description`: Description
- `ReimburseCharge[].Line[].Amount`: Amount (currency)
- `ReimburseCharge[].Line[].LinkedTxn`: Linked Transactions
- `ReimburseCharge[].Line[].LinkedTxn[].TxnId`: Transaction ID
- `ReimburseCharge[].Line[].LinkedTxn[].TxnType`: Transaction Type
- `ReimburseCharge[].Line[].DetailType`: Detail Type
- `ReimburseCharge[].Line[].ReimburseLineDetail`: Reimburse Line Detail
- `ReimburseCharge[].Line[].ReimburseLineDetail.ItemAccountRef`: Item Account
- `ReimburseCharge[].Line[].ReimburseLineDetail.ItemAccountRef.value`: ID
- `ReimburseCharge[].Line[].ReimburseLineDetail.ItemAccountRef.name`: Name
- `ReimburseCharge[].Line[].ReimburseLineDetail.TaxCodeRef`: Tax Code
- `ReimburseCharge[].Line[].ReimburseLineDetail.TaxCodeRef.value`: ID
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_get_account_list_report`

**Get Account List Report.** Runs the Account List report: every account in the chart of accounts with its type, detail type, description and balance, filterable by account type, status and creation or modification date. Pick it for a chart-of-accounts snapshot; use List Accounts for full account records. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountType` | string | no |  | Account Type. Account type to include, e.g. Bank, AccountsReceivable, OtherCurrentAsset, FixedAsset, AccountsPayable, CreditCard, OtherCurrentLiability, LongTermLiability, Equity, Income, CostOfGoodsSold, Expense, OtherIncome, OtherExpense. |
| `accountStatus` | string | no |  | Account Status. Active (Not_Deleted) or inactive (Deleted) accounts. Defaults to active. One of `"Not_Deleted"`, `"Deleted"`. |
| `startDate` | string | no |  | Start Date. Only include accounts created on or after this date, YYYY-MM-DD. |
| `endDate` | string | no |  | End Date. Only include accounts created on or before this date, YYYY-MM-DD. |
| `createDateMacro` | string | no |  | Created Date Macro. Named creation period instead of Start Date and End Date, e.g. "This Month", "Last Year". |
| `startModDate` | string | no |  | Modified On or After. Only include accounts last modified on or after this date, YYYY-MM-DD. |
| `endModDate` | string | no |  | Modified On or Before. Only include accounts last modified on or before this date, YYYY-MM-DD. |
| `modDateMacro` | string | no |  | Modified Date Macro. Named last-modified period instead of the modified dates, e.g. "This Month". |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "account_name". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "account_name,account_type,detail_acc_type,account_desc,account_bal". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_aged_payable_detail_report`

**Get Aged Payable Detail Report.** Runs the A/P Aging Detail report: each unpaid bill and vendor credit, grouped into aging buckets by how overdue it is. Pick it over Get Aged Payables Report when the individual transactions are needed. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reportDate` | string | no |  | Report Date. Date to age the open balances as of, YYYY-MM-DD. Defaults to today. |
| `agingPeriod` | number | no |  | Days Per Aging Period. Number of days in each aging bucket. Defaults to 30. |
| `numPeriods` | number | no |  | Number of Aging Periods. Number of aging buckets. Defaults to 4. |
| `pastDue` | number | no |  | Minimum Days Past Due. Only include transactions at least this many days past due. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,vend_name,due_date,past_due,subt_amount,subt_open_bal". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows

### `quickbooks_sandbox_get_aged_payables_report`

**Get Aged Payables Report.** Runs the A/P Aging Summary report: what the company owes each vendor, totalled per aging bucket (current, 1-30, 31-60 days and so on). Pick Get Aged Payable Detail Report for the individual bills. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date to age the open balances as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `agingMethod` | string | no |  | Aging Method. Current ages balances from today, Report_Date ages them from Report Date. Defaults to Current. One of `"Current"`, `"Report_Date"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_aged_receivable_detail_report`

**Get Aged Receivable Detail Report.** Runs the A/R Aging Detail report: each open invoice and credit, grouped into aging buckets by how overdue it is. Pick it over Get Aged Receivables Report when the individual transactions are needed. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reportDate` | string | no |  | Report Date. Date to age the open balances as of, YYYY-MM-DD. Defaults to today. |
| `agingPeriod` | number | no |  | Days Per Aging Period. Number of days in each aging bucket. Defaults to 30. |
| `numPeriods` | number | no |  | Number of Aging Periods. Number of aging buckets. Defaults to 4. |
| `agingMethod` | string | no |  | Aging Method. Current ages balances from today, Report_Date ages them from Report Date. Defaults to Current. One of `"Current"`, `"Report_Date"`. |
| `pastDue` | number | no |  | Minimum Days Past Due. Only include transactions at least this many days past due. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,cust_name,due_date,past_due,subt_amount,subt_open_bal". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_aged_receivables_report`

**Get Aged Receivables Report.** Runs the A/R Aging Summary report: what each customer owes, totalled per aging bucket (current, 1-30, 31-60 days and so on). Pick Get Aged Receivable Detail Report for the individual invoices. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date to age the open balances as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `agingMethod` | string | no |  | Aging Method. Current ages balances from today, Report_Date ages them from Report Date. Defaults to Current. One of `"Current"`, `"Report_Date"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_balance_sheet_report`

**Get Balance Sheet Report.** Runs the Balance Sheet report: assets, liabilities and equity as of the end of a date range or named period, optionally split into columns by month, quarter, customer and more. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `adjustedGainLoss` | string | no |  | Include Unrealized Gain and Loss. Include unrealized foreign-exchange gain and loss adjustments. Only matters for multicurrency companies. One of `"true"`, `"false"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].group`: Row Group
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_cash_flow_report`

**Get Cash Flow Report.** Runs the Statement of Cash Flows: cash in and out from operating, investing and financing activities for a date range or named period, optionally split into columns by month, quarter, customer and more. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].group`: Row Group
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value

### `quickbooks_sandbox_get_class_sales_report`

**Get Class Sales Report.** Runs the Sales by Class Summary report: sales totals per class for a date range or named period. Needs class tracking turned on in the company settings. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_customer_balance_detail_report`

**Get Customer Balance Detail Report.** Runs the Customer Balance Detail report: each customer's open invoices, payments and credits with a running balance, as of a date. Pick Get Customer Balance Report for one total per customer, or Get Aged Receivable Detail Report to bucket by days overdue. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date the balances are as of, YYYY-MM-DD. Defaults to today. |
| `arPaid` | string | no |  | Invoice Status. Include all, paid or unpaid invoices. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `agingMethod` | string | no |  | Aging Method. Current ages balances from today, Report_Date ages them from Report Date. Defaults to Current. One of `"Current"`, `"Report_Date"`. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,due_date,subt_amount,subt_open_bal,rbal_open_bal". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_customer_balance_report`

**Get Customer Balance Report.** Runs the Customer Balance Summary report: the open balance each customer owes, as of a date. Pick Get Customer Balance Detail Report for the transactions behind each balance. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date the balances are as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `arPaid` | string | no |  | Invoice Status. Include all, paid or unpaid invoices. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_customer_income_report`

**Get Customer Income Report.** Runs the Income by Customer Summary report: income, expenses and net income per customer for a date range or named period. Pick Get Customer Sales Report for sales totals only. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_customer_sales_report`

**Get Customer Sales Report.** Runs the Sales by Customer Summary report: sales totals per customer for a date range or named period. Pick Get Customer Income Report to also see expenses and net income per customer. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_department_sales_report`

**Get Department Sales Report.** Runs the Sales by Department Summary report: sales totals per department (location) for a date range or named period. Needs location tracking turned on in the company settings. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_general_ledger_report`

**Get General Ledger Report.** Runs the General Ledger report: every transaction posted to each account, with running balances, for a date range or named period. Filter by account, account type, customer, vendor, class or department to keep it small; an unfiltered year can be very large. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `account` | string | no |  | Account IDs. Comma-separated account ids to include. Use List Accounts to find them. |
| `sourceAccount` | string | no |  | Source Account IDs. Comma-separated source account ids to include. Use List Accounts to find them. |
| `accountType` | string | no |  | Account Type. Account type to include, e.g. Bank, AccountsReceivable, OtherCurrentAsset, FixedAsset, AccountsPayable, CreditCard, OtherCurrentLiability, LongTermLiability, Equity, Income, CostOfGoodsSold, Expense, OtherIncome, OtherExpense. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,split_acc,subt_nat_amount,rbal_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_inventory_valuation_detail_report`

**Get Inventory Valuation Detail Report.** Runs the Inventory Valuation Detail report: each transaction that changed the quantity or value of an inventory item, for a date range or named period. Needs QuickBooks Online Plus or Advanced (US) with inventory tracking on. Pick Get Inventory Valuation Summary Report for one line per item. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows

### `quickbooks_sandbox_get_inventory_valuation_summary_report`

**Get Inventory Valuation Summary Report.** Runs the Inventory Valuation Summary report: quantity on hand, value and average cost of each inventory item as of a date. Needs QuickBooks Online Plus or Advanced (US) with inventory tracking on. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `reportDate` | string | no |  | Report Date. Date the quantities and values are as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows

### `quickbooks_sandbox_get_item_sales_report`

**Get Item Sales Report.** Runs the Sales by Product/Service Summary report: quantity, amount and average price sold per item for a date range or named period. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_journal_report`

**Get Journal Report.** Runs the Journal report: every transaction in the period with its debit and credit lines per account, for a date range or named period. Pick Get General Ledger Report to see the same postings grouped by account. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,account_name,debt_amt,credit_amt". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].ColData[].id`: ID
- `Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value

### `quickbooks_sandbox_get_profit_and_loss_detail_report`

**Get Profit and Loss Detail Report.** Runs the Profit and Loss Detail report: every income and expense transaction behind the Profit and Loss totals, for a date range or named period. Pick Get Profit and Loss Report for totals per account. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `account` | string | no |  | Account IDs. Comma-separated account ids to include. Use List Accounts to find them. |
| `accountType` | string | no |  | Account Type. Account type to include, e.g. Bank, AccountsReceivable, OtherCurrentAsset, FixedAsset, AccountsPayable, CreditCard, OtherCurrentLiability, LongTermLiability, Equity, Income, CostOfGoodsSold, Expense, OtherIncome, OtherExpense. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `employee` | string | no |  | Employee IDs. Comma-separated employee ids to include. Use List Employees to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `paymentMethod` | string | no |  | Payment Method IDs. Comma-separated payment method ids to include. Use List Payment Methods to find them. |
| `adjustedGainLoss` | string | no |  | Include Unrealized Gain and Loss. Include unrealized foreign-exchange gain and loss adjustments. Only matters for multicurrency companies. One of `"true"`, `"false"`. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,split_acc,subt_nat_amount,rbal_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_profit_and_loss_report`

**Get Profit and Loss Report.** Runs the Profit and Loss (income statement) report for a date range or a named period, optionally split into columns by month, quarter, customer and more. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". Defaults to This Fiscal Year-to-date when no dates are set. |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `item` | string | no |  | Item IDs. Comma-separated item ids to include. Use List Items to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Header`: Section Header
- `Rows.Row[].Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_transaction_list_by_customer_report`

**Get Transaction List by Customer Report.** Runs the Transaction List by Customer report: every transaction in the period, grouped under each customer. Pick Get Transaction List Report for one flat list. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `transactionType` | string | no |  | Transaction Type. Transaction type to include, e.g. Invoice, SalesReceipt, CreditMemo, ReceivePayment, Bill, Check, BillPaymentCheck, Deposit, Transfer, JournalEntry. |
| `docNum` | string | no |  | Reference Number. Only include the transaction with this reference (document) number. |
| `paymentMethod` | string | no |  | Payment Method IDs. Comma-separated payment method ids to include. Use List Payment Methods to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `arPaid` | string | no |  | Invoice Status. Include all, paid or unpaid invoices. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `cleared` | string | no |  | Cleared Status. Only include transactions with this bank clearing status. One of `"Cleared"`, `"Uncleared"`, `"Reconciled"`, `"Deposited"`. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,account_name,other_account,subt_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_transaction_list_by_vendor_report`

**Get Transaction List by Vendor Report.** Runs the Transaction List by Vendor report: every transaction in the period, grouped under each vendor. Pick Get Transaction List Report for one flat list. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `transactionType` | string | no |  | Transaction Type. Transaction type to include, e.g. Invoice, SalesReceipt, CreditMemo, ReceivePayment, Bill, Check, BillPaymentCheck, Deposit, Transfer, JournalEntry. |
| `docNum` | string | no |  | Reference Number. Only include the transaction with this reference (document) number. |
| `paymentMethod` | string | no |  | Payment Method IDs. Comma-separated payment method ids to include. Use List Payment Methods to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `apPaid` | string | no |  | Bill Status. Include all, paid or unpaid bills. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `cleared` | string | no |  | Cleared Status. Only include transactions with this bank clearing status. One of `"Cleared"`, `"Uncleared"`, `"Reconciled"`, `"Deposited"`. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,account_name,other_account,subt_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_transaction_list_report`

**Get Transaction List Report.** Runs the Transaction List report: one row per transaction in a date range or named period, filterable by customer, vendor, type, reference number and status. Pick the by-customer or by-vendor variants to group rows under each name. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `transactionType` | string | no |  | Transaction Type. Transaction type to include, e.g. Invoice, SalesReceipt, CreditMemo, ReceivePayment, Bill, Check, BillPaymentCheck, Deposit, Transfer, JournalEntry. |
| `docNum` | string | no |  | Reference Number. Only include the transaction with this reference (document) number. |
| `paymentMethod` | string | no |  | Payment Method IDs. Comma-separated payment method ids to include. Use List Payment Methods to find them. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `arPaid` | string | no |  | Invoice Status. Include all, paid or unpaid invoices. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `apPaid` | string | no |  | Bill Status. Include all, paid or unpaid bills. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `cleared` | string | no |  | Cleared Status. Only include transactions with this bank clearing status. One of `"Cleared"`, `"Uncleared"`, `"Reconciled"`, `"Deposited"`. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,account_name,other_account,subt_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].ColData[].id`: ID
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_transaction_list_with_splits_report`

**Get Transaction List with Splits Report.** Runs the Transaction List with Splits report: every transaction in the period with each of its account lines (splits) shown. Pick Get Transaction List Report for one row per transaction. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `transactionType` | string | no |  | Transaction Type. Transaction type to include, e.g. Invoice, SalesReceipt, CreditMemo, ReceivePayment, Bill, Check, BillPaymentCheck, Deposit, Transfer, JournalEntry. |
| `docNum` | string | no |  | Reference Number. Only include the transaction with this reference (document) number. |
| `paymentMethod` | string | no |  | Payment Method IDs. Comma-separated payment method ids to include. Use List Payment Methods to find them. |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,name,memo,account_name,subt_nat_amount". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].Header`: Section Header
- `Rows.Row[].Header.ColData`: Column Values
- `Rows.Row[].Header.ColData[].value`: Value
- `Rows.Row[].Header.ColData[].id`: ID
- `Rows.Row[].Rows`: Nested Rows
- `Rows.Row[].Rows.Row`: Row Entries
- `Rows.Row[].Rows.Row[].ColData`: Column Values
- `Rows.Row[].Rows.Row[].ColData[].value`: Value
- `Rows.Row[].Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Rows.Row[].type`: Row Type
- `Rows.Row[].type`: Row Type

### `quickbooks_sandbox_get_trial_balance_report`

**Get Trial Balance Report.** Runs the Trial Balance report: the debit or credit balance of every account for a date range or named period, to check that debits equal credits. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries
- `Rows.Row[].ColData`: Column Values
- `Rows.Row[].ColData[].value`: Value
- `Rows.Row[].ColData[].id`: ID
- `Rows.Row[].Summary`: Section Summary
- `Rows.Row[].Summary.ColData`: Column Values
- `Rows.Row[].Summary.ColData[].value`: Value
- `Rows.Row[].type`: Row Type
- `Rows.Row[].group`: Row Group

### `quickbooks_sandbox_get_vendor_balance_detail_report`

**Get Vendor Balance Detail Report.** Runs the Vendor Balance Detail report: each vendor's open bills, payments and credits with a running balance, as of a date. Pick Get Vendor Balance Report for one total per vendor, or Get Aged Payable Detail Report to bucket by days overdue. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date the balances are as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `apPaid` | string | no |  | Bill Status. Include all, paid or unpaid bills. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `term` | string | no |  | Term IDs. Comma-separated payment term ids to include. Use List Terms to find them. |
| `startDueDate` | string | no |  | Start Due Date. Only include transactions due on or after this date, YYYY-MM-DD. |
| `endDueDate` | string | no |  | End Due Date. Only include transactions due on or before this date, YYYY-MM-DD. |
| `dueDateMacro` | string | no |  | Due Date Macro. Named due-date period instead of due dates, e.g. "This Month", "Last Month". |
| `sortBy` | string | no |  | Sort By. Column code to sort the rows by, e.g. "tx_date". |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |
| `columns` | string | no |  | Columns. Comma-separated column codes to show instead of the default columns, e.g. "tx_date,txn_type,doc_num,due_date,subt_amount,subt_open_bal,rbal_open_bal". Each column's code is the ColKey in the Columns of a default run. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Columns.Column[].MetaData`: Column Properties
- `Columns.Column[].MetaData[].Name`: Name
- `Columns.Column[].MetaData[].Value`: Value
- `Rows`: Report Rows

### `quickbooks_sandbox_get_vendor_balance_report`

**Get Vendor Balance Report.** Runs the Vendor Balance Summary report: the open balance the company owes each vendor, as of a date. Pick Get Vendor Balance Detail Report for the transactions behind each balance. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `reportDate` | string | no |  | Report Date. Date the balances are as of, YYYY-MM-DD. Defaults to today. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `apPaid` | string | no |  | Bill Status. Include all, paid or unpaid bills. One of `"All"`, `"Paid"`, `"Unpaid"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns by period. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value (date)
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_get_vendor_expenses_report`

**Get Vendor Expenses Report.** Runs the Expenses by Vendor Summary report: total expenses per vendor for a date range or named period. Returns QuickBooks' report body: Header, Columns and nested Rows. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. First day of the report, YYYY-MM-DD. Use with End Date, or use Date Macro instead. |
| `endDate` | string | no |  | End Date. Last day of the report, YYYY-MM-DD. |
| `dateMacro` | string | no |  | Date Macro. Named period instead of dates, e.g. "Today", "This Month", "Last Month", "This Fiscal Year-to-date", "Last Fiscal Year". |
| `accountingMethod` | string | no |  | Accounting Method. Cash or Accrual. Defaults to the company setting. One of `"Accrual"`, `"Cash"`. |
| `summarizeColumnBy` | string | no |  | Summarize Columns By. Split the amounts into columns. Defaults to Total. One of `"Total"`, `"Month"`, `"Week"`, `"Days"`, `"Quarter"`, `"Year"`, `"Customers"`, `"Vendors"`, `"Classes"`, `"Departments"`, `"Employees"`, `"ProductsAndServices"`. |
| `customer` | string | no |  | Customer IDs. Comma-separated customer ids to include. Use List Customers to find them. |
| `vendor` | string | no |  | Vendor IDs. Comma-separated vendor ids to include. Use List Vendors to find them. |
| `classIds` | string | no |  | Class IDs. Comma-separated class ids to include. Use List Classes to find them. |
| `department` | string | no |  | Department IDs. Comma-separated department (location) ids to include. Use List Departments to find them. |
| `sortOrder` | string | no |  | Sort Order. Ascending or descending. One of `"ascend"`, `"descend"`. |

Output fields:

- `Header`: Report Header
- `Header.Time`: Generated At (datetime)
- `Header.ReportName`: Report Name
- `Header.Currency`: Report Currency
- `Header.DateMacro`: Date Macro
- `Header.ReportBasis`: Report Basis
- `Header.StartPeriod`: Start Period (date)
- `Header.EndPeriod`: End Period (date)
- `Header.SummarizeColumnsBy`: Summarize Columns By
- `Header.Option`: Report Options
- `Header.Option[].Name`: Name
- `Header.Option[].Value`: Value
- `Columns`: Report Columns
- `Columns.Column`: Column Definitions
- `Columns.Column[].ColTitle`: Column Title
- `Columns.Column[].ColType`: Column Type
- `Rows`: Report Rows
- `Rows.Row`: Row Entries

### `quickbooks_sandbox_create_credit_memo`

**Create Credit Memo.** Creates a credit memo, a credit a customer can apply to open or future invoices. Needs the customer id (from List Customers) and at least one line; item ids come from List Items. Not idempotent: each call creates a new credit memo. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id. Use List Customers to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "Description": "Refund", "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. Amount must equal Qty x UnitPrice. |
| `txnDate` | string | no |  | Transaction Date. Date of the credit memo, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Document Number. Reference number shown on the credit memo. QuickBooks assigns one when empty and custom numbering is off. |
| `billEmail` | string | no |  | Billing Email. Email address the credit memo is sent to with Send Credit Memo. |
| `customerMemo` | string | no |  | Customer Memo. Message to the customer, shown on the credit memo. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo.RemainingCredit`: Remaining Credit (currency)
- `CreditMemo.domain`: Domain
- `CreditMemo.sparse`: Sparse Update (boolean)
- `CreditMemo.Id`: ID
- `CreditMemo.SyncToken`: Sync Token
- `CreditMemo.MetaData`: Metadata
- `CreditMemo.MetaData.CreateTime`: Create Time (datetime)
- `CreditMemo.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditMemo.CustomField`: Custom Fields
- `CreditMemo.DocNumber`: Document Number
- `CreditMemo.TxnDate`: Transaction Date (date)
- `CreditMemo.CurrencyRef`: Currency
- `CreditMemo.CurrencyRef.value`: ID
- `CreditMemo.CurrencyRef.name`: Name
- `CreditMemo.Line`: Line Items
- `CreditMemo.Line[].Id`: ID
- `CreditMemo.Line[].LineNum`: Line Number (number)
- `CreditMemo.Line[].Description`: Description
- `CreditMemo.Line[].Amount`: Amount (currency)
- `CreditMemo.Line[].DetailType`: Detail Type
- `CreditMemo.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef`: Item
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `CreditMemo.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `CreditMemo.Line[].CustomExtensions`: Custom Extensions
- `CreditMemo.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `CreditMemo.TxnTaxDetail`: Transaction Tax Detail
- `CreditMemo.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CreditMemo.CustomerRef`: Customer
- `CreditMemo.CustomerRef.value`: ID
- `CreditMemo.CustomerRef.name`: Name
- `CreditMemo.ShipFromAddr`: Ship-From Address
- `CreditMemo.ShipFromAddr.Id`: ID
- `CreditMemo.ShipFromAddr.Line1`: Address Line 1
- `CreditMemo.ShipFromAddr.Line2`: Address Line 2
- `CreditMemo.TotalAmt`: Total Amount (currency)
- `CreditMemo.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `CreditMemo.PrintStatus`: Print Status
- `CreditMemo.EmailStatus`: Email Status
- `CreditMemo.BillEmail`: Billing Email
- `CreditMemo.BillEmail.Address`: Email Address (email)
- `CreditMemo.Balance`: Balance (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_estimate`

**Create Estimate.** Creates an estimate (quote) for a customer, which can later be turned into an invoice. Needs the customer id (from List Customers) and at least one line; item ids come from List Items. Not idempotent: each call creates a new estimate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id. Use List Customers to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "Description": "Consulting", "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. Amount must equal Qty x UnitPrice. |
| `txnDate` | string | no |  | Transaction Date. Date of the estimate, YYYY-MM-DD. Defaults to today. |
| `expirationDate` | string | no |  | Expiration Date. Date the estimate expires, YYYY-MM-DD. |
| `docNumber` | string | no |  | Document Number. Reference number shown on the estimate. QuickBooks assigns one when empty and custom numbering is off. |
| `billEmail` | string | no |  | Billing Email. Email address the estimate is sent to with Send Estimate. |
| `customerMemo` | string | no |  | Customer Memo. Message to the customer, shown on the estimate. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Estimate`: Estimate
- `Estimate.ExpirationDate`: Expiration Date (date)
- `Estimate.domain`: Domain
- `Estimate.sparse`: Sparse Update (boolean)
- `Estimate.Id`: ID
- `Estimate.SyncToken`: Sync Token
- `Estimate.MetaData`: Metadata
- `Estimate.MetaData.CreateTime`: Create Time (datetime)
- `Estimate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Estimate.CustomField`: Custom Fields
- `Estimate.DocNumber`: Document Number
- `Estimate.TxnDate`: Transaction Date (date)
- `Estimate.CurrencyRef`: Currency
- `Estimate.CurrencyRef.value`: ID
- `Estimate.CurrencyRef.name`: Name
- `Estimate.TxnStatus`: Transaction Status
- `Estimate.Line`: Line Items
- `Estimate.Line[].Id`: ID
- `Estimate.Line[].LineNum`: Line Number (number)
- `Estimate.Line[].Description`: Description
- `Estimate.Line[].Amount`: Amount (currency)
- `Estimate.Line[].DetailType`: Detail Type
- `Estimate.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Estimate.Line[].SalesItemLineDetail.ItemRef`: Item
- `Estimate.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Estimate.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Estimate.Line[].CustomExtensions`: Custom Extensions
- `Estimate.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Estimate.TxnTaxDetail`: Transaction Tax Detail
- `Estimate.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Estimate.CustomerRef`: Customer
- `Estimate.CustomerRef.value`: ID
- `Estimate.CustomerRef.name`: Name
- `Estimate.ShipFromAddr`: Ship-From Address
- `Estimate.ShipFromAddr.Id`: ID
- `Estimate.ShipFromAddr.Line1`: Address Line 1
- `Estimate.ShipFromAddr.Line2`: Address Line 2
- `Estimate.TotalAmt`: Total Amount (currency)
- `Estimate.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Estimate.PrintStatus`: Print Status
- `Estimate.EmailStatus`: Email Status
- `Estimate.BillEmail`: Billing Email
- `Estimate.BillEmail.Address`: Email Address (email)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_invoice`

**Create Invoice.** Creates an invoice for a customer, which they owe until a payment from Create Payment is applied to it. Needs the customer id (from List Customers) and at least one line; item ids come from List Items. Not idempotent: each call creates a new invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id. Use List Customers to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "Description": "Consulting", "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. Amount must equal Qty x UnitPrice. |
| `txnDate` | string | no |  | Transaction Date. Date of the invoice, YYYY-MM-DD. Defaults to today. |
| `dueDate` | string | no |  | Due Date. Date payment is due, YYYY-MM-DD. Defaults from the customer's payment terms. |
| `docNumber` | string | no |  | Document Number. Reference number shown on the invoice. QuickBooks assigns one when empty and custom numbering is off. |
| `billEmail` | string | no |  | Billing Email. Email address the invoice is sent to with Send Invoice. |
| `customerMemo` | string | no |  | Customer Memo. Message to the customer, shown on the invoice. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Invoice`: Invoice
- `Invoice.AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice.AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice.AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice.AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice.AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice.AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice.domain`: Domain
- `Invoice.sparse`: Sparse Update (boolean)
- `Invoice.Id`: ID
- `Invoice.SyncToken`: Sync Token
- `Invoice.MetaData`: Metadata
- `Invoice.MetaData.CreateTime`: Create Time (datetime)
- `Invoice.MetaData.LastModifiedByRef`: Last Modified By
- `Invoice.MetaData.LastModifiedByRef.value`: ID
- `Invoice.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice.CustomField`: Custom Fields
- `Invoice.DocNumber`: Document Number
- `Invoice.TxnDate`: Transaction Date (date)
- `Invoice.CurrencyRef`: Currency
- `Invoice.CurrencyRef.value`: ID
- `Invoice.CurrencyRef.name`: Name
- `Invoice.TxnTaxDetail`: Transaction Tax Detail
- `Invoice.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice.CustomerRef`: Customer
- `Invoice.CustomerRef.value`: ID
- `Invoice.CustomerRef.name`: Name
- `Invoice.ShipFromAddr`: Ship-From Address
- `Invoice.ShipFromAddr.Id`: ID
- `Invoice.ShipFromAddr.Line1`: Address Line 1
- `Invoice.ShipFromAddr.Line2`: Address Line 2
- `Invoice.DueDate`: Due Date (date)
- `Invoice.TotalAmt`: Total Amount (currency)
- `Invoice.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice.PrintStatus`: Print Status
- `Invoice.EmailStatus`: Email Status
- `Invoice.BillEmail`: Billing Email
- `Invoice.BillEmail.Address`: Email Address (email)
- `Invoice.Balance`: Balance (currency)
- `Invoice.InvoiceLink`: Invoice Link (url)
- `Invoice.LinkedTxn`: Linked Transactions
- `Invoice.LinkedTxn[].TxnId`: Transaction ID
- `Invoice.LinkedTxn[].TxnType`: Transaction Type
- `Invoice.Line`: Line Items
- `Invoice.Line[].Id`: ID
- `Invoice.Line[].LineNum`: Line Number (number)
- `Invoice.Line[].Description`: Description
- `Invoice.Line[].Amount`: Amount (currency)
- `Invoice.Line[].DetailType`: Detail Type
- `Invoice.Line[].CustomExtensions`: Custom Extensions
- `Invoice.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice.Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_payment`

**Create Payment.** Records a payment received from a customer, optionally applied to invoices (ids from List Invoices) through Lines; without Lines it stays as unapplied credit. Needs the customer id (from List Customers) and the total amount. Not idempotent: each call records a new payment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | yes |  | Customer ID. QuickBooks customer id of the payer. Use List Customers to find it. |
| `totalAmount` | number | yes |  | Total Amount. Total amount received. |
| `lines` | JSON | no |  | Lines. Optional JSON array that applies the payment to open invoices or credit memos, e.g. [{"Amount": 100, "LinkedTxn": [{"TxnId": "130", "TxnType": "Invoice"}]}]. Line amounts may not exceed Total Amount; any rest stays as unapplied credit. |
| `txnDate` | string | no |  | Transaction Date. Date of the payment, YYYY-MM-DD. Defaults to today. |
| `paymentRefNum` | string | no |  | Payment Reference Number. Check number or other reference for the payment. |
| `paymentMethodId` | string | no |  | Payment Method ID. QuickBooks payment method id (cash, check, credit card). Use List Payment Methods to find it. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. Account the payment is deposited to, e.g. a bank account. Use List Accounts to find it. Defaults to Undeposited Funds. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Payment`: Payment
- `Payment.CustomerRef`: Customer
- `Payment.CustomerRef.value`: ID
- `Payment.CustomerRef.name`: Name
- `Payment.DepositToAccountRef`: Deposit To Account
- `Payment.DepositToAccountRef.value`: ID
- `Payment.PaymentRefNum`: Payment Reference Number
- `Payment.TotalAmt`: Total Amount (currency)
- `Payment.UnappliedAmt`: Unapplied Amount (currency)
- `Payment.ProcessPayment`: Process Payment (boolean)
- `Payment.domain`: Domain
- `Payment.sparse`: Sparse Update (boolean)
- `Payment.Id`: ID
- `Payment.SyncToken`: Sync Token
- `Payment.MetaData`: Metadata
- `Payment.MetaData.CreateTime`: Create Time (datetime)
- `Payment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment.TxnDate`: Transaction Date (date)
- `Payment.CurrencyRef`: Currency
- `Payment.CurrencyRef.value`: ID
- `Payment.CurrencyRef.name`: Name
- `Payment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_refund_receipt`

**Create Refund Receipt.** Creates a refund receipt, money paid back to a customer immediately (use Create Credit Memo for a credit against future invoices instead). Needs at least one line and the account the refund is paid from (from List Accounts); the customer id comes from List Customers. Not idempotent: each call records a new refund. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | no |  | Customer ID. Optional QuickBooks customer id of the person refunded. Use List Customers to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "Description": "Consulting", "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. Amount must equal Qty x UnitPrice. |
| `depositToAccountId` | string | yes |  | Deposit To Account ID. Bank or credit card account the refund is paid out of. Use List Accounts to find it. |
| `paymentMethodId` | string | no |  | Payment Method ID. QuickBooks payment method id (cash, check, credit card). Use List Payment Methods to find it. |
| `txnDate` | string | no |  | Transaction Date. Date of the refund receipt, YYYY-MM-DD. Defaults to today. |
| `docNumber` | string | no |  | Document Number. Reference number shown on the refund receipt. QuickBooks assigns one when empty and custom numbering is off. |
| `billEmail` | string | no |  | Billing Email. Email address the refund receipt is sent to with Send Refund Receipt. |
| `customerMemo` | string | no |  | Customer Memo. Message to the customer, shown on the refund receipt. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt.domain`: Domain
- `RefundReceipt.sparse`: Sparse Update (boolean)
- `RefundReceipt.Id`: ID
- `RefundReceipt.SyncToken`: Sync Token
- `RefundReceipt.MetaData`: Metadata
- `RefundReceipt.MetaData.CreateTime`: Create Time (datetime)
- `RefundReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RefundReceipt.CustomField`: Custom Fields
- `RefundReceipt.DocNumber`: Document Number
- `RefundReceipt.TxnDate`: Transaction Date (date)
- `RefundReceipt.CurrencyRef`: Currency
- `RefundReceipt.CurrencyRef.value`: ID
- `RefundReceipt.CurrencyRef.name`: Name
- `RefundReceipt.Line`: Line Items
- `RefundReceipt.Line[].Id`: ID
- `RefundReceipt.Line[].LineNum`: Line Number (number)
- `RefundReceipt.Line[].Description`: Description
- `RefundReceipt.Line[].Amount`: Amount (currency)
- `RefundReceipt.Line[].DetailType`: Detail Type
- `RefundReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `RefundReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `RefundReceipt.Line[].CustomExtensions`: Custom Extensions
- `RefundReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `RefundReceipt.TxnTaxDetail`: Transaction Tax Detail
- `RefundReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `RefundReceipt.CustomerRef`: Customer
- `RefundReceipt.CustomerRef.value`: ID
- `RefundReceipt.CustomerRef.name`: Name
- `RefundReceipt.ShipFromAddr`: Ship-From Address
- `RefundReceipt.ShipFromAddr.Id`: ID
- `RefundReceipt.ShipFromAddr.Line1`: Address Line 1
- `RefundReceipt.ShipFromAddr.Line2`: Address Line 2
- `RefundReceipt.TotalAmt`: Total Amount (currency)
- `RefundReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `RefundReceipt.PrintStatus`: Print Status
- `RefundReceipt.BillEmail`: Billing Email
- `RefundReceipt.BillEmail.Address`: Email Address (email)
- `RefundReceipt.Balance`: Balance (currency)
- `RefundReceipt.PaymentRefNum`: Payment Reference Number
- `RefundReceipt.DepositToAccountRef`: Deposit To Account
- `RefundReceipt.DepositToAccountRef.value`: ID
- `RefundReceipt.DepositToAccountRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_sales_receipt`

**Create Sales Receipt.** Creates a sales receipt, a sale paid in full on the spot (use Create Invoice when the customer pays later). Needs at least one line; item ids come from List Items and the optional customer id from List Customers. Not idempotent: each call records a new sale. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `customerId` | string | no |  | Customer ID. Optional QuickBooks customer id. Use List Customers to find it. |
| `lines` | JSON | yes |  | Lines. JSON array of QuickBooks line objects, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "Description": "Consulting", "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. Amount must equal Qty x UnitPrice. |
| `txnDate` | string | no |  | Transaction Date. Date of the sales receipt, YYYY-MM-DD. Defaults to today. |
| `paymentMethodId` | string | no |  | Payment Method ID. QuickBooks payment method id (cash, check, credit card). Use List Payment Methods to find it. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. Account the money is deposited to, e.g. a bank account. Use List Accounts to find it. Defaults to Undeposited Funds. |
| `docNumber` | string | no |  | Document Number. Reference number shown on the sales receipt. QuickBooks assigns one when empty and custom numbering is off. |
| `billEmail` | string | no |  | Billing Email. Email address the sales receipt is sent to with Send Sales Receipt. |
| `customerMemo` | string | no |  | Customer Memo. Message to the customer, shown on the sales receipt. |
| `privateNote` | string | no |  | Private Note. Internal note, not shown to the customer. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.sparse`: Sparse Update (boolean)
- `SalesReceipt.Id`: ID
- `SalesReceipt.SyncToken`: Sync Token
- `SalesReceipt.MetaData`: Metadata
- `SalesReceipt.MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt.CustomField`: Custom Fields
- `SalesReceipt.DocNumber`: Document Number
- `SalesReceipt.TxnDate`: Transaction Date (date)
- `SalesReceipt.CurrencyRef`: Currency
- `SalesReceipt.CurrencyRef.value`: ID
- `SalesReceipt.CurrencyRef.name`: Name
- `SalesReceipt.TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt.CustomerRef`: Customer
- `SalesReceipt.CustomerRef.value`: ID
- `SalesReceipt.CustomerRef.name`: Name
- `SalesReceipt.ShipFromAddr`: Ship-From Address
- `SalesReceipt.ShipFromAddr.Id`: ID
- `SalesReceipt.ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt.ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt.TotalAmt`: Total Amount (currency)
- `SalesReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt.PrintStatus`: Print Status
- `SalesReceipt.EmailStatus`: Email Status
- `SalesReceipt.BillEmail`: Billing Email
- `SalesReceipt.BillEmail.Address`: Email Address (email)
- `SalesReceipt.Balance`: Balance (currency)
- `SalesReceipt.DepositToAccountRef`: Deposit To Account
- `SalesReceipt.DepositToAccountRef.value`: ID
- `SalesReceipt.DepositToAccountRef.name`: Name
- `SalesReceipt.Line`: Line Items
- `SalesReceipt.Line[].Id`: ID
- `SalesReceipt.Line[].LineNum`: Line Number (number)
- `SalesReceipt.Line[].Description`: Description
- `SalesReceipt.Line[].Amount`: Amount (currency)
- `SalesReceipt.Line[].DetailType`: Detail Type
- `SalesReceipt.Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_credit_memo`

**Delete Credit Memo.** Permanently deletes one credit memo; it cannot be restored. Reads the latest SyncToken first. Get the id from List Credit Memos. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditMemoId` | string | yes |  | Credit Memo ID. QuickBooks credit memo id. Use List Credit Memos to find it. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo.domain`: Domain
- `CreditMemo.status`: Status
- `CreditMemo.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_estimate`

**Delete Estimate.** Permanently deletes one estimate; it cannot be restored. Reads the latest SyncToken first. Get the id from List Estimates. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `estimateId` | string | yes |  | Estimate ID. QuickBooks estimate id. Use List Estimates to find it. |

Output fields:

- `Estimate`: Estimate
- `Estimate.domain`: Domain
- `Estimate.status`: Status
- `Estimate.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_invoice`

**Delete Invoice.** Permanently deletes one invoice; it cannot be restored. Use Void Invoice instead to keep the record with zero amounts. Get the id from List Invoices. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |

Output fields:

- `Invoice`: Invoice
- `Invoice.domain`: Domain
- `Invoice.status`: Status
- `Invoice.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_payment`

**Delete Payment.** Permanently deletes one payment and unapplies it from its invoices; it cannot be restored. Use Void Payment instead to keep the record. Get the id from List Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |

Output fields:

- `Payment`: Payment
- `Payment.domain`: Domain
- `Payment.status`: Status
- `Payment.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_refund_receipt`

**Delete Refund Receipt.** Permanently deletes one refund receipt; it cannot be restored. Reads the latest SyncToken first. Get the id from List Refund Receipts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refundReceiptId` | string | yes |  | Refund Receipt ID. QuickBooks refund receipt id. Use List Refund Receipts to find it. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt.domain`: Domain
- `RefundReceipt.status`: Status
- `RefundReceipt.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_delete_sales_receipt`

**Delete Sales Receipt.** Permanently deletes one sales receipt; it cannot be restored. Use Void Sales Receipt instead to keep the record with zero amounts. Get the id from List Sales Receipts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.status`: Status
- `SalesReceipt.Id`: ID
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_credit_memo_pdf`

**Get Credit Memo PDF.** Downloads one credit memo as a PDF and returns it as a file reference. Get the id from List Credit Memos. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditMemoId` | string | yes |  | Credit Memo ID. QuickBooks credit memo id. Use List Credit Memos to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_credit_memo`

**Get Credit Memo.** Reads one credit memo with its lines, totals, remaining credit and SyncToken. Get the id from List Credit Memos or Create Credit Memo. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditMemoId` | string | yes |  | Credit Memo ID. QuickBooks credit memo id. Use List Credit Memos to find it. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo.RemainingCredit`: Remaining Credit (currency)
- `CreditMemo.domain`: Domain
- `CreditMemo.sparse`: Sparse Update (boolean)
- `CreditMemo.Id`: ID
- `CreditMemo.SyncToken`: Sync Token
- `CreditMemo.MetaData`: Metadata
- `CreditMemo.MetaData.CreateTime`: Create Time (datetime)
- `CreditMemo.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditMemo.CustomField`: Custom Fields
- `CreditMemo.DocNumber`: Document Number
- `CreditMemo.TxnDate`: Transaction Date (date)
- `CreditMemo.CurrencyRef`: Currency
- `CreditMemo.CurrencyRef.value`: ID
- `CreditMemo.CurrencyRef.name`: Name
- `CreditMemo.Line`: Line Items
- `CreditMemo.Line[].Id`: ID
- `CreditMemo.Line[].LineNum`: Line Number (number)
- `CreditMemo.Line[].Description`: Description
- `CreditMemo.Line[].Amount`: Amount (currency)
- `CreditMemo.Line[].DetailType`: Detail Type
- `CreditMemo.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef`: Item
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `CreditMemo.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `CreditMemo.Line[].CustomExtensions`: Custom Extensions
- `CreditMemo.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `CreditMemo.TxnTaxDetail`: Transaction Tax Detail
- `CreditMemo.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CreditMemo.CustomerRef`: Customer
- `CreditMemo.CustomerRef.value`: ID
- `CreditMemo.CustomerRef.name`: Name
- `CreditMemo.ShipFromAddr`: Ship-From Address
- `CreditMemo.ShipFromAddr.Id`: ID
- `CreditMemo.ShipFromAddr.Line1`: Address Line 1
- `CreditMemo.ShipFromAddr.Line2`: Address Line 2
- `CreditMemo.TotalAmt`: Total Amount (currency)
- `CreditMemo.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `CreditMemo.PrintStatus`: Print Status
- `CreditMemo.EmailStatus`: Email Status
- `CreditMemo.BillEmail`: Billing Email
- `CreditMemo.BillEmail.Address`: Email Address (email)
- `CreditMemo.Balance`: Balance (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_estimate_pdf`

**Get Estimate PDF.** Downloads one estimate as a PDF and returns it as a file reference. Get the id from List Estimates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `estimateId` | string | yes |  | Estimate ID. QuickBooks estimate id. Use List Estimates to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_estimate`

**Get Estimate.** Reads one estimate with its lines, totals, status (TxnStatus) and SyncToken. Get the id from List Estimates or Create Estimate. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `estimateId` | string | yes |  | Estimate ID. QuickBooks estimate id. Use List Estimates to find it. |

Output fields:

- `Estimate`: Estimate
- `Estimate.ExpirationDate`: Expiration Date (date)
- `Estimate.domain`: Domain
- `Estimate.sparse`: Sparse Update (boolean)
- `Estimate.Id`: ID
- `Estimate.SyncToken`: Sync Token
- `Estimate.MetaData`: Metadata
- `Estimate.MetaData.CreateTime`: Create Time (datetime)
- `Estimate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Estimate.CustomField`: Custom Fields
- `Estimate.DocNumber`: Document Number
- `Estimate.TxnDate`: Transaction Date (date)
- `Estimate.CurrencyRef`: Currency
- `Estimate.CurrencyRef.value`: ID
- `Estimate.CurrencyRef.name`: Name
- `Estimate.TxnStatus`: Transaction Status
- `Estimate.Line`: Line Items
- `Estimate.Line[].Id`: ID
- `Estimate.Line[].LineNum`: Line Number (number)
- `Estimate.Line[].Description`: Description
- `Estimate.Line[].Amount`: Amount (currency)
- `Estimate.Line[].DetailType`: Detail Type
- `Estimate.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Estimate.Line[].SalesItemLineDetail.ItemRef`: Item
- `Estimate.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Estimate.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Estimate.Line[].CustomExtensions`: Custom Extensions
- `Estimate.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Estimate.TxnTaxDetail`: Transaction Tax Detail
- `Estimate.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Estimate.CustomerRef`: Customer
- `Estimate.CustomerRef.value`: ID
- `Estimate.CustomerRef.name`: Name
- `Estimate.ShipFromAddr`: Ship-From Address
- `Estimate.ShipFromAddr.Id`: ID
- `Estimate.ShipFromAddr.Line1`: Address Line 1
- `Estimate.ShipFromAddr.Line2`: Address Line 2
- `Estimate.TotalAmt`: Total Amount (currency)
- `Estimate.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Estimate.PrintStatus`: Print Status
- `Estimate.EmailStatus`: Email Status
- `Estimate.BillEmail`: Billing Email
- `Estimate.BillEmail.Address`: Email Address (email)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_invoice_pdf`

**Get Invoice PDF.** Downloads one invoice as a PDF and returns it as a file reference. Get the id from List Invoices. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_invoice`

**Get Invoice.** Reads one invoice with its lines, totals, open Balance, linked payments and SyncToken. Get the id from List Invoices or Create Invoice. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |

Output fields:

- `Invoice`: Invoice
- `Invoice.AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice.AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice.AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice.AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice.AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice.AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice.domain`: Domain
- `Invoice.sparse`: Sparse Update (boolean)
- `Invoice.Id`: ID
- `Invoice.SyncToken`: Sync Token
- `Invoice.MetaData`: Metadata
- `Invoice.MetaData.CreateTime`: Create Time (datetime)
- `Invoice.MetaData.LastModifiedByRef`: Last Modified By
- `Invoice.MetaData.LastModifiedByRef.value`: ID
- `Invoice.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice.CustomField`: Custom Fields
- `Invoice.DocNumber`: Document Number
- `Invoice.TxnDate`: Transaction Date (date)
- `Invoice.CurrencyRef`: Currency
- `Invoice.CurrencyRef.value`: ID
- `Invoice.CurrencyRef.name`: Name
- `Invoice.TxnTaxDetail`: Transaction Tax Detail
- `Invoice.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice.CustomerRef`: Customer
- `Invoice.CustomerRef.value`: ID
- `Invoice.CustomerRef.name`: Name
- `Invoice.ShipFromAddr`: Ship-From Address
- `Invoice.ShipFromAddr.Id`: ID
- `Invoice.ShipFromAddr.Line1`: Address Line 1
- `Invoice.ShipFromAddr.Line2`: Address Line 2
- `Invoice.DueDate`: Due Date (date)
- `Invoice.TotalAmt`: Total Amount (currency)
- `Invoice.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice.PrintStatus`: Print Status
- `Invoice.EmailStatus`: Email Status
- `Invoice.BillEmail`: Billing Email
- `Invoice.BillEmail.Address`: Email Address (email)
- `Invoice.Balance`: Balance (currency)
- `Invoice.InvoiceLink`: Invoice Link (url)
- `Invoice.LinkedTxn`: Linked Transactions
- `Invoice.LinkedTxn[].TxnId`: Transaction ID
- `Invoice.LinkedTxn[].TxnType`: Transaction Type
- `Invoice.Line`: Line Items
- `Invoice.Line[].Id`: ID
- `Invoice.Line[].LineNum`: Line Number (number)
- `Invoice.Line[].Description`: Description
- `Invoice.Line[].Amount`: Amount (currency)
- `Invoice.Line[].DetailType`: Detail Type
- `Invoice.Line[].CustomExtensions`: Custom Extensions
- `Invoice.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice.Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_payment_pdf`

**Get Payment PDF.** Downloads one payment as a PDF and returns it as a file reference. Get the id from List Payments. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_payment`

**Get Payment.** Reads one received payment with its total, unapplied amount, the invoices it is applied to and its SyncToken. Get the id from List Payments or Create Payment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |

Output fields:

- `Payment`: Payment
- `Payment.CustomerRef`: Customer
- `Payment.CustomerRef.value`: ID
- `Payment.CustomerRef.name`: Name
- `Payment.DepositToAccountRef`: Deposit To Account
- `Payment.DepositToAccountRef.value`: ID
- `Payment.PaymentRefNum`: Payment Reference Number
- `Payment.TotalAmt`: Total Amount (currency)
- `Payment.UnappliedAmt`: Unapplied Amount (currency)
- `Payment.ProcessPayment`: Process Payment (boolean)
- `Payment.domain`: Domain
- `Payment.sparse`: Sparse Update (boolean)
- `Payment.Id`: ID
- `Payment.SyncToken`: Sync Token
- `Payment.MetaData`: Metadata
- `Payment.MetaData.CreateTime`: Create Time (datetime)
- `Payment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment.TxnDate`: Transaction Date (date)
- `Payment.CurrencyRef`: Currency
- `Payment.CurrencyRef.value`: ID
- `Payment.CurrencyRef.name`: Name
- `Payment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_refund_receipt_pdf`

**Get Refund Receipt PDF.** Downloads one refund receipt as a PDF and returns it as a file reference. Get the id from List Refund Receipts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refundReceiptId` | string | yes |  | Refund Receipt ID. QuickBooks refund receipt id. Use List Refund Receipts to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_refund_receipt`

**Get Refund Receipt.** Reads one refund receipt with its lines, total, refund account and SyncToken. Get the id from List Refund Receipts or Create Refund Receipt. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refundReceiptId` | string | yes |  | Refund Receipt ID. QuickBooks refund receipt id. Use List Refund Receipts to find it. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt.domain`: Domain
- `RefundReceipt.sparse`: Sparse Update (boolean)
- `RefundReceipt.Id`: ID
- `RefundReceipt.SyncToken`: Sync Token
- `RefundReceipt.MetaData`: Metadata
- `RefundReceipt.MetaData.CreateTime`: Create Time (datetime)
- `RefundReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RefundReceipt.CustomField`: Custom Fields
- `RefundReceipt.DocNumber`: Document Number
- `RefundReceipt.TxnDate`: Transaction Date (date)
- `RefundReceipt.CurrencyRef`: Currency
- `RefundReceipt.CurrencyRef.value`: ID
- `RefundReceipt.CurrencyRef.name`: Name
- `RefundReceipt.Line`: Line Items
- `RefundReceipt.Line[].Id`: ID
- `RefundReceipt.Line[].LineNum`: Line Number (number)
- `RefundReceipt.Line[].Description`: Description
- `RefundReceipt.Line[].Amount`: Amount (currency)
- `RefundReceipt.Line[].DetailType`: Detail Type
- `RefundReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `RefundReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `RefundReceipt.Line[].CustomExtensions`: Custom Extensions
- `RefundReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `RefundReceipt.TxnTaxDetail`: Transaction Tax Detail
- `RefundReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `RefundReceipt.CustomerRef`: Customer
- `RefundReceipt.CustomerRef.value`: ID
- `RefundReceipt.CustomerRef.name`: Name
- `RefundReceipt.ShipFromAddr`: Ship-From Address
- `RefundReceipt.ShipFromAddr.Id`: ID
- `RefundReceipt.ShipFromAddr.Line1`: Address Line 1
- `RefundReceipt.ShipFromAddr.Line2`: Address Line 2
- `RefundReceipt.TotalAmt`: Total Amount (currency)
- `RefundReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `RefundReceipt.PrintStatus`: Print Status
- `RefundReceipt.BillEmail`: Billing Email
- `RefundReceipt.BillEmail.Address`: Email Address (email)
- `RefundReceipt.Balance`: Balance (currency)
- `RefundReceipt.PaymentRefNum`: Payment Reference Number
- `RefundReceipt.DepositToAccountRef`: Deposit To Account
- `RefundReceipt.DepositToAccountRef.value`: ID
- `RefundReceipt.DepositToAccountRef.name`: Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_sales_receipt_pdf`

**Get Sales Receipt PDF.** Downloads one sales receipt as a PDF and returns it as a file reference. Get the id from List Sales Receipts. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |

Output fields:

- `file`: File URL (url)
- `fileName`: File Name

### `quickbooks_sandbox_get_sales_receipt`

**Get Sales Receipt.** Reads one sales receipt with its lines, totals, deposit account and SyncToken. Get the id from List Sales Receipts or Create Sales Receipt. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.sparse`: Sparse Update (boolean)
- `SalesReceipt.Id`: ID
- `SalesReceipt.SyncToken`: Sync Token
- `SalesReceipt.MetaData`: Metadata
- `SalesReceipt.MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt.CustomField`: Custom Fields
- `SalesReceipt.DocNumber`: Document Number
- `SalesReceipt.TxnDate`: Transaction Date (date)
- `SalesReceipt.CurrencyRef`: Currency
- `SalesReceipt.CurrencyRef.value`: ID
- `SalesReceipt.CurrencyRef.name`: Name
- `SalesReceipt.TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt.CustomerRef`: Customer
- `SalesReceipt.CustomerRef.value`: ID
- `SalesReceipt.CustomerRef.name`: Name
- `SalesReceipt.ShipFromAddr`: Ship-From Address
- `SalesReceipt.ShipFromAddr.Id`: ID
- `SalesReceipt.ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt.ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt.TotalAmt`: Total Amount (currency)
- `SalesReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt.PrintStatus`: Print Status
- `SalesReceipt.EmailStatus`: Email Status
- `SalesReceipt.BillEmail`: Billing Email
- `SalesReceipt.BillEmail.Address`: Email Address (email)
- `SalesReceipt.Balance`: Balance (currency)
- `SalesReceipt.DepositToAccountRef`: Deposit To Account
- `SalesReceipt.DepositToAccountRef.value`: ID
- `SalesReceipt.DepositToAccountRef.name`: Name
- `SalesReceipt.Line`: Line Items
- `SalesReceipt.Line[].Id`: ID
- `SalesReceipt.Line[].LineNum`: Line Number (number)
- `SalesReceipt.Line[].Description`: Description
- `SalesReceipt.Line[].Amount`: Amount (currency)
- `SalesReceipt.Line[].DetailType`: Detail Type
- `SalesReceipt.Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_credit_memos`

**List Credit Memos.** Lists credit memos one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo[].RemainingCredit`: Remaining Credit (currency)
- `CreditMemo[].domain`: Domain
- `CreditMemo[].sparse`: Sparse Update (boolean)
- `CreditMemo[].Id`: ID
- `CreditMemo[].SyncToken`: Sync Token
- `CreditMemo[].MetaData`: Metadata
- `CreditMemo[].MetaData.CreateTime`: Create Time (datetime)
- `CreditMemo[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditMemo[].CustomField`: Custom Fields
- `CreditMemo[].DocNumber`: Document Number
- `CreditMemo[].TxnDate`: Transaction Date (date)
- `CreditMemo[].CurrencyRef`: Currency
- `CreditMemo[].CurrencyRef.value`: ID
- `CreditMemo[].CurrencyRef.name`: Name
- `CreditMemo[].Line`: Line Items
- `CreditMemo[].Line[].Id`: ID
- `CreditMemo[].Line[].LineNum`: Line Number (number)
- `CreditMemo[].Line[].Description`: Description
- `CreditMemo[].Line[].Amount`: Amount (currency)
- `CreditMemo[].Line[].DetailType`: Detail Type
- `CreditMemo[].Line[].SalesItemLineDetail`: Sales Item Line Detail
- `CreditMemo[].Line[].SalesItemLineDetail.ItemRef`: Item
- `CreditMemo[].Line[].SalesItemLineDetail.ItemRef.value`: ID
- `CreditMemo[].Line[].SalesItemLineDetail.ItemRef.name`: Name
- `CreditMemo[].Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `CreditMemo[].Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `CreditMemo[].Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `CreditMemo[].Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `CreditMemo[].Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `CreditMemo[].Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `CreditMemo[].Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `CreditMemo[].Line[].CustomExtensions`: Custom Extensions
- `CreditMemo[].Line[].SubTotalLineDetail`: Sub Total Line Detail
- `CreditMemo[].TxnTaxDetail`: Transaction Tax Detail
- `CreditMemo[].TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CreditMemo[].CustomerRef`: Customer
- `CreditMemo[].CustomerRef.value`: ID
- `CreditMemo[].CustomerRef.name`: Name
- `CreditMemo[].ShipFromAddr`: Ship-From Address
- `CreditMemo[].ShipFromAddr.Id`: ID
- `CreditMemo[].ShipFromAddr.Line1`: Address Line 1
- `CreditMemo[].ShipFromAddr.Line2`: Address Line 2
- `CreditMemo[].TotalAmt`: Total Amount (currency)
- `CreditMemo[].ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `CreditMemo[].PrintStatus`: Print Status
- `CreditMemo[].EmailStatus`: Email Status
- `CreditMemo[].BillEmail`: Billing Email
- `CreditMemo[].BillEmail.Address`: Email Address (email)
- `CreditMemo[].Balance`: Balance (currency)
- `CreditMemo[].PrivateNote`: Private Note
- `CreditMemo[].FreeFormAddress`: Free Form Address (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_estimates`

**List Estimates.** Lists estimates one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Estimate`: Estimate
- `Estimate[].ExpirationDate`: Expiration Date (date)
- `Estimate[].domain`: Domain
- `Estimate[].sparse`: Sparse Update (boolean)
- `Estimate[].Id`: ID
- `Estimate[].SyncToken`: Sync Token
- `Estimate[].MetaData`: Metadata
- `Estimate[].MetaData.CreateTime`: Create Time (datetime)
- `Estimate[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Estimate[].CustomField`: Custom Fields
- `Estimate[].DocNumber`: Document Number
- `Estimate[].TxnDate`: Transaction Date (date)
- `Estimate[].CurrencyRef`: Currency
- `Estimate[].CurrencyRef.value`: ID
- `Estimate[].CurrencyRef.name`: Name
- `Estimate[].TxnStatus`: Transaction Status
- `Estimate[].Line`: Line Items
- `Estimate[].Line[].Id`: ID
- `Estimate[].Line[].LineNum`: Line Number (number)
- `Estimate[].Line[].Description`: Description
- `Estimate[].Line[].Amount`: Amount (currency)
- `Estimate[].Line[].DetailType`: Detail Type
- `Estimate[].Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Estimate[].Line[].SalesItemLineDetail.ItemRef`: Item
- `Estimate[].Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Estimate[].Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Estimate[].Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Estimate[].Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Estimate[].Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Estimate[].Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Estimate[].Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Estimate[].Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Estimate[].Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Estimate[].Line[].CustomExtensions`: Custom Extensions
- `Estimate[].Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Estimate[].TxnTaxDetail`: Transaction Tax Detail
- `Estimate[].TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Estimate[].CustomerRef`: Customer
- `Estimate[].CustomerRef.value`: ID
- `Estimate[].CustomerRef.name`: Name
- `Estimate[].ShipFromAddr`: Ship-From Address
- `Estimate[].ShipFromAddr.Id`: ID
- `Estimate[].ShipFromAddr.Line1`: Address Line 1
- `Estimate[].ShipFromAddr.Line2`: Address Line 2
- `Estimate[].TotalAmt`: Total Amount (currency)
- `Estimate[].ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Estimate[].PrintStatus`: Print Status
- `Estimate[].EmailStatus`: Email Status
- `Estimate[].BillEmail`: Billing Email
- `Estimate[].BillEmail.Address`: Email Address (email)
- `Estimate[].PrivateNote`: Private Note
- `Estimate[].FreeFormAddress`: Free Form Address (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_invoices`

**List Invoices.** Lists invoices one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'", "Balance > '0'" for unpaid invoices, or "DueDate < '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Invoice`: Invoice
- `Invoice[].AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice[].AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice[].AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice[].AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice[].AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice[].AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice[].domain`: Domain
- `Invoice[].sparse`: Sparse Update (boolean)
- `Invoice[].Id`: ID
- `Invoice[].SyncToken`: Sync Token
- `Invoice[].MetaData`: Metadata
- `Invoice[].MetaData.CreateTime`: Create Time (datetime)
- `Invoice[].MetaData.LastModifiedByRef`: Last Modified By
- `Invoice[].MetaData.LastModifiedByRef.value`: ID
- `Invoice[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice[].CustomField`: Custom Fields
- `Invoice[].DocNumber`: Document Number
- `Invoice[].TxnDate`: Transaction Date (date)
- `Invoice[].CurrencyRef`: Currency
- `Invoice[].CurrencyRef.value`: ID
- `Invoice[].CurrencyRef.name`: Name
- `Invoice[].TxnTaxDetail`: Transaction Tax Detail
- `Invoice[].TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice[].CustomerRef`: Customer
- `Invoice[].CustomerRef.value`: ID
- `Invoice[].CustomerRef.name`: Name
- `Invoice[].ShipFromAddr`: Ship-From Address
- `Invoice[].ShipFromAddr.Id`: ID
- `Invoice[].ShipFromAddr.Line1`: Address Line 1
- `Invoice[].ShipFromAddr.Line2`: Address Line 2
- `Invoice[].DueDate`: Due Date (date)
- `Invoice[].TotalAmt`: Total Amount (currency)
- `Invoice[].ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice[].PrintStatus`: Print Status
- `Invoice[].EmailStatus`: Email Status
- `Invoice[].BillEmail`: Billing Email
- `Invoice[].BillEmail.Address`: Email Address (email)
- `Invoice[].Balance`: Balance (currency)
- `Invoice[].PrivateNote`: Private Note
- `Invoice[].LinkedTxn`: Linked Transactions
- `Invoice[].LinkedTxn[].TxnId`: Transaction ID
- `Invoice[].LinkedTxn[].TxnType`: Transaction Type
- `Invoice[].Line`: Line Items
- `Invoice[].Line[].Id`: ID
- `Invoice[].Line[].LineNum`: Line Number (number)
- `Invoice[].Line[].Description`: Description
- `Invoice[].Line[].Amount`: Amount (currency)
- `Invoice[].Line[].DetailType`: Detail Type
- `Invoice[].Line[].CustomExtensions`: Custom Extensions
- `Invoice[].Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice[].Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice[].Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice[].Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice[].Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice[].Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice[].Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice[].Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice[].Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice[].Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice[].Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice[].Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Invoice[].FreeFormAddress`: Free Form Address (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_payments`

**List Payments.** Lists payments one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `Payment`: Payment
- `Payment[].CustomerRef`: Customer
- `Payment[].CustomerRef.value`: ID
- `Payment[].CustomerRef.name`: Name
- `Payment[].DepositToAccountRef`: Deposit To Account
- `Payment[].DepositToAccountRef.value`: ID
- `Payment[].PaymentRefNum`: Payment Reference Number
- `Payment[].TotalAmt`: Total Amount (currency)
- `Payment[].UnappliedAmt`: Unapplied Amount (currency)
- `Payment[].ProcessPayment`: Process Payment (boolean)
- `Payment[].domain`: Domain
- `Payment[].sparse`: Sparse Update (boolean)
- `Payment[].Id`: ID
- `Payment[].SyncToken`: Sync Token
- `Payment[].MetaData`: Metadata
- `Payment[].MetaData.CreateTime`: Create Time (datetime)
- `Payment[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment[].TxnDate`: Transaction Date (date)
- `Payment[].CurrencyRef`: Currency
- `Payment[].CurrencyRef.value`: ID
- `Payment[].CurrencyRef.name`: Name
- `Payment[].PrivateNote`: Private Note
- `Payment[].Line`: Line Items
- `Payment[].Line[].Amount`: Amount (currency)
- `Payment[].Line[].LinkedTxn`: Linked Transactions
- `Payment[].Line[].LinkedTxn[].TxnId`: Transaction ID
- `Payment[].Line[].LinkedTxn[].TxnType`: Transaction Type
- `Payment[].Line[].LineEx`: Line Details
- `Payment[].Line[].LineEx.any`: Any
- `Payment[].Line[].LineEx.any[].name`: Name
- `Payment[].Line[].LineEx.any[].declaredType`: Declared Type
- `Payment[].Line[].LineEx.any[].scope`: Scope
- `Payment[].Line[].LineEx.any[].value`: Value
- `Payment[].Line[].LineEx.any[].value.Name`: Name
- `Payment[].Line[].LineEx.any[].value.Value`: Value
- `Payment[].Line[].LineEx.any[].nil`: Nil (boolean)
- `Payment[].Line[].LineEx.any[].globalScope`: Global Scope (boolean)
- `Payment[].Line[].LineEx.any[].typeSubstituted`: Type Substituted (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_refund_receipts`

**List Refund Receipts.** Lists refund receipts one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt[].domain`: Domain
- `RefundReceipt[].sparse`: Sparse Update (boolean)
- `RefundReceipt[].Id`: ID
- `RefundReceipt[].SyncToken`: Sync Token
- `RefundReceipt[].MetaData`: Metadata
- `RefundReceipt[].MetaData.CreateTime`: Create Time (datetime)
- `RefundReceipt[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RefundReceipt[].CustomField`: Custom Fields
- `RefundReceipt[].DocNumber`: Document Number
- `RefundReceipt[].TxnDate`: Transaction Date (date)
- `RefundReceipt[].CurrencyRef`: Currency
- `RefundReceipt[].CurrencyRef.value`: ID
- `RefundReceipt[].CurrencyRef.name`: Name
- `RefundReceipt[].Line`: Line Items
- `RefundReceipt[].Line[].Id`: ID
- `RefundReceipt[].Line[].LineNum`: Line Number (number)
- `RefundReceipt[].Line[].Description`: Description
- `RefundReceipt[].Line[].Amount`: Amount (currency)
- `RefundReceipt[].Line[].DetailType`: Detail Type
- `RefundReceipt[].Line[].SalesItemLineDetail`: Sales Item Line Detail
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemRef`: Item
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemRef.value`: ID
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemRef.name`: Name
- `RefundReceipt[].Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `RefundReceipt[].Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `RefundReceipt[].Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `RefundReceipt[].Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `RefundReceipt[].Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `RefundReceipt[].Line[].CustomExtensions`: Custom Extensions
- `RefundReceipt[].Line[].SubTotalLineDetail`: Sub Total Line Detail
- `RefundReceipt[].TxnTaxDetail`: Transaction Tax Detail
- `RefundReceipt[].TxnTaxDetail.TotalTax`: Total Tax (currency)
- `RefundReceipt[].CustomerRef`: Customer
- `RefundReceipt[].CustomerRef.value`: ID
- `RefundReceipt[].CustomerRef.name`: Name
- `RefundReceipt[].ShipFromAddr`: Ship-From Address
- `RefundReceipt[].ShipFromAddr.Id`: ID
- `RefundReceipt[].ShipFromAddr.Line1`: Address Line 1
- `RefundReceipt[].ShipFromAddr.Line2`: Address Line 2
- `RefundReceipt[].TotalAmt`: Total Amount (currency)
- `RefundReceipt[].ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `RefundReceipt[].PrintStatus`: Print Status
- `RefundReceipt[].BillEmail`: Billing Email
- `RefundReceipt[].BillEmail.Address`: Email Address (email)
- `RefundReceipt[].Balance`: Balance (currency)
- `RefundReceipt[].PaymentRefNum`: Payment Reference Number
- `RefundReceipt[].DepositToAccountRef`: Deposit To Account
- `RefundReceipt[].DepositToAccountRef.value`: ID
- `RefundReceipt[].DepositToAccountRef.name`: Name
- `RefundReceipt[].PrivateNote`: Private Note
- `RefundReceipt[].FreeFormAddress`: Free Form Address (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_sales_receipts`

**List Sales Receipts.** Lists sales receipts one page at a time, with an optional QuickBooks query filter (e.g. "CustomerRef = '58'" or "TxnDate >= '2025-01-01'") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt[].domain`: Domain
- `SalesReceipt[].sparse`: Sparse Update (boolean)
- `SalesReceipt[].Id`: ID
- `SalesReceipt[].SyncToken`: Sync Token
- `SalesReceipt[].MetaData`: Metadata
- `SalesReceipt[].MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt[].CustomField`: Custom Fields
- `SalesReceipt[].DocNumber`: Document Number
- `SalesReceipt[].TxnDate`: Transaction Date (date)
- `SalesReceipt[].CurrencyRef`: Currency
- `SalesReceipt[].CurrencyRef.value`: ID
- `SalesReceipt[].CurrencyRef.name`: Name
- `SalesReceipt[].TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt[].TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt[].CustomerRef`: Customer
- `SalesReceipt[].CustomerRef.value`: ID
- `SalesReceipt[].CustomerRef.name`: Name
- `SalesReceipt[].ShipFromAddr`: Ship-From Address
- `SalesReceipt[].ShipFromAddr.Id`: ID
- `SalesReceipt[].ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt[].ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt[].TotalAmt`: Total Amount (currency)
- `SalesReceipt[].ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt[].PrintStatus`: Print Status
- `SalesReceipt[].EmailStatus`: Email Status
- `SalesReceipt[].BillEmail`: Billing Email
- `SalesReceipt[].BillEmail.Address`: Email Address (email)
- `SalesReceipt[].Balance`: Balance (currency)
- `SalesReceipt[].DepositToAccountRef`: Deposit To Account
- `SalesReceipt[].DepositToAccountRef.value`: ID
- `SalesReceipt[].DepositToAccountRef.name`: Name
- `SalesReceipt[].PrivateNote`: Private Note
- `SalesReceipt[].Line`: Line Items
- `SalesReceipt[].Line[].Id`: ID
- `SalesReceipt[].Line[].LineNum`: Line Number (number)
- `SalesReceipt[].Line[].Description`: Description
- `SalesReceipt[].Line[].Amount`: Amount (currency)
- `SalesReceipt[].Line[].DetailType`: Detail Type
- `SalesReceipt[].Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt[].Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt[].Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt[].Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt[].Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt[].Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt[].Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt[].Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `SalesReceipt[].FreeFormAddress`: Free Form Address (boolean)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_send_credit_memo`

**Send Credit Memo.** Emails one credit memo as a PDF, to Send To or, when empty, to the billing email on the credit memo. Each call sends another email. Get the id from List Credit Memos. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditMemoId` | string | yes |  | Credit Memo ID. QuickBooks credit memo id. Use List Credit Memos to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo.RemainingCredit`: Remaining Credit (currency)
- `CreditMemo.domain`: Domain
- `CreditMemo.sparse`: Sparse Update (boolean)
- `CreditMemo.Id`: ID
- `CreditMemo.SyncToken`: Sync Token
- `CreditMemo.MetaData`: Metadata
- `CreditMemo.MetaData.CreateTime`: Create Time (datetime)
- `CreditMemo.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditMemo.CustomField`: Custom Fields
- `CreditMemo.DocNumber`: Document Number
- `CreditMemo.TxnDate`: Transaction Date (date)
- `CreditMemo.CurrencyRef`: Currency
- `CreditMemo.CurrencyRef.value`: ID
- `CreditMemo.CurrencyRef.name`: Name
- `CreditMemo.Line`: Line Items
- `CreditMemo.Line[].Id`: ID
- `CreditMemo.Line[].LineNum`: Line Number (number)
- `CreditMemo.Line[].Description`: Description
- `CreditMemo.Line[].Amount`: Amount (currency)
- `CreditMemo.Line[].DetailType`: Detail Type
- `CreditMemo.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef`: Item
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `CreditMemo.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `CreditMemo.Line[].CustomExtensions`: Custom Extensions
- `CreditMemo.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `CreditMemo.TxnTaxDetail`: Transaction Tax Detail
- `CreditMemo.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CreditMemo.CustomerRef`: Customer
- `CreditMemo.CustomerRef.value`: ID
- `CreditMemo.CustomerRef.name`: Name
- `CreditMemo.ShipFromAddr`: Ship-From Address
- `CreditMemo.ShipFromAddr.Id`: ID
- `CreditMemo.ShipFromAddr.Line1`: Address Line 1
- `CreditMemo.ShipFromAddr.Line2`: Address Line 2
- `CreditMemo.TotalAmt`: Total Amount (currency)
- `CreditMemo.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `CreditMemo.PrintStatus`: Print Status
- `CreditMemo.EmailStatus`: Email Status
- `CreditMemo.BillEmail`: Billing Email
- `CreditMemo.BillEmail.Address`: Email Address (email)
- `CreditMemo.Balance`: Balance (currency)
- `CreditMemo.PrivateNote`: Private Note
- `CreditMemo.DeliveryInfo`: Delivery Info
- `CreditMemo.DeliveryInfo.DeliveryType`: Delivery Type
- `CreditMemo.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_send_estimate`

**Send Estimate.** Emails one estimate as a PDF, to Send To or, when empty, to the billing email on the estimate. Each call sends another email. Get the id from List Estimates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `estimateId` | string | yes |  | Estimate ID. QuickBooks estimate id. Use List Estimates to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `Estimate`: Estimate
- `Estimate.ExpirationDate`: Expiration Date (date)
- `Estimate.domain`: Domain
- `Estimate.sparse`: Sparse Update (boolean)
- `Estimate.Id`: ID
- `Estimate.SyncToken`: Sync Token
- `Estimate.MetaData`: Metadata
- `Estimate.MetaData.CreateTime`: Create Time (datetime)
- `Estimate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Estimate.CustomField`: Custom Fields
- `Estimate.DocNumber`: Document Number
- `Estimate.TxnDate`: Transaction Date (date)
- `Estimate.CurrencyRef`: Currency
- `Estimate.CurrencyRef.value`: ID
- `Estimate.CurrencyRef.name`: Name
- `Estimate.TxnStatus`: Transaction Status
- `Estimate.Line`: Line Items
- `Estimate.Line[].Id`: ID
- `Estimate.Line[].LineNum`: Line Number (number)
- `Estimate.Line[].Description`: Description
- `Estimate.Line[].Amount`: Amount (currency)
- `Estimate.Line[].DetailType`: Detail Type
- `Estimate.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Estimate.Line[].SalesItemLineDetail.ItemRef`: Item
- `Estimate.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Estimate.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Estimate.Line[].CustomExtensions`: Custom Extensions
- `Estimate.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Estimate.TxnTaxDetail`: Transaction Tax Detail
- `Estimate.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Estimate.CustomerRef`: Customer
- `Estimate.CustomerRef.value`: ID
- `Estimate.CustomerRef.name`: Name
- `Estimate.ShipFromAddr`: Ship-From Address
- `Estimate.ShipFromAddr.Id`: ID
- `Estimate.ShipFromAddr.Line1`: Address Line 1
- `Estimate.ShipFromAddr.Line2`: Address Line 2
- `Estimate.TotalAmt`: Total Amount (currency)
- `Estimate.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Estimate.PrintStatus`: Print Status
- `Estimate.EmailStatus`: Email Status
- `Estimate.BillEmail`: Billing Email
- `Estimate.BillEmail.Address`: Email Address (email)
- `Estimate.PrivateNote`: Private Note
- `Estimate.DeliveryInfo`: Delivery Info
- `Estimate.DeliveryInfo.DeliveryType`: Delivery Type
- `Estimate.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_send_invoice`

**Send Invoice.** Emails one invoice as a PDF, to Send To or, when empty, to the billing email on the invoice. Each call sends another email. Get the id from List Invoices. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `Invoice`: Invoice
- `Invoice.AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice.AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice.AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice.AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice.AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice.AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice.domain`: Domain
- `Invoice.sparse`: Sparse Update (boolean)
- `Invoice.Id`: ID
- `Invoice.SyncToken`: Sync Token
- `Invoice.MetaData`: Metadata
- `Invoice.MetaData.CreateTime`: Create Time (datetime)
- `Invoice.MetaData.LastModifiedByRef`: Last Modified By
- `Invoice.MetaData.LastModifiedByRef.value`: ID
- `Invoice.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice.CustomField`: Custom Fields
- `Invoice.DocNumber`: Document Number
- `Invoice.TxnDate`: Transaction Date (date)
- `Invoice.CurrencyRef`: Currency
- `Invoice.CurrencyRef.value`: ID
- `Invoice.CurrencyRef.name`: Name
- `Invoice.TxnTaxDetail`: Transaction Tax Detail
- `Invoice.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice.CustomerRef`: Customer
- `Invoice.CustomerRef.value`: ID
- `Invoice.CustomerRef.name`: Name
- `Invoice.ShipFromAddr`: Ship-From Address
- `Invoice.ShipFromAddr.Id`: ID
- `Invoice.ShipFromAddr.Line1`: Address Line 1
- `Invoice.ShipFromAddr.Line2`: Address Line 2
- `Invoice.DueDate`: Due Date (date)
- `Invoice.TotalAmt`: Total Amount (currency)
- `Invoice.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice.PrintStatus`: Print Status
- `Invoice.EmailStatus`: Email Status
- `Invoice.BillEmail`: Billing Email
- `Invoice.BillEmail.Address`: Email Address (email)
- `Invoice.Balance`: Balance (currency)
- `Invoice.InvoiceLink`: Invoice Link (url)
- `Invoice.PrivateNote`: Private Note
- `Invoice.LinkedTxn`: Linked Transactions
- `Invoice.LinkedTxn[].TxnId`: Transaction ID
- `Invoice.LinkedTxn[].TxnType`: Transaction Type
- `Invoice.Line`: Line Items
- `Invoice.Line[].Id`: ID
- `Invoice.Line[].LineNum`: Line Number (number)
- `Invoice.Line[].Description`: Description
- `Invoice.Line[].Amount`: Amount (currency)
- `Invoice.Line[].DetailType`: Detail Type
- `Invoice.Line[].CustomExtensions`: Custom Extensions
- `Invoice.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice.Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Invoice.DeliveryInfo`: Delivery Info
- `Invoice.DeliveryInfo.DeliveryType`: Delivery Type
- `Invoice.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_send_payment`

**Send Payment.** Emails one payment receipt as a PDF to Send To. Each call sends another email. Get the id from List Payments. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |
| `sendTo` | string | yes |  | Send To. Email address to send the payment receipt to. |

Output fields:

- `Payment`: Payment
- `Payment.CustomerRef`: Customer
- `Payment.CustomerRef.value`: ID
- `Payment.CustomerRef.name`: Name
- `Payment.DepositToAccountRef`: Deposit To Account
- `Payment.DepositToAccountRef.value`: ID
- `Payment.PaymentRefNum`: Payment Reference Number
- `Payment.TotalAmt`: Total Amount (currency)
- `Payment.UnappliedAmt`: Unapplied Amount (currency)
- `Payment.ProcessPayment`: Process Payment (boolean)
- `Payment.domain`: Domain
- `Payment.sparse`: Sparse Update (boolean)
- `Payment.Id`: ID
- `Payment.SyncToken`: Sync Token
- `Payment.MetaData`: Metadata
- `Payment.MetaData.CreateTime`: Create Time (datetime)
- `Payment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment.TxnDate`: Transaction Date (date)
- `Payment.CurrencyRef`: Currency
- `Payment.CurrencyRef.value`: ID
- `Payment.CurrencyRef.name`: Name
- `Payment.PrivateNote`: Private Note
- `Payment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_send_refund_receipt`

**Send Refund Receipt.** Emails one refund receipt as a PDF, to Send To or, when empty, to the billing email on the refund receipt. Each call sends another email. Get the id from List Refund Receipts. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refundReceiptId` | string | yes |  | Refund Receipt ID. QuickBooks refund receipt id. Use List Refund Receipts to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt.domain`: Domain
- `RefundReceipt.sparse`: Sparse Update (boolean)
- `RefundReceipt.Id`: ID
- `RefundReceipt.SyncToken`: Sync Token
- `RefundReceipt.MetaData`: Metadata
- `RefundReceipt.MetaData.CreateTime`: Create Time (datetime)
- `RefundReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RefundReceipt.CustomField`: Custom Fields
- `RefundReceipt.DocNumber`: Document Number
- `RefundReceipt.TxnDate`: Transaction Date (date)
- `RefundReceipt.CurrencyRef`: Currency
- `RefundReceipt.CurrencyRef.value`: ID
- `RefundReceipt.CurrencyRef.name`: Name
- `RefundReceipt.Line`: Line Items
- `RefundReceipt.Line[].Id`: ID
- `RefundReceipt.Line[].LineNum`: Line Number (number)
- `RefundReceipt.Line[].Description`: Description
- `RefundReceipt.Line[].Amount`: Amount (currency)
- `RefundReceipt.Line[].DetailType`: Detail Type
- `RefundReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `RefundReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `RefundReceipt.Line[].CustomExtensions`: Custom Extensions
- `RefundReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `RefundReceipt.TxnTaxDetail`: Transaction Tax Detail
- `RefundReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `RefundReceipt.CustomerRef`: Customer
- `RefundReceipt.CustomerRef.value`: ID
- `RefundReceipt.CustomerRef.name`: Name
- `RefundReceipt.ShipFromAddr`: Ship-From Address
- `RefundReceipt.ShipFromAddr.Id`: ID
- `RefundReceipt.ShipFromAddr.Line1`: Address Line 1
- `RefundReceipt.ShipFromAddr.Line2`: Address Line 2
- `RefundReceipt.TotalAmt`: Total Amount (currency)
- `RefundReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `RefundReceipt.PrintStatus`: Print Status
- `RefundReceipt.BillEmail`: Billing Email
- `RefundReceipt.BillEmail.Address`: Email Address (email)
- `RefundReceipt.Balance`: Balance (currency)
- `RefundReceipt.PaymentRefNum`: Payment Reference Number
- `RefundReceipt.DepositToAccountRef`: Deposit To Account
- `RefundReceipt.DepositToAccountRef.value`: ID
- `RefundReceipt.DepositToAccountRef.name`: Name
- `RefundReceipt.PrivateNote`: Private Note
- `RefundReceipt.DeliveryInfo`: Delivery Info
- `RefundReceipt.DeliveryInfo.DeliveryType`: Delivery Type
- `RefundReceipt.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_send_sales_receipt`

**Send Sales Receipt.** Emails one sales receipt as a PDF, to Send To or, when empty, to the billing email on the sales receipt. Each call sends another email. Get the id from List Sales Receipts. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |
| `sendTo` | string | no |  | Send To. Email address to send to. Leave empty to use the email address already on the transaction. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.sparse`: Sparse Update (boolean)
- `SalesReceipt.Id`: ID
- `SalesReceipt.SyncToken`: Sync Token
- `SalesReceipt.MetaData`: Metadata
- `SalesReceipt.MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt.CustomField`: Custom Fields
- `SalesReceipt.DocNumber`: Document Number
- `SalesReceipt.TxnDate`: Transaction Date (date)
- `SalesReceipt.CurrencyRef`: Currency
- `SalesReceipt.CurrencyRef.value`: ID
- `SalesReceipt.CurrencyRef.name`: Name
- `SalesReceipt.TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt.CustomerRef`: Customer
- `SalesReceipt.CustomerRef.value`: ID
- `SalesReceipt.CustomerRef.name`: Name
- `SalesReceipt.ShipFromAddr`: Ship-From Address
- `SalesReceipt.ShipFromAddr.Id`: ID
- `SalesReceipt.ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt.ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt.TotalAmt`: Total Amount (currency)
- `SalesReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt.PrintStatus`: Print Status
- `SalesReceipt.EmailStatus`: Email Status
- `SalesReceipt.BillEmail`: Billing Email
- `SalesReceipt.BillEmail.Address`: Email Address (email)
- `SalesReceipt.Balance`: Balance (currency)
- `SalesReceipt.DepositToAccountRef`: Deposit To Account
- `SalesReceipt.DepositToAccountRef.value`: ID
- `SalesReceipt.DepositToAccountRef.name`: Name
- `SalesReceipt.PrivateNote`: Private Note
- `SalesReceipt.Line`: Line Items
- `SalesReceipt.Line[].Id`: ID
- `SalesReceipt.Line[].LineNum`: Line Number (number)
- `SalesReceipt.Line[].Description`: Description
- `SalesReceipt.Line[].Amount`: Amount (currency)
- `SalesReceipt.Line[].DetailType`: Detail Type
- `SalesReceipt.Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `SalesReceipt.DeliveryInfo`: Delivery Info
- `SalesReceipt.DeliveryInfo.DeliveryType`: Delivery Type
- `SalesReceipt.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_credit_memo`

**Update Credit Memo.** Changes only the fields you set on one credit memo (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Credit Memo) with your changes. Get the id from List Credit Memos. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `creditMemoId` | string | yes |  | Credit Memo ID. QuickBooks credit memo id. Use List Credit Memos to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Document Number. New reference number. |
| `billEmail` | string | no |  | Billing Email. New billing email address. |
| `customerMemo` | string | no |  | Customer Memo. New message to the customer. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `CreditMemo`: Credit Memo
- `CreditMemo.RemainingCredit`: Remaining Credit (currency)
- `CreditMemo.domain`: Domain
- `CreditMemo.sparse`: Sparse Update (boolean)
- `CreditMemo.Id`: ID
- `CreditMemo.SyncToken`: Sync Token
- `CreditMemo.MetaData`: Metadata
- `CreditMemo.MetaData.CreateTime`: Create Time (datetime)
- `CreditMemo.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `CreditMemo.CustomField`: Custom Fields
- `CreditMemo.DocNumber`: Document Number
- `CreditMemo.TxnDate`: Transaction Date (date)
- `CreditMemo.CurrencyRef`: Currency
- `CreditMemo.CurrencyRef.value`: ID
- `CreditMemo.CurrencyRef.name`: Name
- `CreditMemo.Line`: Line Items
- `CreditMemo.Line[].Id`: ID
- `CreditMemo.Line[].LineNum`: Line Number (number)
- `CreditMemo.Line[].Description`: Description
- `CreditMemo.Line[].Amount`: Amount (currency)
- `CreditMemo.Line[].DetailType`: Detail Type
- `CreditMemo.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef`: Item
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `CreditMemo.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `CreditMemo.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `CreditMemo.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `CreditMemo.Line[].CustomExtensions`: Custom Extensions
- `CreditMemo.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `CreditMemo.TxnTaxDetail`: Transaction Tax Detail
- `CreditMemo.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `CreditMemo.CustomerRef`: Customer
- `CreditMemo.CustomerRef.value`: ID
- `CreditMemo.CustomerRef.name`: Name
- `CreditMemo.ShipFromAddr`: Ship-From Address
- `CreditMemo.ShipFromAddr.Id`: ID
- `CreditMemo.ShipFromAddr.Line1`: Address Line 1
- `CreditMemo.ShipFromAddr.Line2`: Address Line 2
- `CreditMemo.TotalAmt`: Total Amount (currency)
- `CreditMemo.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `CreditMemo.PrintStatus`: Print Status
- `CreditMemo.EmailStatus`: Email Status
- `CreditMemo.BillEmail`: Billing Email
- `CreditMemo.BillEmail.Address`: Email Address (email)
- `CreditMemo.Balance`: Balance (currency)
- `CreditMemo.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_estimate`

**Update Estimate.** Changes only the fields you set on one estimate (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Estimate) with your changes. Set TxnStatus (Pending, Accepted, Closed, Rejected) through Additional Fields. Get the id from List Estimates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `estimateId` | string | yes |  | Estimate ID. QuickBooks estimate id. Use List Estimates to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `expirationDate` | string | no |  | Expiration Date. New expiration date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Document Number. New reference number. |
| `billEmail` | string | no |  | Billing Email. New billing email address. |
| `customerMemo` | string | no |  | Customer Memo. New message to the customer. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Estimate`: Estimate
- `Estimate.ExpirationDate`: Expiration Date (date)
- `Estimate.domain`: Domain
- `Estimate.sparse`: Sparse Update (boolean)
- `Estimate.Id`: ID
- `Estimate.SyncToken`: Sync Token
- `Estimate.MetaData`: Metadata
- `Estimate.MetaData.CreateTime`: Create Time (datetime)
- `Estimate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Estimate.CustomField`: Custom Fields
- `Estimate.DocNumber`: Document Number
- `Estimate.TxnDate`: Transaction Date (date)
- `Estimate.CurrencyRef`: Currency
- `Estimate.CurrencyRef.value`: ID
- `Estimate.CurrencyRef.name`: Name
- `Estimate.TxnStatus`: Transaction Status
- `Estimate.Line`: Line Items
- `Estimate.Line[].Id`: ID
- `Estimate.Line[].LineNum`: Line Number (number)
- `Estimate.Line[].Description`: Description
- `Estimate.Line[].Amount`: Amount (currency)
- `Estimate.Line[].DetailType`: Detail Type
- `Estimate.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Estimate.Line[].SalesItemLineDetail.ItemRef`: Item
- `Estimate.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `Estimate.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Estimate.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Estimate.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Estimate.Line[].CustomExtensions`: Custom Extensions
- `Estimate.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Estimate.TxnTaxDetail`: Transaction Tax Detail
- `Estimate.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Estimate.CustomerRef`: Customer
- `Estimate.CustomerRef.value`: ID
- `Estimate.CustomerRef.name`: Name
- `Estimate.ShipFromAddr`: Ship-From Address
- `Estimate.ShipFromAddr.Id`: ID
- `Estimate.ShipFromAddr.Line1`: Address Line 1
- `Estimate.ShipFromAddr.Line2`: Address Line 2
- `Estimate.TotalAmt`: Total Amount (currency)
- `Estimate.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Estimate.PrintStatus`: Print Status
- `Estimate.EmailStatus`: Email Status
- `Estimate.BillEmail`: Billing Email
- `Estimate.BillEmail.Address`: Email Address (email)
- `Estimate.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_invoice`

**Update Invoice.** Changes only the fields you set on one invoice (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Invoice) with your changes. Get the id from List Invoices. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `dueDate` | string | no |  | Due Date. New due date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Document Number. New reference number. |
| `billEmail` | string | no |  | Billing Email. New billing email address. |
| `customerMemo` | string | no |  | Customer Memo. New message to the customer. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Invoice`: Invoice
- `Invoice.AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice.AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice.AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice.AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice.AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice.AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice.domain`: Domain
- `Invoice.sparse`: Sparse Update (boolean)
- `Invoice.Id`: ID
- `Invoice.SyncToken`: Sync Token
- `Invoice.MetaData`: Metadata
- `Invoice.MetaData.CreateTime`: Create Time (datetime)
- `Invoice.MetaData.LastModifiedByRef`: Last Modified By
- `Invoice.MetaData.LastModifiedByRef.value`: ID
- `Invoice.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice.CustomField`: Custom Fields
- `Invoice.DocNumber`: Document Number
- `Invoice.TxnDate`: Transaction Date (date)
- `Invoice.CurrencyRef`: Currency
- `Invoice.CurrencyRef.value`: ID
- `Invoice.CurrencyRef.name`: Name
- `Invoice.TxnTaxDetail`: Transaction Tax Detail
- `Invoice.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice.CustomerRef`: Customer
- `Invoice.CustomerRef.value`: ID
- `Invoice.CustomerRef.name`: Name
- `Invoice.ShipFromAddr`: Ship-From Address
- `Invoice.ShipFromAddr.Id`: ID
- `Invoice.ShipFromAddr.Line1`: Address Line 1
- `Invoice.ShipFromAddr.Line2`: Address Line 2
- `Invoice.DueDate`: Due Date (date)
- `Invoice.TotalAmt`: Total Amount (currency)
- `Invoice.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice.PrintStatus`: Print Status
- `Invoice.EmailStatus`: Email Status
- `Invoice.BillEmail`: Billing Email
- `Invoice.BillEmail.Address`: Email Address (email)
- `Invoice.Balance`: Balance (currency)
- `Invoice.InvoiceLink`: Invoice Link (url)
- `Invoice.PrivateNote`: Private Note
- `Invoice.LinkedTxn`: Linked Transactions
- `Invoice.LinkedTxn[].TxnId`: Transaction ID
- `Invoice.LinkedTxn[].TxnType`: Transaction Type
- `Invoice.Line`: Line Items
- `Invoice.Line[].Id`: ID
- `Invoice.Line[].LineNum`: Line Number (number)
- `Invoice.Line[].Description`: Description
- `Invoice.Line[].Amount`: Amount (currency)
- `Invoice.Line[].DetailType`: Detail Type
- `Invoice.Line[].CustomExtensions`: Custom Extensions
- `Invoice.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice.Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_payment`

**Update Payment.** Changes only the fields you set on one payment (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Payment) with your changes. Get the id from List Payments. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `totalAmount` | number | no |  | Total Amount. New total amount received. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every applied line, e.g. [{"Amount": 100, "LinkedTxn": [{"TxnId": "130", "TxnType": "Invoice"}]}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `paymentRefNum` | string | no |  | Payment Reference Number. New check number or reference. |
| `paymentMethodId` | string | no |  | Payment Method ID. New payment method id. Use List Payment Methods to find it. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. New account id. Use List Accounts to find it. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `Payment`: Payment
- `Payment.CustomerRef`: Customer
- `Payment.CustomerRef.value`: ID
- `Payment.CustomerRef.name`: Name
- `Payment.DepositToAccountRef`: Deposit To Account
- `Payment.DepositToAccountRef.value`: ID
- `Payment.PaymentRefNum`: Payment Reference Number
- `Payment.TotalAmt`: Total Amount (currency)
- `Payment.UnappliedAmt`: Unapplied Amount (currency)
- `Payment.ProcessPayment`: Process Payment (boolean)
- `Payment.domain`: Domain
- `Payment.sparse`: Sparse Update (boolean)
- `Payment.Id`: ID
- `Payment.SyncToken`: Sync Token
- `Payment.MetaData`: Metadata
- `Payment.MetaData.CreateTime`: Create Time (datetime)
- `Payment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment.TxnDate`: Transaction Date (date)
- `Payment.CurrencyRef`: Currency
- `Payment.CurrencyRef.value`: ID
- `Payment.CurrencyRef.name`: Name
- `Payment.PrivateNote`: Private Note
- `Payment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_refund_receipt`

**Update Refund Receipt.** Changes only the fields you set on one refund receipt (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Refund Receipt) with your changes. Get the id from List Refund Receipts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `refundReceiptId` | string | yes |  | Refund Receipt ID. QuickBooks refund receipt id. Use List Refund Receipts to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. New account id. Use List Accounts to find it. |
| `paymentMethodId` | string | no |  | Payment Method ID. New payment method id. Use List Payment Methods to find it. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `docNumber` | string | no |  | Document Number. New reference number. |
| `billEmail` | string | no |  | Billing Email. New billing email address. |
| `customerMemo` | string | no |  | Customer Memo. New message to the customer. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `RefundReceipt`: Refund Receipt
- `RefundReceipt.domain`: Domain
- `RefundReceipt.sparse`: Sparse Update (boolean)
- `RefundReceipt.Id`: ID
- `RefundReceipt.SyncToken`: Sync Token
- `RefundReceipt.MetaData`: Metadata
- `RefundReceipt.MetaData.CreateTime`: Create Time (datetime)
- `RefundReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `RefundReceipt.CustomField`: Custom Fields
- `RefundReceipt.DocNumber`: Document Number
- `RefundReceipt.TxnDate`: Transaction Date (date)
- `RefundReceipt.CurrencyRef`: Currency
- `RefundReceipt.CurrencyRef.value`: ID
- `RefundReceipt.CurrencyRef.name`: Name
- `RefundReceipt.Line`: Line Items
- `RefundReceipt.Line[].Id`: ID
- `RefundReceipt.Line[].LineNum`: Line Number (number)
- `RefundReceipt.Line[].Description`: Description
- `RefundReceipt.Line[].Amount`: Amount (currency)
- `RefundReceipt.Line[].DetailType`: Detail Type
- `RefundReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `RefundReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `RefundReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `RefundReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `RefundReceipt.Line[].CustomExtensions`: Custom Extensions
- `RefundReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `RefundReceipt.TxnTaxDetail`: Transaction Tax Detail
- `RefundReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `RefundReceipt.CustomerRef`: Customer
- `RefundReceipt.CustomerRef.value`: ID
- `RefundReceipt.CustomerRef.name`: Name
- `RefundReceipt.ShipFromAddr`: Ship-From Address
- `RefundReceipt.ShipFromAddr.Id`: ID
- `RefundReceipt.ShipFromAddr.Line1`: Address Line 1
- `RefundReceipt.ShipFromAddr.Line2`: Address Line 2
- `RefundReceipt.TotalAmt`: Total Amount (currency)
- `RefundReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `RefundReceipt.PrintStatus`: Print Status
- `RefundReceipt.BillEmail`: Billing Email
- `RefundReceipt.BillEmail.Address`: Email Address (email)
- `RefundReceipt.Balance`: Balance (currency)
- `RefundReceipt.PaymentRefNum`: Payment Reference Number
- `RefundReceipt.DepositToAccountRef`: Deposit To Account
- `RefundReceipt.DepositToAccountRef.value`: ID
- `RefundReceipt.DepositToAccountRef.name`: Name
- `RefundReceipt.PrivateNote`: Private Note
- `time`: Response Time (datetime)

### `quickbooks_sandbox_update_sales_receipt`

**Update Sales Receipt.** Changes only the fields you set on one sales receipt (a sparse update); the latest SyncToken is read first. Setting Lines replaces all existing lines, so pass the full list (from Get Sales Receipt) with your changes. Get the id from List Sales Receipts. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |
| `customerId` | string | no |  | Customer ID. New customer id. Use List Customers to find it. |
| `lines` | JSON | no |  | Lines. JSON array that replaces every line, in QuickBooks line format, e.g. [{"DetailType": "SalesItemLineDetail", "Amount": 50, "SalesItemLineDetail": {"ItemRef": {"value": "1"}, "Qty": 1, "UnitPrice": 50}}]. |
| `txnDate` | string | no |  | Transaction Date. New date, YYYY-MM-DD. |
| `paymentMethodId` | string | no |  | Payment Method ID. New payment method id. Use List Payment Methods to find it. |
| `depositToAccountId` | string | no |  | Deposit To Account ID. New account id. Use List Accounts to find it. |
| `docNumber` | string | no |  | Document Number. New reference number. |
| `billEmail` | string | no |  | Billing Email. New billing email address. |
| `customerMemo` | string | no |  | Customer Memo. New message to the customer. |
| `privateNote` | string | no |  | Private Note. New internal note. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.sparse`: Sparse Update (boolean)
- `SalesReceipt.Id`: ID
- `SalesReceipt.SyncToken`: Sync Token
- `SalesReceipt.MetaData`: Metadata
- `SalesReceipt.MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt.CustomField`: Custom Fields
- `SalesReceipt.DocNumber`: Document Number
- `SalesReceipt.TxnDate`: Transaction Date (date)
- `SalesReceipt.CurrencyRef`: Currency
- `SalesReceipt.CurrencyRef.value`: ID
- `SalesReceipt.CurrencyRef.name`: Name
- `SalesReceipt.TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt.CustomerRef`: Customer
- `SalesReceipt.CustomerRef.value`: ID
- `SalesReceipt.CustomerRef.name`: Name
- `SalesReceipt.ShipFromAddr`: Ship-From Address
- `SalesReceipt.ShipFromAddr.Id`: ID
- `SalesReceipt.ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt.ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt.TotalAmt`: Total Amount (currency)
- `SalesReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt.PrintStatus`: Print Status
- `SalesReceipt.EmailStatus`: Email Status
- `SalesReceipt.BillEmail`: Billing Email
- `SalesReceipt.BillEmail.Address`: Email Address (email)
- `SalesReceipt.Balance`: Balance (currency)
- `SalesReceipt.DepositToAccountRef`: Deposit To Account
- `SalesReceipt.DepositToAccountRef.value`: ID
- `SalesReceipt.DepositToAccountRef.name`: Name
- `SalesReceipt.PrivateNote`: Private Note
- `SalesReceipt.Line`: Line Items
- `SalesReceipt.Line[].Id`: ID
- `SalesReceipt.Line[].LineNum`: Line Number (number)
- `SalesReceipt.Line[].Description`: Description
- `SalesReceipt.Line[].Amount`: Amount (currency)
- `SalesReceipt.Line[].DetailType`: Detail Type
- `SalesReceipt.Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.UnitPrice`: Unit Price (currency)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_void_invoice`

**Void Invoice.** Voids one invoice: its amounts become zero and it stays on record marked Voided, unlike Delete Invoice which removes it. Cannot be undone. Get the id from List Invoices. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoiceId` | string | yes |  | Invoice ID. QuickBooks invoice id. Use List Invoices to find it. |

Output fields:

- `Invoice`: Invoice
- `Invoice.AllowIPNPayment`: Allow IPN Payment (boolean)
- `Invoice.AllowOnlinePayment`: Allow Online Payment (boolean)
- `Invoice.AllowOnlineCreditCardPayment`: Allow Online Credit Card Payment (boolean)
- `Invoice.AllowOnlineACHPayment`: Allow Online ACH Payment (boolean)
- `Invoice.AllowOnlinePayPalPayment`: Allow Online PayPal Payment (boolean)
- `Invoice.AllowOnlineAffirmPayment`: Allow Online Affirm Payment (boolean)
- `Invoice.domain`: Domain
- `Invoice.sparse`: Sparse Update (boolean)
- `Invoice.Id`: ID
- `Invoice.SyncToken`: Sync Token
- `Invoice.MetaData`: Metadata
- `Invoice.MetaData.CreateTime`: Create Time (datetime)
- `Invoice.MetaData.LastModifiedByRef`: Last Modified By
- `Invoice.MetaData.LastModifiedByRef.value`: ID
- `Invoice.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Invoice.CustomField`: Custom Fields
- `Invoice.DocNumber`: Document Number
- `Invoice.TxnDate`: Transaction Date (date)
- `Invoice.CurrencyRef`: Currency
- `Invoice.CurrencyRef.value`: ID
- `Invoice.CurrencyRef.name`: Name
- `Invoice.TxnTaxDetail`: Transaction Tax Detail
- `Invoice.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `Invoice.CustomerRef`: Customer
- `Invoice.CustomerRef.value`: ID
- `Invoice.CustomerRef.name`: Name
- `Invoice.ShipFromAddr`: Ship-From Address
- `Invoice.ShipFromAddr.Id`: ID
- `Invoice.ShipFromAddr.Line1`: Address Line 1
- `Invoice.ShipFromAddr.Line2`: Address Line 2
- `Invoice.DueDate`: Due Date (date)
- `Invoice.TotalAmt`: Total Amount (currency)
- `Invoice.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `Invoice.PrintStatus`: Print Status
- `Invoice.EmailStatus`: Email Status
- `Invoice.BillEmail`: Billing Email
- `Invoice.BillEmail.Address`: Email Address (email)
- `Invoice.Balance`: Balance (currency)
- `Invoice.InvoiceLink`: Invoice Link (url)
- `Invoice.PrivateNote`: Private Note
- `Invoice.LinkedTxn`: Linked Transactions
- `Invoice.Line`: Line Items
- `Invoice.Line[].Id`: ID
- `Invoice.Line[].LineNum`: Line Number (number)
- `Invoice.Line[].Description`: Description
- `Invoice.Line[].Amount`: Amount (currency)
- `Invoice.Line[].DetailType`: Detail Type
- `Invoice.Line[].CustomExtensions`: Custom Extensions
- `Invoice.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `Invoice.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `Invoice.Line[].SalesItemLineDetail.ItemRef`: Item
- `Invoice.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `Invoice.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `Invoice.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `Invoice.DeliveryInfo`: Delivery Info
- `Invoice.DeliveryInfo.DeliveryType`: Delivery Type
- `Invoice.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_void_payment`

**Void Payment.** Voids one payment: its amount becomes zero, it is unapplied from its invoices and stays on record marked Voided, unlike Delete Payment which removes it. Cannot be undone. Get the id from List Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `paymentId` | string | yes |  | Payment ID. QuickBooks payment id. Use List Payments to find it. |

Output fields:

- `Payment`: Payment
- `Payment.CustomerRef`: Customer
- `Payment.CustomerRef.value`: ID
- `Payment.CustomerRef.name`: Name
- `Payment.DepositToAccountRef`: Deposit To Account
- `Payment.DepositToAccountRef.value`: ID
- `Payment.PaymentRefNum`: Payment Reference Number
- `Payment.TotalAmt`: Total Amount (currency)
- `Payment.UnappliedAmt`: Unapplied Amount (currency)
- `Payment.ProcessPayment`: Process Payment (boolean)
- `Payment.domain`: Domain
- `Payment.sparse`: Sparse Update (boolean)
- `Payment.Id`: ID
- `Payment.SyncToken`: Sync Token
- `Payment.MetaData`: Metadata
- `Payment.MetaData.CreateTime`: Create Time (datetime)
- `Payment.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `Payment.TxnDate`: Transaction Date (date)
- `Payment.CurrencyRef`: Currency
- `Payment.CurrencyRef.value`: ID
- `Payment.CurrencyRef.name`: Name
- `Payment.PrivateNote`: Private Note
- `Payment.Line`: Line Items
- `time`: Response Time (datetime)

### `quickbooks_sandbox_void_sales_receipt`

**Void Sales Receipt.** Voids one sales receipt: its amounts become zero and it stays on record marked Voided, unlike Delete Sales Receipt which removes it. Cannot be undone. Get the id from List Sales Receipts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `salesReceiptId` | string | yes |  | Sales Receipt ID. QuickBooks sales receipt id. Use List Sales Receipts to find it. |

Output fields:

- `SalesReceipt`: Sales Receipt
- `SalesReceipt.domain`: Domain
- `SalesReceipt.sparse`: Sparse Update (boolean)
- `SalesReceipt.Id`: ID
- `SalesReceipt.SyncToken`: Sync Token
- `SalesReceipt.MetaData`: Metadata
- `SalesReceipt.MetaData.CreateTime`: Create Time (datetime)
- `SalesReceipt.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `SalesReceipt.CustomField`: Custom Fields
- `SalesReceipt.DocNumber`: Document Number
- `SalesReceipt.TxnDate`: Transaction Date (date)
- `SalesReceipt.CurrencyRef`: Currency
- `SalesReceipt.CurrencyRef.value`: ID
- `SalesReceipt.CurrencyRef.name`: Name
- `SalesReceipt.TxnTaxDetail`: Transaction Tax Detail
- `SalesReceipt.TxnTaxDetail.TotalTax`: Total Tax (currency)
- `SalesReceipt.CustomerRef`: Customer
- `SalesReceipt.CustomerRef.value`: ID
- `SalesReceipt.CustomerRef.name`: Name
- `SalesReceipt.ShipFromAddr`: Ship-From Address
- `SalesReceipt.ShipFromAddr.Id`: ID
- `SalesReceipt.ShipFromAddr.Line1`: Address Line 1
- `SalesReceipt.ShipFromAddr.Line2`: Address Line 2
- `SalesReceipt.TotalAmt`: Total Amount (currency)
- `SalesReceipt.ApplyTaxAfterDiscount`: Apply Tax After Discount (boolean)
- `SalesReceipt.PrintStatus`: Print Status
- `SalesReceipt.EmailStatus`: Email Status
- `SalesReceipt.BillEmail`: Billing Email
- `SalesReceipt.BillEmail.Address`: Email Address (email)
- `SalesReceipt.Balance`: Balance (currency)
- `SalesReceipt.DepositToAccountRef`: Deposit To Account
- `SalesReceipt.DepositToAccountRef.value`: ID
- `SalesReceipt.DepositToAccountRef.name`: Name
- `SalesReceipt.PrivateNote`: Private Note
- `SalesReceipt.Line`: Line Items
- `SalesReceipt.Line[].Id`: ID
- `SalesReceipt.Line[].LineNum`: Line Number (number)
- `SalesReceipt.Line[].Description`: Description
- `SalesReceipt.Line[].Amount`: Amount (currency)
- `SalesReceipt.Line[].DetailType`: Detail Type
- `SalesReceipt.Line[].CustomExtensions`: Custom Extensions
- `SalesReceipt.Line[].SubTotalLineDetail`: Sub Total Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail`: Sales Item Line Detail
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef`: Item
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.Qty`: Quantity (number)
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef`: Item Account
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.value`: ID
- `SalesReceipt.Line[].SalesItemLineDetail.ItemAccountRef.name`: Name
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef`: Tax Code
- `SalesReceipt.Line[].SalesItemLineDetail.TaxCodeRef.value`: ID
- `SalesReceipt.DeliveryInfo`: Delivery Info
- `SalesReceipt.DeliveryInfo.DeliveryType`: Delivery Type
- `SalesReceipt.DeliveryInfo.DeliveryTime`: Delivery Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_tax_agency`

**Create Tax Agency.** Creates a tax agency, the authority sales tax is paid to, for use as the TaxAgencyId in Create Tax Code. US companies with automated sales tax only show system-created agencies, so check List Tax Agencies first. Not idempotent: each call creates a new agency. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Name. Name of the tax agency, unique among tax agencies. |
| `additionalFields` | JSON | no |  | Additional Fields. Optional JSON object with any other fields of the QuickBooks object, in QuickBooks' own field names, e.g. {"ClassRef": {"value": "5"}, "SalesTermRef": {"value": "3"}}. The dedicated inputs override the same fields here. |

Output fields:

- `TaxAgency`: Tax Agency
- `TaxAgency.TaxTrackedOnPurchases`: Tax Tracked On Purchases (boolean)
- `TaxAgency.TaxTrackedOnSales`: Tax Tracked On Sales (boolean)
- `TaxAgency.TaxAgencyConfig`: Tax Agency Config
- `TaxAgency.domain`: Domain
- `TaxAgency.sparse`: Sparse Update (boolean)
- `TaxAgency.Id`: ID
- `TaxAgency.SyncToken`: Sync Token
- `TaxAgency.MetaData`: Metadata
- `TaxAgency.MetaData.CreateTime`: Create Time (datetime)
- `TaxAgency.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TaxAgency.DisplayName`: Display Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_create_tax_code`

**Create Tax Code.** Creates a tax code and its tax rates in one call, through the tax service. Only for companies without automated sales tax. Each rate names an existing tax rate (from List Tax Rates) or a new one with a TaxAgencyId from List Tax Agencies or Create Tax Agency. Not idempotent: each call creates a new tax code. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taxCode` | string | yes |  | Tax Code Name. Name of the new tax code, unique among tax codes. |
| `taxRateDetails` | JSON | yes |  | Tax Rate Details. JSON array of the rates in this code, e.g. [{"TaxRateName": "City Tax", "RateValue": "2.5", "TaxAgencyId": "1", "TaxApplicableOn": "Sales"}] for a new rate, or [{"TaxRateId": "3"}] for an existing one. TaxApplicableOn is Sales or Purchase. |

Output fields:

- `TaxCode`: Tax Code
- `TaxCodeId`: Tax Code ID
- `TaxRateDetails`: Tax Rate Details
- `TaxRateDetails[].TaxRateName`: Tax Rate Name
- `TaxRateDetails[].TaxRateId`: Tax Rate ID
- `TaxRateDetails[].RateValue`: Rate Value (number)
- `TaxRateDetails[].TaxAgencyId`: Tax Agency ID
- `TaxRateDetails[].TaxApplicableOn`: Tax Applicable On

### `quickbooks_sandbox_get_tax_agency`

**Get Tax Agency.** Reads one tax agency (the authority sales tax is paid to) with its SyncToken. Get the id from List Tax Agencies or Create Tax Agency. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taxAgencyId` | string | yes |  | Tax Agency ID. QuickBooks tax agency id. Use List Tax Agencies to find it. |

Output fields:

- `TaxAgency`: Tax Agency
- `TaxAgency.TaxTrackedOnPurchases`: Tax Tracked On Purchases (boolean)
- `TaxAgency.TaxTrackedOnSales`: Tax Tracked On Sales (boolean)
- `TaxAgency.TaxAgencyConfig`: Tax Agency Config
- `TaxAgency.domain`: Domain
- `TaxAgency.sparse`: Sparse Update (boolean)
- `TaxAgency.Id`: ID
- `TaxAgency.SyncToken`: Sync Token
- `TaxAgency.MetaData`: Metadata
- `TaxAgency.MetaData.CreateTime`: Create Time (datetime)
- `TaxAgency.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TaxAgency.DisplayName`: Display Name
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_tax_code`

**Get Tax Code.** Reads one tax code with its sales and purchase tax rate lists. Get the id from List Tax Codes or Create Tax Code (TaxCodeId). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taxCodeId` | string | yes |  | Tax Code ID. QuickBooks tax code id. Use List Tax Codes to find it. |

Output fields:

- `TaxCode`: Tax Code
- `TaxCode.Name`: Name
- `TaxCode.Description`: Description
- `TaxCode.Active`: Active (boolean)
- `TaxCode.Hidden`: Hidden (boolean)
- `TaxCode.Taxable`: Taxable (boolean)
- `TaxCode.TaxGroup`: Tax Group (boolean)
- `TaxCode.SalesTaxRateList`: Sales Tax Rate List
- `TaxCode.SalesTaxRateList.TaxRateDetail`: Tax Rate Detail
- `TaxCode.SalesTaxRateList.TaxRateDetail[].TaxRateRef`: Tax Rate
- `TaxCode.SalesTaxRateList.TaxRateDetail[].TaxRateRef.value`: ID
- `TaxCode.SalesTaxRateList.TaxRateDetail[].TaxRateRef.name`: Name
- `TaxCode.SalesTaxRateList.TaxRateDetail[].TaxTypeApplicable`: Tax Type Applicable
- `TaxCode.SalesTaxRateList.TaxRateDetail[].TaxOrder`: Tax Order (number)
- `TaxCode.PurchaseTaxRateList`: Purchase Tax Rate List
- `TaxCode.PurchaseTaxRateList.TaxRateDetail`: Tax Rate Detail
- `TaxCode.TaxCodeConfigType`: Tax Code Config Type
- `TaxCode.domain`: Domain
- `TaxCode.sparse`: Sparse Update (boolean)
- `TaxCode.Id`: ID
- `TaxCode.SyncToken`: Sync Token
- `TaxCode.MetaData`: Metadata
- `TaxCode.MetaData.CreateTime`: Create Time (datetime)
- `TaxCode.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_get_tax_rate`

**Get Tax Rate.** Reads one tax rate with its percentage and tax agency. Get the id from List Tax Rates or Create Tax Code (TaxRateDetails[].TaxRateId). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taxRateId` | string | yes |  | Tax Rate ID. QuickBooks tax rate id. Use List Tax Rates to find it. |

Output fields:

- `TaxRate`: Tax Rate
- `TaxRate.Name`: Name
- `TaxRate.Description`: Description
- `TaxRate.Active`: Active (boolean)
- `TaxRate.RateValue`: Rate Value (number)
- `TaxRate.AgencyRef`: Agency
- `TaxRate.AgencyRef.value`: ID
- `TaxRate.TaxReturnLineRef`: Tax Return Line
- `TaxRate.TaxReturnLineRef.value`: ID
- `TaxRate.SpecialTaxType`: Special Tax Type
- `TaxRate.DisplayType`: Display Type
- `TaxRate.domain`: Domain
- `TaxRate.sparse`: Sparse Update (boolean)
- `TaxRate.Id`: ID
- `TaxRate.SyncToken`: Sync Token
- `TaxRate.MetaData`: Metadata
- `TaxRate.MetaData.CreateTime`: Create Time (datetime)
- `TaxRate.MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `time`: Response Time (datetime)

### `quickbooks_sandbox_list_tax_agencies`

**List Tax Agencies.** Lists tax agencies (the authorities sales tax is paid to), with an optional QuickBooks query filter (e.g. "DisplayName LIKE '%State%'") and sort. Use it to find the TaxAgencyId for Create Tax Code. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `TaxAgency`: Tax Agency
- `TaxAgency[].TaxTrackedOnPurchases`: Tax Tracked On Purchases (boolean)
- `TaxAgency[].TaxTrackedOnSales`: Tax Tracked On Sales (boolean)
- `TaxAgency[].TaxAgencyConfig`: Tax Agency Config
- `TaxAgency[].domain`: Domain
- `TaxAgency[].sparse`: Sparse Update (boolean)
- `TaxAgency[].Id`: ID
- `TaxAgency[].SyncToken`: Sync Token
- `TaxAgency[].MetaData`: Metadata
- `TaxAgency[].MetaData.CreateTime`: Create Time (datetime)
- `TaxAgency[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `TaxAgency[].DisplayName`: Display Name
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_tax_codes`

**List Tax Codes.** Lists tax codes, the codes set on transaction lines to apply sales tax, with an optional QuickBooks query filter (e.g. "Active = true") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `TaxCode`: Tax Code
- `TaxCode[].Name`: Name
- `TaxCode[].Description`: Description
- `TaxCode[].Active`: Active (boolean)
- `TaxCode[].Hidden`: Hidden (boolean)
- `TaxCode[].Taxable`: Taxable (boolean)
- `TaxCode[].TaxGroup`: Tax Group (boolean)
- `TaxCode[].SalesTaxRateList`: Sales Tax Rate List
- `TaxCode[].SalesTaxRateList.TaxRateDetail`: Tax Rate Detail
- `TaxCode[].SalesTaxRateList.TaxRateDetail[].TaxRateRef`: Tax Rate
- `TaxCode[].SalesTaxRateList.TaxRateDetail[].TaxRateRef.value`: ID
- `TaxCode[].SalesTaxRateList.TaxRateDetail[].TaxRateRef.name`: Name
- `TaxCode[].SalesTaxRateList.TaxRateDetail[].TaxTypeApplicable`: Tax Type Applicable
- `TaxCode[].SalesTaxRateList.TaxRateDetail[].TaxOrder`: Tax Order (number)
- `TaxCode[].PurchaseTaxRateList`: Purchase Tax Rate List
- `TaxCode[].PurchaseTaxRateList.TaxRateDetail`: Tax Rate Detail
- `TaxCode[].TaxCodeConfigType`: Tax Code Config Type
- `TaxCode[].domain`: Domain
- `TaxCode[].sparse`: Sparse Update (boolean)
- `TaxCode[].Id`: ID
- `TaxCode[].SyncToken`: Sync Token
- `TaxCode[].MetaData`: Metadata
- `TaxCode[].MetaData.CreateTime`: Create Time (datetime)
- `TaxCode[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

### `quickbooks_sandbox_list_tax_rates`

**List Tax Rates.** Lists tax rates (a percentage owed to one tax agency), with an optional QuickBooks query filter (e.g. "Active = true") and sort. Page with startPosition and the returned nextStartPosition (null on the last page). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `where` | string | no |  | Where. Optional QuickBooks query filter, without the WHERE keyword, e.g. "TxnDate >= '2025-01-01' AND Balance > '0'". Strings and dates go in single quotes. Supports =, <, >, <=, >=, IN and LIKE (with %), joined by AND only. |
| `orderBy` | string | no |  | Order By. Optional sort, without the ORDERBY keyword, e.g. "MetaData.LastUpdatedTime DESC". |
| `limit` | number | no |  | Limit. Maximum number of records to return (1-1000). Defaults to 100. |
| `startPosition` | number | no |  | Start Position. 1-based position of the first record to return, for paging. Use the previous response's nextStartPosition. Defaults to 1. |

Output fields:

- `TaxRate`: Tax Rate
- `TaxRate[].Name`: Name
- `TaxRate[].Description`: Description
- `TaxRate[].Active`: Active (boolean)
- `TaxRate[].RateValue`: Rate Value (number)
- `TaxRate[].AgencyRef`: Agency
- `TaxRate[].AgencyRef.value`: ID
- `TaxRate[].TaxReturnLineRef`: Tax Return Line
- `TaxRate[].TaxReturnLineRef.value`: ID
- `TaxRate[].SpecialTaxType`: Special Tax Type
- `TaxRate[].DisplayType`: Display Type
- `TaxRate[].domain`: Domain
- `TaxRate[].sparse`: Sparse Update (boolean)
- `TaxRate[].Id`: ID
- `TaxRate[].SyncToken`: Sync Token
- `TaxRate[].MetaData`: Metadata
- `TaxRate[].MetaData.CreateTime`: Create Time (datetime)
- `TaxRate[].MetaData.LastUpdatedTime`: Last Updated Time (datetime)
- `startPosition`: Start Position (number)
- `maxResults`: Max Results (number)
- `count`: Result Count (number)
- `nextStartPosition`: Next Start Position (number)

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
