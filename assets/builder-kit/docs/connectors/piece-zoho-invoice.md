# Zoho Invoice

Online invoicing software for businesses

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zoho-invoice'
```

Categories: ACCOUNTING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `region` | string | yes |  | Region. Select your account region. One of `"com"`, `"eu"`, `"in"`, `"com.au"`, `"jp"`. |

## Actions

### `zoho_invoice_activate_project`

**Activate Project.** Marks a project as active so time can be logged against it again. Use List Projects to find the ID. Repeating it leaves the project active. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_add_contact_address`

**Add Contact Address.** Adds an extra address to a contact, beside its billing and shipping addresses (change those with Update Contact). Use List Contacts to find the contact ID. Not idempotent: each call adds a new address. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `attention` | string | no |  | Attention. Name of the person the address is for. |
| `address` | string | no |  | Street. Street address, first line. |
| `street2` | string | no |  | Street 2. Street address, second line. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `zip` | string | no |  | ZIP Code. Postal code. |
| `country` | string | no |  | Country. Country name. |
| `phone` | string | no |  | Phone. Phone number. |
| `fax` | string | no |  | Fax. Fax number. |

Output fields:

- `message`: Message
- `address_info`: Address Info
- `address_info.address_id`: Address ID
- `address_info.address_type`: Address Type
- `address_info.attention`: Attention
- `address_info.address`: Address
- `address_info.street2`: Street2
- `address_info.city`: City
- `address_info.state_code`: State Code
- `address_info.city_code`: City Code
- `address_info.state`: State
- `address_info.zip`: Zip
- `address_info.country`: Country
- `address_info.county`: County
- `address_info.country_code`: Country Code
- `address_info.phone`: Phone
- `address_info.fax`: Fax
- `address_info.latitude`: Latitude
- `address_info.longitude`: Longitude
- `address_info.update_existing_transactions_address`: Update Existing Transactions Address

### `zoho_invoice_add_credit_note_comment`

**Add Credit Note Comment.** Adds an internal comment to a credit note's history. Use List Credit Notes to find the ID. Not idempotent: repeating the call adds the comment again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `description` | string | yes |  | Comment. Comment text. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.creditnote_id`: Credit Note ID

### `zoho_invoice_add_estimate_comment`

**Add Estimate Comment.** Adds a comment to an estimate, optionally visible to the customer. Use List Estimates to find the ID. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `description` | string | yes |  | Comment. Text of the comment. |
| `showCommentToClients` | string | no |  | Show to Customer. Yes to show the comment in the customer portal. Empty = the vendor default (hidden). One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.estimate_id`: Estimate ID
- `comment.date_description`: Date Description
- `comment.time`: Time

### `zoho_invoice_add_invoice_attachment`

**Add Invoice Attachment.** Uploads a file and attaches it to an invoice. Use Get Invoice Attachment to download it and Delete Invoice Attachment to remove it. Use List Invoices to find the ID. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `file` | file | yes |  | File. File to attach. Files are not supported; an action that needs one fails. |
| `canSendInMail` | string | no |  | Send With Email. Yes to include this file when the invoice is emailed. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `documents`: Documents
- `documents[].document_id`: Document ID
- `documents[].file_name`: File Name
- `documents[].file_type`: File Type
- `documents[].file_size`: File Size (number)

### `zoho_invoice_add_invoice_comment`

**Add Invoice Comment.** Adds a comment to an invoice, optionally visible to the customer and with an expected payment date. Use List Invoices to find the ID. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `description` | string | yes |  | Comment. Comment text. |
| `paymentExpectedDate` | string | no |  | Payment Expected Date. Date the customer is expected to pay (yyyy-mm-dd). |
| `showCommentToClients` | string | no |  | Show to Customer. Yes to show the comment to the customer in the portal. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.invoice_id`: Invoice ID
- `comment.date_description`: Date Description
- `comment.time`: Time

### `zoho_invoice_add_project_comment`

**Add Project Comment.** Adds a comment to a project. Use List Projects to find the project ID. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `comment` | string | yes |  | Comment. Text of the comment. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.project_id`: Project ID
- `comment.date_description`: Date Description
- `comment.time`: Time

### `zoho_invoice_apply_credit_note_to_invoices`

**Apply Credit Note to Invoices.** Applies part or all of a credit note's open balance to unpaid invoices of the same customer. Use List Credit Notes for the credit note ID and List Invoices for the invoice IDs. Not idempotent: repeating the call applies the credit again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `invoices` | array | yes |  | Invoices. Invoices to credit and the amount to apply to each. Each item: { `invoiceId`, `amountApplied` }. |

Output fields:

- `message`: Message
- `apply_to_invoices`: Apply To Invoices
- `apply_to_invoices.invoices`: Invoices
- `apply_to_invoices.invoices[].invoice_id`: Invoice ID
- `apply_to_invoices.invoices[].amount_applied`: Amount Applied (currency)
- `apply_to_invoices.invoices[].apply_date`: Apply Date (date)

### `zoho_invoice_apply_credits_to_invoice`

**Apply Credits to Invoice.** Reduces the invoice balance with open credit notes and/or unused customer payments of the same customer. Use List Credit Notes for credit note IDs, List Customer Payments for payment IDs and List Invoices for the invoice ID. Not idempotent: each call applies the amounts again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `creditNotes` | array | no |  | Credit Notes. Credit notes to apply and the amount from each. Each item: { `creditNoteId`, `amountApplied` }. |
| `payments` | array | no |  | Payments. Unused customer payments to apply and the amount from each. Each item: { `paymentId`, `amountApplied` }. |

Output fields:

- `message`: Message
- `use_credits`: Use Credits
- `use_credits.invoice_payments`: Invoice Payments
- `use_credits.invoice_payments[].invoice_payment_id`: Invoice Payment ID
- `use_credits.invoice_payments[].payment_id`: Payment ID
- `use_credits.invoice_payments[].invoice_id`: Invoice ID
- `use_credits.invoice_payments[].amount_used`: Amount Used (currency)
- `use_credits.apply_creditnotes`: Apply Credit Notes
- `use_credits.apply_creditnotes[].creditnotes_invoice_id`: Credit Notes Invoice ID
- `use_credits.apply_creditnotes[].creditnote_id`: Credit Note ID
- `use_credits.apply_creditnotes[].invoice_id`: Invoice ID
- `use_credits.apply_creditnotes[].amount_applied`: Amount Applied (currency)
- `use_credits.apply_creditnotes[].date`: Date (date)
- `use_credits.apply_journals`: Apply Journals

### `zoho_invoice_cancel_invoice_write_off`

**Cancel Invoice Write Off.** Reverses Write Off Invoice so the balance is due again. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_clone_project`

**Clone Project.** Creates a new project copied from an existing one (customer, billing, tasks and users) under a new name. Use List Projects to find the ID. Not idempotent: each call creates another project. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. ID of the project to copy. Use List Projects to find it. |
| `projectName` | string | yes |  | Project Name. Name of the new project (max 100 characters). |
| `description` | string | no |  | Description. Description of the new project. |

Output fields:

- `message`: Message
- `project`: Project
- `project.project_id`: Project ID
- `project.project_name`: Project Name
- `project.project_code`: Project Code
- `project.customer_id`: Customer ID
- `project.currency_id`: Currency ID
- `project.customer_name`: Customer Name
- `project.customer_first_name`: Customer First Name
- `project.customer_email`: Customer Email (email)
- `project.currency_code`: Currency Code
- `project.description`: Description
- `project.status`: Status
- `project.billing_rate_frequency`: Billing Rate Frequency
- `project.billing_type`: Billing Type
- `project.budget_type`: Budget Type
- `project.budget_amount`: Budget Amount (currency)
- `project.cost_budget_amount`: Cost Budget Amount (currency)
- `project.is_budget_threshold_notification_enabled`: Is Budget Threshold Notification Enabled (boolean)
- `project.is_client_approval_needed`: Is Client Approval Needed (boolean)
- `project.is_user_approval_needed`: Is User Approval Needed (boolean)
- `project.hours_per_day`: Hours Per Day
- `project.project_head_id`: Project Head ID
- `project.project_head_name`: Project Head Name
- `project.is_valid_project_head`: Is Valid Project Head (boolean)
- `project.budget_threshold`: Budget Threshold (number)
- `project.is_expense_inclusive`: Is Expense Inclusive (boolean)
- `project.total_hours`: Total Hours
- `project.total_amount_expense_inclusive`: Total Amount Expense Inclusive
- `project.billed_hours`: Billed Hours
- `project.un_billed_hours`: Unbilled Hours
- `project.billable_hours`: Billable Hours
- `project.non_billable_hours`: Non Billable Hours
- `project.unused_retainer_payments`: Unused Retainer Payments (currency)
- `project.has_active_recurring_profiles`: Has Active Recurring Profiles (boolean)
- `project.created_by_id`: Created By ID
- `project.last_modified_by_id`: Last Modified By ID
- `project.created_time`: Created Time (datetime)
- `project.accounts_budgets`: Accounts Budgets
- `project.tasks`: Tasks
- `project.tasks[].task_id`: Task ID
- `project.tasks[].task_name`: Task Name
- `project.tasks[].description`: Description
- `project.tasks[].rate`: Rate (currency)
- `project.tasks[].budget_hours`: Budget Hours (number)
- `project.tasks[].budget_hours_in_time`: Budget Hours In Time
- `project.tasks[].total_hours`: Total Hours
- `project.tasks[].billed_hours`: Billed Hours
- `project.tasks[].un_billed_hours`: Unbilled Hours
- `project.tasks[].billable_hours`: Billable Hours
- `project.tasks[].non_billable_hours`: Non Billable Hours
- `project.tasks[].status`: Status
- `project.tasks[].is_billable`: Is Billable (boolean)
- `project.tasks[].task_custom_fields`: Task Custom Fields
- `project.users`: Users
- `project.users[].user_id`: User ID
- `project.users[].is_current_user`: Is Current User (boolean)
- `project.users[].email`: Email (email)
- `project.users[].user_role`: User Role
- `project.users[].role_id`: Role ID
- `project.users[].status`: Status
- `project.users[].user_name`: User Name
- `project.users[].rate`: Rate (currency)
- `project.users[].budget_hours`: Budget Hours (number)
- `project.users[].budget_hours_in_time`: Budget Hours In Time
- `project.users[].total_hours`: Total Hours
- `project.users[].billed_hours`: Billed Hours
- `project.users[].un_billed_hours`: Unbilled Hours
- `project.users[].billable_hours`: Billable Hours
- `project.users[].non_billable_hours`: Non Billable Hours
- `project.users[].staff_role`: Staff Role
- `project.users[].staff_status`: Staff Status
- `project.custom_fields`: Custom Fields
- `project.documents`: Documents
- `project.total_amount`: Total Amount
- `project.billed_amount`: Billed Amount
- `project.un_billed_amount`: Unbilled Amount
- `project.billable_amount`: Billable Amount
- `project.non_billable_amount`: Non Billable Amount

### `zoho_invoice_create_contact_person`

**Create Contact Person.** Adds a contact person (name, email, phones, job) to a contact. Use List Contacts to find the contact ID. Enabling portal access sends the person a real invitation email. Not idempotent: each call adds a new person. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `firstName` | string | yes |  | First Name. First name. |
| `salutation` | string | no |  | Salutation. Salutation, e.g. Mr. or Ms. |
| `lastName` | string | no |  | Last Name. Last name. |
| `email` | string | no |  | Email. Email address. |
| `phone` | string | no |  | Phone. Work phone number. |
| `mobile` | string | no |  | Mobile. Mobile phone number. |
| `skype` | string | no |  | Skype. Skype ID. |
| `designation` | string | no |  | Designation. Job title. |
| `department` | string | no |  | Department. Department. |
| `enablePortal` | string | no |  | Enable Portal. Give the person client portal access and email them an invitation. Empty = no. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `contact_person`: Contact Person
- `contact_person.contact_id`: Contact ID
- `contact_person.contact_person_id`: Contact Person ID
- `contact_person.zcrm_contact_id`: Zoho CRM Contact ID
- `contact_person.salutation`: Salutation
- `contact_person.first_name`: First Name
- `contact_person.last_name`: Last Name
- `contact_person.email`: Email (email)
- `contact_person.phone`: Phone
- `contact_person.mobile`: Mobile
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Is Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Is Added In Portal (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contact Person Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Is Email Enabled (boolean)

### `zoho_invoice_create_contact`

**Create Contact.** Creates a customer contact, optionally with contact persons and billing/shipping addresses. Not idempotent: each call creates a new contact, so use List Contacts first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactName` | string | yes |  | Contact Name. Display name of the contact. |
| `companyName` | string | no |  | Company Name. Company name of the contact. |
| `currencyId` | string | no |  | Currency ID. Currency ID for the contact. Use List Currencies to find it. Empty = base currency. |
| `paymentTerms` | number | no |  | Payment Terms. Net payment terms in days, e.g. 15. |
| `website` | string | no |  | Website. Website of the contact. |
| `notes` | string | no |  | Notes. Internal notes about the contact. |
| `contactPersons` | array | no |  | Contact Persons. People at this contact. The first one becomes the primary contact person. Each item: { `salutation`?, `firstName`?, `lastName`?, `email`?, `phone`?, `mobile`? }. |
| `billingAddress` | JSON | no |  | Billing Address. Billing address as a JSON object with keys attention, address, street2, city, state, zip, country, fax, phone. |
| `shippingAddress` | JSON | no |  | Shipping Address. Shipping address as a JSON object with keys attention, address, street2, city, state, zip, country, fax, phone. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Is Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Is Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: Is CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `contact.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (currency)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Is SMS Enabled (boolean)
- `contact.is_consent_agreed`: Is Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: MSME Type
- `contact.is_valid_udyam_no`: Is Valid Udyam No
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: ACH Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state`: State
- `contact.billing_address.country`: Country
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.zip`: Zip
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state`: State
- `contact.shipping_address.country`: Country
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.county`: County
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].is_added_in_portal`: Is Added In Portal (boolean)
- `contact.contact_persons[].is_primary_contact`: Is Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Is Portal Invitation Accepted (boolean)
- `contact.contact_persons[].contactperson_custom_fields`: Contact Person Custom Fields
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Is Portal MFA Enabled (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Is SMS Enabled For Cp (boolean)
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Price List ID
- `contact.pricebook_name`: Price List Name
- `contact.default_templates`: Default Templates
- `contact.default_templates.statement_template_id`: Statement Template ID
- `contact.default_templates.statement_template_name`: Statement Template Name
- `contact.default_templates.invoice_template_id`: Invoice Template ID
- `contact.default_templates.invoice_template_name`: Invoice Template Name
- `contact.default_templates.bill_template_id`: Bill Template ID
- `contact.default_templates.bill_template_name`: Bill Template Name
- `contact.default_templates.estimate_template_id`: Estimate Template ID
- `contact.default_templates.estimate_template_name`: Estimate Template Name
- `contact.default_templates.creditnote_template_id`: Credit Note Template ID
- `contact.default_templates.creditnote_template_name`: Credit Note Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank-You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank-You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank-You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank-You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: UPI Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: VPA List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Is Base Currency (boolean)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Is Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_invoice_create_credit_note`

**Create Credit Note.** Creates a credit note for a customer with one or more line items, optionally raised against an invoice. Use List Contacts for the customer ID and List Invoices for the invoice ID. Not idempotent: each call creates a new credit note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `customerId` | string | yes |  | Customer ID. Contact (customer) ID. Use List Contacts to find it. |
| `date` | string | yes |  | Date. Credit note date, yyyy-mm-dd. |
| `lineItems` | array | yes |  | Line Items. Items being credited. Each item: { `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `taxId`? }. |
| `creditNoteNumber` | string | no |  | Credit Note Number. Credit note number. Needed only when auto-numbering is off or Ignore Auto Number Generation is Yes. |
| `ignoreAutoNumberGeneration` | string | no |  | Ignore Auto Number Generation. Yes = use Credit Note Number instead of the next auto-generated number. One of `"true"`, `"false"`. |
| `invoiceId` | string | no |  | Invoice ID. Invoice the credit note is raised against. Use List Invoices to find it. |
| `referenceNumber` | string | no |  | Reference Number. Your own reference for the credit note. |
| `notes` | string | no |  | Notes. Notes shown on the credit note. |
| `terms` | string | no |  | Terms. Terms and conditions shown on the credit note. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `creditnote`: Credit Note
- `creditnote.creditnote_id`: Credit Note ID
- `creditnote.creditnote_number`: Credit Note Number
- `creditnote.date`: Date (date)
- `creditnote.module_id`: Module ID
- `creditnote.sub_module_details`: Sub Module Details
- `creditnote.status`: Status
- `creditnote.issued_date`: Issued Date (date)
- `creditnote.reference_number`: Reference Number
- `creditnote.is_emailed`: Is Emailed (boolean)
- `creditnote.notes`: Notes
- `creditnote.terms`: Terms
- `creditnote.created_time`: Created Time (datetime)
- `creditnote.created_by_id`: Created By ID
- `creditnote.last_modified_by_id`: Last Modified By ID
- `creditnote.last_modified_time`: Last Modified Time (datetime)
- `creditnote.subject_content`: Subject Content
- `creditnote.created_by_name`: Created By Name
- `creditnote.invoice_id`: Invoice ID
- `creditnote.sales_channel`: Sales Channel
- `creditnote.invoices_credited`: Invoices Credited
- `creditnote.invoices_credited[].invoice_id`: Invoice ID
- `creditnote.invoices_credited[].creditnote_invoice_id`: Credit Note Invoice ID
- `creditnote.invoices_credited[].date`: Date (date)
- `creditnote.invoices_credited[].invoice_number`: Invoice Number
- `creditnote.invoices_credited[].credited_amount`: Credited Amount (currency)
- `creditnote.invoices_credited[].invoice_customer_id`: Invoice Customer ID
- `creditnote.invoices_credited[].invoice_customer_name`: Invoice Customer Name
- `creditnote.customer_id`: Customer ID
- `creditnote.customer_name`: Customer Name
- `creditnote.is_viewed_by_client`: Is Viewed By Client (boolean)
- `creditnote.client_viewed_time`: Client Viewed Time (datetime)
- `creditnote.contact_persons`: Contact Persons
- `creditnote.contact_persons_associated`: Contact Persons Associated
- `creditnote.salesperson_id`: Salesperson ID
- `creditnote.salesperson_name`: Salesperson Name
- `creditnote.tds_calculation_type`: TDS Calculation Type
- `creditnote.contact_category`: Contact Category
- `creditnote.tax_rounding`: Tax Rounding
- `creditnote.tds_override_preference`: TDS Override Preference
- `creditnote.exceptions`: Exceptions
- `creditnote.current_sub_status_id`: Current Sub Status ID
- `creditnote.current_sub_status`: Current Sub Status
- `creditnote.sub_statuses`: Sub Statuses
- `creditnote.template_id`: Template ID
- `creditnote.template_type`: Template Type
- `creditnote.template_name`: Template Name
- `creditnote.currency_id`: Currency ID
- `creditnote.currency_code`: Currency Code
- `creditnote.currency_symbol`: Currency Symbol
- `creditnote.exchange_rate`: Exchange Rate (number)
- `creditnote.price_precision`: Price Precision (number)
- `creditnote.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `creditnote.discount`: Discount (number)
- `creditnote.discount_applied_on_amount`: Discount Applied On Amount (number)
- `creditnote.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `creditnote.discount_type`: Discount Type
- `creditnote.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `creditnote.ewaybills`: E-Way Bills
- `creditnote.dispatch_from_address`: Dispatch From Address
- `creditnote.line_items`: Line Items
- `creditnote.line_items[].line_item_id`: Line Item ID
- `creditnote.line_items[].item_order`: Item Order (number)
- `creditnote.line_items[].description`: Description
- `creditnote.line_items[].tax_id`: Tax ID
- `creditnote.line_items[].tax_name`: Tax Name
- `creditnote.line_items[].tax_type`: Tax Type
- `creditnote.line_items[].tax_percentage`: Tax Percentage (number)
- `creditnote.line_items[].item_total`: Item Total (currency)
- `creditnote.line_items[].line_item_taxes`: Line Item Taxes
- `creditnote.line_items[].item_id`: Item ID
- `creditnote.line_items[].name`: Name
- `creditnote.line_items[].internal_name`: Internal Name
- `creditnote.line_items[].invoice_id`: Invoice ID
- `creditnote.line_items[].invoice_item_id`: Invoice Item ID
- `creditnote.line_items[].quantity`: Quantity (number)
- `creditnote.line_items[].pricing_scheme`: Pricing Scheme
- `creditnote.line_items[].unit`: Unit
- `creditnote.line_items[].item_custom_fields`: Item Custom Fields
- `creditnote.line_items[].line_item_category`: Line Item Category
- `creditnote.line_items[].project_id`: Project ID
- `creditnote.line_items[].pricebook_id`: Price List ID
- `creditnote.line_items[].discount_amount`: Discount Amount (number)
- `creditnote.line_items[].discount`: Discount (number)
- `creditnote.line_items[].discounts`: Discounts
- `creditnote.line_items[].discount_account_id`: Discount Account ID
- `creditnote.line_items[].discount_account_name`: Discount Account Name
- `creditnote.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `creditnote.line_items[].rate`: Rate (currency)
- `creditnote.line_items[].sales_margin`: Sales Margin
- `creditnote.line_items[].tds_tax_id`: TDS Tax ID
- `creditnote.line_items[].tds_tax_name`: TDS Tax Name
- `creditnote.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `creditnote.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `creditnote.line_items[].line_item_tds`: Line Item TDS
- `creditnote.line_items[].item_type`: Item Type
- `creditnote.line_items[].item_code`: Item Code
- `creditnote.line_items[].is_credit_only_item`: Is Credit Only Item (boolean)
- `creditnote.line_items[].mapped_items`: Mapped Items
- `creditnote.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `creditnote.submitter_id`: Submitter ID
- `creditnote.approver_id`: Approver ID
- `creditnote.submitted_date`: Submitted Date (date)
- `creditnote.submitted_by`: Submitted By
- `creditnote.submitted_by_name`: Submitted By Name
- `creditnote.submitted_by_email`: Submitted By Email
- `creditnote.documents`: Documents
- `creditnote.custom_fields`: Custom Fields
- `creditnote.shipping_charge_tax_id`: Shipping Charge Tax ID
- `creditnote.shipping_charge_tax_name`: Shipping Charge Tax Name
- `creditnote.shipping_charge_tax_type`: Shipping Charge Tax Type
- `creditnote.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `creditnote.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `creditnote.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `creditnote.shipping_charge_tax`: Shipping Charge Tax
- `creditnote.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `creditnote.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `creditnote.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `creditnote.shipping_charge_account_id`: Shipping Charge Account ID
- `creditnote.shipping_charge_account_name`: Shipping Charge Account Name
- `creditnote.shipping_charge`: Shipping Charge (currency)
- `creditnote.shipping_charge_taxes`: Shipping Charge Taxes
- `creditnote.adjustment`: Adjustment (currency)
- `creditnote.adjustment_description`: Adjustment Description
- `creditnote.roundoff_value`: Roundoff Value (number)
- `creditnote.transaction_rounding_type`: Transaction Rounding Type
- `creditnote.rounding_mode`: Rounding Mode
- `creditnote.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `creditnote.sub_total`: Sub Total (currency)
- `creditnote.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `creditnote.tax_total`: Tax Total (currency)
- `creditnote.total`: Total (currency)
- `creditnote.total_credits_used`: Total Credits Used (currency)
- `creditnote.total_refunded_amount`: Total Refunded Amount (currency)
- `creditnote.balance`: Balance (currency)
- `creditnote.taxes`: Taxes
- `creditnote.computation_type`: Computation Type
- `creditnote.tds_summary`: TDS Summary
- `creditnote.creditnote_refunds`: Credit Note Refunds
- `creditnote.billing_address`: Billing Address
- `creditnote.billing_address.attention`: Attention
- `creditnote.billing_address.address`: Address
- `creditnote.billing_address.street2`: Street2
- `creditnote.billing_address.city`: City
- `creditnote.billing_address.state`: State
- `creditnote.billing_address.country`: Country
- `creditnote.billing_address.phone`: Phone
- `creditnote.billing_address.fax`: Fax
- `creditnote.billing_address.zip`: Zip
- `creditnote.shipping_address`: Shipping Address
- `creditnote.shipping_address.attention`: Attention
- `creditnote.shipping_address.address`: Address
- `creditnote.shipping_address.street2`: Street2
- `creditnote.shipping_address.city`: City
- `creditnote.shipping_address.state`: State
- `creditnote.shipping_address.country`: Country
- `creditnote.shipping_address.phone`: Phone
- `creditnote.shipping_address.fax`: Fax
- `creditnote.shipping_address.zip`: Zip
- `creditnote.approvers_list`: Approvers List
- `creditnote.registration_details`: Registration Details

### `zoho_invoice_create_currency`

**Create Currency.** Adds a foreign currency to the organization so it can be used on invoices and contacts. Needs the Admin role. Not idempotent: a currency code that already exists is rejected. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyCode` | string | yes |  | Currency Code. ISO 4217 currency code, e.g. "EUR". |
| `currencySymbol` | string | yes |  | Currency Symbol. Symbol shown with amounts, e.g. "€". |
| `pricePrecision` | number | no |  | Price Precision. Number of decimal places (0, 2 or 3). Empty = the vendor default. |
| `currencyFormat` | string | yes |  | Currency Format. Number format: 1,234,567.89, 1.234.567,89, 1 234 567,89, 12,34,567.89 or 1234567.89 (Zoho requires one). |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `currency`: Currency
- `currency.currency_id`: Currency ID
- `currency.currency_code`: Currency Code
- `currency.currency_name`: Currency Name
- `currency.currency_symbol`: Currency Symbol
- `currency.price_precision`: Price Precision (number)
- `currency.currency_format`: Currency Format
- `currency.is_base_currency`: Is Base Currency (boolean)
- `currency.auto_exchange_rate_enabled`: Auto Exchange Rate Enabled (boolean)

### `zoho_invoice_create_customer_payment`

**Create Customer Payment.** Records a payment received from a customer and applies it to that customer's invoices; any amount not applied stays as excess credit. Use List Contacts for the customer ID and List Invoices for the invoice IDs. Not idempotent: each call records another payment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `customerId` | string | yes |  | Customer ID. Contact (customer) ID. Use List Contacts to find it. |
| `paymentMode` | string | yes |  | Payment Mode. How the customer paid: check, cash, creditcard, banktransfer, bankremittance, autotransaction or others. |
| `amount` | number | yes |  | Amount. Total amount received. |
| `date` | string | yes |  | Date. Payment date, yyyy-mm-dd. |
| `invoices` | array | yes |  | Invoices. Invoices this payment pays and the amount applied to each. Each item: { `invoiceId`, `amountApplied` }. |
| `referenceNumber` | string | no |  | Reference Number. Your own reference, e.g. a check or transaction number. |
| `description` | string | no |  | Description. Note about the payment. |
| `bankCharges` | number | no |  | Bank Charges. Bank fees deducted from the payment. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `payment`: Payment
- `payment.payment_id`: Payment ID
- `payment.payment_number`: Payment Number
- `payment.sales_channel`: Sales Channel
- `payment.account_identifier`: Account Identifier
- `payment.payment_link_id`: Payment Link ID
- `payment.created_by`: Created By
- `payment.created_time`: Created Time (datetime)
- `payment.updated_time`: Updated Time (datetime)
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.beat_id`: Beat ID
- `payment.beat_number`: Beat Number
- `payment.journey_plan_id`: Journey Plan ID
- `payment.sales_person_id`: Sales Person ID
- `payment.sales_person_name`: Sales Person Name
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Amount (Base Currency) (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `payment.tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Is ONDC Channel (boolean)
- `payment.is_paid_via_check`: Is Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (currency)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Mail (boolean)
- `payment.is_payment_details_required`: Is Payment Details Required (boolean)
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.payment_refunds`: Payment Refunds
- `payment.custom_fields`: Custom Fields

### `zoho_invoice_create_employee`

**Create Employee.** Adds an employee record, used to track who paid an expense; it sends no invitation and gives no login. Needs the Admin role. Not idempotent: each call creates another employee. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `name` | string | yes |  | Name. Full name of the employee. |
| `email` | string | yes |  | Email. Email address of the employee. |

Output fields:

- `message`: Message
- `employee`: Employee
- `employee.employee_id`: Employee ID
- `employee.name`: Name
- `employee.email`: Email (email)

### `zoho_invoice_create_estimate`

**Create Estimate.** Creates a draft estimate for a customer; it is not emailed (use Email Estimate for that). Use List Contacts for the customer ID and List Items for item IDs. Not idempotent: each call creates another estimate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `customerId` | string | yes |  | Customer ID. Customer contact ID. Use List Contacts to find it. |
| `lineItems` | array | yes |  | Line Items. Lines of the estimate. Each item: { `itemId`, `name`?, `description`?, `rate`, `quantity`, `discount`?, `taxId`? }. |
| `estimateNumber` | string | no |  | Estimate Number. Custom estimate number. Empty = the next auto-generated number. |
| `referenceNumber` | string | no |  | Reference Number. Reference number such as a purchase order number. |
| `date` | string | no |  | Date. Estimate date, as yyyy-mm-dd. Empty = today. |
| `expiryDate` | string | no |  | Expiry Date. Date the estimate expires, as yyyy-mm-dd. |
| `notes` | string | no |  | Notes. Notes shown to the customer. |
| `terms` | string | no |  | Terms. Terms and conditions shown on the estimate. |
| `templateId` | string | no |  | Template ID. PDF template ID. Use List Estimate Templates to find it. Empty = the default template. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `estimate`: Estimate
- `estimate.estimate_id`: Estimate ID
- `estimate.estimate_number`: Estimate Number
- `estimate.zcrm_potential_id`: Zoho CRM Potential ID
- `estimate.zcrm_potential_name`: Zoho CRM Potential Name
- `estimate.date`: Date (date)
- `estimate.created_date`: Created Date (date)
- `estimate.invoice_conversion_type`: Invoice Conversion Type
- `estimate.reference_number`: Reference Number
- `estimate.status`: Status
- `estimate.current_sub_status_id`: Current Sub Status ID
- `estimate.current_sub_status`: Current Sub Status
- `estimate.sub_statuses`: Sub Statuses
- `estimate.customer_id`: Customer ID
- `estimate.documents`: Documents
- `estimate.customer_name`: Customer Name
- `estimate.is_transaction_created`: Is Transaction Created (boolean)
- `estimate.is_converted_to_open`: Is Converted To Open (boolean)
- `estimate.contact_category`: Contact Category
- `estimate.exceptions`: Exceptions
- `estimate.contact_persons`: Contact Persons
- `estimate.currency_id`: Currency ID
- `estimate.currency_code`: Currency Code
- `estimate.currency_symbol`: Currency Symbol
- `estimate.exchange_rate`: Exchange Rate (number)
- `estimate.expiry_date`: Expiry Date (date)
- `estimate.discount`: Discount (number)
- `estimate.discount_applied_on_amount`: Discount Applied On Amount (number)
- `estimate.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `estimate.discount_type`: Discount Type
- `estimate.is_viewed_by_client`: Is Viewed By Client (boolean)
- `estimate.client_viewed_time`: Client Viewed Time (datetime)
- `estimate.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `estimate.tax_rounding`: Tax Rounding
- `estimate.tds_calculation_type`: TDS Calculation Type
- `estimate.estimate_url`: Estimate URL (url)
- `estimate.cart_id`: Cart ID
- `estimate.journey_plan_id`: Journey Plan ID
- `estimate.line_items`: Line Items
- `estimate.line_items[].line_item_id`: Line Item ID
- `estimate.line_items[].item_order`: Item Order (number)
- `estimate.line_items[].description`: Description
- `estimate.line_items[].tax_id`: Tax ID
- `estimate.line_items[].tax_name`: Tax Name
- `estimate.line_items[].tax_type`: Tax Type
- `estimate.line_items[].tax_percentage`: Tax Percentage (number)
- `estimate.line_items[].item_total`: Item Total (currency)
- `estimate.line_items[].line_item_taxes`: Line Item Taxes
- `estimate.line_items[].item_id`: Item ID
- `estimate.line_items[].documents`: Documents
- `estimate.line_items[].name`: Name
- `estimate.line_items[].internal_name`: Internal Name
- `estimate.line_items[].header_id`: Header ID
- `estimate.line_items[].header_name`: Header Name
- `estimate.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `estimate.line_items[].rate`: Rate (currency)
- `estimate.line_items[].quantity`: Quantity (number)
- `estimate.line_items[].unit`: Unit
- `estimate.line_items[].pricing_scheme`: Pricing Scheme
- `estimate.line_items[].pricebook_id`: Price List ID
- `estimate.line_items[].line_item_category`: Line Item Category
- `estimate.line_items[].discount_amount`: Discount Amount (number)
- `estimate.line_items[].discount`: Discount (number)
- `estimate.line_items[].discounts`: Discounts
- `estimate.line_items[].line_item_tds`: Line Item TDS
- `estimate.line_items[].combo_type`: Combo Type
- `estimate.line_items[].item_code`: Item Code
- `estimate.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `estimate.line_items[].tds_tax_id`: TDS Tax ID
- `estimate.line_items[].tds_tax_name`: TDS Tax Name
- `estimate.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `estimate.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `estimate.line_items[].item_custom_fields`: Item Custom Fields
- `estimate.line_items[].mapped_items`: Mapped Items
- `estimate.submitter_id`: Submitter ID
- `estimate.submitted_date`: Submitted Date (date)
- `estimate.submitted_by`: Submitted By
- `estimate.submitted_by_name`: Submitted By Name
- `estimate.submitted_by_email`: Submitted By Email
- `estimate.approver_id`: Approver ID
- `estimate.shipping_charge_tax_id`: Shipping Charge Tax ID
- `estimate.shipping_charge_tax_name`: Shipping Charge Tax Name
- `estimate.shipping_charge_tax_type`: Shipping Charge Tax Type
- `estimate.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `estimate.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `estimate.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `estimate.shipping_charge_tax`: Shipping Charge Tax
- `estimate.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `estimate.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `estimate.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `estimate.shipping_charge_account_id`: Shipping Charge Account ID
- `estimate.shipping_charge_account_name`: Shipping Charge Account Name
- `estimate.shipping_charge`: Shipping Charge (currency)
- `estimate.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `estimate.shipping_charge_taxes`: Shipping Charge Taxes
- `estimate.adjustment`: Adjustment (currency)
- `estimate.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `estimate.adjustment_description`: Adjustment Description
- `estimate.roundoff_value`: Roundoff Value (number)
- `estimate.transaction_rounding_type`: Transaction Rounding Type
- `estimate.rounding_mode`: Rounding Mode
- `estimate.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `estimate.sub_total`: Sub Total (currency)
- `estimate.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `estimate.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `estimate.sub_total_exclusive_of_discount`: Sub Total Exclusive Of Discount (number)
- `estimate.discount_total`: Discount Total (number)
- `estimate.bcy_discount_total`: Discount Total (Base Currency) (number)
- `estimate.discount_percent`: Discount Percent (number)
- `estimate.total`: Total (currency)
- `estimate.bcy_total`: Total (Base Currency) (currency)
- `estimate.tax_total`: Tax Total (currency)
- `estimate.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `estimate.price_precision`: Price Precision (number)
- `estimate.taxes`: Taxes
- `estimate.tds_override_preference`: TDS Override Preference
- `estimate.tds_summary`: TDS Summary
- `estimate.invoice_ids`: Invoice IDs
- `estimate.subscription_ids`: Subscription IDs
- `estimate.billing_address`: Billing Address
- `estimate.billing_address.attention`: Attention
- `estimate.billing_address.address`: Address
- `estimate.billing_address.street2`: Street2
- `estimate.billing_address.city`: City
- `estimate.billing_address.state`: State
- `estimate.billing_address.country`: Country
- `estimate.billing_address.phone`: Phone
- `estimate.billing_address.fax`: Fax
- `estimate.billing_address.zip`: Zip
- `estimate.shipping_address`: Shipping Address
- `estimate.shipping_address.attention`: Attention
- `estimate.shipping_address.address`: Address
- `estimate.shipping_address.street2`: Street2
- `estimate.shipping_address.city`: City
- `estimate.shipping_address.state`: State
- `estimate.shipping_address.country`: Country
- `estimate.shipping_address.phone`: Phone
- `estimate.shipping_address.fax`: Fax
- `estimate.shipping_address.zip`: Zip
- `estimate.dispatch_from_address`: Dispatch From Address
- `estimate.customer_default_billing_address`: Customer Default Billing Address
- `estimate.customer_default_billing_address.zip`: Zip
- `estimate.customer_default_billing_address.country`: Country
- `estimate.customer_default_billing_address.address`: Address
- `estimate.customer_default_billing_address.city`: City
- `estimate.customer_default_billing_address.phone`: Phone
- `estimate.customer_default_billing_address.city_code`: City Code
- `estimate.customer_default_billing_address.street2`: Street2
- `estimate.customer_default_billing_address.state`: State
- `estimate.customer_default_billing_address.fax`: Fax
- `estimate.customer_default_billing_address.state_code`: State Code
- `estimate.notes`: Notes
- `estimate.terms`: Terms
- `estimate.custom_fields`: Custom Fields
- `estimate.template_id`: Template ID
- `estimate.template_name`: Template Name
- `estimate.template_type`: Template Type
- `estimate.created_time`: Created Time (datetime)
- `estimate.last_modified_time`: Last Modified Time (datetime)
- `estimate.created_by_id`: Created By ID
- `estimate.last_modified_by_id`: Last Modified By ID
- `estimate.contact_persons_associated`: Contact Persons Associated
- `estimate.contact_persons_details`: Contact Persons Details
- `estimate.contact_persons_details[].contact_person_id`: Contact Person ID
- `estimate.contact_persons_details[].first_name`: First Name
- `estimate.contact_persons_details[].last_name`: Last Name
- `estimate.contact_persons_details[].email`: Email (email)
- `estimate.contact_persons_details[].phone`: Phone
- `estimate.contact_persons_details[].mobile`: Mobile
- `estimate.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `estimate.salesperson_id`: Salesperson ID
- `estimate.salesperson_name`: Salesperson Name
- `estimate.attachment_name`: Attachment Name
- `estimate.can_send_in_mail`: Can Send In Mail (boolean)
- `estimate.allow_partial_payments`: Allow Partial Payments (boolean)
- `estimate.payment_options`: Payment Options
- `estimate.payment_options.payment_gateways`: Payment Gateways
- `estimate.retainerinvoices`: Retainer Invoices
- `estimate.estimate_type`: Estimate Type
- `estimate.salesorders`: Sales Orders
- `estimate.subject_content`: Subject Content
- `estimate.approvers_list`: Approvers List
- `estimate.registration_details`: Registration Details

### `zoho_invoice_create_exchange_rate`

**Create Exchange Rate.** Adds an exchange rate (to the base currency) for a foreign currency, effective from a given date. Use List Currencies to find the currency ID. Needs the Admin role. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `rate` | number | yes |  | Rate. Value of one unit of this currency in the base currency. |
| `effectiveDate` | string | yes |  | Effective Date. Date the rate applies from, as yyyy-mm-dd. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `exchange_rate`: Exchange Rate
- `exchange_rate.exchange_rate_id`: Exchange Rate ID
- `exchange_rate.currency_id`: Currency ID
- `exchange_rate.currency_code`: Currency Code
- `exchange_rate.effective_date`: Effective Date (date)
- `exchange_rate.rate`: Rate (number)

### `zoho_invoice_create_expense_category`

**Create Expense Category.** Creates an expense category that expenses are recorded under. Not idempotent: use List Expense Categories first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `accountName` | string | yes |  | Name. Name of the expense category, e.g. "Travel". |
| `description` | string | no |  | Description. Description of the category. |

Output fields:

- `message`: Message
- `expense_category`: Expense Category
- `expense_category.account_id`: Account ID
- `expense_category.account_name`: Account Name
- `expense_category.description`: Description
- `expense_category.status`: Status
- `expense_category.created_time`: Created Time (datetime)
- `expense_category.last_modified_time`: Last Modified Time (datetime)

### `zoho_invoice_create_expense`

**Create Expense.** Records an expense under an expense category, optionally billable to a customer or project. Use List Expense Categories for the category ID. Not idempotent: each call records a new expense, so use List Expenses first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `accountId` | string | yes |  | Expense Category ID. Expense category ID the expense is recorded under. Use List Expense Categories to find it. |
| `amount` | number | yes |  | Amount. Total amount of the expense. |
| `referenceNumber` | string | yes |  | Reference Number. Reference number of the expense, e.g. a receipt number (max 100 characters). |
| `date` | string | no |  | Date. Expense date, yyyy-mm-dd. Empty = today. |
| `description` | string | no |  | Description. Description of the expense. |
| `customerId` | string | no |  | Contact ID. Customer the expense relates to. Use List Contacts to find it. |
| `projectId` | string | no |  | Project ID. Project ID. Use List Projects to find it. |
| `isBillable` | string | no |  | Billable. Whether the expense can be billed to the customer. Empty = the vendor default. One of `"true"`, `"false"`. |
| `currencyId` | string | no |  | Currency ID. Currency of the expense. Use List Currencies to find it. Empty = base currency. |
| `taxId` | string | no |  | Tax ID. Tax ID. Use List Taxes to find it. |
| `isInclusiveTax` | string | no |  | Tax Inclusive. Whether the amount includes tax. Empty = the vendor default. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `expense`: Expense
- `expense.expense_id`: Expense ID
- `expense.is_expense_claim`: Is Expense Claim (boolean)
- `expense.transaction_type`: Transaction Type
- `expense.expense_item_id`: Expense Item ID
- `expense.account_id`: Account ID
- `expense.account_name`: Account Name
- `expense.invoice_conversion_type`: Invoice Conversion Type
- `expense.documents`: Documents
- `expense.date`: Date (date)
- `expense.markup_percent`: Markup Percent (number)
- `expense.tax_id`: Tax ID
- `expense.tax_name`: Tax Name
- `expense.tax_percentage`: Tax Percentage (number)
- `expense.taxes`: Taxes
- `expense.tax_override_preference`: Tax Override Preference
- `expense.currency_id`: Currency ID
- `expense.currency_code`: Currency Code
- `expense.exchange_rate`: Exchange Rate (number)
- `expense.tax_amount`: Tax Amount (currency)
- `expense.sub_total`: Sub Total (currency)
- `expense.total`: Total (currency)
- `expense.bcy_total`: Total (Base Currency) (currency)
- `expense.amount`: Amount (currency)
- `expense.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `expense.reference_number`: Reference Number
- `expense.description`: Description
- `expense.is_billable`: Is Billable (boolean)
- `expense.is_personal`: Is Personal (boolean)
- `expense.customer_id`: Customer ID
- `expense.customer_name`: Customer Name
- `expense.expense_receipt_name`: Expense Receipt Name
- `expense.expense_receipt_type`: Expense Receipt Type
- `expense.created_time`: Created Time (datetime)
- `expense.created_by_id`: Created By ID
- `expense.last_modified_by_id`: Last Modified By ID
- `expense.last_modified_time`: Last Modified Time (datetime)
- `expense.employee_id`: Employee ID
- `expense.employee_name`: Employee Name
- `expense.employee_email`: Employee Email
- `expense.vehicle_id`: Vehicle ID
- `expense.vehicle_name`: Vehicle Name
- `expense.mileage_rate`: Mileage Rate (currency)
- `expense.mileage_unit`: Mileage Unit
- `expense.mileage_type`: Mileage Type
- `expense.expense_type`: Expense Type
- `expense.start_reading`: Start Reading
- `expense.end_reading`: End Reading
- `expense.status`: Status
- `expense.invoice_id`: Invoice ID
- `expense.invoice_number`: Invoice Number
- `expense.report_id`: Report ID
- `expense.report_number`: Report Number
- `expense.user_id`: User ID
- `expense.user_name`: User Name
- `expense.user_email`: User Email
- `expense.approver_id`: Approver ID
- `expense.approver_name`: Approver Name
- `expense.approver_email`: Approver Email
- `expense.report_status`: Report Status
- `expense.is_reimbursable`: Is Reimbursable (boolean)
- `expense.trip_id`: Trip ID
- `expense.trip_number`: Trip Number
- `expense.location`: Location
- `expense.merchant_id`: Merchant ID
- `expense.merchant_name`: Merchant Name
- `expense.payment_mode`: Payment Mode
- `expense.project_id`: Project ID
- `expense.template_id`: Template ID
- `expense.template_name`: Template Name
- `expense.template_type`: Template Type
- `expense.project_name`: Project Name
- `expense.custom_fields`: Custom Fields
- `expense.is_recurring_applicable`: Is Recurring Applicable (boolean)
- `expense.line_items`: Line Items
- `expense.line_items[].line_item_id`: Line Item ID
- `expense.line_items[].item_order`: Item Order (number)
- `expense.line_items[].description`: Description
- `expense.line_items[].tax_id`: Tax ID
- `expense.line_items[].tax_name`: Tax Name
- `expense.line_items[].tax_type`: Tax Type
- `expense.line_items[].tax_percentage`: Tax Percentage (number)
- `expense.line_items[].item_total`: Item Total (currency)
- `expense.line_items[].line_item_taxes`: Line Item Taxes
- `expense.line_items[].account_id`: Account ID
- `expense.line_items[].account_name`: Account Name
- `expense.line_items[].tax_amount`: Tax Amount (currency)
- `expense.line_items[].amount`: Amount (currency)
- `expense.is_surcharge_applicable`: Is Surcharge Applicable (boolean)
- `expense.fcy_surcharge_amount`: Surcharge Amount (currency)
- `expense.bcy_surcharge_amount`: Surcharge Amount (Base Currency) (currency)
- `expense.zcrm_potential_id`: Zoho CRM Potential ID
- `expense.zcrm_potential_name`: Zoho CRM Potential Name
- `expense.registration_details`: Registration Details

### `zoho_invoice_create_invoice`

**Create Invoice.** Creates an invoice for a customer with one or more line items; it is saved as a draft unless Send is Yes, which emails it to the customer. Use List Contacts for the customer ID and List Items for item IDs. Not idempotent: each call creates a new invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `customerId` | string | yes |  | Customer ID. Customer the invoice is for. Use List Contacts to find it. |
| `date` | string | yes |  | Invoice Date. Invoice date (yyyy-mm-dd). |
| `lineItems` | array | yes |  | Line Items. Products or services billed on the invoice. At least one. Each item: { `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `taxId`? }. |
| `dueDate` | string | no |  | Due Date. Payment due date (yyyy-mm-dd). Empty = derived from the payment terms. |
| `paymentTerms` | number | no |  | Payment Terms (Days). Number of days until payment is due. |
| `invoiceNumber` | string | no |  | Invoice Number. Custom invoice number. Needs Ignore Auto Number Generation = Yes when auto numbering is on. |
| `ignoreAutoNumberGeneration` | string | no |  | Ignore Auto Number Generation. Yes to use the Invoice Number given above instead of the next auto number. One of `"true"`, `"false"`. |
| `referenceNumber` | string | no |  | Reference Number. Reference or purchase order number. |
| `discount` | number | no |  | Discount. Discount applied to the invoice. |
| `notes` | string | no |  | Notes. Notes shown to the customer on the invoice. |
| `terms` | string | no |  | Terms & Conditions. Terms and conditions shown on the invoice. |
| `send` | string | no |  | Send. Yes to email the invoice to the customer right after creating it (sends a real email). Empty = save as draft. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Is Last Child Invoice (boolean)
- `invoice.payment_terms`: Payment Terms (number)
- `invoice.payment_terms_label`: Payment Terms Label
- `invoice.payment_terms_id`: Payment Terms ID
- `invoice.invoice_installments`: Invoice Installments
- `invoice.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `invoice.payment_made`: Payment Made (currency)
- `invoice.zcrm_potential_id`: Zoho CRM Potential ID
- `invoice.zcrm_potential_name`: Zoho CRM Potential Name
- `invoice.reference_number`: Reference Number
- `invoice.discount_code`: Discount Code
- `invoice.is_kit_partial_return`: Is Kit Partial Return (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].description`: Description
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Price List ID
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].stock_on_hand`: Stock On Hand
- `invoice.line_items[].available_stock`: Available Stock
- `invoice.line_items[].committed_stock`: Committed Stock
- `invoice.line_items[].available_for_sale_stock`: Available For Sale Stock
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `invoice.inprocess_transaction_present`: Inprocess Transaction Present (boolean)
- `invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `invoice.price_precision`: Price Precision (number)
- `invoice.sub_total`: Sub Total (currency)
- `invoice.tax_total`: Tax Total (currency)
- `invoice.total_taxable_amount`: Total Taxable Amount (currency)
- `invoice.discount_total`: Discount Total (number)
- `invoice.discount_percent`: Discount Percent (number)
- `invoice.discount`: Discount (number)
- `invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `invoice.discount_type`: Discount Type
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `invoice.bcy_total`: Total (Base Currency) (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: ACH Supported (boolean)
- `invoice.ach_payment_initiated`: ACH Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.late_fee`: Late Fee
- `invoice.late_fee.name`: Name
- `invoice.late_fee.type`: Type
- `invoice.late_fee.rate`: Rate (currency)
- `invoice.late_fee.frequency_type`: Frequency Type
- `invoice.late_fee.amount`: Amount (currency)
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Delivery Challans
- `invoice.ewaybills`: E-Way Bills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `invoice.merchant_id`: Merchant ID
- `invoice.merchant_name`: Merchant Name
- `invoice.ecomm_operator_id`: Ecomm Operator ID
- `invoice.ecomm_operator_name`: Ecomm Operator Name
- `invoice.salesorder_id`: Sales Order ID
- `invoice.salesorder_number`: Sales Order Number
- `invoice.salesorders`: Sales Orders
- `invoice.packages`: Packages
- `invoice.shipping_bills`: Shipping Bills
- `invoice.contact_persons_details`: Contact Persons Details
- `invoice.contact_persons_details[].contact_person_id`: Contact Person ID
- `invoice.contact_persons_details[].first_name`: First Name
- `invoice.contact_persons_details[].last_name`: Last Name
- `invoice.contact_persons_details[].email`: Email (email)
- `invoice.contact_persons_details[].phone`: Phone
- `invoice.contact_persons_details[].mobile`: Mobile
- `invoice.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Is Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.is_viewed_by_client`: Is Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.attention`: Attention
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.country`: Country
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.street`: Street
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country_code`: Country Code
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.attention`: Attention
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country_code`: Country Code
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Mail (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.is_backorder`: Is Backorder
- `invoice.sales_channel`: Sales Channel
- `invoice.type`: Type
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (currency)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (currency)
- `invoice.schedule_time`: Schedule Time
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.customer_default_billing_address`: Customer Default Billing Address
- `invoice.customer_default_billing_address.zip`: Zip
- `invoice.customer_default_billing_address.country`: Country
- `invoice.customer_default_billing_address.address`: Address
- `invoice.customer_default_billing_address.city`: City
- `invoice.customer_default_billing_address.phone`: Phone
- `invoice.customer_default_billing_address.city_code`: City Code
- `invoice.customer_default_billing_address.street2`: Street2
- `invoice.customer_default_billing_address.state`: State
- `invoice.customer_default_billing_address.fax`: Fax
- `invoice.customer_default_billing_address.state_code`: State Code
- `invoice.reference_invoice`: Reference Invoice
- `invoice.reference_invoice.reference_invoice_id`: Reference Invoice ID
- `invoice.includes_package_tracking_info`: Includes Package Tracking Info (boolean)
- `invoice.approvers_list`: Approvers List
- `invoice.qr_code`: QR Code
- `invoice.qr_code.qr_source`: QR Source
- `invoice.qr_code.is_qr_enabled`: Is QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_invoice_create_item`

**Create Item.** Creates an item (product or service) that can be added to invoices and estimates. Not idempotent: each call creates a new item, so use List Items first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `name` | string | yes |  | Name. Name of the item. |
| `rate` | number | yes |  | Rate. Selling price per unit. |
| `description` | string | no |  | Description. Description shown on transactions. |
| `sku` | string | no |  | SKU. Stock keeping unit, unique across items. |
| `productType` | string | no |  | Product Type. Whether the item is goods or a service. Empty = the vendor default. One of `"goods"`, `"service"`. |
| `taxId` | string | no |  | Tax ID. Tax ID. Use List Taxes to find it. |
| `isTaxable` | string | no |  | Taxable. Whether the item is taxable. Empty = the vendor default. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `item`: Item
- `item.group_id`: Group ID
- `item.item_id`: Item ID
- `item.name`: Name
- `item.sku`: SKU
- `item.brand`: Brand
- `item.manufacturer`: Manufacturer
- `item.purpose_of_use`: Purpose Of Use
- `item.item_code`: Item Code
- `item.status`: Status
- `item.source`: Source
- `item.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `item.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `item.zcrm_product_id`: Zoho CRM Product ID
- `item.crm_owner_id`: CRM Owner ID
- `item.unit`: Unit
- `item.is_receivable`: Is Receivable (boolean)
- `item.unit_id`: Unit ID
- `item.description`: Description
- `item.rate`: Rate (currency)
- `item.tax_id`: Tax ID
- `item.tax_name`: Tax Name
- `item.tax_percentage`: Tax Percentage (number)
- `item.tax_type`: Tax Type
- `item.tax_status`: Tax Status
- `item.tax_start_date`: Tax Start Date (date)
- `item.tax_end_date`: Tax End Date (date)
- `item.tax_groups_details`: Tax Groups Details
- `item.tax_country_code`: Tax Country Code
- `item.tax_information`: Tax Information
- `item.tax_information.tax_specification`: Tax Specification
- `item.tax_information.tax_specific_type`: Tax Specific Type
- `item.tax_information.end_date`: End Date (date)
- `item.tax_information.is_non_advol_tax`: Is Non Advol Tax (boolean)
- `item.tax_information.tax_groups_details`: Tax Groups Details
- `item.tax_information.type`: Type
- `item.tax_information.country_code`: Country Code
- `item.tax_information.percentage`: Percentage (number)
- `item.tax_information.id`: ID
- `item.tax_information.text`: Text
- `item.tax_information.status`: Status
- `item.tax_information.start_date`: Start Date (date)
- `item.is_tax_expired`: Is Tax Expired (boolean)
- `item.purchase_tax_information`: Purchase Tax Information
- `item.is_default_tax_applied`: Is Default Tax Applied (boolean)
- `item.associated_template_id`: Associated Template ID
- `item.documents`: Documents
- `item.purchase_description`: Purchase Description
- `item.pricebook_rate`: Price List Rate (currency)
- `item.pricing_scheme`: Pricing Scheme
- `item.price_brackets`: Price Brackets
- `item.default_price_brackets`: Default Price Brackets
- `item.default_price_brackets[].start_quantity`: Start Quantity (number)
- `item.default_price_brackets[].end_quantity`: End Quantity (number)
- `item.default_price_brackets[].pricebook_rate`: Price List Rate (currency)
- `item.sales_rate`: Sales Rate (currency)
- `item.purchase_rate`: Purchase Rate (currency)
- `item.sales_margin`: Sales Margin
- `item.created_at`: Created At (date)
- `item.created_time`: Created Time (datetime)
- `item.last_modified_time`: Last Modified Time (datetime)
- `item.track_inventory`: Track Inventory (boolean)
- `item.item_type`: Item Type
- `item.product_type`: Product Type
- `item.minimum_order_quantity`: Minimum Order Quantity
- `item.maximum_order_quantity`: Maximum Order Quantity
- `item.custom_fields`: Custom Fields
- `item.is_fulfillable`: Is Fulfillable (boolean)
- `item.attribute_name1`: Attribute Name1
- `item.attribute_name2`: Attribute Name2
- `item.attribute_name3`: Attribute Name3
- `item.attribute_option_name1`: Attribute Option Name1
- `item.attribute_option_name2`: Attribute Option Name2
- `item.attribute_option_name3`: Attribute Option Name3
- `item.sales_channels`: Sales Channels
- `item.is_modifier_item`: Is Modifier Item (boolean)
- `item.integration_references`: Integration References
- `item.has_variant`: Has Variant (boolean)
- `item.default_hosted_page_url`: Default Hosted Page URL (url)

### `zoho_invoice_create_project`

**Create Project.** Creates a project for a customer, with its billing method, budget, tasks and the first assigned user. Use List Contacts for the customer ID and List Users for the user ID. Not idempotent: each call creates a new project. May need the Projects module enabled in Preferences. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectName` | string | yes |  | Project Name. Name of the project (max 100 characters). |
| `customerId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `billingType` | string | yes |  | Billing Method. How the customer is billed for this project. One of `"fixed_cost_for_project"`, `"based_on_project_hours"`, `"based_on_staff_hours"`, `"based_on_task_hours"`. |
| `userId` | string | yes |  | User ID. ID of the user to add to the project. Use List Users to find it. |
| `description` | string | no |  | Description. Project description. |
| `rate` | number | no |  | Rate. Total project cost for "Fixed cost for project", or the hourly rate for "Based on project hours". |
| `budgetType` | string | no |  | Budget Type. How the project is budgeted. Empty = no budget. One of `"total_project_cost"`, `"total_project_hours"`, `"hours_per_task"`, `"hours_per_staff"`. |
| `budgetHours` | number | no |  | Budget Hours. Planned hours, for the "Total project hours" budget type. |
| `budgetAmount` | number | no |  | Budget Amount. Planned budget amount, for the "Total project cost" budget type. |
| `tasks` | array | no |  | Tasks. Tasks to create in the project. Each item: { `taskName`, `description`?, `rate`?, `budgetHours`? }. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `project`: Project
- `project.project_id`: Project ID
- `project.project_name`: Project Name
- `project.project_code`: Project Code
- `project.customer_id`: Customer ID
- `project.currency_id`: Currency ID
- `project.customer_name`: Customer Name
- `project.customer_first_name`: Customer First Name
- `project.customer_email`: Customer Email (email)
- `project.currency_code`: Currency Code
- `project.description`: Description
- `project.status`: Status
- `project.billing_rate_frequency`: Billing Rate Frequency
- `project.billing_type`: Billing Type
- `project.budget_type`: Budget Type
- `project.budget_amount`: Budget Amount (currency)
- `project.cost_budget_amount`: Cost Budget Amount (currency)
- `project.is_budget_threshold_notification_enabled`: Is Budget Threshold Notification Enabled (boolean)
- `project.is_client_approval_needed`: Is Client Approval Needed (boolean)
- `project.is_user_approval_needed`: Is User Approval Needed (boolean)
- `project.hours_per_day`: Hours Per Day
- `project.project_head_id`: Project Head ID
- `project.project_head_name`: Project Head Name
- `project.is_valid_project_head`: Is Valid Project Head (boolean)
- `project.budget_threshold`: Budget Threshold (number)
- `project.is_expense_inclusive`: Is Expense Inclusive (boolean)
- `project.total_hours`: Total Hours
- `project.total_amount_expense_inclusive`: Total Amount Expense Inclusive
- `project.billed_hours`: Billed Hours
- `project.un_billed_hours`: Unbilled Hours
- `project.billable_hours`: Billable Hours
- `project.non_billable_hours`: Non Billable Hours
- `project.unused_retainer_payments`: Unused Retainer Payments (currency)
- `project.has_active_recurring_profiles`: Has Active Recurring Profiles (boolean)
- `project.created_by_id`: Created By ID
- `project.last_modified_by_id`: Last Modified By ID
- `project.created_time`: Created Time (datetime)
- `project.accounts_budgets`: Accounts Budgets
- `project.tasks`: Tasks
- `project.tasks[].task_id`: Task ID
- `project.tasks[].task_name`: Task Name
- `project.tasks[].description`: Description
- `project.tasks[].rate`: Rate (currency)
- `project.tasks[].budget_hours`: Budget Hours (number)
- `project.tasks[].budget_hours_in_time`: Budget Hours In Time
- `project.tasks[].total_hours`: Total Hours
- `project.tasks[].billed_hours`: Billed Hours
- `project.tasks[].un_billed_hours`: Unbilled Hours
- `project.tasks[].billable_hours`: Billable Hours
- `project.tasks[].non_billable_hours`: Non Billable Hours
- `project.tasks[].status`: Status
- `project.tasks[].is_billable`: Is Billable (boolean)
- `project.tasks[].task_custom_fields`: Task Custom Fields
- `project.users`: Users
- `project.users[].user_id`: User ID
- `project.users[].is_current_user`: Is Current User (boolean)
- `project.users[].email`: Email (email)
- `project.users[].user_role`: User Role
- `project.users[].role_id`: Role ID
- `project.users[].status`: Status
- `project.users[].user_name`: User Name
- `project.users[].rate`: Rate (currency)
- `project.users[].budget_hours`: Budget Hours (number)
- `project.users[].budget_hours_in_time`: Budget Hours In Time
- `project.users[].total_hours`: Total Hours
- `project.users[].billed_hours`: Billed Hours
- `project.users[].un_billed_hours`: Unbilled Hours
- `project.users[].billable_hours`: Billable Hours
- `project.users[].non_billable_hours`: Non Billable Hours
- `project.users[].staff_role`: Staff Role
- `project.users[].staff_status`: Staff Status
- `project.custom_fields`: Custom Fields
- `project.documents`: Documents
- `project.total_amount`: Total Amount (currency)
- `project.billed_amount`: Billed Amount (currency)
- `project.un_billed_amount`: Unbilled Amount (currency)
- `project.billable_amount`: Billable Amount (currency)
- `project.non_billable_amount`: Non Billable Amount (currency)
- `project.rate`: Rate (currency)
- `project.budget_hours`: Budget Hours (number)
- `project.budget_hours_in_time`: Budget Hours In Time

### `zoho_invoice_create_recurring_invoice`

**Create Recurring Invoice.** Creates a recurring invoice profile for a customer that generates a new invoice every N days, weeks, months or years from the start date. Use List Contacts for the customer ID and List Items for item IDs. Not idempotent: each call creates another profile. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurrenceName` | string | yes |  | Profile Name. Unique name of the recurring invoice profile. |
| `customerId` | string | yes |  | Customer ID. Customer contact ID. Use List Contacts to find it. |
| `recurrenceFrequency` | string | yes |  | Frequency. Unit of the interval between generated invoices. One of `"days"`, `"weeks"`, `"months"`, `"years"`. |
| `repeatEvery` | number | no |  | Repeat Every. Number of frequency units between invoices, e.g. 2 with Weeks = every 2 weeks. Empty = 1. |
| `startDate` | string | no |  | Start Date. Date of the first invoice, as yyyy-mm-dd. Empty = today. |
| `endDate` | string | no |  | End Date. Date after which no more invoices are generated, as yyyy-mm-dd. Empty = never ends. |
| `referenceNumber` | string | no |  | Reference Number. Reference number such as a purchase order number. |
| `lineItems` | array | yes |  | Line Items. Lines of each generated invoice. Give an Item ID, or a Name and Rate for an ad-hoc line. Each item: { `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `discount`?, `taxId`? }. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `recurring_invoice`: Recurring Invoice
- `recurring_invoice.recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.recurrence_name`: Recurrence Name
- `recurring_invoice.reference_number`: Reference Number
- `recurring_invoice.status`: Status
- `recurring_invoice.recurrence_frequency`: Recurrence Frequency
- `recurring_invoice.repeat_every`: Repeat Every (number)
- `recurring_invoice.child_entity_type`: Child Entity Type
- `recurring_invoice.start_date`: Start Date (date)
- `recurring_invoice.end_date`: End Date (date)
- `recurring_invoice.last_sent_date`: Last Sent Date (date)
- `recurring_invoice.next_invoice_date`: Next Invoice Date (date)
- `recurring_invoice.subject_content`: Subject Content
- `recurring_invoice.payment_terms`: Payment Terms (number)
- `recurring_invoice.payment_terms_label`: Payment Terms Label
- `recurring_invoice.payment_terms_id`: Payment Terms ID
- `recurring_invoice.contact_category`: Contact Category
- `recurring_invoice.exceptions`: Exceptions
- `recurring_invoice.customer_id`: Customer ID
- `recurring_invoice.customer_name`: Customer Name
- `recurring_invoice.customer_email`: Customer Email (email)
- `recurring_invoice.customer_phone`: Customer Phone
- `recurring_invoice.customer_mobile_phone`: Customer Mobile Phone
- `recurring_invoice.company_name`: Company Name
- `recurring_invoice.contact_persons`: Contact Persons
- `recurring_invoice.contact_persons_associated`: Contact Persons Associated
- `recurring_invoice.currency_id`: Currency ID
- `recurring_invoice.price_precision`: Price Precision (number)
- `recurring_invoice.currency_code`: Currency Code
- `recurring_invoice.currency_symbol`: Currency Symbol
- `recurring_invoice.exchange_rate`: Exchange Rate (number)
- `recurring_invoice.discount`: Discount (number)
- `recurring_invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `recurring_invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `recurring_invoice.discount_type`: Discount Type
- `recurring_invoice.tax_rounding`: Tax Rounding
- `recurring_invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `recurring_invoice.paid_invoices_total`: Paid Invoices Total (currency)
- `recurring_invoice.unpaid_invoices_balance`: Unpaid Invoices Balance (currency)
- `recurring_invoice.line_items`: Line Items
- `recurring_invoice.line_items[].line_item_id`: Line Item ID
- `recurring_invoice.line_items[].item_order`: Item Order (number)
- `recurring_invoice.line_items[].description`: Description
- `recurring_invoice.line_items[].tax_id`: Tax ID
- `recurring_invoice.line_items[].tax_name`: Tax Name
- `recurring_invoice.line_items[].tax_type`: Tax Type
- `recurring_invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `recurring_invoice.line_items[].item_total`: Item Total (currency)
- `recurring_invoice.line_items[].line_item_taxes`: Line Item Taxes
- `recurring_invoice.line_items[].item_id`: Item ID
- `recurring_invoice.line_items[].name`: Name
- `recurring_invoice.line_items[].header_id`: Header ID
- `recurring_invoice.line_items[].header_name`: Header Name
- `recurring_invoice.line_items[].project_id`: Project ID
- `recurring_invoice.line_items[].rate`: Rate (currency)
- `recurring_invoice.line_items[].quantity`: Quantity (number)
- `recurring_invoice.line_items[].unit`: Unit
- `recurring_invoice.line_items[].pricebook_id`: Price List ID
- `recurring_invoice.line_items[].discount_amount`: Discount Amount (number)
- `recurring_invoice.line_items[].discount`: Discount (number)
- `recurring_invoice.line_items[].discounts`: Discounts
- `recurring_invoice.line_items[].discounts[].discount_order`: Discount Order (number)
- `recurring_invoice.line_items[].discounts[].discount_amount`: Discount Amount
- `recurring_invoice.line_items[].discounts[].discount_percent`: Discount Percent
- `recurring_invoice.line_items[].discount_account_id`: Discount Account ID
- `recurring_invoice.line_items[].discount_account_name`: Discount Account Name
- `recurring_invoice.line_items[].tds_tax_id`: TDS Tax ID
- `recurring_invoice.line_items[].tds_tax_name`: TDS Tax Name
- `recurring_invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `recurring_invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `recurring_invoice.line_items[].line_item_tds`: Line Item TDS
- `recurring_invoice.line_items[].line_item_category`: Line Item Category
- `recurring_invoice.line_items[].item_code`: Item Code
- `recurring_invoice.line_items[].item_custom_fields`: Item Custom Fields
- `recurring_invoice.line_items[].mapped_items`: Mapped Items
- `recurring_invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `recurring_invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `recurring_invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `recurring_invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `recurring_invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `recurring_invoice.bcy_total`: Total (Base Currency) (currency)
- `recurring_invoice.discount_percent`: Discount Percent (number)
- `recurring_invoice.discount_total`: Discount Total (number)
- `recurring_invoice.adjustment`: Adjustment (currency)
- `recurring_invoice.adjustment_description`: Adjustment Description
- `recurring_invoice.recurrence_preferences`: Recurrence Preferences
- `recurring_invoice.is_general_preference`: Is General Preference (boolean)
- `recurring_invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `recurring_invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `recurring_invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `recurring_invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `recurring_invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `recurring_invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `recurring_invoice.shipping_charge_tax`: Shipping Charge Tax
- `recurring_invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `recurring_invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `recurring_invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `recurring_invoice.shipping_charge`: Shipping Charge (currency)
- `recurring_invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `recurring_invoice.roundoff_value`: Roundoff Value (number)
- `recurring_invoice.transaction_rounding_type`: Transaction Rounding Type
- `recurring_invoice.rounding_mode`: Rounding Mode
- `recurring_invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `recurring_invoice.late_fee`: Late Fee
- `recurring_invoice.late_fee.name`: Name
- `recurring_invoice.late_fee.type`: Type
- `recurring_invoice.late_fee.rate`: Rate (currency)
- `recurring_invoice.late_fee.frequency_type`: Frequency Type
- `recurring_invoice.sub_total`: Sub Total (currency)
- `recurring_invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `recurring_invoice.total`: Total (currency)
- `recurring_invoice.tds_override_preference`: TDS Override Preference
- `recurring_invoice.tax_total`: Tax Total (currency)
- `recurring_invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `recurring_invoice.taxes`: Taxes
- `recurring_invoice.tds_summary`: TDS Summary
- `recurring_invoice.tds_calculation_type`: TDS Calculation Type
- `recurring_invoice.custom_fields`: Custom Fields
- `recurring_invoice.comments`: Comments
- `recurring_invoice.comments[].comment_id`: Comment ID
- `recurring_invoice.comments[].description`: Description
- `recurring_invoice.comments[].commented_by_id`: Commented By ID
- `recurring_invoice.comments[].commented_by`: Commented By
- `recurring_invoice.comments[].date`: Date (date)
- `recurring_invoice.comments[].date_description`: Date Description
- `recurring_invoice.comments[].time`: Time
- `recurring_invoice.comments[].recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.comments[].comment_type`: Comment Type
- `recurring_invoice.comments[].operation_type`: Operation Type
- `recurring_invoice.comments[].transaction_id`: Transaction ID
- `recurring_invoice.comments[].transaction_type`: Transaction Type
- `recurring_invoice.payment_options`: Payment Options
- `recurring_invoice.payment_options.payment_gateways`: Payment Gateways
- `recurring_invoice.billing_address`: Billing Address
- `recurring_invoice.billing_address.attention`: Attention
- `recurring_invoice.billing_address.address`: Address
- `recurring_invoice.billing_address.street2`: Street2
- `recurring_invoice.billing_address.city`: City
- `recurring_invoice.billing_address.state`: State
- `recurring_invoice.billing_address.country`: Country
- `recurring_invoice.billing_address.phone`: Phone
- `recurring_invoice.billing_address.fax`: Fax
- `recurring_invoice.billing_address.zip`: Zip
- `recurring_invoice.shipping_address`: Shipping Address
- `recurring_invoice.shipping_address.attention`: Attention
- `recurring_invoice.shipping_address.address`: Address
- `recurring_invoice.shipping_address.street2`: Street2
- `recurring_invoice.shipping_address.city`: City
- `recurring_invoice.shipping_address.state`: State
- `recurring_invoice.shipping_address.country`: Country
- `recurring_invoice.shipping_address.phone`: Phone
- `recurring_invoice.shipping_address.fax`: Fax
- `recurring_invoice.shipping_address.zip`: Zip
- `recurring_invoice.dispatch_from_address`: Dispatch From Address
- `recurring_invoice.template_id`: Template ID
- `recurring_invoice.template_name`: Template Name
- `recurring_invoice.notes`: Notes
- `recurring_invoice.terms`: Terms
- `recurring_invoice.actual_child_invoices_count`: Actual Child Invoices Count (number)
- `recurring_invoice.manual_child_invoices_count`: Manual Child Invoices Count (number)
- `recurring_invoice.unpaid_child_invoices_count`: Unpaid Child Invoices Count
- `recurring_invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `recurring_invoice.salesperson_id`: Salesperson ID
- `recurring_invoice.salesperson_name`: Salesperson Name
- `recurring_invoice.created_time`: Created Time (datetime)
- `recurring_invoice.last_modified_time`: Last Modified Time (datetime)
- `recurring_invoice.created_by_id`: Created By ID
- `recurring_invoice.last_modified_by_id`: Last Modified By ID
- `recurring_invoice.project_details`: Project Details
- `recurring_invoice.registration_details`: Registration Details

### `zoho_invoice_create_task`

**Create Task.** Adds a task to a project; time entries are logged against tasks. Use List Projects to find the project ID. Not idempotent: each call creates another task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskName` | string | yes |  | Task Name. Name of the task. |
| `description` | string | no |  | Description. Task description. |
| `rate` | number | no |  | Rate. Hourly rate, used when the project bills based on task hours. |
| `budgetHours` | number | no |  | Budget Hours. Planned hours for the task. |

Output fields:

- `message`: Message
- `task`: Task
- `task.project_id`: Project ID
- `task.project_name`: Project Name
- `task.task_id`: Task ID
- `task.task_name`: Task Name
- `task.description`: Description
- `task.rate`: Rate (currency)
- `task.status`: Status
- `task.is_billable`: Is Billable (boolean)
- `task.task_custom_fields`: Task Custom Fields

### `zoho_invoice_create_tax_group`

**Create Tax Group.** Creates a tax group that applies several existing taxes together on a line item. Use List Taxes to find the tax IDs. Needs the Admin role. Not idempotent: each call creates a new group. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxGroupName` | string | yes |  | Tax Group Name. Name of the tax group. |
| `taxes` | string | yes |  | Tax IDs. Comma-separated IDs of the taxes in the group. Use List Taxes to find them. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `tax_group`: Tax Group
- `tax_group.tax_group_id`: Tax Group ID
- `tax_group.tax_type`: Tax Type
- `tax_group.tax_group_name`: Tax Group Name
- `tax_group.tax_group_percentage`: Tax Group Percentage (number)
- `tax_group.taxes`: Taxes
- `tax_group.taxes[].tax_id`: Tax ID
- `tax_group.taxes[].tax_display_name`: Tax Display Name
- `tax_group.taxes[].tax_name`: Tax Name
- `tax_group.taxes[].tax_percentage`: Tax Percentage (number)
- `tax_group.taxes[].tax_type`: Tax Type
- `tax_group.taxes[].tax_specific_type`: Tax Specific Type
- `tax_group.taxes[].start_date`: Start Date (date)
- `tax_group.taxes[].end_date`: End Date (date)
- `tax_group.taxes[].status`: Status
- `tax_group.status`: Status
- `tax_group.start_date`: Start Date (date)
- `tax_group.end_date`: End Date (date)

### `zoho_invoice_create_tax`

**Create Tax.** Creates a tax rate that can be applied to line items and grouped with Create Tax Group. Needs the Admin role. Not idempotent: each call creates a new tax. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxName` | string | yes |  | Tax Name. Name of the tax, e.g. "VAT". |
| `taxPercentage` | number | yes |  | Tax Percentage. Rate in percent, e.g. 20 for 20%. |
| `taxType` | string | no |  | Tax Type. Regular tax or compound tax (applied on top of other taxes). Empty = the vendor default (tax). One of `"tax"`, `"compound_tax"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `tax`: Tax
- `tax.tax_id`: Tax ID
- `tax.tax_display_name`: Tax Display Name
- `tax.tax_name`: Tax Name
- `tax.tax_percentage`: Tax Percentage (number)
- `tax.tax_type`: Tax Type
- `tax.tax_specific_type`: Tax Specific Type
- `tax.tax_specification`: Tax Specification
- `tax.diff_rate_reason`: Diff Rate Reason
- `tax.start_date`: Start Date (date)
- `tax.end_date`: End Date (date)
- `tax.status`: Status
- `tax.description`: Description
- `tax.reference_id`: Reference ID

### `zoho_invoice_create_time_entry`

**Create Time Entry.** Logs time a user spent on a project task, as a duration or a begin and end time, or starts a timer. Use List Projects for the project ID, List Tasks for the task ID and List Project Users for the user ID. Not idempotent: each call logs another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Project task ID. Use List Tasks to find it. |
| `userId` | string | yes |  | User ID. ID of a user on the project. Use List Project Users to find it. |
| `logDate` | string | yes |  | Date. Day the time was spent, as yyyy-mm-dd. |
| `logTime` | string | no |  | Duration. Time spent, as HH:mm. Send this or Begin Time and End Time. |
| `beginTime` | string | no |  | Begin Time. Time the work started, as HH:mm. |
| `endTime` | string | no |  | End Time. Time the work ended, as HH:mm. |
| `isBillable` | string | no |  | Billable. Whether the time can be billed to the customer. Empty = the vendor default. One of `"true"`, `"false"`. |
| `notes` | string | no |  | Notes. Notes about the work done. |
| `startTimer` | string | no |  | Start Timer. Yes to start a running timer on this entry instead of logging a fixed duration. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_deactivate_project`

**Deactivate Project.** Marks a project as inactive so no new time is logged against it, keeping its history; undo with Activate Project. Use List Projects to find the ID. Repeating it leaves the project inactive. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_contact_address`

**Delete Contact Address.** Permanently deletes one additional address of a contact. Use List Contact Addresses to find the address ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `addressId` | string | yes |  | Address ID. Additional address ID. Use List Contact Addresses to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_contact_person`

**Delete Contact Person.** Permanently deletes one contact person. Use List Contact Persons to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID. Use List Contact Persons to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_contact`

**Delete Contact.** Permanently deletes a contact. Use List Contacts to find the ID. To hide a contact but keep it, use Mark Contact Inactive instead. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_credit_note_comment`

**Delete Credit Note Comment.** Deletes one comment from a credit note. Use List Credit Notes for the credit note ID and List Credit Note Comments for the comment ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Credit Note Comments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_credit_note_refund`

**Delete Credit Note Refund.** Deletes a credit note refund, returning its amount to the credit note's balance. Use List Credit Notes for the credit note ID and List Credit Note Refunds for the refund ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `refundId` | string | yes |  | Refund ID. Credit note refund ID. Use List Credit Note Refunds to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_credit_note`

**Delete Credit Note.** Permanently deletes a credit note. Use List Credit Notes to find the ID. Prefer Void Credit Note to keep a record. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_currency`

**Delete Currency.** Permanently removes a currency from the organization; the base currency and currencies used on transactions cannot be deleted. Use List Currencies to find the ID. Needs the Admin role. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_customer_payment_refund`

**Delete Customer Payment Refund.** Deletes a customer payment refund, returning its amount to the payment's unused balance. Use List Customer Payments for the payment ID and List Customer Payment Refunds for the refund ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `refundId` | string | yes |  | Refund ID. Customer payment refund ID. Use List Customer Payment Refunds to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_customer_payment`

**Delete Customer Payment.** Permanently deletes a customer payment; the invoices it paid become unpaid again. Use List Customer Payments to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_employee`

**Delete Employee.** Permanently deletes an employee record. Use List Employees to find the ID. Needs the Admin role. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `employeeId` | string | yes |  | Employee ID. Employee ID. Use List Employees to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_estimate_comment`

**Delete Estimate Comment.** Permanently deletes one comment from an estimate. Use List Estimates for the estimate ID and List Estimate Comments for the comment ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Estimate Comments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_estimate`

**Delete Estimate.** Permanently deletes an estimate. Use List Estimates to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_exchange_rate`

**Delete Exchange Rate.** Permanently removes an exchange rate from a currency. Use List Currencies for the currency ID and List Exchange Rates for the exchange rate ID. Needs the Admin role. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `exchangeRateId` | string | yes |  | Exchange Rate ID. Exchange rate ID. Use List Exchange Rates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_expense_category`

**Delete Expense Category.** Permanently deletes an expense category. Use List Expense Categories to find the ID. Categories used by expenses cannot be deleted; use Mark Expense Category Inactive instead. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseCategoryId` | string | yes |  | Expense Category ID. Expense category ID. Use List Expense Categories to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_expense`

**Delete Expense.** Permanently deletes an expense. Use List Expenses to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseId` | string | yes |  | Expense ID. Expense ID. Use List Expenses to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_invoice_attachment`

**Delete Invoice Attachment.** Permanently removes the file attached to an invoice. Use List Invoices to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_invoice_comment`

**Delete Invoice Comment.** Permanently deletes a comment from an invoice. Use List Invoices for the invoice ID and List Invoice Comments for the comment ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Invoice Comments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_invoice_payment`

**Delete Invoice Payment.** Removes a payment applied to an invoice so the amount is due again; the customer payment itself is not deleted. Use List Invoices for the invoice ID and List Invoice Payments for the invoice_payment_id. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `invoicePaymentId` | string | yes |  | Invoice Payment ID. invoice_payment_id of the applied payment. Use List Invoice Payments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_invoice`

**Delete Invoice.** Permanently deletes an invoice. Use List Invoices to find the ID. Prefer Void Invoice to keep a record. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_item`

**Delete Item.** Permanently deletes an item. Use List Items to find the ID. Items used in transactions cannot be deleted; use Mark Item Inactive instead. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `itemId` | string | yes |  | Item ID. Item ID. Use List Items to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_project_comment`

**Delete Project Comment.** Permanently deletes one comment from a project. Use List Projects for the project ID and List Project Comments for the comment ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Project Comments to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_project`

**Delete Project.** Permanently deletes a project with its tasks. Use List Projects to find the ID. Prefer Deactivate Project to keep the history. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_recurring_invoice`

**Delete Recurring Invoice.** Permanently deletes a recurring invoice profile so no more invoices are generated from it; invoices already created stay. Use Stop Recurring Invoice instead to pause it. Use List Recurring Invoices to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_task`

**Delete Task.** Permanently deletes one task from a project. Use List Projects for the project ID and List Tasks for the task ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Project task ID. Use List Tasks to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_tax_group`

**Delete Tax Group.** Permanently deletes a tax group; the taxes in it are kept. Use List Taxes to find the ID; use Delete Tax for a single tax. Needs the Admin role. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxGroupId` | string | yes |  | Tax Group ID. Tax group ID. Use List Taxes to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_tax`

**Delete Tax.** Permanently deletes a tax; a tax used on transactions cannot be deleted. Use List Taxes to find the ID; use Delete Tax Group for a tax group. Needs the Admin role. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxId` | string | yes |  | Tax ID. Tax ID. Use List Taxes to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_delete_time_entry`

**Delete Time Entry.** Permanently deletes one time entry. Use List Time Entries to find the ID. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |

Output fields:

- `message`: Message
- `data`: Data

### `zoho_invoice_disable_contact_payment_reminders`

**Disable Contact Payment Reminders.** Turns off automated payment reminder emails for one contact; re-enable with Enable Contact Payment Reminders. Use List Contacts to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_disable_invoice_payment_reminder`

**Disable Invoice Payment Reminder.** Stops automated payment reminders for one invoice; manual reminders can still be sent with Send Invoice Payment Reminder. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_email_contact_statement`

**Email Contact Statement.** Sends a real email with the contact's account statement PDF for a date range (default: the current month). Use List Contacts to find the contact ID, and Get Contact Statement Email Content for the default subject, body and recipients. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `startDate` | string | no |  | Start Date. Statement start date, yyyy-mm-dd. Empty with End Date empty = the current month. |
| `endDate` | string | no |  | End Date. Statement end date, yyyy-mm-dd. |
| `toMailIds` | array | yes |  | To. Recipient email addresses. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | yes |  | Subject. Email subject. |
| `body` | string | yes |  | Body. Email body. HTML is allowed. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Send from the organization's email address instead of the user's. Empty = the vendor default. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message

### `zoho_invoice_email_contact`

**Email Contact.** Sends a real email to a contact from Zoho Invoice, optionally with their statement PDF attached. Use List Contacts to find the contact ID. To send only a statement for a date range use Email Contact Statement. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `toMailIds` | array | yes |  | To. Recipient email addresses. |
| `subject` | string | yes |  | Subject. Email subject. |
| `body` | string | yes |  | Body. Email body. HTML is allowed. |
| `sendCustomerStatement` | string | no |  | Attach Statement. Attach the contact's statement PDF. Empty = no. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message

### `zoho_invoice_email_credit_note`

**Email Credit Note.** Sends a real email with the credit note to the given recipients. Use List Credit Notes to find the ID. Not idempotent: every call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `toMailIds` | array | yes |  | To. Recipient email addresses. |
| `ccMailIds` | array | no |  | CC. CC email addresses. |
| `subject` | string | yes |  | Subject. Email subject. |
| `body` | string | yes |  | Body. Email body (HTML allowed). |

Output fields:

- `message`: Message

### `zoho_invoice_email_estimate`

**Email Estimate.** Sends a real email with the estimate to the given recipients and marks it as sent. Use Get Estimate Email Content to preview the default subject and body, Mark Estimate as Sent to change the status without emailing, and Email Multiple Estimates for several at once. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `toMailIds` | array | yes |  | To. Recipient email addresses. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | no |  | Subject. Email subject. Empty = the default template subject. |
| `body` | string | no |  | Body. Email body; HTML is allowed. Empty = the default template body. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes to send from the organization's email address instead of the user's. Empty = the vendor default. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message

### `zoho_invoice_email_invoice`

**Email Invoice.** Sends a real email with the invoice to the given addresses and marks a draft invoice as sent. Use Get Invoice Email Content for the default subject and body,. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `toMailIds` | array | yes |  | To. Email addresses to send the invoice to. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | no |  | Subject. Email subject. Empty = the default invoice email subject. |
| `body` | string | no |  | Body. Email body (HTML allowed). Empty = the default invoice email body. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes to send from the organization email address instead of the user email. One of `"true"`, `"false"`. |
| `sendAttachment` | string | no |  | Attach Invoice File. Yes to include the file attached to the invoice. One of `"true"`, `"false"`. |
| `sendCustomerStatement` | string | no |  | Attach Customer Statement. Yes to include the customer statement PDF. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `is_first_email`: Is First Email (boolean)

### `zoho_invoice_email_multiple_estimates`

**Email Multiple Estimates.** Sends real emails for several estimates at once, each to its customer's contacts with the default template. Use Email Estimate to choose recipients or text for one estimate. Use List Estimates to find the IDs. Not idempotent: each call sends the emails again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateIds` | array | yes |  | Estimate IDs. IDs of the estimates to email. Use List Estimates to find them. |

Output fields:

- `message`: Message

### `zoho_invoice_enable_contact_payment_reminders`

**Enable Contact Payment Reminders.** Turns on automated payment reminder emails for one contact, using the reminders configured in the organization. Use List Contacts to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_enable_contact_portal_access`

**Enable Contact Portal Access.** Enables client portal access for the given contact persons of a contact and sends each of them a real portal invitation email. Use List Contacts for the contact ID and List Contact Persons for the person IDs; each person needs an email address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `contactPersonIds` | array | yes |  | Contact Person IDs. IDs of the contact persons to invite. Use List Contact Persons to find them. |

Output fields:

- `message`: Message

### `zoho_invoice_enable_invoice_payment_reminder`

**Enable Invoice Payment Reminder.** Turns on the organization automated payment reminders for one invoice. Reminders only go out if they are configured in the organization settings. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_export_estimates_pdf`

**Export Estimates as PDF.** Renders the given estimates into one PDF file and returns it as a file reference that later steps can attach or upload. Use List Estimates to find the IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateIds` | array | yes |  | Estimate IDs. IDs of the estimates to export. Use List Estimates to find them. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `zoho_invoice_export_invoices_pdf`

**Export Invoices as PDF.** Exports up to 25 invoices into a single PDF file and returns the stored file. Use it for one invoice too. Use List Invoices to find the IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceIds` | array | yes |  | Invoice IDs. IDs of the invoices to export (1-25). Use List Invoices to find them. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `zoho_invoice_get_contact_person`

**Get Contact Person.** Returns one contact person by ID: name, email, phones, job and portal status. Use List Contacts for the contact ID and List Contact Persons for the person ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID. Use List Contact Persons to find it. |

Output fields:

- `message`: Message
- `contact_person`: Contact Person
- `contact_person.contact_id`: Contact ID
- `contact_person.contact_person_id`: Contact Person ID
- `contact_person.zcrm_contact_id`: Zoho CRM Contact ID
- `contact_person.salutation`: Salutation
- `contact_person.first_name`: First Name
- `contact_person.last_name`: Last Name
- `contact_person.email`: Email (email)
- `contact_person.phone`: Phone
- `contact_person.mobile`: Mobile
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Is Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Is Added In Portal (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contact Person Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Is Email Enabled (boolean)

### `zoho_invoice_get_contact_statement_email_content`

**Get Contact Statement Email Content.** Returns the default subject, body, sender options and recipients Zoho would use to email a contact's statement for a date range, without sending anything. Use it before Email Contact Statement. Use List Contacts to find the contact ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `startDate` | string | no |  | Start Date. Statement start date, yyyy-mm-dd. Empty with End Date empty = the current month. |
| `endDate` | string | no |  | End Date. Statement end date, yyyy-mm-dd. |

Output fields:

- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.contact_name`: Contact Name
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.bcc_mails`: BCC Mails
- `data.subject`: Subject
- `data.file_name`: File Name
- `data.filter_by`: Filter By
- `data.contact_id`: Contact ID
- `data.bcc_mails_str`: BCC Mails (Text)
- `data.body`: Body
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Email Template Documents
- `data.to_mails_str`: To Mails (Text) (email)
- `data.cc_mails_list`: CC Mails List
- `data.error_list`: Error List
- `data.translated_languages`: Translated Languages
- `data.translated_languages[].language_code`: Language Code
- `data.translated_languages[].is_selected`: Is Selected (boolean)
- `data.cc_mails_str`: CC Mails (Text)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Is Org Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)
- `data.emailtemplates`: Email Templates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address

### `zoho_invoice_get_contact`

**Get Contact.** Returns one contact by ID with its addresses, contact persons, currency, payment terms and balances. Use List Contacts to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Is Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Is Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: Is CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `contact.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (currency)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Is SMS Enabled (boolean)
- `contact.is_consent_agreed`: Is Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: MSME Type
- `contact.is_valid_udyam_no`: Is Valid Udyam No
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: ACH Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state`: State
- `contact.billing_address.country`: Country
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.zip`: Zip
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state`: State
- `contact.shipping_address.country`: Country
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.county`: County
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].is_added_in_portal`: Is Added In Portal (boolean)
- `contact.contact_persons[].is_primary_contact`: Is Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Is Portal Invitation Accepted (boolean)
- `contact.contact_persons[].contactperson_custom_fields`: Contact Person Custom Fields
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Is Portal MFA Enabled (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Is SMS Enabled For Cp (boolean)
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Price List ID
- `contact.pricebook_name`: Price List Name
- `contact.default_templates`: Default Templates
- `contact.default_templates.statement_template_id`: Statement Template ID
- `contact.default_templates.statement_template_name`: Statement Template Name
- `contact.default_templates.invoice_template_id`: Invoice Template ID
- `contact.default_templates.invoice_template_name`: Invoice Template Name
- `contact.default_templates.bill_template_id`: Bill Template ID
- `contact.default_templates.bill_template_name`: Bill Template Name
- `contact.default_templates.estimate_template_id`: Estimate Template ID
- `contact.default_templates.estimate_template_name`: Estimate Template Name
- `contact.default_templates.creditnote_template_id`: Credit Note Template ID
- `contact.default_templates.creditnote_template_name`: Credit Note Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank-You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank-You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank-You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank-You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: UPI Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: VPA List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Is Base Currency (boolean)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Is Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_invoice_get_credit_note_email_history`

**Get Credit Note Email History.** Lists every email sent for a credit note with recipients, subject and send time. Use List Credit Notes to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message
- `email_history`: Email History
- `email_history[].mailhistory_id`: Mail History ID
- `email_history[].from`: From (email)
- `email_history[].to_mail_ids`: To Mail IDs (email)
- `email_history[].subject`: Subject
- `email_history[].date`: Date (date)
- `email_history[].type`: Type (number)

### `zoho_invoice_get_credit_note_refund`

**Get Credit Note Refund.** Returns one credit note refund: date, refund mode, reference and amount. Use List Credit Notes for the credit note ID and List Credit Note Refunds for the refund ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `refundId` | string | yes |  | Refund ID. Credit note refund ID. Use List Credit Note Refunds to find it. |

Output fields:

- `message`: Message
- `creditnote_refund`: Credit Note Refund
- `creditnote_refund.creditnote_refund_id`: Credit Note Refund ID
- `creditnote_refund.creditnote_id`: Credit Note ID
- `creditnote_refund.date`: Date (date)
- `creditnote_refund.refund_mode`: Refund Mode
- `creditnote_refund.reference_number`: Reference Number
- `creditnote_refund.amount`: Amount (currency)
- `creditnote_refund.exchange_rate`: Exchange Rate (number)
- `creditnote_refund.description`: Description
- `creditnote_refund.status`: Status
- `creditnote_refund.customer_id`: Customer ID
- `creditnote_refund.customer_name`: Customer Name
- `creditnote_refund.email`: Email
- `creditnote_refund.price_precision`: Price Precision (number)
- `creditnote_refund.currency_code`: Currency Code
- `creditnote_refund.currency_symbol`: Currency Symbol
- `creditnote_refund.created_by_id`: Created By ID
- `creditnote_refund.last_modified_by_id`: Last Modified By ID
- `creditnote_refund.created_date`: Created Date (number)
- `creditnote_refund.creditnote`: Credit Note
- `creditnote_refund.creditnote.creditnote_id`: Credit Note ID
- `creditnote_refund.creditnote.creditnote_number`: Credit Note Number
- `creditnote_refund.creditnote.date`: Date (date)
- `creditnote_refund.creditnote.amount`: Amount (currency)
- `creditnote_refund.creditnote.refund_amount`: Refund Amount (currency)
- `creditnote_refund.creditnote.balance_amount`: Balance Amount (currency)
- `creditnote_refund.rounding_mode`: Rounding Mode

### `zoho_invoice_get_credit_note`

**Get Credit Note.** Returns one credit note by ID with its customer, line items (with line_item_id), totals, balance and status. Use List Credit Notes to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message
- `creditnote`: Credit Note
- `creditnote.creditnote_id`: Credit Note ID
- `creditnote.creditnote_number`: Credit Note Number
- `creditnote.date`: Date (date)
- `creditnote.module_id`: Module ID
- `creditnote.sub_module_details`: Sub Module Details
- `creditnote.status`: Status
- `creditnote.issued_date`: Issued Date (date)
- `creditnote.reference_number`: Reference Number
- `creditnote.is_emailed`: Is Emailed (boolean)
- `creditnote.notes`: Notes
- `creditnote.terms`: Terms
- `creditnote.created_time`: Created Time (datetime)
- `creditnote.created_by_id`: Created By ID
- `creditnote.last_modified_by_id`: Last Modified By ID
- `creditnote.last_modified_time`: Last Modified Time (datetime)
- `creditnote.subject_content`: Subject Content
- `creditnote.created_by_name`: Created By Name
- `creditnote.invoice_id`: Invoice ID
- `creditnote.sales_channel`: Sales Channel
- `creditnote.invoices_credited`: Invoices Credited
- `creditnote.customer_id`: Customer ID
- `creditnote.customer_name`: Customer Name
- `creditnote.is_viewed_by_client`: Is Viewed By Client (boolean)
- `creditnote.client_viewed_time`: Client Viewed Time (datetime)
- `creditnote.contact_persons`: Contact Persons
- `creditnote.contact_persons_associated`: Contact Persons Associated
- `creditnote.salesperson_id`: Salesperson ID
- `creditnote.salesperson_name`: Salesperson Name
- `creditnote.tds_calculation_type`: TDS Calculation Type
- `creditnote.contact_category`: Contact Category
- `creditnote.tax_rounding`: Tax Rounding
- `creditnote.tds_override_preference`: TDS Override Preference
- `creditnote.exceptions`: Exceptions
- `creditnote.current_sub_status_id`: Current Sub Status ID
- `creditnote.current_sub_status`: Current Sub Status
- `creditnote.sub_statuses`: Sub Statuses
- `creditnote.template_id`: Template ID
- `creditnote.template_type`: Template Type
- `creditnote.template_name`: Template Name
- `creditnote.currency_id`: Currency ID
- `creditnote.currency_code`: Currency Code
- `creditnote.currency_symbol`: Currency Symbol
- `creditnote.exchange_rate`: Exchange Rate (number)
- `creditnote.price_precision`: Price Precision (number)
- `creditnote.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `creditnote.discount`: Discount (number)
- `creditnote.discount_applied_on_amount`: Discount Applied On Amount (number)
- `creditnote.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `creditnote.discount_type`: Discount Type
- `creditnote.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `creditnote.ewaybills`: E-Way Bills
- `creditnote.dispatch_from_address`: Dispatch From Address
- `creditnote.line_items`: Line Items
- `creditnote.line_items[].line_item_id`: Line Item ID
- `creditnote.line_items[].item_order`: Item Order (number)
- `creditnote.line_items[].description`: Description
- `creditnote.line_items[].tax_id`: Tax ID
- `creditnote.line_items[].tax_name`: Tax Name
- `creditnote.line_items[].tax_type`: Tax Type
- `creditnote.line_items[].tax_percentage`: Tax Percentage (number)
- `creditnote.line_items[].item_total`: Item Total (currency)
- `creditnote.line_items[].line_item_taxes`: Line Item Taxes
- `creditnote.line_items[].item_id`: Item ID
- `creditnote.line_items[].name`: Name
- `creditnote.line_items[].internal_name`: Internal Name
- `creditnote.line_items[].invoice_id`: Invoice ID
- `creditnote.line_items[].invoice_item_id`: Invoice Item ID
- `creditnote.line_items[].quantity`: Quantity (number)
- `creditnote.line_items[].pricing_scheme`: Pricing Scheme
- `creditnote.line_items[].unit`: Unit
- `creditnote.line_items[].item_custom_fields`: Item Custom Fields
- `creditnote.line_items[].line_item_category`: Line Item Category
- `creditnote.line_items[].project_id`: Project ID
- `creditnote.line_items[].pricebook_id`: Price List ID
- `creditnote.line_items[].discount_amount`: Discount Amount (number)
- `creditnote.line_items[].discount`: Discount (number)
- `creditnote.line_items[].discounts`: Discounts
- `creditnote.line_items[].discount_account_id`: Discount Account ID
- `creditnote.line_items[].discount_account_name`: Discount Account Name
- `creditnote.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `creditnote.line_items[].rate`: Rate (currency)
- `creditnote.line_items[].sales_margin`: Sales Margin
- `creditnote.line_items[].tds_tax_id`: TDS Tax ID
- `creditnote.line_items[].tds_tax_name`: TDS Tax Name
- `creditnote.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `creditnote.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `creditnote.line_items[].line_item_tds`: Line Item TDS
- `creditnote.line_items[].item_type`: Item Type
- `creditnote.line_items[].item_code`: Item Code
- `creditnote.line_items[].is_credit_only_item`: Is Credit Only Item (boolean)
- `creditnote.line_items[].mapped_items`: Mapped Items
- `creditnote.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `creditnote.submitter_id`: Submitter ID
- `creditnote.approver_id`: Approver ID
- `creditnote.submitted_date`: Submitted Date (date)
- `creditnote.submitted_by`: Submitted By
- `creditnote.submitted_by_name`: Submitted By Name
- `creditnote.submitted_by_email`: Submitted By Email
- `creditnote.documents`: Documents
- `creditnote.custom_fields`: Custom Fields
- `creditnote.shipping_charge_tax_id`: Shipping Charge Tax ID
- `creditnote.shipping_charge_tax_name`: Shipping Charge Tax Name
- `creditnote.shipping_charge_tax_type`: Shipping Charge Tax Type
- `creditnote.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `creditnote.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `creditnote.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `creditnote.shipping_charge_tax`: Shipping Charge Tax
- `creditnote.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `creditnote.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `creditnote.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `creditnote.shipping_charge_account_id`: Shipping Charge Account ID
- `creditnote.shipping_charge_account_name`: Shipping Charge Account Name
- `creditnote.shipping_charge`: Shipping Charge (currency)
- `creditnote.shipping_charge_taxes`: Shipping Charge Taxes
- `creditnote.adjustment`: Adjustment (currency)
- `creditnote.adjustment_description`: Adjustment Description
- `creditnote.roundoff_value`: Roundoff Value (number)
- `creditnote.transaction_rounding_type`: Transaction Rounding Type
- `creditnote.rounding_mode`: Rounding Mode
- `creditnote.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `creditnote.sub_total`: Sub Total (currency)
- `creditnote.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `creditnote.tax_total`: Tax Total (currency)
- `creditnote.total`: Total (currency)
- `creditnote.total_credits_used`: Total Credits Used (currency)
- `creditnote.total_refunded_amount`: Total Refunded Amount (currency)
- `creditnote.balance`: Balance (currency)
- `creditnote.taxes`: Taxes
- `creditnote.computation_type`: Computation Type
- `creditnote.tds_summary`: TDS Summary
- `creditnote.creditnote_refunds`: Credit Note Refunds
- `creditnote.billing_address`: Billing Address
- `creditnote.billing_address.attention`: Attention
- `creditnote.billing_address.address`: Address
- `creditnote.billing_address.street2`: Street2
- `creditnote.billing_address.city`: City
- `creditnote.billing_address.state`: State
- `creditnote.billing_address.country`: Country
- `creditnote.billing_address.phone`: Phone
- `creditnote.billing_address.fax`: Fax
- `creditnote.billing_address.zip`: Zip
- `creditnote.shipping_address`: Shipping Address
- `creditnote.shipping_address.attention`: Attention
- `creditnote.shipping_address.address`: Address
- `creditnote.shipping_address.street2`: Street2
- `creditnote.shipping_address.city`: City
- `creditnote.shipping_address.state`: State
- `creditnote.shipping_address.country`: Country
- `creditnote.shipping_address.phone`: Phone
- `creditnote.shipping_address.fax`: Fax
- `creditnote.shipping_address.zip`: Zip
- `creditnote.approvers_list`: Approvers List
- `creditnote.registration_details`: Registration Details

### `zoho_invoice_get_currency`

**Get Currency.** Returns one currency by ID: code, symbol, precision, format and whether it is the base currency. Use List Currencies to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |

Output fields:

- `message`: Message
- `currency`: Currency
- `currency.currency_id`: Currency ID
- `currency.currency_code`: Currency Code
- `currency.currency_name`: Currency Name
- `currency.currency_symbol`: Currency Symbol
- `currency.price_precision`: Price Precision (number)
- `currency.currency_format`: Currency Format
- `currency.is_base_currency`: Is Base Currency (boolean)
- `currency.auto_exchange_rate_enabled`: Auto Exchange Rate Enabled (boolean)

### `zoho_invoice_get_current_user`

**Get Current User.** Returns the connected user in the given organization: user_id, name, email, role and status. Use it to find your own user ID for time entries and project assignments. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `user`: User
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.user_role`: User Role
- `user.role_id`: Role ID
- `user.name`: Name
- `user.is_super_admin`: Is Super Admin (boolean)
- `user.source`: Source
- `user.email_ids`: Email IDs
- `user.email_ids[].is_selected`: Is Selected (boolean)
- `user.email_ids[].email`: Email (email)
- `user.status`: Status
- `user.iam_contact_email`: Iam Contact Email (email)
- `user.mobile`: Mobile
- `user.iam_contact_mobile`: Iam Contact Mobile
- `user.invitation_status`: Invitation Status
- `user.invitation_type`: Invitation Type
- `user.user_type`: User Type
- `user.custom_fields`: Custom Fields
- `user.created_time`: Created Time (datetime)
- `user.role`: Role
- `user.role.role`: Role
- `user.role.role.role_name`: Role Name
- `user.role.role.permissions`: Permissions
- `user.role.role.permissions[].full_access`: Full Access (boolean)
- `user.role.role.permissions[].entity`: Entity
- `user.role.role.description`: Description
- `user.role.role.display_name`: Display Name
- `user.role.role_id`: Role ID
- `user.role.name`: Name
- `user.role.email`: Email (email)
- `user.role.zuid`: ZUID
- `user.is_claimant`: Is Claimant (boolean)
- `user.is_employee`: Is Employee (boolean)
- `user.billing_rate`: Billing Rate (currency)
- `user.is_customer_segmented`: Is Customer Segmented (boolean)
- `user.is_vendor_segmented`: Is Vendor Segmented (boolean)
- `user.is_accountant`: Is Accountant (boolean)
- `user.roles`: Roles
- `user.roles[].role_name`: Role Name
- `user.roles[].app_source`: App Source (number)
- `user.roles[].access_type`: Access Type
- `user.roles[].role_type`: Role Type
- `user.roles[].role_id`: Role ID
- `user.roles[].description`: Description
- `user.roles[].is_current_role`: Is Current Role (boolean)
- `user.is_associated_for_approval`: Is Associated For Approval (boolean)
- `user.is_associated_with_org_email`: Is Associated With Org Email (boolean)
- `user.associated_clients`: Associated Clients

### `zoho_invoice_get_customer_payment_refund`

**Get Customer Payment Refund.** Returns one customer payment refund: date, refund mode, reference and amount. Use List Customer Payments for the payment ID and List Customer Payment Refunds for the refund ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `refundId` | string | yes |  | Refund ID. Customer payment refund ID. Use List Customer Payment Refunds to find it. |

Output fields:

- `message`: Message
- `payment_refund`: Payment Refund
- `payment_refund.payment_refund_id`: Payment Refund ID
- `payment_refund.payment_id`: Payment ID
- `payment_refund.date`: Date (date)
- `payment_refund.created_time`: Created Time (datetime)
- `payment_refund.refund_mode`: Refund Mode
- `payment_refund.reference_number`: Reference Number
- `payment_refund.amount`: Amount (currency)
- `payment_refund.exchange_rate`: Exchange Rate (number)
- `payment_refund.description`: Description
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_invoice_get_customer_payment`

**Get Customer Payment.** Returns one customer payment by ID with amount, mode, date, customer and the invoices it was applied to. Use List Customer Payments to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |

Output fields:

- `message`: Message
- `payment`: Payment
- `payment.payment_id`: Payment ID
- `payment.payment_number`: Payment Number
- `payment.sales_channel`: Sales Channel
- `payment.account_identifier`: Account Identifier
- `payment.payment_link_id`: Payment Link ID
- `payment.created_by`: Created By
- `payment.created_time`: Created Time (datetime)
- `payment.updated_time`: Updated Time (datetime)
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.beat_id`: Beat ID
- `payment.beat_number`: Beat Number
- `payment.journey_plan_id`: Journey Plan ID
- `payment.sales_person_id`: Sales Person ID
- `payment.sales_person_name`: Sales Person Name
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Amount (Base Currency) (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `payment.tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Is ONDC Channel (boolean)
- `payment.is_paid_via_check`: Is Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (currency)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Mail (boolean)
- `payment.is_payment_details_required`: Is Payment Details Required (boolean)
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.payment_refunds`: Payment Refunds
- `payment.payment_refunds[].payment_refund_id`: Payment Refund ID
- `payment.payment_refunds[].date`: Date (date)
- `payment.payment_refunds[].refund_mode`: Refund Mode
- `payment.payment_refunds[].reference_number`: Reference Number
- `payment.payment_refunds[].description`: Description
- `payment.payment_refunds[].amount_bcy`: Amount (Base Currency) (currency)
- `payment.payment_refunds[].amount_fcy`: Amount (Foreign Currency) (currency)
- `payment.custom_fields`: Custom Fields
- `payment.custom_fields[].index`: Index (number)
- `payment.custom_fields[].label`: Label
- `payment.custom_fields[].value`: Value
- `payment.custom_fields[].field_id`: Field ID
- `payment.custom_fields[].customfield_id`: Customfield ID
- `payment.custom_fields[].is_active`: Is Active (boolean)
- `payment.custom_fields[].is_custom_field`: Is Custom Field (boolean)
- `payment.custom_fields[].edit_on_portal`: Edit On Portal (boolean)
- `payment.custom_fields[].edit_on_store`: Edit On Store (boolean)
- `payment.custom_fields[].api_name`: API Name
- `payment.custom_fields[].search_entity`: Search Entity
- `payment.custom_fields[].data_type`: Data Type
- `payment.custom_fields[].placeholder`: Placeholder
- `payment.custom_fields[].is_dependent_field`: Is Dependent Field (boolean)

### `zoho_invoice_get_estimate_email_content`

**Get Estimate Email Content.** Returns the subject, body, recipients and available email templates Zoho would use to email an estimate, without sending anything. Use it before Email Estimate to reuse or adjust the text. Use List Estimates to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `emailTemplateId` | string | no |  | Email Template ID. Email template ID, from the emailtemplates list returned by Get Estimate Email Content. Empty = the default email template. |

Output fields:

- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.to_followers[].user_id`: User ID
- `data.to_followers[].name`: Name
- `data.to_followers[].mobile`: Mobile
- `data.to_followers[].email`: Email (email)
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.documents`: Documents
- `data.bcc_mails`: BCC Mails
- `data.subject`: Subject
- `data.attachment_name`: Attachment Name
- `data.attach_pdf`: Attach PDF (boolean)
- `data.to_salesperson`: To Salesperson
- `data.body`: Body
- `data.to_mails_str`: To Mails (Text)
- `data.translated_languages`: Translated Languages
- `data.translated_languages[].language_code`: Language Code
- `data.translated_languages[].is_selected`: Is Selected (boolean)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Is Org Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)
- `data.emailtemplates`: Email Templates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address
- `data.customer_sub_type`: Customer Sub Type
- `data.file_name`: File Name
- `data.bcc_mails_str`: BCC Mails (Text)
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Email Template Documents
- `data.entity_type`: Entity Type
- `data.cc_mails_list`: CC Mails List
- `data.cc_mails_list[].user_name`: User Name
- `data.cc_mails_list[].email`: Email (email)
- `data.error_list`: Error List
- `data.cc_mails_str`: CC Mails (Text) (email)
- `data.customer_name`: Customer Name
- `data.customer_id`: Customer ID
- `data.status`: Status

### `zoho_invoice_get_estimate`

**Get Estimate.** Returns one estimate by ID: customer, status, dates, line items, addresses and totals. Use List Estimates to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message
- `estimate`: Estimate
- `estimate.estimate_id`: Estimate ID
- `estimate.estimate_number`: Estimate Number
- `estimate.zcrm_potential_id`: Zoho CRM Potential ID
- `estimate.zcrm_potential_name`: Zoho CRM Potential Name
- `estimate.date`: Date (date)
- `estimate.created_date`: Created Date (date)
- `estimate.invoice_conversion_type`: Invoice Conversion Type
- `estimate.reference_number`: Reference Number
- `estimate.status`: Status
- `estimate.current_sub_status_id`: Current Sub Status ID
- `estimate.current_sub_status`: Current Sub Status
- `estimate.sub_statuses`: Sub Statuses
- `estimate.customer_id`: Customer ID
- `estimate.documents`: Documents
- `estimate.customer_name`: Customer Name
- `estimate.is_transaction_created`: Is Transaction Created (boolean)
- `estimate.is_converted_to_open`: Is Converted To Open (boolean)
- `estimate.contact_category`: Contact Category
- `estimate.exceptions`: Exceptions
- `estimate.contact_persons`: Contact Persons
- `estimate.currency_id`: Currency ID
- `estimate.currency_code`: Currency Code
- `estimate.currency_symbol`: Currency Symbol
- `estimate.exchange_rate`: Exchange Rate (number)
- `estimate.expiry_date`: Expiry Date (date)
- `estimate.discount`: Discount (number)
- `estimate.discount_applied_on_amount`: Discount Applied On Amount (number)
- `estimate.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `estimate.discount_type`: Discount Type
- `estimate.is_viewed_by_client`: Is Viewed By Client (boolean)
- `estimate.client_viewed_time`: Client Viewed Time (datetime)
- `estimate.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `estimate.tax_rounding`: Tax Rounding
- `estimate.tds_calculation_type`: TDS Calculation Type
- `estimate.estimate_url`: Estimate URL (url)
- `estimate.cart_id`: Cart ID
- `estimate.journey_plan_id`: Journey Plan ID
- `estimate.line_items`: Line Items
- `estimate.line_items[].line_item_id`: Line Item ID
- `estimate.line_items[].item_order`: Item Order (number)
- `estimate.line_items[].description`: Description
- `estimate.line_items[].tax_id`: Tax ID
- `estimate.line_items[].tax_name`: Tax Name
- `estimate.line_items[].tax_type`: Tax Type
- `estimate.line_items[].tax_percentage`: Tax Percentage (number)
- `estimate.line_items[].item_total`: Item Total (currency)
- `estimate.line_items[].line_item_taxes`: Line Item Taxes
- `estimate.line_items[].item_id`: Item ID
- `estimate.line_items[].documents`: Documents
- `estimate.line_items[].name`: Name
- `estimate.line_items[].internal_name`: Internal Name
- `estimate.line_items[].header_id`: Header ID
- `estimate.line_items[].header_name`: Header Name
- `estimate.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `estimate.line_items[].rate`: Rate (currency)
- `estimate.line_items[].quantity`: Quantity (number)
- `estimate.line_items[].unit`: Unit
- `estimate.line_items[].pricing_scheme`: Pricing Scheme
- `estimate.line_items[].pricebook_id`: Price List ID
- `estimate.line_items[].line_item_category`: Line Item Category
- `estimate.line_items[].discount_amount`: Discount Amount (number)
- `estimate.line_items[].discount`: Discount (number)
- `estimate.line_items[].discounts`: Discounts
- `estimate.line_items[].line_item_tds`: Line Item TDS
- `estimate.line_items[].combo_type`: Combo Type
- `estimate.line_items[].item_code`: Item Code
- `estimate.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `estimate.line_items[].tds_tax_id`: TDS Tax ID
- `estimate.line_items[].tds_tax_name`: TDS Tax Name
- `estimate.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `estimate.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `estimate.line_items[].item_custom_fields`: Item Custom Fields
- `estimate.line_items[].mapped_items`: Mapped Items
- `estimate.submitter_id`: Submitter ID
- `estimate.submitted_date`: Submitted Date (date)
- `estimate.submitted_by`: Submitted By
- `estimate.submitted_by_name`: Submitted By Name
- `estimate.submitted_by_email`: Submitted By Email
- `estimate.approver_id`: Approver ID
- `estimate.shipping_charge_tax_id`: Shipping Charge Tax ID
- `estimate.shipping_charge_tax_name`: Shipping Charge Tax Name
- `estimate.shipping_charge_tax_type`: Shipping Charge Tax Type
- `estimate.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `estimate.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `estimate.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `estimate.shipping_charge_tax`: Shipping Charge Tax
- `estimate.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `estimate.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `estimate.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `estimate.shipping_charge_account_id`: Shipping Charge Account ID
- `estimate.shipping_charge_account_name`: Shipping Charge Account Name
- `estimate.shipping_charge`: Shipping Charge (currency)
- `estimate.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `estimate.shipping_charge_taxes`: Shipping Charge Taxes
- `estimate.adjustment`: Adjustment (currency)
- `estimate.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `estimate.adjustment_description`: Adjustment Description
- `estimate.roundoff_value`: Roundoff Value (number)
- `estimate.transaction_rounding_type`: Transaction Rounding Type
- `estimate.rounding_mode`: Rounding Mode
- `estimate.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `estimate.sub_total`: Sub Total (currency)
- `estimate.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `estimate.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `estimate.sub_total_exclusive_of_discount`: Sub Total Exclusive Of Discount (number)
- `estimate.discount_total`: Discount Total (number)
- `estimate.bcy_discount_total`: Discount Total (Base Currency) (number)
- `estimate.discount_percent`: Discount Percent (number)
- `estimate.total`: Total (currency)
- `estimate.bcy_total`: Total (Base Currency) (currency)
- `estimate.tax_total`: Tax Total (currency)
- `estimate.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `estimate.price_precision`: Price Precision (number)
- `estimate.taxes`: Taxes
- `estimate.tds_override_preference`: TDS Override Preference
- `estimate.tds_summary`: TDS Summary
- `estimate.invoice_ids`: Invoice IDs
- `estimate.subscription_ids`: Subscription IDs
- `estimate.billing_address`: Billing Address
- `estimate.billing_address.attention`: Attention
- `estimate.billing_address.address`: Address
- `estimate.billing_address.street2`: Street2
- `estimate.billing_address.city`: City
- `estimate.billing_address.state`: State
- `estimate.billing_address.country`: Country
- `estimate.billing_address.phone`: Phone
- `estimate.billing_address.fax`: Fax
- `estimate.billing_address.zip`: Zip
- `estimate.shipping_address`: Shipping Address
- `estimate.shipping_address.attention`: Attention
- `estimate.shipping_address.address`: Address
- `estimate.shipping_address.street2`: Street2
- `estimate.shipping_address.city`: City
- `estimate.shipping_address.state`: State
- `estimate.shipping_address.country`: Country
- `estimate.shipping_address.phone`: Phone
- `estimate.shipping_address.fax`: Fax
- `estimate.shipping_address.zip`: Zip
- `estimate.dispatch_from_address`: Dispatch From Address
- `estimate.customer_default_billing_address`: Customer Default Billing Address
- `estimate.customer_default_billing_address.zip`: Zip
- `estimate.customer_default_billing_address.country`: Country
- `estimate.customer_default_billing_address.address`: Address
- `estimate.customer_default_billing_address.city`: City
- `estimate.customer_default_billing_address.phone`: Phone
- `estimate.customer_default_billing_address.city_code`: City Code
- `estimate.customer_default_billing_address.street2`: Street2
- `estimate.customer_default_billing_address.state`: State
- `estimate.customer_default_billing_address.fax`: Fax
- `estimate.customer_default_billing_address.state_code`: State Code
- `estimate.notes`: Notes
- `estimate.terms`: Terms
- `estimate.custom_fields`: Custom Fields
- `estimate.template_id`: Template ID
- `estimate.template_name`: Template Name
- `estimate.template_type`: Template Type
- `estimate.created_time`: Created Time (datetime)
- `estimate.last_modified_time`: Last Modified Time (datetime)
- `estimate.created_by_id`: Created By ID
- `estimate.last_modified_by_id`: Last Modified By ID
- `estimate.contact_persons_associated`: Contact Persons Associated
- `estimate.contact_persons_details`: Contact Persons Details
- `estimate.contact_persons_details[].contact_person_id`: Contact Person ID
- `estimate.contact_persons_details[].first_name`: First Name
- `estimate.contact_persons_details[].last_name`: Last Name
- `estimate.contact_persons_details[].email`: Email (email)
- `estimate.contact_persons_details[].phone`: Phone
- `estimate.contact_persons_details[].mobile`: Mobile
- `estimate.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `estimate.salesperson_id`: Salesperson ID
- `estimate.salesperson_name`: Salesperson Name
- `estimate.attachment_name`: Attachment Name
- `estimate.can_send_in_mail`: Can Send In Mail (boolean)
- `estimate.allow_partial_payments`: Allow Partial Payments (boolean)
- `estimate.payment_options`: Payment Options
- `estimate.payment_options.payment_gateways`: Payment Gateways
- `estimate.retainerinvoices`: Retainer Invoices
- `estimate.estimate_type`: Estimate Type
- `estimate.salesorders`: Sales Orders
- `estimate.subject_content`: Subject Content
- `estimate.approvers_list`: Approvers List
- `estimate.registration_details`: Registration Details

### `zoho_invoice_get_exchange_rate`

**Get Exchange Rate.** Returns one exchange rate by ID: rate and effective date. Use List Currencies for the currency ID and List Exchange Rates for the exchange rate ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `exchangeRateId` | string | yes |  | Exchange Rate ID. Exchange rate ID. Use List Exchange Rates to find it. |

Output fields:

- `message`: Message
- `exchange_rate`: Exchange Rate
- `exchange_rate.exchange_rate_id`: Exchange Rate ID
- `exchange_rate.currency_id`: Currency ID
- `exchange_rate.currency_code`: Currency Code
- `exchange_rate.effective_date`: Effective Date (date)
- `exchange_rate.rate`: Rate (number)

### `zoho_invoice_get_expense_category`

**Get Expense Category.** Returns one expense category by ID: name, description and status. Use List Expense Categories to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseCategoryId` | string | yes |  | Expense Category ID. Expense category ID. Use List Expense Categories to find it. |

Output fields:

- `message`: Message
- `expense_category`: Expense Category
- `expense_category.account_id`: Account ID
- `expense_category.account_name`: Account Name
- `expense_category.description`: Description
- `expense_category.status`: Status
- `expense_category.created_time`: Created Time (datetime)
- `expense_category.last_modified_time`: Last Modified Time (datetime)

### `zoho_invoice_get_expense`

**Get Expense.** Returns one expense by ID: date, amount, category, customer, project, tax, billable status and receipt. Use List Expenses to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseId` | string | yes |  | Expense ID. Expense ID. Use List Expenses to find it. |

Output fields:

- `message`: Message
- `expense`: Expense
- `expense.expense_id`: Expense ID
- `expense.is_expense_claim`: Is Expense Claim (boolean)
- `expense.transaction_type`: Transaction Type
- `expense.expense_item_id`: Expense Item ID
- `expense.account_id`: Account ID
- `expense.account_name`: Account Name
- `expense.invoice_conversion_type`: Invoice Conversion Type
- `expense.documents`: Documents
- `expense.date`: Date (date)
- `expense.markup_percent`: Markup Percent (number)
- `expense.tax_id`: Tax ID
- `expense.tax_name`: Tax Name
- `expense.tax_percentage`: Tax Percentage (number)
- `expense.taxes`: Taxes
- `expense.tax_override_preference`: Tax Override Preference
- `expense.currency_id`: Currency ID
- `expense.currency_code`: Currency Code
- `expense.exchange_rate`: Exchange Rate (number)
- `expense.tax_amount`: Tax Amount (currency)
- `expense.sub_total`: Sub Total (currency)
- `expense.total`: Total (currency)
- `expense.bcy_total`: Total (Base Currency) (currency)
- `expense.amount`: Amount (currency)
- `expense.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `expense.reference_number`: Reference Number
- `expense.description`: Description
- `expense.is_billable`: Is Billable (boolean)
- `expense.is_personal`: Is Personal (boolean)
- `expense.customer_id`: Customer ID
- `expense.customer_name`: Customer Name
- `expense.expense_receipt_name`: Expense Receipt Name
- `expense.expense_receipt_type`: Expense Receipt Type
- `expense.created_time`: Created Time (datetime)
- `expense.created_by_id`: Created By ID
- `expense.last_modified_by_id`: Last Modified By ID
- `expense.last_modified_time`: Last Modified Time (datetime)
- `expense.employee_id`: Employee ID
- `expense.employee_name`: Employee Name
- `expense.employee_email`: Employee Email
- `expense.vehicle_id`: Vehicle ID
- `expense.vehicle_name`: Vehicle Name
- `expense.mileage_rate`: Mileage Rate (currency)
- `expense.mileage_unit`: Mileage Unit
- `expense.mileage_type`: Mileage Type
- `expense.expense_type`: Expense Type
- `expense.start_reading`: Start Reading
- `expense.end_reading`: End Reading
- `expense.status`: Status
- `expense.invoice_id`: Invoice ID
- `expense.invoice_number`: Invoice Number
- `expense.report_id`: Report ID
- `expense.report_number`: Report Number
- `expense.user_id`: User ID
- `expense.user_name`: User Name
- `expense.user_email`: User Email
- `expense.approver_id`: Approver ID
- `expense.approver_name`: Approver Name
- `expense.approver_email`: Approver Email
- `expense.report_status`: Report Status
- `expense.is_reimbursable`: Is Reimbursable (boolean)
- `expense.trip_id`: Trip ID
- `expense.trip_number`: Trip Number
- `expense.location`: Location
- `expense.merchant_id`: Merchant ID
- `expense.merchant_name`: Merchant Name
- `expense.payment_mode`: Payment Mode
- `expense.project_id`: Project ID
- `expense.template_id`: Template ID
- `expense.template_name`: Template Name
- `expense.template_type`: Template Type
- `expense.project_name`: Project Name
- `expense.custom_fields`: Custom Fields
- `expense.is_recurring_applicable`: Is Recurring Applicable (boolean)
- `expense.line_items`: Line Items
- `expense.line_items[].line_item_id`: Line Item ID
- `expense.line_items[].item_order`: Item Order (number)
- `expense.line_items[].description`: Description
- `expense.line_items[].tax_id`: Tax ID
- `expense.line_items[].tax_name`: Tax Name
- `expense.line_items[].tax_type`: Tax Type
- `expense.line_items[].tax_percentage`: Tax Percentage (number)
- `expense.line_items[].item_total`: Item Total (currency)
- `expense.line_items[].line_item_taxes`: Line Item Taxes
- `expense.line_items[].account_id`: Account ID
- `expense.line_items[].account_name`: Account Name
- `expense.line_items[].tax_amount`: Tax Amount (currency)
- `expense.line_items[].amount`: Amount (currency)
- `expense.is_surcharge_applicable`: Is Surcharge Applicable (boolean)
- `expense.fcy_surcharge_amount`: Surcharge Amount (currency)
- `expense.bcy_surcharge_amount`: Surcharge Amount (Base Currency) (currency)
- `expense.zcrm_potential_id`: Zoho CRM Potential ID
- `expense.zcrm_potential_name`: Zoho CRM Potential Name
- `expense.registration_details`: Registration Details

### `zoho_invoice_get_invoice_attachment`

**Get Invoice Attachment.** Downloads the file attached to an invoice and returns the stored file. Use Add Invoice Attachment to attach one and List Invoices to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name

### `zoho_invoice_get_invoice_email_content`

**Get Invoice Email Content.** Returns the default subject, body, recipients and sender Zoho Invoice would use to email this invoice, without sending anything. Use it to prepare Email Invoice. Use List Invoices to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.documents`: Documents
- `data.bcc_mails`: BCC Mails
- `data.subject`: Subject
- `data.attachment_name`: Attachment Name
- `data.attach_pdf`: Attach PDF (boolean)
- `data.to_salesperson`: To Salesperson
- `data.body`: Body
- `data.to_mails_str`: To Mails (Text)
- `data.translated_languages`: Translated Languages
- `data.translated_languages[].language_code`: Language Code
- `data.translated_languages[].is_selected`: Is Selected (boolean)
- `data.gateways_configured`: Gateways Configured (boolean)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Is Org Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)
- `data.emailtemplates`: Email Templates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address
- `data.customer_sub_type`: Customer Sub Type
- `data.file_name`: File Name
- `data.bcc_mails_str`: BCC Mails (Text)
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Email Template Documents
- `data.entity_type`: Entity Type
- `data.cc_mails_list`: CC Mails List
- `data.cc_mails_list[].user_name`: User Name
- `data.cc_mails_list[].email`: Email (email)
- `data.error_list`: Error List
- `data.cc_mails_str`: CC Mails (Text) (email)
- `data.gateways_associated`: Gateways Associated (boolean)
- `data.customer_name`: Customer Name
- `data.customer_id`: Customer ID
- `data.status`: Status

### `zoho_invoice_get_invoice_payment_reminder_content`

**Get Invoice Payment Reminder Content.** Returns the default subject, body and recipients Zoho Invoice would use for a payment reminder on this invoice, without sending anything. Use it to prepare Send Invoice Payment Reminder. Use List Invoices to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.documents`: Documents
- `data.bcc_mails`: BCC Mails
- `data.subject`: Subject
- `data.attachment_name`: Attachment Name
- `data.attach_pdf`: Attach PDF (boolean)
- `data.is_reminder_enabled`: Is Reminder Enabled (boolean)
- `data.body`: Body
- `data.to_mails_str`: To Mails (Text)
- `data.translated_languages`: Translated Languages
- `data.gateways_configured`: Gateways Configured (boolean)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Is Org Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)
- `data.from_address`: From Address
- `data.customer_sub_type`: Customer Sub Type
- `data.file_name`: File Name
- `data.bcc_mails_str`: BCC Mails (Text)
- `data.entity_id`: Entity ID
- `data.next_reminder_date`: Next Reminder Date (date)
- `data.emailtemplate_documents`: Email Template Documents
- `data.cc_mails_list`: CC Mails List
- `data.error_list`: Error List
- `data.cc_mails_str`: CC Mails (Text)
- `data.gateways_associated`: Gateways Associated (boolean)
- `data.customer_name`: Customer Name
- `data.customer_id`: Customer ID

### `zoho_invoice_get_invoice`

**Get Invoice.** Returns one invoice by ID with its customer, dates, status, totals, balance and line items. Use List Invoices to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Is Last Child Invoice (boolean)
- `invoice.payment_terms`: Payment Terms (number)
- `invoice.payment_terms_label`: Payment Terms Label
- `invoice.payment_terms_id`: Payment Terms ID
- `invoice.invoice_installments`: Invoice Installments
- `invoice.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `invoice.payment_made`: Payment Made (currency)
- `invoice.zcrm_potential_id`: Zoho CRM Potential ID
- `invoice.zcrm_potential_name`: Zoho CRM Potential Name
- `invoice.reference_number`: Reference Number
- `invoice.discount_code`: Discount Code
- `invoice.is_kit_partial_return`: Is Kit Partial Return (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].description`: Description
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Price List ID
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].stock_on_hand`: Stock On Hand
- `invoice.line_items[].available_stock`: Available Stock
- `invoice.line_items[].committed_stock`: Committed Stock
- `invoice.line_items[].available_for_sale_stock`: Available For Sale Stock
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `invoice.inprocess_transaction_present`: Inprocess Transaction Present (boolean)
- `invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `invoice.price_precision`: Price Precision (number)
- `invoice.sub_total`: Sub Total (currency)
- `invoice.tax_total`: Tax Total (currency)
- `invoice.total_taxable_amount`: Total Taxable Amount (currency)
- `invoice.discount_total`: Discount Total (number)
- `invoice.discount_percent`: Discount Percent (number)
- `invoice.discount`: Discount (number)
- `invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `invoice.discount_type`: Discount Type
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `invoice.bcy_total`: Total (Base Currency) (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: ACH Supported (boolean)
- `invoice.ach_payment_initiated`: ACH Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.late_fee`: Late Fee
- `invoice.late_fee.name`: Name
- `invoice.late_fee.type`: Type
- `invoice.late_fee.rate`: Rate (currency)
- `invoice.late_fee.frequency_type`: Frequency Type
- `invoice.late_fee.amount`: Amount (currency)
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Delivery Challans
- `invoice.ewaybills`: E-Way Bills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `invoice.merchant_id`: Merchant ID
- `invoice.merchant_name`: Merchant Name
- `invoice.ecomm_operator_id`: Ecomm Operator ID
- `invoice.ecomm_operator_name`: Ecomm Operator Name
- `invoice.salesorder_id`: Sales Order ID
- `invoice.salesorder_number`: Sales Order Number
- `invoice.salesorders`: Sales Orders
- `invoice.packages`: Packages
- `invoice.shipping_bills`: Shipping Bills
- `invoice.contact_persons_details`: Contact Persons Details
- `invoice.contact_persons_details[].contact_person_id`: Contact Person ID
- `invoice.contact_persons_details[].first_name`: First Name
- `invoice.contact_persons_details[].last_name`: Last Name
- `invoice.contact_persons_details[].email`: Email (email)
- `invoice.contact_persons_details[].phone`: Phone
- `invoice.contact_persons_details[].mobile`: Mobile
- `invoice.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Is Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.is_viewed_by_client`: Is Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.attention`: Attention
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.country`: Country
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.street`: Street
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country_code`: Country Code
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.attention`: Attention
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country_code`: Country Code
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Mail (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.is_backorder`: Is Backorder
- `invoice.sales_channel`: Sales Channel
- `invoice.type`: Type
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (currency)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (currency)
- `invoice.schedule_time`: Schedule Time
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.customer_default_billing_address`: Customer Default Billing Address
- `invoice.customer_default_billing_address.zip`: Zip
- `invoice.customer_default_billing_address.country`: Country
- `invoice.customer_default_billing_address.address`: Address
- `invoice.customer_default_billing_address.city`: City
- `invoice.customer_default_billing_address.phone`: Phone
- `invoice.customer_default_billing_address.city_code`: City Code
- `invoice.customer_default_billing_address.street2`: Street2
- `invoice.customer_default_billing_address.state`: State
- `invoice.customer_default_billing_address.fax`: Fax
- `invoice.customer_default_billing_address.state_code`: State Code
- `invoice.reference_invoice`: Reference Invoice
- `invoice.reference_invoice.reference_invoice_id`: Reference Invoice ID
- `invoice.includes_package_tracking_info`: Includes Package Tracking Info (boolean)
- `invoice.approvers_list`: Approvers List
- `invoice.qr_code`: QR Code
- `invoice.qr_code.qr_source`: QR Source
- `invoice.qr_code.is_qr_enabled`: Is QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_invoice_get_item`

**Get Item.** Returns one item by ID: name, rate, description, SKU, tax, product type and status. Use List Items to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `itemId` | string | yes |  | Item ID. Item ID. Use List Items to find it. |

Output fields:

- `message`: Message
- `item`: Item
- `item.group_id`: Group ID
- `item.item_id`: Item ID
- `item.name`: Name
- `item.sku`: SKU
- `item.brand`: Brand
- `item.manufacturer`: Manufacturer
- `item.purpose_of_use`: Purpose Of Use
- `item.item_code`: Item Code
- `item.status`: Status
- `item.source`: Source
- `item.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `item.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `item.zcrm_product_id`: Zoho CRM Product ID
- `item.crm_owner_id`: CRM Owner ID
- `item.unit`: Unit
- `item.is_receivable`: Is Receivable (boolean)
- `item.unit_id`: Unit ID
- `item.description`: Description
- `item.rate`: Rate (currency)
- `item.tax_id`: Tax ID
- `item.tax_name`: Tax Name
- `item.tax_percentage`: Tax Percentage (number)
- `item.tax_type`: Tax Type
- `item.tax_status`: Tax Status
- `item.tax_start_date`: Tax Start Date (date)
- `item.tax_end_date`: Tax End Date (date)
- `item.tax_groups_details`: Tax Groups Details
- `item.tax_country_code`: Tax Country Code
- `item.tax_information`: Tax Information
- `item.tax_information.tax_specification`: Tax Specification
- `item.tax_information.tax_specific_type`: Tax Specific Type
- `item.tax_information.end_date`: End Date (date)
- `item.tax_information.is_non_advol_tax`: Is Non Advol Tax (boolean)
- `item.tax_information.tax_groups_details`: Tax Groups Details
- `item.tax_information.type`: Type
- `item.tax_information.country_code`: Country Code
- `item.tax_information.percentage`: Percentage (number)
- `item.tax_information.id`: ID
- `item.tax_information.text`: Text
- `item.tax_information.status`: Status
- `item.tax_information.start_date`: Start Date (date)
- `item.is_tax_expired`: Is Tax Expired (boolean)
- `item.purchase_tax_information`: Purchase Tax Information
- `item.is_default_tax_applied`: Is Default Tax Applied (boolean)
- `item.associated_template_id`: Associated Template ID
- `item.documents`: Documents
- `item.purchase_description`: Purchase Description
- `item.pricebook_rate`: Price List Rate (currency)
- `item.pricing_scheme`: Pricing Scheme
- `item.price_brackets`: Price Brackets
- `item.default_price_brackets`: Default Price Brackets
- `item.default_price_brackets[].start_quantity`: Start Quantity (number)
- `item.default_price_brackets[].end_quantity`: End Quantity (number)
- `item.default_price_brackets[].pricebook_rate`: Price List Rate (currency)
- `item.sales_rate`: Sales Rate (currency)
- `item.purchase_rate`: Purchase Rate (currency)
- `item.sales_margin`: Sales Margin
- `item.created_at`: Created At (date)
- `item.created_time`: Created Time (datetime)
- `item.last_modified_time`: Last Modified Time (datetime)
- `item.track_inventory`: Track Inventory (boolean)
- `item.item_type`: Item Type
- `item.product_type`: Product Type
- `item.minimum_order_quantity`: Minimum Order Quantity
- `item.maximum_order_quantity`: Maximum Order Quantity
- `item.custom_fields`: Custom Fields
- `item.is_fulfillable`: Is Fulfillable (boolean)
- `item.attribute_name1`: Attribute Name1
- `item.attribute_name2`: Attribute Name2
- `item.attribute_name3`: Attribute Name3
- `item.attribute_option_name1`: Attribute Option Name1
- `item.attribute_option_name2`: Attribute Option Name2
- `item.attribute_option_name3`: Attribute Option Name3
- `item.sales_channels`: Sales Channels
- `item.is_modifier_item`: Is Modifier Item (boolean)
- `item.integration_references`: Integration References
- `item.has_variant`: Has Variant (boolean)
- `item.default_hosted_page_url`: Default Hosted Page URL (url)

### `zoho_invoice_get_organization`

**Get Organization.** Returns one organization by ID: name, contact details, address, base currency, time zone, fiscal year and date format. Use List Organizations to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `organization`: Organization
- `organization.organization_id`: Organization ID
- `organization.name`: Name
- `organization.first_name`: First Name
- `organization.last_name`: Last Name
- `organization.is_default_org`: Is Default Org (boolean)
- `organization.user_role`: User Role
- `organization.role_id`: Role ID
- `organization.account_created_date`: Account Created Date (date)
- `organization.time_zone`: Time Zone
- `organization.language_code`: Language Code
- `organization.customer_languages`: Customer Languages
- `organization.date_format`: Date Format
- `organization.field_separator`: Field Separator
- `organization.fiscal_year_start_month`: Fiscal Year Start Month
- `organization.primary_domain_name`: Primary Domain Name
- `organization.is_public_domain`: Is Public Domain (boolean)
- `organization.fiscal_year_start_date`: Fiscal Year Start Date (number)
- `organization.contact_name`: Contact Name
- `organization.industry_type`: Industry Type
- `organization.industry_size`: Industry Size
- `organization.previous_invoicing_option`: Previous Invoicing Option
- `organization.previous_product_option`: Previous Product Option
- `organization.business_management_type`: Business Management Type
- `organization.company_id_label`: Company ID Label
- `organization.custom_field_type`: Custom Field Type (number)
- `organization.is_trial_period_extended`: Is Trial Period Extended (boolean)
- `organization.is_sez`: Is SEZ (boolean)
- `organization.is_designated_zone`: Is Designated Zone (boolean)
- `organization.is_free_zone`: Is Free Zone (boolean)
- `organization.store_url`: Store URL (url)
- `organization.company_id_value`: Company ID Value
- `organization.label_for_company_id`: Label For Company ID
- `organization.tax_id_label`: Tax ID Label
- `organization.tax_id_value`: Tax ID Value
- `organization.currency_id`: Currency ID
- `organization.currency_code`: Currency Code
- `organization.currency_symbol`: Currency Symbol
- `organization.currency_format`: Currency Format
- `organization.price_precision`: Price Precision (number)
- `organization.status`: Status
- `organization.address`: Address
- `organization.address.street_address1`: Street Address1
- `organization.address.street_address2`: Street Address2
- `organization.address.city`: City
- `organization.address.state`: State
- `organization.address.state_code`: State Code
- `organization.address.country`: Country
- `organization.address.zip`: Zip
- `organization.address.latitude`: Latitude
- `organization.address.longitude`: Longitude
- `organization.address.attention`: Attention
- `organization.tax_settings`: Tax Settings
- `organization.tax_settings.is_tax_registered`: Is Tax Registered (boolean)
- `organization.tax_settings.tax_reg_no`: Tax Reg No
- `organization.is_registered_for_gst`: Is Registered For GST (boolean)
- `organization.is_composition_scheme_enabled`: Is Composition Scheme Enabled (boolean)
- `organization.org_address`: Org Address
- `organization.remit_to_address`: Remit To Address
- `organization.phone`: Phone
- `organization.fax`: Fax
- `organization.website`: Website (url)
- `organization.version`: Version
- `organization.weight_unit`: Weight Unit
- `organization.dimension_unit`: Dimension Unit
- `organization.business_type`: Business Type
- `organization.email`: Email (email)
- `organization.unverified_emails_count`: Unverified Emails Count (number)
- `organization.custom_fields`: Custom Fields
- `organization.custom_fields[].index`: Index (number)
- `organization.custom_fields[].label`: Label
- `organization.custom_fields[].value`: Value
- `organization.is_org_active`: Is Org Active (boolean)
- `organization.is_new_customer_custom_fields`: Is New Customer Custom Fields (boolean)
- `organization.is_late_fee_disabled`: Is Late Fee Disabled (boolean)
- `organization.is_portal_enabled`: Is Portal Enabled (boolean)
- `organization.org_joined_app_list`: Org Joined App List
- `organization.company_identification_labels_list`: Company Identification Labels List
- `organization.portal_name`: Portal Name
- `organization.is_estimate_enabled`: Is Estimate Enabled (boolean)
- `organization.is_project_enabled`: Is Project Enabled (boolean)
- `organization.is_retainerinvoice_enabled`: Is Retainer Invoice Enabled (boolean)
- `organization.mode`: Mode
- `organization.payments_url`: Payments URL (url)

### `zoho_invoice_get_project_user`

**Get Project User.** Returns one project user by ID with their role, rate, budget and logged hours on that project. Use List Projects for the project ID and List Project Users for the user ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Project Users to find it. |

Output fields:

- `message`: Message
- `user`: User
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.user_role`: User Role
- `user.role_id`: Role ID
- `user.project_id`: Project ID
- `user.is_current_user`: Is Current User (boolean)
- `user.user_name`: User Name

### `zoho_invoice_get_project`

**Get Project.** Returns one project by ID with its customer, billing method, budget, tasks and logged hours and amounts. Use List Projects to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message
- `project`: Project
- `project.project_id`: Project ID
- `project.project_name`: Project Name
- `project.project_code`: Project Code
- `project.customer_id`: Customer ID
- `project.currency_id`: Currency ID
- `project.customer_name`: Customer Name
- `project.customer_first_name`: Customer First Name
- `project.customer_email`: Customer Email (email)
- `project.currency_code`: Currency Code
- `project.description`: Description
- `project.status`: Status
- `project.billing_rate_frequency`: Billing Rate Frequency
- `project.billing_type`: Billing Type
- `project.budget_type`: Budget Type
- `project.budget_amount`: Budget Amount (currency)
- `project.cost_budget_amount`: Cost Budget Amount (currency)
- `project.is_budget_threshold_notification_enabled`: Is Budget Threshold Notification Enabled (boolean)
- `project.is_client_approval_needed`: Is Client Approval Needed (boolean)
- `project.is_user_approval_needed`: Is User Approval Needed (boolean)
- `project.hours_per_day`: Hours Per Day
- `project.project_head_id`: Project Head ID
- `project.project_head_name`: Project Head Name
- `project.is_valid_project_head`: Is Valid Project Head (boolean)
- `project.budget_threshold`: Budget Threshold (number)
- `project.is_expense_inclusive`: Is Expense Inclusive (boolean)
- `project.total_hours`: Total Hours
- `project.total_amount_expense_inclusive`: Total Amount Expense Inclusive
- `project.billed_hours`: Billed Hours
- `project.un_billed_hours`: Unbilled Hours
- `project.billable_hours`: Billable Hours
- `project.non_billable_hours`: Non Billable Hours
- `project.unused_retainer_payments`: Unused Retainer Payments (currency)
- `project.has_active_recurring_profiles`: Has Active Recurring Profiles (boolean)
- `project.created_by_id`: Created By ID
- `project.last_modified_by_id`: Last Modified By ID
- `project.created_time`: Created Time (datetime)
- `project.accounts_budgets`: Accounts Budgets
- `project.tasks`: Tasks
- `project.tasks[].task_id`: Task ID
- `project.tasks[].task_name`: Task Name
- `project.tasks[].description`: Description
- `project.tasks[].rate`: Rate (currency)
- `project.tasks[].budget_hours`: Budget Hours (number)
- `project.tasks[].budget_hours_in_time`: Budget Hours In Time
- `project.tasks[].total_hours`: Total Hours
- `project.tasks[].billed_hours`: Billed Hours
- `project.tasks[].un_billed_hours`: Unbilled Hours
- `project.tasks[].billable_hours`: Billable Hours
- `project.tasks[].non_billable_hours`: Non Billable Hours
- `project.tasks[].status`: Status
- `project.tasks[].is_billable`: Is Billable (boolean)
- `project.tasks[].task_custom_fields`: Task Custom Fields
- `project.users`: Users
- `project.users[].user_id`: User ID
- `project.users[].is_current_user`: Is Current User (boolean)
- `project.users[].email`: Email (email)
- `project.users[].user_role`: User Role
- `project.users[].role_id`: Role ID
- `project.users[].status`: Status
- `project.users[].user_name`: User Name
- `project.users[].rate`: Rate (currency)
- `project.users[].budget_hours`: Budget Hours (number)
- `project.users[].budget_hours_in_time`: Budget Hours In Time
- `project.users[].total_hours`: Total Hours
- `project.users[].billed_hours`: Billed Hours
- `project.users[].un_billed_hours`: Unbilled Hours
- `project.users[].billable_hours`: Billable Hours
- `project.users[].non_billable_hours`: Non Billable Hours
- `project.users[].staff_role`: Staff Role
- `project.users[].staff_status`: Staff Status
- `project.custom_fields`: Custom Fields
- `project.documents`: Documents
- `project.total_amount`: Total Amount (currency)
- `project.billed_amount`: Billed Amount (currency)
- `project.un_billed_amount`: Unbilled Amount (currency)
- `project.billable_amount`: Billable Amount (currency)
- `project.non_billable_amount`: Non Billable Amount (currency)
- `project.task_custom_fields`: Task Custom Fields
- `project.rate`: Rate (currency)
- `project.budget_hours`: Budget Hours (number)
- `project.budget_hours_in_time`: Budget Hours In Time

### `zoho_invoice_get_recurring_invoice`

**Get Recurring Invoice.** Returns one recurring invoice profile by ID: customer, frequency, start and end dates, status, line items and totals. Use List Recurring Invoices to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |

Output fields:

- `message`: Message
- `recurring_invoice`: Recurring Invoice
- `recurring_invoice.recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.recurrence_name`: Recurrence Name
- `recurring_invoice.reference_number`: Reference Number
- `recurring_invoice.status`: Status
- `recurring_invoice.recurrence_frequency`: Recurrence Frequency
- `recurring_invoice.repeat_every`: Repeat Every (number)
- `recurring_invoice.child_entity_type`: Child Entity Type
- `recurring_invoice.start_date`: Start Date (date)
- `recurring_invoice.end_date`: End Date (date)
- `recurring_invoice.last_sent_date`: Last Sent Date (date)
- `recurring_invoice.next_invoice_date`: Next Invoice Date (date)
- `recurring_invoice.subject_content`: Subject Content
- `recurring_invoice.payment_terms`: Payment Terms (number)
- `recurring_invoice.payment_terms_label`: Payment Terms Label
- `recurring_invoice.payment_terms_id`: Payment Terms ID
- `recurring_invoice.contact_category`: Contact Category
- `recurring_invoice.exceptions`: Exceptions
- `recurring_invoice.customer_id`: Customer ID
- `recurring_invoice.customer_name`: Customer Name
- `recurring_invoice.customer_email`: Customer Email (email)
- `recurring_invoice.customer_phone`: Customer Phone
- `recurring_invoice.customer_mobile_phone`: Customer Mobile Phone
- `recurring_invoice.company_name`: Company Name
- `recurring_invoice.contact_persons`: Contact Persons
- `recurring_invoice.contact_persons_associated`: Contact Persons Associated
- `recurring_invoice.currency_id`: Currency ID
- `recurring_invoice.price_precision`: Price Precision (number)
- `recurring_invoice.currency_code`: Currency Code
- `recurring_invoice.currency_symbol`: Currency Symbol
- `recurring_invoice.exchange_rate`: Exchange Rate (number)
- `recurring_invoice.discount`: Discount (number)
- `recurring_invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `recurring_invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `recurring_invoice.discount_type`: Discount Type
- `recurring_invoice.tax_rounding`: Tax Rounding
- `recurring_invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `recurring_invoice.paid_invoices_total`: Paid Invoices Total (currency)
- `recurring_invoice.unpaid_invoices_balance`: Unpaid Invoices Balance (currency)
- `recurring_invoice.line_items`: Line Items
- `recurring_invoice.line_items[].line_item_id`: Line Item ID
- `recurring_invoice.line_items[].item_order`: Item Order (number)
- `recurring_invoice.line_items[].description`: Description
- `recurring_invoice.line_items[].tax_id`: Tax ID
- `recurring_invoice.line_items[].tax_name`: Tax Name
- `recurring_invoice.line_items[].tax_type`: Tax Type
- `recurring_invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `recurring_invoice.line_items[].item_total`: Item Total (currency)
- `recurring_invoice.line_items[].line_item_taxes`: Line Item Taxes
- `recurring_invoice.line_items[].item_id`: Item ID
- `recurring_invoice.line_items[].name`: Name
- `recurring_invoice.line_items[].header_id`: Header ID
- `recurring_invoice.line_items[].header_name`: Header Name
- `recurring_invoice.line_items[].project_id`: Project ID
- `recurring_invoice.line_items[].rate`: Rate (currency)
- `recurring_invoice.line_items[].quantity`: Quantity (number)
- `recurring_invoice.line_items[].unit`: Unit
- `recurring_invoice.line_items[].pricebook_id`: Price List ID
- `recurring_invoice.line_items[].discount_amount`: Discount Amount (number)
- `recurring_invoice.line_items[].discount`: Discount (number)
- `recurring_invoice.line_items[].discounts`: Discounts
- `recurring_invoice.line_items[].discounts[].discount_order`: Discount Order (number)
- `recurring_invoice.line_items[].discounts[].discount_amount`: Discount Amount
- `recurring_invoice.line_items[].discounts[].discount_percent`: Discount Percent
- `recurring_invoice.line_items[].discount_account_id`: Discount Account ID
- `recurring_invoice.line_items[].discount_account_name`: Discount Account Name
- `recurring_invoice.line_items[].tds_tax_id`: TDS Tax ID
- `recurring_invoice.line_items[].tds_tax_name`: TDS Tax Name
- `recurring_invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `recurring_invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `recurring_invoice.line_items[].line_item_tds`: Line Item TDS
- `recurring_invoice.line_items[].line_item_category`: Line Item Category
- `recurring_invoice.line_items[].item_code`: Item Code
- `recurring_invoice.line_items[].item_custom_fields`: Item Custom Fields
- `recurring_invoice.line_items[].mapped_items`: Mapped Items
- `recurring_invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `recurring_invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `recurring_invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `recurring_invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `recurring_invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `recurring_invoice.bcy_total`: Total (Base Currency) (currency)
- `recurring_invoice.discount_percent`: Discount Percent (number)
- `recurring_invoice.discount_total`: Discount Total (number)
- `recurring_invoice.adjustment`: Adjustment (currency)
- `recurring_invoice.adjustment_description`: Adjustment Description
- `recurring_invoice.recurrence_preferences`: Recurrence Preferences
- `recurring_invoice.is_general_preference`: Is General Preference (boolean)
- `recurring_invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `recurring_invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `recurring_invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `recurring_invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `recurring_invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `recurring_invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `recurring_invoice.shipping_charge_tax`: Shipping Charge Tax
- `recurring_invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `recurring_invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `recurring_invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `recurring_invoice.shipping_charge`: Shipping Charge (currency)
- `recurring_invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `recurring_invoice.roundoff_value`: Roundoff Value (number)
- `recurring_invoice.transaction_rounding_type`: Transaction Rounding Type
- `recurring_invoice.rounding_mode`: Rounding Mode
- `recurring_invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `recurring_invoice.late_fee`: Late Fee
- `recurring_invoice.late_fee.name`: Name
- `recurring_invoice.late_fee.type`: Type
- `recurring_invoice.late_fee.rate`: Rate (currency)
- `recurring_invoice.late_fee.frequency_type`: Frequency Type
- `recurring_invoice.sub_total`: Sub Total (currency)
- `recurring_invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `recurring_invoice.total`: Total (currency)
- `recurring_invoice.tds_override_preference`: TDS Override Preference
- `recurring_invoice.tax_total`: Tax Total (currency)
- `recurring_invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `recurring_invoice.taxes`: Taxes
- `recurring_invoice.tds_summary`: TDS Summary
- `recurring_invoice.tds_calculation_type`: TDS Calculation Type
- `recurring_invoice.custom_fields`: Custom Fields
- `recurring_invoice.comments`: Comments
- `recurring_invoice.comments[].comment_id`: Comment ID
- `recurring_invoice.comments[].description`: Description
- `recurring_invoice.comments[].commented_by_id`: Commented By ID
- `recurring_invoice.comments[].commented_by`: Commented By
- `recurring_invoice.comments[].date`: Date (date)
- `recurring_invoice.comments[].date_description`: Date Description
- `recurring_invoice.comments[].time`: Time
- `recurring_invoice.comments[].recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.comments[].comment_type`: Comment Type
- `recurring_invoice.comments[].operation_type`: Operation Type
- `recurring_invoice.comments[].transaction_id`: Transaction ID
- `recurring_invoice.comments[].transaction_type`: Transaction Type
- `recurring_invoice.payment_options`: Payment Options
- `recurring_invoice.payment_options.payment_gateways`: Payment Gateways
- `recurring_invoice.billing_address`: Billing Address
- `recurring_invoice.billing_address.attention`: Attention
- `recurring_invoice.billing_address.address`: Address
- `recurring_invoice.billing_address.street2`: Street2
- `recurring_invoice.billing_address.city`: City
- `recurring_invoice.billing_address.state`: State
- `recurring_invoice.billing_address.country`: Country
- `recurring_invoice.billing_address.phone`: Phone
- `recurring_invoice.billing_address.fax`: Fax
- `recurring_invoice.billing_address.zip`: Zip
- `recurring_invoice.shipping_address`: Shipping Address
- `recurring_invoice.shipping_address.attention`: Attention
- `recurring_invoice.shipping_address.address`: Address
- `recurring_invoice.shipping_address.street2`: Street2
- `recurring_invoice.shipping_address.city`: City
- `recurring_invoice.shipping_address.state`: State
- `recurring_invoice.shipping_address.country`: Country
- `recurring_invoice.shipping_address.phone`: Phone
- `recurring_invoice.shipping_address.fax`: Fax
- `recurring_invoice.shipping_address.zip`: Zip
- `recurring_invoice.dispatch_from_address`: Dispatch From Address
- `recurring_invoice.template_id`: Template ID
- `recurring_invoice.template_name`: Template Name
- `recurring_invoice.notes`: Notes
- `recurring_invoice.terms`: Terms
- `recurring_invoice.actual_child_invoices_count`: Actual Child Invoices Count (number)
- `recurring_invoice.manual_child_invoices_count`: Manual Child Invoices Count (number)
- `recurring_invoice.unpaid_child_invoices_count`: Unpaid Child Invoices Count
- `recurring_invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `recurring_invoice.salesperson_id`: Salesperson ID
- `recurring_invoice.salesperson_name`: Salesperson Name
- `recurring_invoice.created_time`: Created Time (datetime)
- `recurring_invoice.last_modified_time`: Last Modified Time (datetime)
- `recurring_invoice.created_by_id`: Created By ID
- `recurring_invoice.last_modified_by_id`: Last Modified By ID
- `recurring_invoice.project_details`: Project Details
- `recurring_invoice.registration_details`: Registration Details

### `zoho_invoice_get_running_timer`

**Get Running Timer.** Returns the time entry whose timer is running for the connected user, with its project, task and elapsed time. Use it before Stop Timer or Start Timer to check what is running. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_get_task`

**Get Task.** Returns one project task by ID with its name, description, rate and status. Use List Projects for the project ID and List Tasks for the task ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Project task ID. Use List Tasks to find it. |

Output fields:

- `message`: Message
- `task`: Task
- `task.project_id`: Project ID
- `task.project_name`: Project Name
- `task.task_id`: Task ID
- `task.task_name`: Task Name
- `task.description`: Description
- `task.rate`: Rate (currency)
- `task.status`: Status
- `task.is_billable`: Is Billable (boolean)
- `task.task_custom_fields`: Task Custom Fields

### `zoho_invoice_get_tax_group`

**Get Tax Group.** Returns one tax group by ID: name, combined percentage and the taxes it contains. Use List Taxes to find the ID; use Get Tax for a single tax. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxGroupId` | string | yes |  | Tax Group ID. Tax group ID. Use List Taxes to find it. |

Output fields:

- `message`: Message
- `tax_group`: Tax Group
- `tax_group.tax_group_id`: Tax Group ID
- `tax_group.tax_type`: Tax Type
- `tax_group.tax_group_name`: Tax Group Name
- `tax_group.tax_group_percentage`: Tax Group Percentage (number)
- `tax_group.taxes`: Taxes
- `tax_group.taxes[].tax_id`: Tax ID
- `tax_group.taxes[].tax_display_name`: Tax Display Name
- `tax_group.taxes[].tax_name`: Tax Name
- `tax_group.taxes[].tax_percentage`: Tax Percentage (number)
- `tax_group.taxes[].tax_type`: Tax Type
- `tax_group.taxes[].tax_specific_type`: Tax Specific Type
- `tax_group.taxes[].start_date`: Start Date (date)
- `tax_group.taxes[].end_date`: End Date (date)
- `tax_group.taxes[].status`: Status
- `tax_group.status`: Status
- `tax_group.start_date`: Start Date (date)
- `tax_group.end_date`: End Date (date)

### `zoho_invoice_get_tax`

**Get Tax.** Returns one tax by ID: name, percentage and type. Use List Taxes to find the ID; use Get Tax Group for a tax group. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxId` | string | yes |  | Tax ID. Tax ID. Use List Taxes to find it. |

Output fields:

- `message`: Message
- `tax`: Tax
- `tax.tax_id`: Tax ID
- `tax.tax_display_name`: Tax Display Name
- `tax.tax_name`: Tax Name
- `tax.tax_percentage`: Tax Percentage (number)
- `tax.tax_type`: Tax Type
- `tax.tax_specific_type`: Tax Specific Type
- `tax.tax_specification`: Tax Specification
- `tax.diff_rate_reason`: Diff Rate Reason
- `tax.start_date`: Start Date (date)
- `tax.end_date`: End Date (date)
- `tax.status`: Status
- `tax.description`: Description
- `tax.reference_id`: Reference ID

### `zoho_invoice_get_time_entry`

**Get Time Entry.** Returns one time entry by ID with its project, task, user, date, duration, timer state and billed status. Use List Time Entries to find the ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_get_user`

**Get User.** Returns one user by ID: name, email, role and status. Use List Users to find the ID. Needs the Admin role. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users to find it. |

Output fields:

- `message`: Message
- `user`: User
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.user_role`: User Role
- `user.role_id`: Role ID
- `user.name`: Name
- `user.is_super_admin`: Is Super Admin (boolean)
- `user.source`: Source
- `user.email_ids`: Email IDs
- `user.email_ids[].is_selected`: Is Selected (boolean)
- `user.email_ids[].email`: Email (email)
- `user.status`: Status
- `user.iam_contact_email`: Iam Contact Email (email)
- `user.mobile`: Mobile
- `user.iam_contact_mobile`: Iam Contact Mobile
- `user.invitation_status`: Invitation Status
- `user.invitation_type`: Invitation Type
- `user.user_type`: User Type
- `user.custom_fields`: Custom Fields
- `user.created_time`: Created Time (datetime)
- `user.role`: Role
- `user.role.role`: Role
- `user.role.role.role_name`: Role Name
- `user.role.role.permissions`: Permissions
- `user.role.role.permissions[].full_access`: Full Access (boolean)
- `user.role.role.permissions[].entity`: Entity
- `user.role.role.description`: Description
- `user.role.role.display_name`: Display Name
- `user.role.role_id`: Role ID
- `user.role.name`: Name
- `user.role.email`: Email (email)
- `user.role.zuid`: ZUID
- `user.is_claimant`: Is Claimant (boolean)
- `user.is_employee`: Is Employee (boolean)
- `user.billing_rate`: Billing Rate (currency)
- `user.is_customer_segmented`: Is Customer Segmented (boolean)
- `user.is_vendor_segmented`: Is Vendor Segmented (boolean)
- `user.is_accountant`: Is Accountant (boolean)
- `user.roles`: Roles
- `user.roles[].role_name`: Role Name
- `user.roles[].app_source`: App Source (number)
- `user.roles[].access_type`: Access Type
- `user.roles[].role_type`: Role Type
- `user.roles[].role_id`: Role ID
- `user.roles[].description`: Description
- `user.roles[].is_current_role`: Is Current Role (boolean)
- `user.is_associated_for_approval`: Is Associated For Approval (boolean)
- `user.is_associated_with_org_email`: Is Associated With Org Email (boolean)
- `user.associated_clients`: Associated Clients

### `zoho_invoice_list_all_credit_note_refunds`

**List All Credit Note Refunds.** Lists refunds across every credit note with creditnote_id and creditnote_refund_id, one page at a time. Filter by customer. Use List Credit Note Refunds for a single credit note. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `customerId` | string | no |  | Customer ID. Contact (customer) ID. Use List Contacts to find it. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: refund_mode, reference_number, date, creditnote_number, customer_name, amount_bcy or amount_fcy. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `creditnote_refunds`: Credit Note Refunds
- `creditnote_refunds[].creditnote_refund_id`: Credit Note Refund ID
- `creditnote_refunds[].creditnote_id`: Credit Note ID
- `creditnote_refunds[].date`: Date (date)
- `creditnote_refunds[].refund_mode`: Refund Mode (number)
- `creditnote_refunds[].reference_number`: Reference Number
- `creditnote_refunds[].creditnote_number`: Credit Note Number
- `creditnote_refunds[].customer_name`: Customer Name
- `creditnote_refunds[].description`: Description
- `creditnote_refunds[].amount_bcy`: Amount (Base Currency) (currency)
- `creditnote_refunds[].amount_fcy`: Amount (Foreign Currency) (currency)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_contact_addresses`

**List Contact Addresses.** Lists the additional addresses of a contact with their address_id, needed by Update Contact Address and Delete Contact Address. Use List Contacts to find the contact ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message
- `addresses`: Addresses
- `addresses[].address_id`: Address ID
- `addresses[].attention`: Attention
- `addresses[].address`: Address
- `addresses[].street2`: Street2
- `addresses[].city`: City
- `addresses[].state`: State
- `addresses[].state_code`: State Code
- `addresses[].city_code`: City Code
- `addresses[].zip`: Zip
- `addresses[].country`: Country
- `addresses[].county`: County
- `addresses[].country_code`: Country Code
- `addresses[].phone`: Phone
- `addresses[].fax`: Fax

### `zoho_invoice_list_contact_comments`

**List Contact Comments.** Lists the comments and activity history recorded on a contact, one page at a time. Use List Contacts to find the contact ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `contact_comments`: Contact Comments
- `contact_comments[].comment_id`: Comment ID
- `contact_comments[].contact_id`: Contact ID
- `contact_comments[].contact_name`: Contact Name
- `contact_comments[].description`: Description
- `contact_comments[].commented_by_id`: Commented By ID
- `contact_comments[].commented_by`: Commented By
- `contact_comments[].date`: Date (date)
- `contact_comments[].date_description`: Date Description
- `contact_comments[].time`: Time
- `contact_comments[].transaction_id`: Transaction ID
- `contact_comments[].transaction_type`: Transaction Type
- `contact_comments[].is_entity_deleted`: Is Entity Deleted (boolean)
- `contact_comments[].operation_type`: Operation Type
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.customer_name`: Customer Name
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_contact_persons`

**List Contact Persons.** Lists the people of one contact with their contact_person_id, name, email, phone and primary flag, one page at a time. Use List Contacts to find the contact ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `contact_persons`: Contact Persons
- `contact_persons[].contact_person_id`: Contact Person ID
- `contact_persons[].salutation`: Salutation
- `contact_persons[].first_name`: First Name
- `contact_persons[].last_name`: Last Name
- `contact_persons[].email`: Email (email)
- `contact_persons[].phone`: Phone
- `contact_persons[].mobile`: Mobile
- `contact_persons[].department`: Department
- `contact_persons[].designation`: Designation
- `contact_persons[].skype`: Skype
- `contact_persons[].fax`: Fax
- `contact_persons[].is_added_in_portal`: Is Added In Portal (boolean)
- `contact_persons[].is_primary_contact`: Is Primary Contact (boolean)
- `contact_persons[].is_portal_invitation_accepted`: Is Portal Invitation Accepted (boolean)
- `contact_persons[].contactperson_custom_fields`: Contact Person Custom Fields
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.customer_name`: Customer Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_contact_refunds`

**List Contact Refunds.** Lists the credit note refunds made to one contact, one page at a time. Use List Contacts to find the contact ID; for refunds of one credit note use List Credit Note Refunds. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `creditnote_refunds`: Credit Note Refunds
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_contacts`

**List Contacts.** Lists customer contacts with contact_id, name, company, email and outstanding amounts, one page at a time. Filter by status, name, company, email or phone, or search by name and notes. Use it to find the contact_id other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only contacts with this status. Empty = all contacts. One of `"Status.All"`, `"Status.Active"`, `"Status.Inactive"`, `"Status.Duplicate"`, `"Status.Crm"`. |
| `searchText` | string | no |  | Search Text. Free-text search across contact name and notes. |
| `contactName` | string | no |  | Contact Name. Only contacts with this name. |
| `companyName` | string | no |  | Company Name. Only contacts with this company name. |
| `email` | string | no |  | Email. Only contacts with a contact person with this email. |
| `phone` | string | no |  | Phone. Only contacts with a contact person with this phone number. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: contact_name, first_name, last_name, email, outstanding_receivable_amount, created_time or last_modified_time. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `contacts`: Contacts
- `contacts[].contact_id`: Contact ID
- `contacts[].contact_name`: Contact Name
- `contacts[].customer_name`: Customer Name
- `contacts[].vendor_name`: Vendor Name
- `contacts[].company_name`: Company Name
- `contacts[].website`: Website (url)
- `contacts[].language_code`: Language Code
- `contacts[].contact_type`: Contact Type
- `contacts[].status`: Status
- `contacts[].customer_sub_type`: Customer Sub Type
- `contacts[].source`: Source
- `contacts[].is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `contacts[].payment_terms`: Payment Terms (number)
- `contacts[].payment_terms_id`: Payment Terms ID
- `contacts[].payment_terms_label`: Payment Terms Label
- `contacts[].currency_id`: Currency ID
- `contacts[].twitter`: Twitter
- `contacts[].facebook`: Facebook
- `contacts[].currency_code`: Currency Code
- `contacts[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contacts[].outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contacts[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contacts[].unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contacts[].first_name`: First Name
- `contacts[].last_name`: Last Name
- `contacts[].email`: Email (email)
- `contacts[].phone`: Phone
- `contacts[].mobile`: Mobile
- `contacts[].portal_status`: Portal Status
- `contacts[].created_time`: Created Time (datetime)
- `contacts[].last_modified_time`: Last Modified Time (datetime)
- `contacts[].custom_fields`: Custom Fields
- `contacts[].contactperson_custom_fields`: Contact Person Custom Fields
- `contacts[].ach_supported`: ACH Supported (boolean)
- `contacts[].has_attachment`: Has Attachment (boolean)
- `contacts[].pan_no`: PAN No
- `contacts[].registration_details`: Registration Details
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_credit_note_comments`

**List Credit Note Comments.** Lists a credit note's comments and activity history with comment_id, text, author and time. Use List Credit Notes to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].creditnote_id`: Credit Note ID
- `comments[].comment_type`: Comment Type
- `comments[].operation_type`: Operation Type
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_invoice_list_credit_note_invoices`

**List Credit Note Invoices.** Lists the invoices a credit note's credit was applied to, with the amount applied and the creditnote_invoice_id that Remove Credit Note From Invoice needs. Use List Credit Notes to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message
- `invoices_credited`: Invoices Credited
- `invoices_credited[].invoice_id`: Invoice ID
- `invoices_credited[].creditnote_invoice_id`: Credit Note Invoice ID
- `invoices_credited[].date`: Date (date)
- `invoices_credited[].invoice_number`: Invoice Number
- `invoices_credited[].credited_amount`: Credited Amount (currency)
- `invoices_credited[].creditnote_id`: Credit Note ID
- `invoices_credited[].creditnote_number`: Credit Note Number

### `zoho_invoice_list_credit_note_refunds`

**List Credit Note Refunds.** Lists the refunds made from one credit note with creditnote_refund_id, date, mode and amount, one page at a time. Use List Credit Notes to find the ID; use List All Credit Note Refunds to search across credit notes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `creditnote_refunds`: Credit Note Refunds
- `creditnote_refunds[].creditnote_refund_id`: Credit Note Refund ID
- `creditnote_refunds[].creditnote_id`: Credit Note ID
- `creditnote_refunds[].date`: Date (date)
- `creditnote_refunds[].refund_mode`: Refund Mode (number)
- `creditnote_refunds[].reference_number`: Reference Number
- `creditnote_refunds[].creditnote_number`: Credit Note Number
- `creditnote_refunds[].customer_name`: Customer Name
- `creditnote_refunds[].description`: Description
- `creditnote_refunds[].amount_bcy`: Amount (Base Currency) (currency)
- `creditnote_refunds[].amount_fcy`: Amount (Foreign Currency) (currency)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_credit_note_templates`

**List Credit Note Templates.** Lists the credit note PDF templates with template_id and name, for Set Credit Note Template or the template_id of Create Credit Note. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `templates`: Templates
- `templates[].template_name`: Template Name
- `templates[].template_id`: Template ID
- `templates[].template_type`: Template Type

### `zoho_invoice_list_credit_notes`

**List Credit Notes.** Lists credit notes with creditnote_id, number, customer, status, total and balance, one page at a time. Filter by status, customer or date, or search by number, customer name or reference. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only credit notes with this status. Empty = all. One of `"Status.All"`, `"Status.Open"`, `"Status.Draft"`, `"Status.Closed"`, `"Status.Void"`. |
| `customerId` | string | no |  | Customer ID. Contact (customer) ID. Use List Contacts to find it. |
| `date` | string | no |  | Date. Only credit notes dated this day, yyyy-mm-dd. |
| `searchText` | string | no |  | Search Text. Search by credit note number, customer name or reference number. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: customer_name, creditnote_number, balance, total, date or created_time. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `creditnotes`: Credit Notes
- `creditnotes[].creditnote_id`: Credit Note ID
- `creditnotes[].creditnote_number`: Credit Note Number
- `creditnotes[].status`: Status
- `creditnotes[].reference_number`: Reference Number
- `creditnotes[].date`: Date (date)
- `creditnotes[].issued_date`: Issued Date (date)
- `creditnotes[].total`: Total (currency)
- `creditnotes[].balance`: Balance (currency)
- `creditnotes[].customer_id`: Customer ID
- `creditnotes[].customer_name`: Customer Name
- `creditnotes[].applied_invoices`: Applied Invoices
- `creditnotes[].is_emailed`: Is Emailed (boolean)
- `creditnotes[].has_attachment`: Has Attachment (boolean)
- `creditnotes[].salesperson_name`: Salesperson Name
- `creditnotes[].salesperson_id`: Salesperson ID
- `creditnotes[].sales_channel`: Sales Channel
- `creditnotes[].is_viewed_by_client`: Is Viewed By Client (boolean)
- `creditnotes[].client_viewed_time`: Client Viewed Time (datetime)
- `creditnotes[].current_sub_status_id`: Current Sub Status ID
- `creditnotes[].current_sub_status`: Current Sub Status
- `creditnotes[].currency_id`: Currency ID
- `creditnotes[].currency_code`: Currency Code
- `creditnotes[].created_time`: Created Time (datetime)
- `creditnotes[].last_modified_time`: Last Modified Time (datetime)
- `creditnotes[].exchange_rate`: Exchange Rate (number)
- `creditnotes[].template_id`: Template ID
- `creditnotes[].template_type`: Template Type
- `creditnotes[].rounding_mode`: Rounding Mode
- `creditnotes[].price_precision`: Price Precision (number)
- `creditnotes[].registration_details`: Registration Details
- `creditnotes[].item_quantity`: Item Quantity (number)
- `creditnotes[].item_price`: Item Price (currency)
- `creditnotes[].item_total_price`: Item Total Price (currency)
- `creditnotes[].item_total`: Item Total (currency)
- `creditnotes[].item_total_without_tax`: Item Total Without Tax (currency)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_currencies`

**List Currencies.** Lists the currencies enabled in the organization with currency_id, code, symbol and whether it is the base currency, one page at a time. Use it to find the currency_id other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Filter. Exclude the base currency. Empty = all currencies. One of `"Currencies.ExcludeBaseCurrency"`. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `currencies`: Currencies
- `currencies[].currency_id`: Currency ID
- `currencies[].currency_code`: Currency Code
- `currencies[].currency_name`: Currency Name
- `currencies[].currency_symbol`: Currency Symbol
- `currencies[].price_precision`: Price Precision (number)
- `currencies[].currency_format`: Currency Format
- `currencies[].is_base_currency`: Is Base Currency (boolean)
- `currencies[].exchange_rate`: Exchange Rate (number)
- `currencies[].effective_date`: Effective Date (date)
- `currencies[].auto_exchange_rate_enabled`: Auto Exchange Rate Enabled (boolean)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.as_of_date`: As Of Date (date)
- `page_context.to_date`: To Date (date)

### `zoho_invoice_list_customer_payment_refunds`

**List Customer Payment Refunds.** Lists the refunds of one customer payment with payment_refund_id, date, mode and amount, one page at a time. Use List Customer Payments to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `payment_refunds`: Payment Refunds
- `payment_refunds[].payment_refund_id`: Payment Refund ID
- `payment_refunds[].date`: Date (date)
- `payment_refunds[].refund_mode`: Refund Mode
- `payment_refunds[].reference_number`: Reference Number
- `payment_refunds[].description`: Description
- `payment_refunds[].amount_bcy`: Amount (Base Currency) (currency)
- `payment_refunds[].amount_fcy`: Amount (Foreign Currency) (currency)
- `payment_refunds[].payment_id`: Payment ID
- `payment_refunds[].payment_number`: Payment Number
- `payment_refunds[].customer_name`: Customer Name
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_customer_payments`

**List Customer Payments.** Lists customer payments with payment_id, customer, amount, mode, date and the invoices paid, one page at a time. Filter by payment mode or date, or search by reference, customer name or description. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Payment Mode. Only payments made this way. Empty = all. One of `"PaymentMode.All"`, `"PaymentMode.Check"`, `"PaymentMode.Cash"`, `"PaymentMode.BankTransfer"`, `"PaymentMode.Paypal"`, `"PaymentMode.CreditCard"`, `"PaymentMode.GoogleCheckout"`, `"PaymentMode.Credit"`, `"PaymentMode.Authorizenet"`, `"PaymentMode.BankRemittance"`, `"PaymentMode.Payflowpro"`, `"PaymentMode.Stripe"`, `"PaymentMode.TwoCheckout"`, `"PaymentMode.Braintree"`, `"PaymentMode.Others"`. |
| `date` | string | no |  | Date. Only payments made on this day, yyyy-mm-dd. |
| `searchText` | string | no |  | Search Text. Search by reference number, customer name or payment description. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by, e.g. date, customer_name, amount or reference_number. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `customerpayments`: Customer Payments
- `customerpayments[].payment_id`: Payment ID
- `customerpayments[].payment_number`: Payment Number
- `customerpayments[].invoice_numbers`: Invoice Numbers
- `customerpayments[].date`: Date (date)
- `customerpayments[].payment_mode`: Payment Mode
- `customerpayments[].amount`: Amount (currency)
- `customerpayments[].bcy_amount`: Amount (Base Currency) (currency)
- `customerpayments[].unused_amount`: Unused Amount (currency)
- `customerpayments[].bcy_unused_amount`: Unused Amount (Base Currency) (currency)
- `customerpayments[].description`: Description
- `customerpayments[].product_description`: Product Description
- `customerpayments[].reference_number`: Reference Number
- `customerpayments[].is_paid_via_check`: Is Paid Via Check (boolean)
- `customerpayments[].check_details`: Check Details
- `customerpayments[].check_details.check_id`: Check ID
- `customerpayments[].check_details.check_number`: Check Number
- `customerpayments[].check_details.memo`: Memo
- `customerpayments[].check_details.check_status`: Check Status
- `customerpayments[].check_details.expiry_date`: Expiry Date (date)
- `customerpayments[].customer_id`: Customer ID
- `customerpayments[].customer_name`: Customer Name
- `customerpayments[].created_time`: Created Time (datetime)
- `customerpayments[].last_modified_time`: Last Modified Time (datetime)
- `customerpayments[].last_four_digits`: Last Four Digits
- `customerpayments[].gateway_transaction_id`: Gateway Transaction ID
- `customerpayments[].payment_gateway`: Payment Gateway
- `customerpayments[].bcy_refunded_amount`: Refunded Amount (Base Currency) (currency)
- `customerpayments[].applied_invoices`: Applied Invoices
- `customerpayments[].has_attachment`: Has Attachment (boolean)
- `customerpayments[].documents`: Documents
- `customerpayments[].custom_fields_list`: Custom Fields List
- `customerpayments[].tax_amount_withheld`: Tax Amount Withheld (currency)
- `customerpayments[].payment_type`: Payment Type
- `customerpayments[].payment_status`: Payment Status
- `customerpayments[].settlement_status`: Settlement Status
- `customerpayments[].registration_details`: Registration Details
- `customerpayments[].sales_channel`: Sales Channel
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_employees`

**List Employees.** Lists the employees of an organization with employee_id, name and email, one page at a time. Employees are expense payers, not login users; use List Users for those. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `employees`: Employees
- `employees[].employee_id`: Employee ID
- `employees[].name`: Name
- `employees[].email`: Email (email)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_estimate_comments`

**List Estimate Comments.** Lists the comments and activity history of one estimate, with the comment_id that Update Estimate Comment and Delete Estimate Comment need. Use List Estimates to find the estimate ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].estimate_id`: Estimate ID
- `comments[].comment_type`: Comment Type
- `comments[].operation_type`: Operation Type
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_invoice_list_estimate_templates`

**List Estimate Templates.** Lists the PDF templates available for estimates with their template_id, for Set Estimate Template and the Template ID of Create Estimate. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `templates`: Templates
- `templates[].template_name`: Template Name
- `templates[].template_id`: Template ID
- `templates[].template_type`: Template Type

### `zoho_invoice_list_estimates`

**List Estimates.** Lists estimates with estimate_id, number, customer, status, date and total, one page at a time. Filter by status or customer, or search by number, reference or customer name. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only estimates with this status. Empty = all estimates. One of `"Status.All"`, `"Status.Draft"`, `"Status.Sent"`, `"Status.Accepted"`, `"Status.Declined"`, `"Status.Invoiced"`, `"Status.Expired"`. |
| `searchText` | string | no |  | Search Text. Search by estimate number, reference number or customer name. |
| `customerId` | string | no |  | Customer ID. Only estimates of this customer. Use List Contacts to find it. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by. Empty = the vendor default. One of `"customer_name"`, `"estimate_number"`, `"date"`, `"total"`, `"created_time"`. |
| `sortOrder` | string | no |  | Sort Order. Ascending (A) or descending (D). Empty = the vendor default. One of `"A"`, `"D"`. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `estimates`: Estimates
- `estimates[].estimate_id`: Estimate ID
- `estimates[].zcrm_potential_id`: Zoho CRM Potential ID
- `estimates[].zcrm_potential_name`: Zoho CRM Potential Name
- `estimates[].customer_name`: Customer Name
- `estimates[].customer_id`: Customer ID
- `estimates[].company_name`: Company Name
- `estimates[].status`: Status
- `estimates[].current_sub_status_id`: Current Sub Status ID
- `estimates[].current_sub_status`: Current Sub Status
- `estimates[].estimate_number`: Estimate Number
- `estimates[].reference_number`: Reference Number
- `estimates[].date`: Date (date)
- `estimates[].currency_id`: Currency ID
- `estimates[].currency_code`: Currency Code
- `estimates[].total`: Total (currency)
- `estimates[].created_time`: Created Time (datetime)
- `estimates[].last_modified_time`: Last Modified Time (datetime)
- `estimates[].accepted_date`: Accepted Date (date)
- `estimates[].declined_date`: Declined Date (date)
- `estimates[].expiry_date`: Expiry Date (date)
- `estimates[].has_attachment`: Has Attachment (boolean)
- `estimates[].is_viewed_by_client`: Is Viewed By Client (boolean)
- `estimates[].client_viewed_time`: Client Viewed Time (datetime)
- `estimates[].is_emailed`: Is Emailed (boolean)
- `estimates[].template_type`: Template Type
- `estimates[].template_id`: Template ID
- `estimates[].salesperson_id`: Salesperson ID
- `estimates[].salesperson_name`: Salesperson Name
- `estimates[].registration_details`: Registration Details
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_exchange_rates`

**List Exchange Rates.** Lists the exchange rates recorded for one foreign currency with exchange_rate_id, rate and effective date. Use List Currencies to find the currency ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `fromDate` | string | no |  | From Date. Only rates effective on or after this date, as yyyy-mm-dd. |
| `isCurrentDate` | string | no |  | Current Rate Only. Yes = only the rate effective today. Empty = all rates. One of `"true"`, `"false"`. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by, e.g. effective_date. |

Output fields:

- `message`: Message
- `exchange_rates`: Exchange Rates
- `exchange_rates[].exchange_rate_id`: Exchange Rate ID
- `exchange_rates[].currency_id`: Currency ID
- `exchange_rates[].currency_code`: Currency Code
- `exchange_rates[].effective_date`: Effective Date (date)
- `exchange_rates[].rate`: Rate (number)

### `zoho_invoice_list_expense_categories`

**List Expense Categories.** Lists expense categories with their account_id, name and status, one page at a time. The account_id is the category ID that expense actions take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only categories with this status. Empty = the vendor default. One of `"ExpenseCategories.All"`, `"ExpenseCategories.Active"`, `"ExpenseCategories.Inactive"`. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `expense_accounts`: Expense Accounts
- `expense_accounts[].account_id`: Account ID
- `expense_accounts[].account_name`: Account Name
- `expense_accounts[].description`: Description
- `expense_accounts[].status`: Status
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_expense_history`

**List Expense History.** Lists the history entries and comments recorded on one expense. Use List Expenses to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseId` | string | yes |  | Expense ID. Expense ID. Use List Expenses to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].expense_id`: Expense ID
- `comments[].operation_type`: Operation Type
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_invoice_list_expenses`

**List Expenses.** Lists expenses with expense_id, date, category, amount, customer and status, one page at a time. Filter by status, date range or search text. Use it to find the expense IDs other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only expenses with this status. Empty = all expenses. One of `"Status.All"`, `"Status.Billable"`, `"Status.Nonbillable"`, `"Status.Reimbursed"`, `"Status.Invoiced"`, `"Status.Unbilled"`. |
| `searchText` | string | no |  | Search Text. Search by category name, description, customer name or vendor name. |
| `dateStart` | string | no |  | Date From. Only expenses dated on or after this date, yyyy-mm-dd. |
| `dateEnd` | string | no |  | Date To. Only expenses dated on or before this date, yyyy-mm-dd. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: date, account_name, total, bcy_total, reference_number, customer_name or created_time. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `expenses`: Expenses
- `expenses[].expense_id`: Expense ID
- `expenses[].date`: Date (date)
- `expenses[].user_name`: User Name
- `expenses[].account_name`: Account Name
- `expenses[].description`: Description
- `expenses[].currency_id`: Currency ID
- `expenses[].currency_code`: Currency Code
- `expenses[].bcy_total`: Total (Base Currency) (currency)
- `expenses[].bcy_total_without_tax`: Total Without Tax (Base Currency) (currency)
- `expenses[].total`: Total (currency)
- `expenses[].total_without_tax`: Total Without Tax (currency)
- `expenses[].is_billable`: Is Billable (boolean)
- `expenses[].reference_number`: Reference Number
- `expenses[].customer_id`: Customer ID
- `expenses[].is_personal`: Is Personal (boolean)
- `expenses[].customer_name`: Customer Name
- `expenses[].status`: Status
- `expenses[].created_time`: Created Time (datetime)
- `expenses[].last_modified_time`: Last Modified Time (datetime)
- `expenses[].expense_receipt_name`: Expense Receipt Name
- `expenses[].exchange_rate`: Exchange Rate (number)
- `expenses[].distance`: Distance (number)
- `expenses[].mileage_rate`: Mileage Rate (currency)
- `expenses[].mileage_unit`: Mileage Unit
- `expenses[].mileage_type`: Mileage Type
- `expenses[].expense_type`: Expense Type
- `expenses[].report_id`: Report ID
- `expenses[].start_reading`: Start Reading
- `expenses[].end_reading`: End Reading
- `expenses[].report_number`: Report Number
- `expenses[].has_attachment`: Has Attachment (boolean)
- `expenses[].custom_fields_list`: Custom Fields List
- `expenses[].registration_details`: Registration Details
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order
- `page_context.custom_fields`: Custom Fields

### `zoho_invoice_list_invoice_comments`

**List Invoice Comments.** Lists the comments and activity history of an invoice with comment_id, author, date and text. Use List Invoices to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].invoice_id`: Invoice ID
- `comments[].comment_type`: Comment Type
- `comments[].operation_type`: Operation Type
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_invoice_list_invoice_credits_applied`

**List Invoice Credits Applied.** Lists the credit notes applied to an invoice with the credit note and amount applied. Use Apply Credits to Invoice to add more. Use List Invoices to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `credits`: Credits
- `credits[].creditnote_id`: Credit Note ID
- `credits[].creditnotes_invoice_id`: Credit Notes Invoice ID
- `credits[].creditnotes_number`: Credit Notes Number
- `credits[].credited_date`: Credited Date (date)
- `credits[].amount_applied`: Amount Applied (currency)

### `zoho_invoice_list_invoice_payments`

**List Invoice Payments.** Lists the payments applied to an invoice with payment_id, invoice_payment_id, date and amount. The invoice_payment_id is what Delete Invoice Payment needs. Use List Invoices to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `payments`: Payments
- `payments[].payment_id`: Payment ID
- `payments[].payment_number`: Payment Number
- `payments[].invoice_id`: Invoice ID
- `payments[].invoice_payment_id`: Invoice Payment ID
- `payments[].payment_mode`: Payment Mode
- `payments[].description`: Description
- `payments[].date`: Date (date)
- `payments[].reference_number`: Reference Number
- `payments[].exchange_rate`: Exchange Rate (number)
- `payments[].amount`: Amount (currency)
- `payments[].tax_amount_withheld`: Tax Amount Withheld (currency)
- `payments[].online_transaction_id`: Online Transaction ID
- `payments[].is_single_invoice_payment`: Is Single Invoice Payment (boolean)

### `zoho_invoice_list_invoice_templates`

**List Invoice Templates.** Lists the invoice PDF templates of the organization with template_id and name. The template_id is what Set Invoice Template needs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `templates`: Templates
- `templates[].template_name`: Template Name
- `templates[].template_id`: Template ID
- `templates[].template_type`: Template Type

### `zoho_invoice_list_invoices`

**List Invoices.** Lists invoices with invoice_id, number, customer, status, dates, total and balance, one page at a time. Filter by status, customer, invoice number, date range or free text. Use List Contacts to find the customer ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `status` | string | no |  | Status. Only invoices with this status. Empty = all statuses. One of `"sent"`, `"draft"`, `"overdue"`, `"paid"`, `"void"`, `"unpaid"`, `"partially_paid"`, `"viewed"`. |
| `customerId` | string | no |  | Customer ID. Only invoices of this customer. Use List Contacts to find it. |
| `searchText` | string | no |  | Search Text. Matches invoice number, purchase order or customer name (max 100 characters). |
| `invoiceNumber` | string | no |  | Invoice Number. Exact invoice number, e.g. "INV-00003". |
| `dateStart` | string | no |  | Date From. Only invoices dated on or after this day (yyyy-mm-dd). |
| `dateEnd` | string | no |  | Date To. Only invoices dated on or before this day (yyyy-mm-dd). |
| `sortColumn` | string | no |  | Sort Column. Field to sort by. Empty = the vendor default. One of `"customer_name"`, `"invoice_number"`, `"date"`, `"due_date"`, `"total"`, `"balance"`, `"created_time"`. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `invoices`: Invoices
- `invoices[].ach_payment_initiated`: ACH Payment Initiated (boolean)
- `invoices[].invoice_id`: Invoice ID
- `invoices[].zcrm_potential_id`: Zoho CRM Potential ID
- `invoices[].customer_id`: Customer ID
- `invoices[].zcrm_potential_name`: Zoho CRM Potential Name
- `invoices[].customer_name`: Customer Name
- `invoices[].company_name`: Company Name
- `invoices[].registration_details`: Registration Details
- `invoices[].status`: Status
- `invoices[].invoice_number`: Invoice Number
- `invoices[].reference_number`: Reference Number
- `invoices[].date`: Date (date)
- `invoices[].due_date`: Due Date (date)
- `invoices[].issued_date`: Issued Date (date)
- `invoices[].due_days`: Due Days
- `invoices[].email`: Email (email)
- `invoices[].type`: Type
- `invoices[].project_name`: Project Name
- `invoices[].billing_address`: Billing Address
- `invoices[].billing_address.attention`: Attention
- `invoices[].billing_address.address`: Address
- `invoices[].billing_address.street2`: Street2
- `invoices[].billing_address.city`: City
- `invoices[].billing_address.state`: State
- `invoices[].billing_address.country`: Country
- `invoices[].billing_address.phone`: Phone
- `invoices[].billing_address.fax`: Fax
- `invoices[].billing_address.zipcode`: Zipcode
- `invoices[].shipping_address`: Shipping Address
- `invoices[].shipping_address.attention`: Attention
- `invoices[].shipping_address.address`: Address
- `invoices[].shipping_address.street2`: Street2
- `invoices[].shipping_address.city`: City
- `invoices[].shipping_address.state`: State
- `invoices[].shipping_address.country`: Country
- `invoices[].shipping_address.phone`: Phone
- `invoices[].shipping_address.fax`: Fax
- `invoices[].shipping_address.zipcode`: Zipcode
- `invoices[].country`: Country
- `invoices[].phone`: Phone
- `invoices[].created_by`: Created By
- `invoices[].total`: Total (currency)
- `invoices[].balance`: Balance (currency)
- `invoices[].payment_expected_date`: Payment Expected Date (date)
- `invoices[].custom_fields`: Custom Fields
- `invoices[].salesperson_name`: Salesperson Name
- `invoices[].shipping_charge`: Shipping Charge (currency)
- `invoices[].adjustment`: Adjustment (currency)
- `invoices[].created_time`: Created Time (datetime)
- `invoices[].last_modified_time`: Last Modified Time (datetime)
- `invoices[].updated_time`: Updated Time (datetime)
- `invoices[].is_viewed_by_client`: Is Viewed By Client (boolean)
- `invoices[].has_attachment`: Has Attachment (boolean)
- `invoices[].client_viewed_time`: Client Viewed Time (datetime)
- `invoices[].is_emailed`: Is Emailed (boolean)
- `invoices[].current_sub_status_id`: Current Sub Status ID
- `invoices[].current_sub_status`: Current Sub Status
- `invoices[].currency_id`: Currency ID
- `invoices[].schedule_time`: Schedule Time
- `invoices[].currency_code`: Currency Code
- `invoices[].currency_symbol`: Currency Symbol
- `invoices[].template_type`: Template Type
- `invoices[].no_of_copies`: No Of Copies (number)
- `invoices[].invoice_source`: Invoice Source
- `invoices[].sales_channel`: Sales Channel
- `invoices[].transaction_type`: Transaction Type
- `invoices[].reminders_sent`: Reminders Sent (number)
- `invoices[].last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoices[].last_payment_date`: Last Payment Date (date)
- `invoices[].template_id`: Template ID
- `invoices[].documents`: Documents
- `invoices[].salesperson_id`: Salesperson ID
- `invoices[].write_off_amount`: Write Off Amount (currency)
- `invoices[].exchange_rate`: Exchange Rate (number)
- `invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoices[].invoice_url`: Invoice URL (url)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.seller_app_sales_channels`: Seller App Sales Channels
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_items`

**List Items.** Lists items (products and services) with item_id, name, rate, tax and status, one page at a time. Filter by status or search text. Use it to find the item IDs other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only items with this status. Empty = all items. One of `"Status.All"`, `"Status.Active"`, `"Status.Inactive"`. |
| `searchText` | string | no |  | Search Text. Search items by name or description. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: name, rate or tax_name. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `items`: Items
- `items[].item_id`: Item ID
- `items[].name`: Name
- `items[].item_name`: Item Name
- `items[].unit`: Unit
- `items[].status`: Status
- `items[].source`: Source
- `items[].is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `items[].zcrm_product_id`: Zoho CRM Product ID
- `items[].description`: Description
- `items[].rate`: Rate (currency)
- `items[].tax_id`: Tax ID
- `items[].tax_name`: Tax Name
- `items[].tax_percentage`: Tax Percentage (number)
- `items[].track_inventory`: Track Inventory (boolean)
- `items[].product_type`: Product Type
- `items[].has_attachment`: Has Attachment (boolean)
- `items[].sku`: SKU
- `items[].created_time`: Created Time (datetime)
- `items[].last_modified_time`: Last Modified Time (datetime)
- `items[].purpose_of_use`: Purpose Of Use
- `items[].vendor_name`: Vendor Name
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_organizations`

**List Organizations.** Lists every Zoho Invoice organization the connected user can access, with organization_id, name, currency and is_default_org. Call this first: every other Zoho Invoice action needs an Organization ID. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `message`: Message
- `organizations`: Organizations
- `organizations[].isOrgNotSupported`: Is Org Not Supported (boolean)
- `organizations[].organization_id`: Organization ID
- `organizations[].name`: Name
- `organizations[].org_alias_name`: Org Alias Name
- `organizations[].contact_name`: Contact Name
- `organizations[].email`: Email (email)
- `organizations[].source`: Source (number)
- `organizations[].country`: Country
- `organizations[].country_code`: Country Code
- `organizations[].org_settings`: Org Settings (boolean)
- `organizations[].custom_field_type`: Custom Field Type (number)
- `organizations[].custom_fields`: Custom Fields
- `organizations[].custom_fields[].index`: Index (number)
- `organizations[].custom_fields[].label`: Label
- `organizations[].custom_fields[].value`: Value
- `organizations[].is_sku_enabled`: Is SKU Enabled (boolean)
- `organizations[].phone`: Phone
- `organizations[].org_type`: Org Type
- `organizations[].state_code`: State Code
- `organizations[].state`: State
- `organizations[].zoho_one_org`: Zoho One Org
- `organizations[].org_created_app_source`: Org Created App Source (number)
- `organizations[].is_solo_org`: Is Solo Org (boolean)
- `organizations[].partners_domain`: Partners Domain
- `organizations[].version`: Version
- `organizations[].is_search360_enabled`: Is Search360 Enabled
- `organizations[].is_sales_inclusive_tax_enabled`: Is Sales Inclusive Tax Enabled (boolean)
- `organizations[].sales_tax_type`: Sales Tax Type
- `organizations[].tax_group_enabled`: Tax Group Enabled (boolean)
- `organizations[].language_code`: Language Code
- `organizations[].fiscal_year_start_month`: Fiscal Year Start Month (number)
- `organizations[].time_zone`: Time Zone
- `organizations[].field_separator`: Field Separator
- `organizations[].digital_signature_mode`: Digital Signature Mode
- `organizations[].is_dsign_required`: Is Dsign Required (boolean)
- `organizations[].is_user_dsign_mandatory`: Is User Dsign Mandatory (boolean)
- `organizations[].currency_id`: Currency ID
- `organizations[].currency_code`: Currency Code
- `organizations[].currency_symbol`: Currency Symbol
- `organizations[].currency_format`: Currency Format
- `organizations[].price_precision`: Price Precision (number)
- `organizations[].org_joined_app_list`: Org Joined App List
- `organizations[].is_designated_zone`: Is Designated Zone (boolean)
- `organizations[].is_free_zone`: Is Free Zone (boolean)
- `organizations[].is_registered_for_composite_scheme`: Is Registered For Composite Scheme (boolean)
- `organizations[].is_sales_reverse_charge_enabled`: Is Sales Reverse Charge Enabled (boolean)
- `organizations[].is_export_with_payment_enabled`: Is Export With Payment Enabled (boolean)
- `organizations[].is_registered_for_tax`: Is Registered For Tax (boolean)
- `organizations[].is_tax_registered`: Is Tax Registered (boolean)
- `organizations[].is_international_trade_enabled`: Is International Trade Enabled (boolean)
- `organizations[].is_gst_india_version`: Is GST India Version (boolean)
- `organizations[].is_registered_for_gst`: Is Registered For GST (boolean)
- `organizations[].is_multientity_org`: Is Multientity Org (boolean)
- `organizations[].is_multientity_enabled`: Is Multientity Enabled (boolean)
- `organizations[].isOrgActive`: Is Org Active (boolean)
- `organizations[].plan_type`: Plan Type (number)
- `organizations[].plan_name`: Plan Name
- `organizations[].plan_period`: Plan Period
- `organizations[].account_created_date`: Account Created Date (date)
- `organizations[].is_org_active`: Is Org Active (boolean)
- `organizations[].is_quick_setup_completed`: Is Quick Setup Completed (boolean)
- `organizations[].is_trial_period_extended`: Is Trial Period Extended (boolean)
- `organizations[].is_invoice_pmt_tds_allowed`: Is Invoice Pmt TDS Allowed (boolean)
- `organizations[].is_hsn_or_sac_enabled`: Is HSN Or Sac Enabled (boolean)
- `organizations[].is_location_enabled`: Is Location Enabled (boolean)
- `organizations[].mode`: Mode
- `organizations[].other_active_services`: Other Active Services
- `organizations[].is_last_active_service`: Is Last Active Service (boolean)
- `organizations[].support_email`: Support Email (email)
- `organizations[].is_user_last_admin`: Is User Last Admin (boolean)
- `organizations[].is_user_super_admin`: Is User Super Admin (boolean)
- `organizations[].user_status`: User Status (number)
- `organizations[].org_action`: Org Action
- `organizations[].is_default_org`: Is Default Org (boolean)
- `organizations[].is_subscription_paused`: Is Subscription Paused (boolean)

### `zoho_invoice_list_project_comments`

**List Project Comments.** Lists the comments on one project with comment_id, text, author and date. Use List Projects to find the project ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].project_id`: Project ID
- `comments[].is_current_user`: Is Current User (boolean)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.project_name`: Project Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_project_invoices`

**List Project Invoices.** Lists the invoices raised for one project with invoice_id, number, date, total and balance, one page at a time. Use List Projects to find the project ID; use List Invoices for invoices across all projects. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: invoice_number, date, total, balance or created_time. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `invoices`: Invoices
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.project_name`: Project Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_project_users`

**List Project Users.** Lists the users assigned to one project with user_id, name, role, rate and logged hours. Use List Projects to find the project ID; use List Users for every user of the organization. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |

Output fields:

- `message`: Message
- `users`: Users
- `users[].user_id`: User ID
- `users[].is_current_user`: Is Current User (boolean)
- `users[].email`: Email (email)
- `users[].user_role`: User Role
- `users[].role_id`: Role ID
- `users[].status`: Status
- `users[].user_name`: User Name
- `users[].rate`: Rate (currency)
- `users[].is_timer_running`: Is Timer Running (boolean)
- `users[].timer_started_date`: Timer Started Date
- `users[].timer_running_task`: Timer Running Task
- `users[].budget_hours`: Budget Hours (number)
- `users[].budget_hours_in_time`: Budget Hours In Time
- `users[].un_billed_hours`: Unbilled Hours
- `users[].billed_hours`: Billed Hours
- `users[].total_hours`: Total Hours

### `zoho_invoice_list_projects`

**List Projects.** Lists projects with project_id, name, customer, billing method and status, one page at a time. Filter by status or customer. Use it to find the project ID other project, task and time entry actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only projects with this status. Empty = all projects. One of `"Status.All"`, `"Status.Active"`, `"Status.Inactive"`. |
| `customerId` | string | no |  | Contact ID. Only projects of this customer. Use List Contacts to find it. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: project_name, customer_name, rate or created_time. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `projects`: Projects
- `projects[].project_id`: Project ID
- `projects[].project_name`: Project Name
- `projects[].project_code`: Project Code
- `projects[].customer_id`: Customer ID
- `projects[].customer_name`: Customer Name
- `projects[].description`: Description
- `projects[].status`: Status
- `projects[].billing_type`: Billing Type
- `projects[].rate`: Rate (currency)
- `projects[].created_time`: Created Time (datetime)
- `projects[].last_modified_time`: Last Modified Time (datetime)
- `projects[].has_attachment`: Has Attachment (boolean)
- `projects[].total_hours`: Total Hours
- `projects[].billable_hours`: Billable Hours
- `projects[].other_service_app_source`: Other Service App Source
- `projects[].users_working`: Users Working (number)
- `projects[].custom_fields`: Custom Fields
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_recurring_invoice_history`

**List Recurring Invoice History.** Lists the comments and activity history of one recurring invoice profile. Use List Recurring Invoices to find the ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |

Output fields:

- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].recurring_invoice_id`: Recurring Invoice ID
- `comments[].comment_type`: Comment Type
- `comments[].operation_type`: Operation Type
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_invoice_list_recurring_invoices`

**List Recurring Invoices.** Lists recurring invoice profiles with recurring_invoice_id, name, customer, frequency, status and next invoice date, one page at a time. Filter by status or search by customer name or reference. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only profiles with this status. Empty = all profiles. One of `"Status.All"`, `"Status.Active"`, `"Status.Stopped"`, `"Status.Expired"`. |
| `searchText` | string | no |  | Search Text. Search by invoice number, purchase order or customer name. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `recurring_invoices`: Recurring Invoices
- `recurring_invoices[].recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoices[].recurrence_name`: Recurrence Name
- `recurring_invoices[].reference_number`: Reference Number
- `recurring_invoices[].status`: Status
- `recurring_invoices[].total`: Total (currency)
- `recurring_invoices[].customer_id`: Customer ID
- `recurring_invoices[].customer_name`: Customer Name
- `recurring_invoices[].child_entity_type`: Child Entity Type
- `recurring_invoices[].start_date`: Start Date (date)
- `recurring_invoices[].end_date`: End Date (date)
- `recurring_invoices[].last_sent_date`: Last Sent Date (date)
- `recurring_invoices[].next_invoice_date`: Next Invoice Date (date)
- `recurring_invoices[].recurrence_frequency`: Recurrence Frequency
- `recurring_invoices[].repeat_every`: Repeat Every (number)
- `recurring_invoices[].created_time`: Created Time (datetime)
- `recurring_invoices[].last_modified_time`: Last Modified Time (datetime)
- `recurring_invoices[].salesperson_id`: Salesperson ID
- `recurring_invoices[].salesperson_name`: Salesperson Name
- `recurring_invoices[].last_four_digits`: Last Four Digits
- `recurring_invoices[].registration_details`: Registration Details
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order
- `page_context.custom_fields`: Custom Fields

### `zoho_invoice_list_tasks`

**List Tasks.** Lists the tasks of one project with task_id, name, rate and status, one page at a time. Use List Projects to find the project ID. Use it to find the task ID that time entries need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `task`: Task
- `task[].project_id`: Project ID
- `task[].task_id`: Task ID
- `task[].currency_id`: Currency ID
- `task[].customer_id`: Customer ID
- `task[].task_name`: Task Name
- `task[].description`: Description
- `task[].project_name`: Project Name
- `task[].customer_name`: Customer Name
- `task[].billed_hours`: Billed Hours
- `task[].log_time`: Log Time (duration)
- `task[].un_billed_hours`: Unbilled Hours
- `task[].rate`: Rate (currency)
- `task[].status`: Status
- `task[].is_billable`: Is Billable (boolean)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.project_name`: Project Name
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_taxes`

**List Taxes.** Lists the taxes and tax groups of the organization with tax_id, name, percentage and type, one page at a time. Use it to find the tax ID or tax group ID other actions need. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `taxes`: Taxes
- `taxes[].tax_id`: Tax ID
- `taxes[].tax_display_name`: Tax Display Name
- `taxes[].tax_name`: Tax Name
- `taxes[].tax_percentage`: Tax Percentage (number)
- `taxes[].tax_type`: Tax Type
- `taxes[].tax_specific_type`: Tax Specific Type
- `taxes[].start_date`: Start Date (date)
- `taxes[].end_date`: End Date (date)
- `taxes[].status`: Status
- `taxes[].is_inactive`: Is Inactive (boolean)
- `taxes[].is_default_tax`: Is Default Tax (boolean)
- `taxes[].is_editable`: Is Editable (boolean)
- `taxes[].tax_specification`: Tax Specification
- `taxes[].diff_rate_reason`: Diff Rate Reason
- `taxes[].last_modified_time`: Last Modified Time (datetime)
- `taxes[].description`: Description
- `taxes[].reference_id`: Reference ID
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.as_of_date`: As Of Date (date)
- `page_context.to_date`: To Date (date)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_time_entries`

**List Time Entries.** Lists time entries with time_entry_id, project, task, user, date, duration and billed status, one page at a time. Filter by project, user, a date range or a period/billing filter. Use List Projects and List Users to find the filter IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | no |  | Project ID. Only entries of this project. Use List Projects to find it. |
| `userId` | string | no |  | User ID. Only entries of this user. Use List Users to find it. |
| `filterBy` | string | no |  | Filter. Only entries in this period or billing status. Pick Custom Date with From Date and To Date. Empty = all entries. One of `"Date.All"`, `"Date.Today"`, `"Date.ThisWeek"`, `"Date.ThisMonth"`, `"Date.ThisQuarter"`, `"Date.ThisYear"`, `"Date.PreviousDay"`, `"Date.PreviousWeek"`, `"Date.PreviousMonth"`, `"Date.PreviousQuarter"`, `"Date.PreviousYear"`, `"Date.CustomDate"`, `"Status.Unbilled"`, `"Status.Invoiced"`. |
| `fromDate` | string | no |  | From Date. Only entries logged on or after this date, as yyyy-mm-dd. |
| `toDate` | string | no |  | To Date. Only entries logged on or before this date, as yyyy-mm-dd. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: project_name, task_name, user_name, log_date, timer_started_at or customer_name. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `time_entries`: Time Entries
- `time_entries[].time_entry_id`: Time Entry ID
- `time_entries[].project_id`: Project ID
- `time_entries[].project_name`: Project Name
- `time_entries[].customer_id`: Customer ID
- `time_entries[].customer_first_name`: Customer First Name
- `time_entries[].customer_name`: Customer Name
- `time_entries[].task_id`: Task ID
- `time_entries[].task_name`: Task Name
- `time_entries[].user_id`: User ID
- `time_entries[].is_current_user`: Is Current User (boolean)
- `time_entries[].user_name`: User Name
- `time_entries[].log_date`: Log Date (date)
- `time_entries[].begin_time`: Begin Time
- `time_entries[].end_time`: End Time
- `time_entries[].log_time`: Log Time (duration)
- `time_entries[].billing_rate_frequency`: Billing Rate Frequency
- `time_entries[].logged_day`: Logged Day (number)
- `time_entries[].is_billable`: Is Billable (boolean)
- `time_entries[].billed_status`: Billed Status
- `time_entries[].is_client_approval_needed`: Is Client Approval Needed (boolean)
- `time_entries[].invoice_id`: Invoice ID
- `time_entries[].invoice_number`: Invoice Number
- `time_entries[].notes`: Notes
- `time_entries[].timer_started_at`: Timer Started At (datetime)
- `time_entries[].is_paused`: Is Paused (boolean)
- `time_entries[].timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entries[].created_time`: Created Time (datetime)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.from_date`: From Date (date)
- `page_context.to_date`: To Date (date)
- `page_context.custom_fields`: Custom Fields
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_list_users`

**List Users.** Lists the users of an organization with user_id, name, email, role and status, one page at a time. Filter by status. Needs the Admin role. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `filterBy` | string | no |  | Status. Only users with this status. Empty = all users. One of `"Status.All"`, `"Status.Active"`, `"Status.Inactive"`, `"Status.Invited"`, `"Status.Deleted"`. |
| `sortColumn` | string | no |  | Sort Column. Field to sort by: name, email, user_role or status. |
| `page` | number | no |  | Page. Page number to fetch, starting at 1. Defaults to 1. Use page_context.has_more_page in the response to know if there is a next page. |
| `perPage` | number | no |  | Per Page. Records per page (1-200). Defaults to 200. |

Output fields:

- `message`: Message
- `users`: Users
- `users[].user_id`: User ID
- `users[].is_current_user`: Is Current User (boolean)
- `users[].email`: Email (email)
- `users[].user_role`: User Role
- `users[].role_id`: Role ID
- `users[].status`: Status
- `users[].name`: Name
- `users[].mobile`: Mobile
- `users[].invitation_type`: Invitation Type
- `users[].is_super_admin`: Is Super Admin (boolean)
- `users[].user_type`: User Type
- `users[].is_customer_segmented`: Is Customer Segmented (boolean)
- `users[].is_vendor_segmented`: Is Vendor Segmented (boolean)
- `users[].roles`: Roles
- `users[].roles[].role_name`: Role Name
- `users[].roles[].app_source`: App Source (number)
- `users[].roles[].access_type`: Access Type
- `users[].roles[].role_type`: Role Type
- `users[].roles[].role_id`: Role ID
- `users[].roles[].description`: Description
- `users[].roles[].is_current_role`: Is Current Role (boolean)
- `users[].is_employee`: Is Employee (boolean)
- `users[].source`: Source
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_invoice_mark_contact_active`

**Mark Contact Active.** Reactivates an inactive contact so it can be used on new transactions again. Use List Contacts to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_contact_inactive`

**Mark Contact Inactive.** Deactivates a contact so it is hidden from new transactions while keeping its history; reversible with Mark Contact Active. Use List Contacts to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_contact_person_primary`

**Mark Contact Person Primary.** Makes one contact person the primary person of their contact; the previous primary person stays as a regular contact person. Use List Contact Persons to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID. Use List Contact Persons to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_estimate_accepted`

**Mark Estimate as Accepted.** Records that the customer accepted a sent estimate. Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_estimate_declined`

**Mark Estimate as Declined.** Records that the customer declined a sent estimate. Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_estimate_sent`

**Mark Estimate as Sent.** Marks a draft estimate as sent without emailing it; use Email Estimate to actually send it. Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_expense_category_active`

**Mark Expense Category Active.** Reactivates an expense category so new expenses can use it. Use List Expense Categories to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseCategoryId` | string | yes |  | Expense Category ID. Expense category ID. Use List Expense Categories to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_expense_category_inactive`

**Mark Expense Category Inactive.** Deactivates an expense category so new expenses cannot use it, keeping existing expenses. Use List Expense Categories to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseCategoryId` | string | yes |  | Expense Category ID. Expense category ID. Use List Expense Categories to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_invoice_draft`

**Mark Invoice as Draft.** Changes a sent or voided invoice back to Draft status. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_invoice_sent`

**Mark Invoice as Sent.** Changes a draft invoice to Sent without emailing the customer; use Email Invoice to actually send it. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message
- `data`: Data

### `zoho_invoice_mark_item_active`

**Mark Item Active.** Reactivates an item so it can be used on invoices and estimates again. Use List Items to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `itemId` | string | yes |  | Item ID. Item ID. Use List Items to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_mark_item_inactive`

**Mark Item Inactive.** Deactivates an item so it no longer appears for new transactions, keeping its history. Prefer it over Delete Item for items already used. Use List Items to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `itemId` | string | yes |  | Item ID. Item ID. Use List Items to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_refund_credit_note`

**Refund Credit Note.** Records a refund paid to the customer out of a credit note's open balance; it does not move money itself. Use List Credit Notes to find the ID. Not idempotent: each call records another refund. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `date` | string | yes |  | Date. Refund date, yyyy-mm-dd. |
| `amount` | number | yes |  | Amount. Amount refunded, at most the credit note's balance. |
| `refundMode` | string | no |  | Refund Mode. How the refund was paid, e.g. "cash", "check" or "banktransfer". |
| `referenceNumber` | string | no |  | Reference Number. Your own reference for the refund. |
| `description` | string | no |  | Description. Note about the refund. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `creditnote_refund`: Credit Note Refund
- `creditnote_refund.creditnote_refund_id`: Credit Note Refund ID
- `creditnote_refund.creditnote_id`: Credit Note ID
- `creditnote_refund.date`: Date (date)
- `creditnote_refund.refund_mode`: Refund Mode
- `creditnote_refund.reference_number`: Reference Number
- `creditnote_refund.amount`: Amount (currency)
- `creditnote_refund.exchange_rate`: Exchange Rate (number)
- `creditnote_refund.description`: Description
- `creditnote_refund.status`: Status
- `creditnote_refund.customer_id`: Customer ID
- `creditnote_refund.customer_name`: Customer Name
- `creditnote_refund.email`: Email
- `creditnote_refund.price_precision`: Price Precision (number)
- `creditnote_refund.currency_code`: Currency Code
- `creditnote_refund.currency_symbol`: Currency Symbol
- `creditnote_refund.created_by_id`: Created By ID
- `creditnote_refund.last_modified_by_id`: Last Modified By ID
- `creditnote_refund.created_date`: Created Date (number)
- `creditnote_refund.creditnote`: Credit Note
- `creditnote_refund.creditnote.creditnote_id`: Credit Note ID
- `creditnote_refund.creditnote.creditnote_number`: Credit Note Number
- `creditnote_refund.creditnote.date`: Date (date)
- `creditnote_refund.creditnote.amount`: Amount (currency)
- `creditnote_refund.creditnote.refund_amount`: Refund Amount (currency)
- `creditnote_refund.creditnote.balance_amount`: Balance Amount (currency)
- `creditnote_refund.rounding_mode`: Rounding Mode

### `zoho_invoice_refund_customer_payment`

**Refund Customer Payment.** Records a refund of the unapplied (excess) amount of a customer payment; it does not move money itself and fails when the payment has no excess. Use List Customer Payments to find the ID. Not idempotent: each call records another refund. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `date` | string | yes |  | Date. Refund date, yyyy-mm-dd. |
| `amount` | number | yes |  | Amount. Amount refunded, at most the payment's unapplied amount. |
| `refundMode` | string | no |  | Refund Mode. How the refund was paid, e.g. "cash", "check" or "banktransfer". |
| `referenceNumber` | string | no |  | Reference Number. Your own reference for the refund. |
| `description` | string | no |  | Description. Note about the refund. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `payment_refund`: Payment Refund
- `payment_refund.payment_refund_id`: Payment Refund ID
- `payment_refund.payment_id`: Payment ID
- `payment_refund.date`: Date (date)
- `payment_refund.created_time`: Created Time (datetime)
- `payment_refund.refund_mode`: Refund Mode
- `payment_refund.reference_number`: Reference Number
- `payment_refund.amount`: Amount (currency)
- `payment_refund.exchange_rate`: Exchange Rate (number)
- `payment_refund.description`: Description
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_invoice_remove_credit_note_from_invoice`

**Remove Credit Note From Invoice.** Undoes one credit application, returning the amount to the credit note's balance and reopening it on the invoice; the invoice itself is not deleted. Use List Credit Notes for the credit note ID and List Credit Note Invoices for the credited invoice ID. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `creditNoteInvoiceId` | string | yes |  | Credited Invoice ID. ID of the credit application (creditnote_invoice_id), not the invoice ID. Use List Credit Note Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_reopen_credit_note`

**Reopen Credit Note.** Turns a voided credit note back to Open so its credit can be applied or refunded again. Use List Credit Notes to find the ID. Only works on void credit notes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_resume_recurring_invoice`

**Resume Recurring Invoice.** Resumes a stopped recurring invoice profile so it generates invoices again on its schedule. Use List Recurring Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |

Output fields:

- `message`: Message
- `data`: Data

### `zoho_invoice_send_bulk_invoice_reminder`

**Send Bulk Invoice Reminder.** Sends real payment reminder emails for up to 10 invoices using the default reminder text; only open or overdue invoices get one. Use Send Invoice Payment Reminder to customise recipients or text for one invoice. Use List Invoices to find the IDs. Not idempotent: each call sends more emails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceIds` | array | yes |  | Invoice IDs. IDs of the invoices to remind about (1-10). Use List Invoices to find them. |

Output fields:

- `message`: Message
- `info`: Info
- `info.email_errors_info`: Email Errors Info
- `info.email_errors_info[].code`: Code (number)
- `info.email_errors_info[].ids`: IDs
- `info.email_errors_info[].message`: Message
- `info.email_success_info`: Email Success Info
- `info.email_success_info.message`: Message
- `info.email_success_info.sent_count`: Sent Count (number)

### `zoho_invoice_send_invoice_payment_reminder`

**Send Invoice Payment Reminder.** Sends a real payment reminder email for one open or overdue invoice. Use Get Invoice Payment Reminder Content for the default text, and Send Bulk Invoice Reminder for several invoices. Use List Invoices to find the ID. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `toMailIds` | array | no |  | To. Email addresses to send the reminder to. Empty = the invoice contacts. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | no |  | Subject. Email subject. Empty = the default reminder subject. |
| `body` | string | no |  | Body. Email body (HTML allowed). Empty = the default reminder body. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes to send from the organization email address instead of the user email. One of `"true"`, `"false"`. |
| `sendCustomerStatement` | string | no |  | Attach Customer Statement. Yes to include the customer statement PDF. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `data`: Data
- `data.is_first_email`: Is First Email (boolean)

### `zoho_invoice_set_credit_note_template`

**Set Credit Note Template.** Sets which PDF template a credit note uses. Use List Credit Notes for the credit note ID and List Credit Note Templates for the template ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `templateId` | string | yes |  | Template ID. Credit note PDF template ID. Use List Credit Note Templates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_set_estimate_template`

**Set Estimate Template.** Switches the PDF template used to render an estimate. Use List Estimates for the estimate ID and List Estimate Templates for the template ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `templateId` | string | yes |  | Template ID. Estimate PDF template ID. Use List Estimate Templates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_set_invoice_template`

**Set Invoice Template.** Changes which PDF template an invoice is rendered with. Use List Invoices for the invoice ID and List Invoice Templates for the template ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `templateId` | string | yes |  | Template ID. Invoice PDF template ID. Use List Invoice Templates to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_start_timer`

**Start Timer.** Starts (or resumes) the timer on an existing time entry of the current user. Use List Time Entries to find the ID, or Create Time Entry with Start Timer for a new one; stop it with Stop Timer. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_stop_recurring_invoice`

**Stop Recurring Invoice.** Stops an active recurring invoice profile so it no longer generates invoices; it can be restarted with Resume Recurring Invoice. Use List Recurring Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |

Output fields:

- `message`: Message
- `data`: Data

### `zoho_invoice_stop_timer`

**Stop Timer.** Stops the running timer of the connected user and saves the elapsed time on its time entry. Takes no ID: a user has at most one running timer, see Get Running Timer. Fails when no timer is running. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_update_contact_address`

**Update Contact Address.** Changes the fields you set on one additional address of a contact; fields left empty keep their current value. Use List Contact Addresses to find the address ID. For the billing or shipping address use Update Contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `addressId` | string | yes |  | Address ID. Additional address ID. Use List Contact Addresses to find it. |
| `attention` | string | no |  | Attention. Name of the person the address is for. Empty = unchanged. |
| `address` | string | no |  | Street. Street address, first line. Empty = unchanged. |
| `street2` | string | no |  | Street 2. Street address, second line. Empty = unchanged. |
| `city` | string | no |  | City. City. Empty = unchanged. |
| `state` | string | no |  | State. State or region. Empty = unchanged. |
| `zip` | string | no |  | ZIP Code. Postal code. Empty = unchanged. |
| `country` | string | no |  | Country. Country name. Empty = unchanged. |
| `phone` | string | no |  | Phone. Phone number. Empty = unchanged. |
| `fax` | string | no |  | Fax. Fax number. Empty = unchanged. |

Output fields:

- `message`: Message
- `address_info`: Address Info
- `address_info.address_id`: Address ID
- `address_info.address_type`: Address Type
- `address_info.attention`: Attention
- `address_info.address`: Address
- `address_info.street2`: Street2
- `address_info.city`: City
- `address_info.state_code`: State Code
- `address_info.city_code`: City Code
- `address_info.state`: State
- `address_info.zip`: Zip
- `address_info.country`: Country
- `address_info.county`: County
- `address_info.country_code`: Country Code
- `address_info.phone`: Phone
- `address_info.fax`: Fax
- `address_info.latitude`: Latitude
- `address_info.longitude`: Longitude
- `address_info.update_existing_transactions_address`: Update Existing Transactions Address

### `zoho_invoice_update_contact_person`

**Update Contact Person.** Changes the fields you set on a contact person; fields left empty keep their current value. Use List Contacts for the contact ID and List Contact Persons for the person ID. Enabling portal access sends a real invitation email. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID. Use List Contact Persons to find it. |
| `firstName` | string | no |  | First Name. First name. Empty = unchanged. |
| `salutation` | string | no |  | Salutation. Salutation, e.g. Mr. or Ms. Empty = unchanged. |
| `lastName` | string | no |  | Last Name. Last name. Empty = unchanged. |
| `email` | string | no |  | Email. Email address. Empty = unchanged. |
| `phone` | string | no |  | Phone. Work phone number. Empty = unchanged. |
| `mobile` | string | no |  | Mobile. Mobile phone number. Empty = unchanged. |
| `skype` | string | no |  | Skype. Skype ID. Empty = unchanged. |
| `designation` | string | no |  | Designation. Job title. Empty = unchanged. |
| `department` | string | no |  | Department. Department. Empty = unchanged. |
| `enablePortal` | string | no |  | Enable Portal. Turn client portal access on or off. Yes emails an invitation. Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `contact_person`: Contact Person
- `contact_person.contact_id`: Contact ID
- `contact_person.contact_person_id`: Contact Person ID
- `contact_person.zcrm_contact_id`: Zoho CRM Contact ID
- `contact_person.salutation`: Salutation
- `contact_person.first_name`: First Name
- `contact_person.last_name`: Last Name
- `contact_person.email`: Email (email)
- `contact_person.phone`: Phone
- `contact_person.mobile`: Mobile
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Is Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Is Added In Portal (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contact Person Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Is Email Enabled (boolean)

### `zoho_invoice_update_contact`

**Update Contact.** Changes the fields you set on a contact; fields left empty keep their current value. Use List Contacts to find the ID. To change contact persons use Update Contact Person, and for extra addresses use Update Contact Address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `contactId` | string | yes |  | Contact ID. Contact (customer) ID. Use List Contacts to find it. |
| `contactName` | string | no |  | Contact Name. New display name. Empty = unchanged. |
| `companyName` | string | no |  | Company Name. New company name. Empty = unchanged. |
| `currencyId` | string | no |  | Currency ID. New currency ID. Use List Currencies to find it. Empty = unchanged. |
| `paymentTerms` | number | no |  | Payment Terms. New net payment terms in days. Empty = unchanged. |
| `website` | string | no |  | Website. New website. Empty = unchanged. |
| `notes` | string | no |  | Notes. New internal notes. Empty = unchanged. |
| `billingAddress` | JSON | no |  | Billing Address. New billing address as a JSON object with keys attention, address, street2, city, state, zip, country, fax, phone. Empty = unchanged. |
| `shippingAddress` | JSON | no |  | Shipping Address. New shipping address as a JSON object with keys attention, address, street2, city, state, zip, country, fax, phone. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Is Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Is Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: Is CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `contact.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (currency)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Is SMS Enabled (boolean)
- `contact.is_consent_agreed`: Is Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: MSME Type
- `contact.is_valid_udyam_no`: Is Valid Udyam No
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: ACH Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state`: State
- `contact.billing_address.country`: Country
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.zip`: Zip
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state`: State
- `contact.shipping_address.country`: Country
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.county`: County
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].is_added_in_portal`: Is Added In Portal (boolean)
- `contact.contact_persons[].is_primary_contact`: Is Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Is Portal Invitation Accepted (boolean)
- `contact.contact_persons[].contactperson_custom_fields`: Contact Person Custom Fields
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Is Portal MFA Enabled (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Is SMS Enabled For Cp (boolean)
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Price List ID
- `contact.pricebook_name`: Price List Name
- `contact.default_templates`: Default Templates
- `contact.default_templates.statement_template_id`: Statement Template ID
- `contact.default_templates.statement_template_name`: Statement Template Name
- `contact.default_templates.invoice_template_id`: Invoice Template ID
- `contact.default_templates.invoice_template_name`: Invoice Template Name
- `contact.default_templates.bill_template_id`: Bill Template ID
- `contact.default_templates.bill_template_name`: Bill Template Name
- `contact.default_templates.estimate_template_id`: Estimate Template ID
- `contact.default_templates.estimate_template_name`: Estimate Template Name
- `contact.default_templates.creditnote_template_id`: Credit Note Template ID
- `contact.default_templates.creditnote_template_name`: Credit Note Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank-You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank-You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank-You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank-You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: UPI Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: VPA List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Is Base Currency (boolean)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Is Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_invoice_update_credit_note_refund`

**Update Credit Note Refund.** Changes the date, amount, mode, reference or description of a credit note refund. Fields left empty keep their current value. Use List Credit Notes for the credit note ID and List Credit Note Refunds for the refund ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `refundId` | string | yes |  | Refund ID. Credit note refund ID. Use List Credit Note Refunds to find it. |
| `date` | string | no |  | Date. New refund date, yyyy-mm-dd. Empty = unchanged. |
| `amount` | number | no |  | Amount. New refund amount. Empty = unchanged. |
| `refundMode` | string | no |  | Refund Mode. New refund mode, e.g. "cash" or "banktransfer". Empty = unchanged. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |

Output fields:

- `message`: Message
- `creditnote_refund`: Credit Note Refund
- `creditnote_refund.creditnote_refund_id`: Credit Note Refund ID
- `creditnote_refund.creditnote_id`: Credit Note ID
- `creditnote_refund.date`: Date (date)
- `creditnote_refund.refund_mode`: Refund Mode
- `creditnote_refund.reference_number`: Reference Number
- `creditnote_refund.amount`: Amount (currency)
- `creditnote_refund.exchange_rate`: Exchange Rate (number)
- `creditnote_refund.description`: Description
- `creditnote_refund.status`: Status
- `creditnote_refund.customer_id`: Customer ID
- `creditnote_refund.customer_name`: Customer Name
- `creditnote_refund.email`: Email
- `creditnote_refund.price_precision`: Price Precision (number)
- `creditnote_refund.currency_code`: Currency Code
- `creditnote_refund.currency_symbol`: Currency Symbol
- `creditnote_refund.created_by_id`: Created By ID
- `creditnote_refund.last_modified_by_id`: Last Modified By ID
- `creditnote_refund.created_date`: Created Date (number)
- `creditnote_refund.creditnote`: Credit Note
- `creditnote_refund.creditnote.creditnote_id`: Credit Note ID
- `creditnote_refund.creditnote.creditnote_number`: Credit Note Number
- `creditnote_refund.creditnote.date`: Date (date)
- `creditnote_refund.creditnote.amount`: Amount (currency)
- `creditnote_refund.creditnote.refund_amount`: Refund Amount (currency)
- `creditnote_refund.creditnote.balance_amount`: Balance Amount (currency)
- `creditnote_refund.rounding_mode`: Rounding Mode

### `zoho_invoice_update_credit_note`

**Update Credit Note.** Changes a credit note. Fields left empty keep their current value; Line Items, when given, replace all current lines (pass Line Item ID to keep an existing line). Use List Credit Notes to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |
| `customerId` | string | no |  | Customer ID. New customer ID. Use List Contacts to find it. Empty = unchanged. |
| `date` | string | no |  | Date. New credit note date, yyyy-mm-dd. Empty = unchanged. |
| `creditNoteNumber` | string | no |  | Credit Note Number. New credit note number. Empty = unchanged. |
| `lineItems` | array | no |  | Line Items. Full new list of lines. Lines without a Line Item ID are added; current lines left out are removed. Empty = lines unchanged. Each item: { `lineItemId`?, `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `taxId`? }. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `notes` | string | no |  | Notes. New notes. Empty = unchanged. |
| `terms` | string | no |  | Terms. New terms and conditions. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `creditnote`: Credit Note
- `creditnote.creditnote_id`: Credit Note ID
- `creditnote.creditnote_number`: Credit Note Number
- `creditnote.date`: Date (date)
- `creditnote.module_id`: Module ID
- `creditnote.sub_module_details`: Sub Module Details
- `creditnote.status`: Status
- `creditnote.issued_date`: Issued Date (date)
- `creditnote.reference_number`: Reference Number
- `creditnote.is_emailed`: Is Emailed (boolean)
- `creditnote.notes`: Notes
- `creditnote.terms`: Terms
- `creditnote.created_time`: Created Time (datetime)
- `creditnote.created_by_id`: Created By ID
- `creditnote.last_modified_by_id`: Last Modified By ID
- `creditnote.last_modified_time`: Last Modified Time (datetime)
- `creditnote.subject_content`: Subject Content
- `creditnote.created_by_name`: Created By Name
- `creditnote.invoice_id`: Invoice ID
- `creditnote.sales_channel`: Sales Channel
- `creditnote.invoices_credited`: Invoices Credited
- `creditnote.invoices_credited[].invoice_id`: Invoice ID
- `creditnote.invoices_credited[].creditnote_invoice_id`: Credit Note Invoice ID
- `creditnote.invoices_credited[].date`: Date (date)
- `creditnote.invoices_credited[].invoice_number`: Invoice Number
- `creditnote.invoices_credited[].credited_amount`: Credited Amount (currency)
- `creditnote.invoices_credited[].invoice_customer_id`: Invoice Customer ID
- `creditnote.invoices_credited[].invoice_customer_name`: Invoice Customer Name
- `creditnote.customer_id`: Customer ID
- `creditnote.customer_name`: Customer Name
- `creditnote.is_viewed_by_client`: Is Viewed By Client (boolean)
- `creditnote.client_viewed_time`: Client Viewed Time (datetime)
- `creditnote.contact_persons`: Contact Persons
- `creditnote.contact_persons_associated`: Contact Persons Associated
- `creditnote.salesperson_id`: Salesperson ID
- `creditnote.salesperson_name`: Salesperson Name
- `creditnote.tds_calculation_type`: TDS Calculation Type
- `creditnote.contact_category`: Contact Category
- `creditnote.tax_rounding`: Tax Rounding
- `creditnote.tds_override_preference`: TDS Override Preference
- `creditnote.exceptions`: Exceptions
- `creditnote.current_sub_status_id`: Current Sub Status ID
- `creditnote.current_sub_status`: Current Sub Status
- `creditnote.sub_statuses`: Sub Statuses
- `creditnote.template_id`: Template ID
- `creditnote.template_type`: Template Type
- `creditnote.template_name`: Template Name
- `creditnote.currency_id`: Currency ID
- `creditnote.currency_code`: Currency Code
- `creditnote.currency_symbol`: Currency Symbol
- `creditnote.exchange_rate`: Exchange Rate (number)
- `creditnote.price_precision`: Price Precision (number)
- `creditnote.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `creditnote.discount`: Discount (number)
- `creditnote.discount_applied_on_amount`: Discount Applied On Amount (number)
- `creditnote.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `creditnote.discount_type`: Discount Type
- `creditnote.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `creditnote.ewaybills`: E-Way Bills
- `creditnote.dispatch_from_address`: Dispatch From Address
- `creditnote.line_items`: Line Items
- `creditnote.line_items[].line_item_id`: Line Item ID
- `creditnote.line_items[].item_order`: Item Order (number)
- `creditnote.line_items[].description`: Description
- `creditnote.line_items[].tax_id`: Tax ID
- `creditnote.line_items[].tax_name`: Tax Name
- `creditnote.line_items[].tax_type`: Tax Type
- `creditnote.line_items[].tax_percentage`: Tax Percentage (number)
- `creditnote.line_items[].item_total`: Item Total (currency)
- `creditnote.line_items[].line_item_taxes`: Line Item Taxes
- `creditnote.line_items[].item_id`: Item ID
- `creditnote.line_items[].name`: Name
- `creditnote.line_items[].internal_name`: Internal Name
- `creditnote.line_items[].invoice_id`: Invoice ID
- `creditnote.line_items[].invoice_item_id`: Invoice Item ID
- `creditnote.line_items[].quantity`: Quantity (number)
- `creditnote.line_items[].pricing_scheme`: Pricing Scheme
- `creditnote.line_items[].unit`: Unit
- `creditnote.line_items[].item_custom_fields`: Item Custom Fields
- `creditnote.line_items[].line_item_category`: Line Item Category
- `creditnote.line_items[].project_id`: Project ID
- `creditnote.line_items[].pricebook_id`: Price List ID
- `creditnote.line_items[].discount_amount`: Discount Amount (number)
- `creditnote.line_items[].discount`: Discount (number)
- `creditnote.line_items[].discounts`: Discounts
- `creditnote.line_items[].discount_account_id`: Discount Account ID
- `creditnote.line_items[].discount_account_name`: Discount Account Name
- `creditnote.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `creditnote.line_items[].rate`: Rate (currency)
- `creditnote.line_items[].sales_margin`: Sales Margin
- `creditnote.line_items[].tds_tax_id`: TDS Tax ID
- `creditnote.line_items[].tds_tax_name`: TDS Tax Name
- `creditnote.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `creditnote.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `creditnote.line_items[].line_item_tds`: Line Item TDS
- `creditnote.line_items[].item_type`: Item Type
- `creditnote.line_items[].item_code`: Item Code
- `creditnote.line_items[].is_credit_only_item`: Is Credit Only Item (boolean)
- `creditnote.line_items[].mapped_items`: Mapped Items
- `creditnote.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `creditnote.submitter_id`: Submitter ID
- `creditnote.approver_id`: Approver ID
- `creditnote.submitted_date`: Submitted Date (date)
- `creditnote.submitted_by`: Submitted By
- `creditnote.submitted_by_name`: Submitted By Name
- `creditnote.submitted_by_email`: Submitted By Email
- `creditnote.documents`: Documents
- `creditnote.custom_fields`: Custom Fields
- `creditnote.shipping_charge_tax_id`: Shipping Charge Tax ID
- `creditnote.shipping_charge_tax_name`: Shipping Charge Tax Name
- `creditnote.shipping_charge_tax_type`: Shipping Charge Tax Type
- `creditnote.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `creditnote.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `creditnote.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `creditnote.shipping_charge_tax`: Shipping Charge Tax
- `creditnote.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `creditnote.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `creditnote.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `creditnote.shipping_charge_account_id`: Shipping Charge Account ID
- `creditnote.shipping_charge_account_name`: Shipping Charge Account Name
- `creditnote.shipping_charge`: Shipping Charge (currency)
- `creditnote.shipping_charge_taxes`: Shipping Charge Taxes
- `creditnote.adjustment`: Adjustment (currency)
- `creditnote.adjustment_description`: Adjustment Description
- `creditnote.roundoff_value`: Roundoff Value (number)
- `creditnote.transaction_rounding_type`: Transaction Rounding Type
- `creditnote.rounding_mode`: Rounding Mode
- `creditnote.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `creditnote.sub_total`: Sub Total (currency)
- `creditnote.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `creditnote.tax_total`: Tax Total (currency)
- `creditnote.total`: Total (currency)
- `creditnote.total_credits_used`: Total Credits Used (currency)
- `creditnote.total_refunded_amount`: Total Refunded Amount (currency)
- `creditnote.balance`: Balance (currency)
- `creditnote.taxes`: Taxes
- `creditnote.computation_type`: Computation Type
- `creditnote.tds_summary`: TDS Summary
- `creditnote.creditnote_refunds`: Credit Note Refunds
- `creditnote.billing_address`: Billing Address
- `creditnote.billing_address.attention`: Attention
- `creditnote.billing_address.address`: Address
- `creditnote.billing_address.street2`: Street2
- `creditnote.billing_address.city`: City
- `creditnote.billing_address.state`: State
- `creditnote.billing_address.country`: Country
- `creditnote.billing_address.phone`: Phone
- `creditnote.billing_address.fax`: Fax
- `creditnote.billing_address.zip`: Zip
- `creditnote.shipping_address`: Shipping Address
- `creditnote.shipping_address.attention`: Attention
- `creditnote.shipping_address.address`: Address
- `creditnote.shipping_address.street2`: Street2
- `creditnote.shipping_address.city`: City
- `creditnote.shipping_address.state`: State
- `creditnote.shipping_address.country`: Country
- `creditnote.shipping_address.phone`: Phone
- `creditnote.shipping_address.fax`: Fax
- `creditnote.shipping_address.zip`: Zip
- `creditnote.approvers_list`: Approvers List
- `creditnote.registration_details`: Registration Details

### `zoho_invoice_update_currency`

**Update Currency.** Changes a currency's code, symbol, decimal precision or number format. Fields left empty keep their current value. Use List Currencies to find the ID. Needs the Admin role. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `currencyCode` | string | no |  | Currency Code. New ISO 4217 currency code. Empty = unchanged. |
| `currencySymbol` | string | no |  | Currency Symbol. New symbol. Empty = unchanged. |
| `pricePrecision` | number | no |  | Price Precision. New number of decimal places (0, 2 or 3). Empty = unchanged. |
| `currencyFormat` | string | no |  | Currency Format. New number format, e.g. "1,234,567.89". Empty = unchanged. |

Output fields:

- `message`: Message
- `currency`: Currency
- `currency.currency_id`: Currency ID
- `currency.currency_code`: Currency Code
- `currency.currency_name`: Currency Name
- `currency.currency_symbol`: Currency Symbol
- `currency.price_precision`: Price Precision (number)
- `currency.currency_format`: Currency Format
- `currency.is_base_currency`: Is Base Currency (boolean)
- `currency.auto_exchange_rate_enabled`: Auto Exchange Rate Enabled (boolean)

### `zoho_invoice_update_customer_payment_custom_fields`

**Update Customer Payment Custom Fields.** Sets custom field values on a customer payment without touching its amount or invoice allocation; prefer it over Update Customer Payment for custom fields. Use List Customer Payments to find the ID. Get Customer Payment lists a custom field's customfield_id only once that field has a value on the payment; otherwise ask the user for the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `customFields` | array | yes |  | Custom Fields. Custom fields to set. Each item: { `customfieldId`, `value` }. |

Output fields:

- `message`: Message

### `zoho_invoice_update_customer_payment_refund`

**Update Customer Payment Refund.** Changes the date, amount, mode, reference or description of a customer payment refund. Fields left empty keep their current value. Use List Customer Payments for the payment ID and List Customer Payment Refunds for the refund ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `refundId` | string | yes |  | Refund ID. Customer payment refund ID. Use List Customer Payment Refunds to find it. |
| `date` | string | no |  | Date. New refund date, yyyy-mm-dd. Empty = unchanged. |
| `amount` | number | no |  | Amount. New refund amount. Empty = unchanged. |
| `refundMode` | string | no |  | Refund Mode. New refund mode, e.g. "cash" or "banktransfer". Empty = unchanged. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |

Output fields:

- `message`: Message
- `payment_refund`: Payment Refund
- `payment_refund.payment_refund_id`: Payment Refund ID
- `payment_refund.payment_id`: Payment ID
- `payment_refund.date`: Date (date)
- `payment_refund.created_time`: Created Time (datetime)
- `payment_refund.refund_mode`: Refund Mode
- `payment_refund.reference_number`: Reference Number
- `payment_refund.amount`: Amount (currency)
- `payment_refund.exchange_rate`: Exchange Rate (number)
- `payment_refund.description`: Description
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_invoice_update_customer_payment`

**Update Customer Payment.** Changes a customer payment. Fields left empty keep their current value; when Invoices is empty the current invoice allocation is resent and re-applied as-is. Use List Customer Payments to find the ID; use Update Customer Payment Custom Fields to change only custom fields. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `paymentId` | string | yes |  | Payment ID. Customer payment ID. Use List Customer Payments to find it. |
| `customerId` | string | no |  | Customer ID. New customer ID. Use List Contacts to find it. Empty = unchanged. |
| `paymentMode` | string | no |  | Payment Mode. New payment mode: check, cash, creditcard, banktransfer, bankremittance, autotransaction or others. Empty = unchanged. |
| `amount` | number | no |  | Amount. New total amount received. Empty = unchanged. |
| `date` | string | no |  | Date. New payment date, yyyy-mm-dd. Empty = unchanged. |
| `invoices` | array | no |  | Invoices. Full new allocation of the payment to invoices. Empty = current allocation unchanged. Each item: { `invoiceId`, `invoicePaymentId`?, `amountApplied` }. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `bankCharges` | number | no |  | Bank Charges. New bank charges. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `payment`: Payment
- `payment.payment_id`: Payment ID
- `payment.payment_number`: Payment Number
- `payment.sales_channel`: Sales Channel
- `payment.account_identifier`: Account Identifier
- `payment.payment_link_id`: Payment Link ID
- `payment.created_by`: Created By
- `payment.created_time`: Created Time (datetime)
- `payment.updated_time`: Updated Time (datetime)
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.beat_id`: Beat ID
- `payment.beat_number`: Beat Number
- `payment.journey_plan_id`: Journey Plan ID
- `payment.sales_person_id`: Sales Person ID
- `payment.sales_person_name`: Sales Person Name
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Amount (Base Currency) (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `payment.tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Is ONDC Channel (boolean)
- `payment.is_paid_via_check`: Is Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (currency)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (currency)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Mail (boolean)
- `payment.is_payment_details_required`: Is Payment Details Required (boolean)
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.payment_refunds`: Payment Refunds
- `payment.custom_fields`: Custom Fields

### `zoho_invoice_update_estimate_billing_address`

**Update Estimate Billing Address.** Changes the billing address on one estimate only, not on the customer's contact. Fields left empty keep their current value. Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `address` | string | no |  | Street. Street address. Empty = unchanged. |
| `city` | string | no |  | City. City. Empty = unchanged. |
| `state` | string | no |  | State. State or region. Empty = unchanged. |
| `zip` | string | no |  | ZIP Code. ZIP or postal code. Empty = unchanged. |
| `country` | string | no |  | Country. Country. Empty = unchanged. |
| `fax` | string | no |  | Fax. Fax number. Empty = unchanged. |

Output fields:

- `message`: Message
- `billing_address`: Billing Address
- `billing_address.attention`: Attention
- `billing_address.address`: Address
- `billing_address.street2`: Street2
- `billing_address.city`: City
- `billing_address.state`: State
- `billing_address.country`: Country
- `billing_address.phone`: Phone
- `billing_address.fax`: Fax
- `billing_address.zip`: Zip
- `billing_address.is_one_off_address`: Is One Off Address (boolean)
- `billing_address.is_update_customer`: Is Update Customer

### `zoho_invoice_update_estimate_comment`

**Update Estimate Comment.** Changes the text or customer visibility of a comment on an estimate. Fields left empty are not sent. Use List Estimates for the estimate ID and List Estimate Comments for the comment ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Estimate Comments to find it. |
| `description` | string | no |  | Comment. New text of the comment. Empty = unchanged. |
| `showCommentToClients` | string | no |  | Show to Customer. Yes to show the comment in the customer portal, No to hide it. Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.estimate_id`: Estimate ID
- `comment.date_description`: Date Description
- `comment.time`: Time

### `zoho_invoice_update_estimate_shipping_address`

**Update Estimate Shipping Address.** Changes the shipping address on one estimate only, not on the customer's contact. Fields left empty keep their current value. Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `address` | string | no |  | Street. Street address. Empty = unchanged. |
| `city` | string | no |  | City. City. Empty = unchanged. |
| `state` | string | no |  | State. State or region. Empty = unchanged. |
| `zip` | string | no |  | ZIP Code. ZIP or postal code. Empty = unchanged. |
| `country` | string | no |  | Country. Country. Empty = unchanged. |
| `fax` | string | no |  | Fax. Fax number. Empty = unchanged. |

Output fields:

- `message`: Message
- `shipping_address`: Shipping Address
- `shipping_address.attention`: Attention
- `shipping_address.address`: Address
- `shipping_address.street2`: Street2
- `shipping_address.city`: City
- `shipping_address.state`: State
- `shipping_address.country`: Country
- `shipping_address.phone`: Phone
- `shipping_address.fax`: Fax
- `shipping_address.company_name`: Company Name
- `shipping_address.zip`: Zip
- `shipping_address.is_one_off_address`: Is One Off Address (boolean)
- `shipping_address.is_update_customer`: Is Update Customer

### `zoho_invoice_update_estimate`

**Update Estimate.** Changes an estimate: customer, lines, number, reference, dates, notes, terms or custom fields (via Additional Fields). Fields left empty keep their current value; Line Items, when given, replace all current lines (pass Line Item ID to keep an existing line). Use List Estimates to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `estimateId` | string | yes |  | Estimate ID. Estimate ID. Use List Estimates to find it. |
| `customerId` | string | no |  | Customer ID. New customer contact ID. Use List Contacts to find it. Empty = unchanged. |
| `lineItems` | array | no |  | Line Items. Full new list of lines; replaces the current ones. Include Line Item ID (from Get Estimate) to update an existing line. Empty = lines unchanged. Each item: { `lineItemId`?, `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `discount`?, `taxId`? }. |
| `estimateNumber` | string | no |  | Estimate Number. New estimate number. Empty = unchanged. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `date` | string | no |  | Date. New estimate date, as yyyy-mm-dd. Empty = unchanged. |
| `expiryDate` | string | no |  | Expiry Date. New expiry date, as yyyy-mm-dd. Empty = unchanged. |
| `notes` | string | no |  | Notes. New notes shown to the customer. Empty = unchanged. |
| `terms` | string | no |  | Terms. New terms and conditions. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `estimate`: Estimate
- `estimate.estimate_id`: Estimate ID
- `estimate.estimate_number`: Estimate Number
- `estimate.zcrm_potential_id`: Zoho CRM Potential ID
- `estimate.zcrm_potential_name`: Zoho CRM Potential Name
- `estimate.date`: Date (date)
- `estimate.created_date`: Created Date (date)
- `estimate.invoice_conversion_type`: Invoice Conversion Type
- `estimate.reference_number`: Reference Number
- `estimate.status`: Status
- `estimate.current_sub_status_id`: Current Sub Status ID
- `estimate.current_sub_status`: Current Sub Status
- `estimate.sub_statuses`: Sub Statuses
- `estimate.customer_id`: Customer ID
- `estimate.documents`: Documents
- `estimate.customer_name`: Customer Name
- `estimate.is_transaction_created`: Is Transaction Created (boolean)
- `estimate.is_converted_to_open`: Is Converted To Open (boolean)
- `estimate.contact_category`: Contact Category
- `estimate.exceptions`: Exceptions
- `estimate.contact_persons`: Contact Persons
- `estimate.currency_id`: Currency ID
- `estimate.currency_code`: Currency Code
- `estimate.currency_symbol`: Currency Symbol
- `estimate.exchange_rate`: Exchange Rate (number)
- `estimate.expiry_date`: Expiry Date (date)
- `estimate.discount`: Discount (number)
- `estimate.discount_applied_on_amount`: Discount Applied On Amount (number)
- `estimate.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `estimate.discount_type`: Discount Type
- `estimate.is_viewed_by_client`: Is Viewed By Client (boolean)
- `estimate.client_viewed_time`: Client Viewed Time (datetime)
- `estimate.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `estimate.tax_rounding`: Tax Rounding
- `estimate.tds_calculation_type`: TDS Calculation Type
- `estimate.estimate_url`: Estimate URL (url)
- `estimate.cart_id`: Cart ID
- `estimate.journey_plan_id`: Journey Plan ID
- `estimate.line_items`: Line Items
- `estimate.line_items[].line_item_id`: Line Item ID
- `estimate.line_items[].item_order`: Item Order (number)
- `estimate.line_items[].description`: Description
- `estimate.line_items[].tax_id`: Tax ID
- `estimate.line_items[].tax_name`: Tax Name
- `estimate.line_items[].tax_type`: Tax Type
- `estimate.line_items[].tax_percentage`: Tax Percentage (number)
- `estimate.line_items[].item_total`: Item Total (currency)
- `estimate.line_items[].line_item_taxes`: Line Item Taxes
- `estimate.line_items[].item_id`: Item ID
- `estimate.line_items[].documents`: Documents
- `estimate.line_items[].name`: Name
- `estimate.line_items[].internal_name`: Internal Name
- `estimate.line_items[].header_id`: Header ID
- `estimate.line_items[].header_name`: Header Name
- `estimate.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `estimate.line_items[].rate`: Rate (currency)
- `estimate.line_items[].quantity`: Quantity (number)
- `estimate.line_items[].unit`: Unit
- `estimate.line_items[].pricing_scheme`: Pricing Scheme
- `estimate.line_items[].pricebook_id`: Price List ID
- `estimate.line_items[].line_item_category`: Line Item Category
- `estimate.line_items[].discount_amount`: Discount Amount (number)
- `estimate.line_items[].discount`: Discount (number)
- `estimate.line_items[].discounts`: Discounts
- `estimate.line_items[].line_item_tds`: Line Item TDS
- `estimate.line_items[].combo_type`: Combo Type
- `estimate.line_items[].item_code`: Item Code
- `estimate.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `estimate.line_items[].tds_tax_id`: TDS Tax ID
- `estimate.line_items[].tds_tax_name`: TDS Tax Name
- `estimate.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `estimate.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `estimate.line_items[].item_custom_fields`: Item Custom Fields
- `estimate.line_items[].mapped_items`: Mapped Items
- `estimate.submitter_id`: Submitter ID
- `estimate.submitted_date`: Submitted Date (date)
- `estimate.submitted_by`: Submitted By
- `estimate.submitted_by_name`: Submitted By Name
- `estimate.submitted_by_email`: Submitted By Email
- `estimate.approver_id`: Approver ID
- `estimate.shipping_charge_tax_id`: Shipping Charge Tax ID
- `estimate.shipping_charge_tax_name`: Shipping Charge Tax Name
- `estimate.shipping_charge_tax_type`: Shipping Charge Tax Type
- `estimate.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `estimate.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `estimate.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `estimate.shipping_charge_tax`: Shipping Charge Tax
- `estimate.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `estimate.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `estimate.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `estimate.shipping_charge_account_id`: Shipping Charge Account ID
- `estimate.shipping_charge_account_name`: Shipping Charge Account Name
- `estimate.shipping_charge`: Shipping Charge (currency)
- `estimate.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `estimate.shipping_charge_taxes`: Shipping Charge Taxes
- `estimate.adjustment`: Adjustment (currency)
- `estimate.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `estimate.adjustment_description`: Adjustment Description
- `estimate.roundoff_value`: Roundoff Value (number)
- `estimate.transaction_rounding_type`: Transaction Rounding Type
- `estimate.rounding_mode`: Rounding Mode
- `estimate.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `estimate.sub_total`: Sub Total (currency)
- `estimate.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `estimate.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `estimate.sub_total_exclusive_of_discount`: Sub Total Exclusive Of Discount (number)
- `estimate.discount_total`: Discount Total (number)
- `estimate.bcy_discount_total`: Discount Total (Base Currency) (number)
- `estimate.discount_percent`: Discount Percent (number)
- `estimate.total`: Total (currency)
- `estimate.bcy_total`: Total (Base Currency) (currency)
- `estimate.tax_total`: Tax Total (currency)
- `estimate.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `estimate.price_precision`: Price Precision (number)
- `estimate.taxes`: Taxes
- `estimate.tds_override_preference`: TDS Override Preference
- `estimate.tds_summary`: TDS Summary
- `estimate.invoice_ids`: Invoice IDs
- `estimate.subscription_ids`: Subscription IDs
- `estimate.billing_address`: Billing Address
- `estimate.billing_address.attention`: Attention
- `estimate.billing_address.address`: Address
- `estimate.billing_address.street2`: Street2
- `estimate.billing_address.city`: City
- `estimate.billing_address.state`: State
- `estimate.billing_address.country`: Country
- `estimate.billing_address.phone`: Phone
- `estimate.billing_address.fax`: Fax
- `estimate.billing_address.zip`: Zip
- `estimate.shipping_address`: Shipping Address
- `estimate.shipping_address.attention`: Attention
- `estimate.shipping_address.address`: Address
- `estimate.shipping_address.street2`: Street2
- `estimate.shipping_address.city`: City
- `estimate.shipping_address.state`: State
- `estimate.shipping_address.country`: Country
- `estimate.shipping_address.phone`: Phone
- `estimate.shipping_address.fax`: Fax
- `estimate.shipping_address.zip`: Zip
- `estimate.dispatch_from_address`: Dispatch From Address
- `estimate.customer_default_billing_address`: Customer Default Billing Address
- `estimate.customer_default_billing_address.zip`: Zip
- `estimate.customer_default_billing_address.country`: Country
- `estimate.customer_default_billing_address.address`: Address
- `estimate.customer_default_billing_address.city`: City
- `estimate.customer_default_billing_address.phone`: Phone
- `estimate.customer_default_billing_address.city_code`: City Code
- `estimate.customer_default_billing_address.street2`: Street2
- `estimate.customer_default_billing_address.state`: State
- `estimate.customer_default_billing_address.fax`: Fax
- `estimate.customer_default_billing_address.state_code`: State Code
- `estimate.notes`: Notes
- `estimate.terms`: Terms
- `estimate.custom_fields`: Custom Fields
- `estimate.template_id`: Template ID
- `estimate.template_name`: Template Name
- `estimate.template_type`: Template Type
- `estimate.created_time`: Created Time (datetime)
- `estimate.last_modified_time`: Last Modified Time (datetime)
- `estimate.created_by_id`: Created By ID
- `estimate.last_modified_by_id`: Last Modified By ID
- `estimate.contact_persons_associated`: Contact Persons Associated
- `estimate.contact_persons_details`: Contact Persons Details
- `estimate.contact_persons_details[].contact_person_id`: Contact Person ID
- `estimate.contact_persons_details[].first_name`: First Name
- `estimate.contact_persons_details[].last_name`: Last Name
- `estimate.contact_persons_details[].email`: Email (email)
- `estimate.contact_persons_details[].phone`: Phone
- `estimate.contact_persons_details[].mobile`: Mobile
- `estimate.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `estimate.salesperson_id`: Salesperson ID
- `estimate.salesperson_name`: Salesperson Name
- `estimate.attachment_name`: Attachment Name
- `estimate.can_send_in_mail`: Can Send In Mail (boolean)
- `estimate.allow_partial_payments`: Allow Partial Payments (boolean)
- `estimate.payment_options`: Payment Options
- `estimate.payment_options.payment_gateways`: Payment Gateways
- `estimate.retainerinvoices`: Retainer Invoices
- `estimate.estimate_type`: Estimate Type
- `estimate.salesorders`: Sales Orders
- `estimate.subject_content`: Subject Content
- `estimate.approvers_list`: Approvers List
- `estimate.registration_details`: Registration Details

### `zoho_invoice_update_exchange_rate`

**Update Exchange Rate.** Changes an exchange rate's value or effective date. Fields left empty keep their current value. Use List Currencies for the currency ID and List Exchange Rates for the exchange rate ID. Needs the Admin role. Zoho echoes a new effective date in the response but may keep the old one; confirm with Get Exchange Rate. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `currencyId` | string | yes |  | Currency ID. Currency ID. Use List Currencies to find it. |
| `exchangeRateId` | string | yes |  | Exchange Rate ID. Exchange rate ID. Use List Exchange Rates to find it. |
| `rate` | number | no |  | Rate. New value of one unit of this currency in the base currency. Empty = unchanged. |
| `effectiveDate` | string | no |  | Effective Date. New date the rate applies from, as yyyy-mm-dd. Empty = unchanged. |

Output fields:

- `message`: Message
- `exchange_rate`: Exchange Rate
- `exchange_rate.exchange_rate_id`: Exchange Rate ID
- `exchange_rate.currency_id`: Currency ID
- `exchange_rate.currency_code`: Currency Code
- `exchange_rate.effective_date`: Effective Date (date)
- `exchange_rate.rate`: Rate (number)

### `zoho_invoice_update_expense_category`

**Update Expense Category.** Changes an expense category's name or description. Fields left empty keep their current value. Use List Expense Categories to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseCategoryId` | string | yes |  | Expense Category ID. Expense category ID. Use List Expense Categories to find it. |
| `accountName` | string | no |  | Name. New name. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |

Output fields:

- `message`: Message
- `expense_category`: Expense Category
- `expense_category.account_id`: Account ID
- `expense_category.account_name`: Account Name
- `expense_category.description`: Description
- `expense_category.status`: Status
- `expense_category.created_time`: Created Time (datetime)
- `expense_category.last_modified_time`: Last Modified Time (datetime)

### `zoho_invoice_update_expense`

**Update Expense.** Changes an expense's category, amount, reference, date, description, customer, project or billable flag, and can remove its receipt. Fields left empty keep their current value. Use List Expenses for the expense ID and List Expense Categories for the category ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `expenseId` | string | yes |  | Expense ID. Expense ID. Use List Expenses to find it. |
| `accountId` | string | no |  | Expense Category ID. New expense category ID. Use List Expense Categories to find it. Empty = unchanged. |
| `amount` | number | no |  | Amount. New total amount. Empty = unchanged. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `date` | string | no |  | Date. New expense date, yyyy-mm-dd. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `customerId` | string | no |  | Contact ID. New customer ID. Use List Contacts to find it. Empty = unchanged. |
| `projectId` | string | no |  | Project ID. New project ID. Use List Projects to find it. Empty = unchanged. |
| `isBillable` | string | no |  | Billable. Whether the expense can be billed to the customer. Empty = unchanged. One of `"true"`, `"false"`. |
| `taxId` | string | no |  | Tax ID. New tax ID. Use List Taxes to find it. Empty = unchanged. |
| `deleteReceipt` | string | no |  | Delete Receipt. Yes = remove the receipt attached to the expense. Empty = keep it. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `expense`: Expense
- `expense.expense_id`: Expense ID
- `expense.is_expense_claim`: Is Expense Claim (boolean)
- `expense.transaction_type`: Transaction Type
- `expense.expense_item_id`: Expense Item ID
- `expense.account_id`: Account ID
- `expense.account_name`: Account Name
- `expense.invoice_conversion_type`: Invoice Conversion Type
- `expense.documents`: Documents
- `expense.date`: Date (date)
- `expense.markup_percent`: Markup Percent (number)
- `expense.tax_id`: Tax ID
- `expense.tax_name`: Tax Name
- `expense.tax_percentage`: Tax Percentage (number)
- `expense.taxes`: Taxes
- `expense.tax_override_preference`: Tax Override Preference
- `expense.currency_id`: Currency ID
- `expense.currency_code`: Currency Code
- `expense.exchange_rate`: Exchange Rate (number)
- `expense.tax_amount`: Tax Amount (currency)
- `expense.sub_total`: Sub Total (currency)
- `expense.total`: Total (currency)
- `expense.bcy_total`: Total (Base Currency) (currency)
- `expense.amount`: Amount (currency)
- `expense.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `expense.reference_number`: Reference Number
- `expense.description`: Description
- `expense.is_billable`: Is Billable (boolean)
- `expense.is_personal`: Is Personal (boolean)
- `expense.customer_id`: Customer ID
- `expense.customer_name`: Customer Name
- `expense.expense_receipt_name`: Expense Receipt Name
- `expense.expense_receipt_type`: Expense Receipt Type
- `expense.created_time`: Created Time (datetime)
- `expense.created_by_id`: Created By ID
- `expense.last_modified_by_id`: Last Modified By ID
- `expense.last_modified_time`: Last Modified Time (datetime)
- `expense.employee_id`: Employee ID
- `expense.employee_name`: Employee Name
- `expense.employee_email`: Employee Email
- `expense.vehicle_id`: Vehicle ID
- `expense.vehicle_name`: Vehicle Name
- `expense.mileage_rate`: Mileage Rate (currency)
- `expense.mileage_unit`: Mileage Unit
- `expense.mileage_type`: Mileage Type
- `expense.expense_type`: Expense Type
- `expense.start_reading`: Start Reading
- `expense.end_reading`: End Reading
- `expense.status`: Status
- `expense.invoice_id`: Invoice ID
- `expense.invoice_number`: Invoice Number
- `expense.report_id`: Report ID
- `expense.report_number`: Report Number
- `expense.user_id`: User ID
- `expense.user_name`: User Name
- `expense.user_email`: User Email
- `expense.approver_id`: Approver ID
- `expense.approver_name`: Approver Name
- `expense.approver_email`: Approver Email
- `expense.report_status`: Report Status
- `expense.is_reimbursable`: Is Reimbursable (boolean)
- `expense.trip_id`: Trip ID
- `expense.trip_number`: Trip Number
- `expense.location`: Location
- `expense.merchant_id`: Merchant ID
- `expense.merchant_name`: Merchant Name
- `expense.payment_mode`: Payment Mode
- `expense.project_id`: Project ID
- `expense.template_id`: Template ID
- `expense.template_name`: Template Name
- `expense.template_type`: Template Type
- `expense.project_name`: Project Name
- `expense.custom_fields`: Custom Fields
- `expense.is_recurring_applicable`: Is Recurring Applicable (boolean)
- `expense.line_items`: Line Items
- `expense.line_items[].line_item_id`: Line Item ID
- `expense.line_items[].item_order`: Item Order (number)
- `expense.line_items[].description`: Description
- `expense.line_items[].tax_id`: Tax ID
- `expense.line_items[].tax_name`: Tax Name
- `expense.line_items[].tax_type`: Tax Type
- `expense.line_items[].tax_percentage`: Tax Percentage (number)
- `expense.line_items[].item_total`: Item Total (currency)
- `expense.line_items[].line_item_taxes`: Line Item Taxes
- `expense.line_items[].account_id`: Account ID
- `expense.line_items[].account_name`: Account Name
- `expense.line_items[].tax_amount`: Tax Amount (currency)
- `expense.line_items[].amount`: Amount (currency)
- `expense.is_surcharge_applicable`: Is Surcharge Applicable (boolean)
- `expense.fcy_surcharge_amount`: Surcharge Amount (currency)
- `expense.bcy_surcharge_amount`: Surcharge Amount (Base Currency) (currency)
- `expense.zcrm_potential_id`: Zoho CRM Potential ID
- `expense.zcrm_potential_name`: Zoho CRM Potential Name
- `expense.registration_details`: Registration Details

### `zoho_invoice_update_invoice_billing_address`

**Update Invoice Billing Address.** Changes the billing address on one invoice only; the customer record is not changed. Fields left empty are not sent. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `address` | string | no |  | Street Address. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `zip` | string | no |  | ZIP Code. ZIP or postal code. |
| `country` | string | no |  | Country. Country. |
| `fax` | string | no |  | Fax. Fax number. |

Output fields:

- `message`: Message
- `billing_address`: Billing Address
- `billing_address.attention`: Attention
- `billing_address.address`: Address
- `billing_address.street2`: Street2
- `billing_address.city`: City
- `billing_address.state`: State
- `billing_address.country`: Country
- `billing_address.phone`: Phone
- `billing_address.fax`: Fax
- `billing_address.zip`: Zip
- `billing_address.is_one_off_address`: Is One Off Address (boolean)
- `billing_address.is_update_customer`: Is Update Customer

### `zoho_invoice_update_invoice_comment`

**Update Invoice Comment.** Changes the text or customer visibility of a comment on an invoice; fields left empty are not sent. Use List Invoices for the invoice ID and List Invoice Comments for the comment ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `commentId` | string | yes |  | Comment ID. Comment ID. Use List Invoice Comments to find it. |
| `description` | string | no |  | Comment. New comment text. Empty = unchanged. |
| `showCommentToClients` | string | no |  | Show to Customer. Yes to show the comment to the customer, No to hide it. Empty = unchanged. One of `"true"`, `"false"`. |

Output fields:

- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.comment_type`: Comment Type
- `comment.invoice_id`: Invoice ID
- `comment.date_description`: Date Description
- `comment.time`: Time

### `zoho_invoice_update_invoice_shipping_address`

**Update Invoice Shipping Address.** Changes the shipping address on one invoice only; the customer record is not changed. Fields left empty are not sent. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `address` | string | no |  | Street Address. Street address. |
| `city` | string | no |  | City. City. |
| `state` | string | no |  | State. State or region. |
| `zip` | string | no |  | ZIP Code. ZIP or postal code. |
| `country` | string | no |  | Country. Country. |
| `fax` | string | no |  | Fax. Fax number. |

Output fields:

- `message`: Message
- `shipping_address`: Shipping Address
- `shipping_address.attention`: Attention
- `shipping_address.address`: Address
- `shipping_address.street2`: Street2
- `shipping_address.city`: City
- `shipping_address.state`: State
- `shipping_address.country`: Country
- `shipping_address.phone`: Phone
- `shipping_address.fax`: Fax
- `shipping_address.company_name`: Company Name
- `shipping_address.zip`: Zip
- `shipping_address.is_one_off_address`: Is One Off Address (boolean)
- `shipping_address.is_update_customer`: Is Update Customer

### `zoho_invoice_update_invoice`

**Update Invoice.** Changes an invoice; fields left empty keep their current value. Line Items, when given, replace the whole list: include line_item_id (from Get Invoice) to keep or edit an existing line, omit it to add a new one, and leave a line out to remove it. Use List Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |
| `customerId` | string | no |  | Customer ID. New customer. Use List Contacts to find it. Empty = unchanged. |
| `lineItems` | array | no |  | Line Items. Full new list of line items. Empty = the current line items are kept as they are. Each item: { `lineItemId`?, `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `taxId`? }. |
| `date` | string | no |  | Invoice Date. New invoice date (yyyy-mm-dd). Empty = unchanged. |
| `dueDate` | string | no |  | Due Date. New due date (yyyy-mm-dd). Empty = unchanged. |
| `paymentTerms` | number | no |  | Payment Terms (Days). New number of days until payment is due. Empty = unchanged. |
| `invoiceNumber` | string | no |  | Invoice Number. New invoice number. Needs Ignore Auto Number Generation = Yes when auto numbering is on. Empty = unchanged. |
| `ignoreAutoNumberGeneration` | string | no |  | Ignore Auto Number Generation. Yes to keep the Invoice Number given above instead of an auto number. One of `"true"`, `"false"`. |
| `referenceNumber` | string | no |  | Reference Number. New reference or purchase order number. Empty = unchanged. |
| `discount` | number | no |  | Discount. New invoice discount. Empty = unchanged. |
| `notes` | string | no |  | Notes. New customer notes. Empty = unchanged. |
| `terms` | string | no |  | Terms & Conditions. New terms and conditions. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Is Last Child Invoice (boolean)
- `invoice.payment_terms`: Payment Terms (number)
- `invoice.payment_terms_label`: Payment Terms Label
- `invoice.payment_terms_id`: Payment Terms ID
- `invoice.invoice_installments`: Invoice Installments
- `invoice.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `invoice.payment_made`: Payment Made (currency)
- `invoice.zcrm_potential_id`: Zoho CRM Potential ID
- `invoice.zcrm_potential_name`: Zoho CRM Potential Name
- `invoice.reference_number`: Reference Number
- `invoice.discount_code`: Discount Code
- `invoice.is_kit_partial_return`: Is Kit Partial Return (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].description`: Description
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Rate (Base Currency) (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Price List ID
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].stock_on_hand`: Stock On Hand
- `invoice.line_items[].available_stock`: Available Stock
- `invoice.line_items[].committed_stock`: Committed Stock
- `invoice.line_items[].available_for_sale_stock`: Available For Sale Stock
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Is Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `invoice.inprocess_transaction_present`: Inprocess Transaction Present (boolean)
- `invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `invoice.price_precision`: Price Precision (number)
- `invoice.sub_total`: Sub Total (currency)
- `invoice.tax_total`: Tax Total (currency)
- `invoice.total_taxable_amount`: Total Taxable Amount (currency)
- `invoice.discount_total`: Discount Total (number)
- `invoice.discount_percent`: Discount Percent (number)
- `invoice.discount`: Discount (number)
- `invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `invoice.discount_type`: Discount Type
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `invoice.bcy_total`: Total (Base Currency) (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: ACH Supported (boolean)
- `invoice.ach_payment_initiated`: ACH Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.late_fee`: Late Fee
- `invoice.late_fee.name`: Name
- `invoice.late_fee.type`: Type
- `invoice.late_fee.rate`: Rate (currency)
- `invoice.late_fee.frequency_type`: Frequency Type
- `invoice.late_fee.amount`: Amount (currency)
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Delivery Challans
- `invoice.ewaybills`: E-Way Bills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Is Eway Bill Required (boolean)
- `invoice.merchant_id`: Merchant ID
- `invoice.merchant_name`: Merchant Name
- `invoice.ecomm_operator_id`: Ecomm Operator ID
- `invoice.ecomm_operator_name`: Ecomm Operator Name
- `invoice.salesorder_id`: Sales Order ID
- `invoice.salesorder_number`: Sales Order Number
- `invoice.salesorders`: Sales Orders
- `invoice.packages`: Packages
- `invoice.shipping_bills`: Shipping Bills
- `invoice.contact_persons_details`: Contact Persons Details
- `invoice.contact_persons_details[].contact_person_id`: Contact Person ID
- `invoice.contact_persons_details[].first_name`: First Name
- `invoice.contact_persons_details[].last_name`: Last Name
- `invoice.contact_persons_details[].email`: Email (email)
- `invoice.contact_persons_details[].phone`: Phone
- `invoice.contact_persons_details[].mobile`: Mobile
- `invoice.contact_persons_details[].is_primary_contact`: Is Primary Contact (boolean)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Is Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Is Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Is Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.is_viewed_by_client`: Is Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.attention`: Attention
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.country`: Country
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.street`: Street
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country_code`: Country Code
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.attention`: Attention
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country_code`: Country Code
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Mail (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.is_backorder`: Is Backorder
- `invoice.sales_channel`: Sales Channel
- `invoice.type`: Type
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Is Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (currency)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (currency)
- `invoice.schedule_time`: Schedule Time
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.customer_default_billing_address`: Customer Default Billing Address
- `invoice.customer_default_billing_address.zip`: Zip
- `invoice.customer_default_billing_address.country`: Country
- `invoice.customer_default_billing_address.address`: Address
- `invoice.customer_default_billing_address.city`: City
- `invoice.customer_default_billing_address.phone`: Phone
- `invoice.customer_default_billing_address.city_code`: City Code
- `invoice.customer_default_billing_address.street2`: Street2
- `invoice.customer_default_billing_address.state`: State
- `invoice.customer_default_billing_address.fax`: Fax
- `invoice.customer_default_billing_address.state_code`: State Code
- `invoice.reference_invoice`: Reference Invoice
- `invoice.reference_invoice.reference_invoice_id`: Reference Invoice ID
- `invoice.includes_package_tracking_info`: Includes Package Tracking Info (boolean)
- `invoice.approvers_list`: Approvers List
- `invoice.qr_code`: QR Code
- `invoice.qr_code.qr_source`: QR Source
- `invoice.qr_code.is_qr_enabled`: Is QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_invoice_update_item`

**Update Item.** Changes an item's name, rate, description, SKU, type or tax. Fields left empty keep their current value. Use List Items to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `itemId` | string | yes |  | Item ID. Item ID. Use List Items to find it. |
| `name` | string | no |  | Name. New name. Empty = unchanged. |
| `rate` | number | no |  | Rate. New selling price per unit. Empty = unchanged. |
| `description` | string | no |  | Description. New description. Empty = unchanged. |
| `sku` | string | no |  | SKU. New stock keeping unit. Empty = unchanged. |
| `productType` | string | no |  | Product Type. Goods or service. Empty = unchanged. One of `"goods"`, `"service"`. |
| `taxId` | string | no |  | Tax ID. New tax ID. Use List Taxes to find it. Empty = unchanged. |
| `isTaxable` | string | no |  | Taxable. Whether the item is taxable. Empty = unchanged. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `item`: Item
- `item.group_id`: Group ID
- `item.item_id`: Item ID
- `item.name`: Name
- `item.sku`: SKU
- `item.brand`: Brand
- `item.manufacturer`: Manufacturer
- `item.purpose_of_use`: Purpose Of Use
- `item.item_code`: Item Code
- `item.status`: Status
- `item.source`: Source
- `item.is_linked_with_zohocrm`: Is Linked With Zohocrm (boolean)
- `item.is_deleted_in_crm`: Is Deleted In CRM (boolean)
- `item.zcrm_product_id`: Zoho CRM Product ID
- `item.crm_owner_id`: CRM Owner ID
- `item.unit`: Unit
- `item.is_receivable`: Is Receivable (boolean)
- `item.unit_id`: Unit ID
- `item.description`: Description
- `item.rate`: Rate (currency)
- `item.tax_id`: Tax ID
- `item.tax_name`: Tax Name
- `item.tax_percentage`: Tax Percentage (number)
- `item.tax_type`: Tax Type
- `item.tax_status`: Tax Status
- `item.tax_start_date`: Tax Start Date (date)
- `item.tax_end_date`: Tax End Date (date)
- `item.tax_groups_details`: Tax Groups Details
- `item.tax_country_code`: Tax Country Code
- `item.tax_information`: Tax Information
- `item.tax_information.tax_specification`: Tax Specification
- `item.tax_information.tax_specific_type`: Tax Specific Type
- `item.tax_information.end_date`: End Date (date)
- `item.tax_information.is_non_advol_tax`: Is Non Advol Tax (boolean)
- `item.tax_information.tax_groups_details`: Tax Groups Details
- `item.tax_information.type`: Type
- `item.tax_information.country_code`: Country Code
- `item.tax_information.percentage`: Percentage (number)
- `item.tax_information.id`: ID
- `item.tax_information.text`: Text
- `item.tax_information.status`: Status
- `item.tax_information.start_date`: Start Date (date)
- `item.is_tax_expired`: Is Tax Expired (boolean)
- `item.purchase_tax_information`: Purchase Tax Information
- `item.is_default_tax_applied`: Is Default Tax Applied (boolean)
- `item.associated_template_id`: Associated Template ID
- `item.documents`: Documents
- `item.purchase_description`: Purchase Description
- `item.pricebook_rate`: Price List Rate (currency)
- `item.pricing_scheme`: Pricing Scheme
- `item.price_brackets`: Price Brackets
- `item.default_price_brackets`: Default Price Brackets
- `item.default_price_brackets[].start_quantity`: Start Quantity (number)
- `item.default_price_brackets[].end_quantity`: End Quantity (number)
- `item.default_price_brackets[].pricebook_rate`: Price List Rate (currency)
- `item.sales_rate`: Sales Rate (currency)
- `item.purchase_rate`: Purchase Rate (currency)
- `item.sales_margin`: Sales Margin
- `item.created_at`: Created At (date)
- `item.created_time`: Created Time (datetime)
- `item.last_modified_time`: Last Modified Time (datetime)
- `item.track_inventory`: Track Inventory (boolean)
- `item.item_type`: Item Type
- `item.product_type`: Product Type
- `item.minimum_order_quantity`: Minimum Order Quantity
- `item.maximum_order_quantity`: Maximum Order Quantity
- `item.custom_fields`: Custom Fields
- `item.is_fulfillable`: Is Fulfillable (boolean)
- `item.attribute_name1`: Attribute Name1
- `item.attribute_name2`: Attribute Name2
- `item.attribute_name3`: Attribute Name3
- `item.attribute_option_name1`: Attribute Option Name1
- `item.attribute_option_name2`: Attribute Option Name2
- `item.attribute_option_name3`: Attribute Option Name3
- `item.sales_channels`: Sales Channels
- `item.is_modifier_item`: Is Modifier Item (boolean)
- `item.integration_references`: Integration References
- `item.has_variant`: Has Variant (boolean)
- `item.default_hosted_page_url`: Default Hosted Page URL (url)

### `zoho_invoice_update_project_user`

**Update Project User.** Changes a user's role, hourly rate or budget hours on one project. Fields left empty are not sent. Use List Projects for the project ID and List Project Users for the user ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Project Users to find it. |
| `userRole` | string | no |  | Role. New role on the project. Empty = unchanged. One of `"staff"`, `"admin"`, `"timesheetstaff"`. |
| `rate` | number | no |  | Rate. New hourly rate. Empty = unchanged. |
| `budgetHours` | number | no |  | Budget Hours. New planned hours. Empty = unchanged. |

Output fields:

- `message`: Message
- `user`: User
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.user_role`: User Role
- `user.role_id`: Role ID
- `user.project_id`: Project ID
- `user.is_current_user`: Is Current User (boolean)
- `user.user_name`: User Name

### `zoho_invoice_update_project`

**Update Project.** Changes a project's name, customer, description, billing method, rate or budget. Fields left empty keep their current value. Use List Projects to find the ID; use Create Task to add tasks. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `projectName` | string | no |  | Project Name. New project name (max 100 characters). Empty = unchanged. |
| `customerId` | string | no |  | Contact ID. New customer ID. Use List Contacts to find it. Empty = unchanged. |
| `billingType` | string | no |  | Billing Method. New billing method. Empty = unchanged. One of `"fixed_cost_for_project"`, `"based_on_project_hours"`, `"based_on_staff_hours"`, `"based_on_task_hours"`. |
| `userId` | string | no |  | User ID. ID of a user on the project. Use List Project Users to find it. Empty = the first current project user. |
| `description` | string | no |  | Description. New project description. Empty = unchanged. |
| `rate` | number | no |  | Rate. Total project cost for "Fixed cost for project", or the hourly rate for "Based on project hours". Empty = unchanged. |
| `budgetType` | string | no |  | Budget Type. New budget type. Empty = unchanged. One of `"total_project_cost"`, `"total_project_hours"`, `"hours_per_task"`, `"hours_per_staff"`. |
| `budgetHours` | number | no |  | Budget Hours. Planned hours, for the "Total project hours" budget type. Empty = unchanged. |
| `budgetAmount` | number | no |  | Budget Amount. Planned budget amount, for the "Total project cost" budget type. Empty = unchanged. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `project`: Project
- `project.project_id`: Project ID
- `project.project_name`: Project Name
- `project.project_code`: Project Code
- `project.customer_id`: Customer ID
- `project.currency_id`: Currency ID
- `project.customer_name`: Customer Name
- `project.customer_first_name`: Customer First Name
- `project.customer_email`: Customer Email (email)
- `project.currency_code`: Currency Code
- `project.description`: Description
- `project.status`: Status
- `project.billing_rate_frequency`: Billing Rate Frequency
- `project.billing_type`: Billing Type
- `project.budget_type`: Budget Type
- `project.budget_amount`: Budget Amount (currency)
- `project.cost_budget_amount`: Cost Budget Amount (currency)
- `project.is_budget_threshold_notification_enabled`: Is Budget Threshold Notification Enabled (boolean)
- `project.is_client_approval_needed`: Is Client Approval Needed (boolean)
- `project.is_user_approval_needed`: Is User Approval Needed (boolean)
- `project.hours_per_day`: Hours Per Day
- `project.project_head_id`: Project Head ID
- `project.project_head_name`: Project Head Name
- `project.is_valid_project_head`: Is Valid Project Head (boolean)
- `project.budget_threshold`: Budget Threshold (number)
- `project.is_expense_inclusive`: Is Expense Inclusive (boolean)
- `project.total_hours`: Total Hours
- `project.total_amount_expense_inclusive`: Total Amount Expense Inclusive
- `project.billed_hours`: Billed Hours
- `project.un_billed_hours`: Unbilled Hours
- `project.billable_hours`: Billable Hours
- `project.non_billable_hours`: Non Billable Hours
- `project.unused_retainer_payments`: Unused Retainer Payments (currency)
- `project.has_active_recurring_profiles`: Has Active Recurring Profiles (boolean)
- `project.created_by_id`: Created By ID
- `project.last_modified_by_id`: Last Modified By ID
- `project.created_time`: Created Time (datetime)
- `project.accounts_budgets`: Accounts Budgets
- `project.tasks`: Tasks
- `project.tasks[].task_id`: Task ID
- `project.tasks[].task_name`: Task Name
- `project.tasks[].description`: Description
- `project.tasks[].rate`: Rate (currency)
- `project.tasks[].budget_hours`: Budget Hours (number)
- `project.tasks[].budget_hours_in_time`: Budget Hours In Time
- `project.tasks[].total_hours`: Total Hours
- `project.tasks[].billed_hours`: Billed Hours
- `project.tasks[].un_billed_hours`: Unbilled Hours
- `project.tasks[].billable_hours`: Billable Hours
- `project.tasks[].non_billable_hours`: Non Billable Hours
- `project.tasks[].status`: Status
- `project.tasks[].is_billable`: Is Billable (boolean)
- `project.tasks[].task_custom_fields`: Task Custom Fields
- `project.users`: Users
- `project.users[].user_id`: User ID
- `project.users[].is_current_user`: Is Current User (boolean)
- `project.users[].email`: Email (email)
- `project.users[].user_role`: User Role
- `project.users[].role_id`: Role ID
- `project.users[].status`: Status
- `project.users[].user_name`: User Name
- `project.users[].rate`: Rate (currency)
- `project.users[].budget_hours`: Budget Hours (number)
- `project.users[].budget_hours_in_time`: Budget Hours In Time
- `project.users[].total_hours`: Total Hours
- `project.users[].billed_hours`: Billed Hours
- `project.users[].un_billed_hours`: Unbilled Hours
- `project.users[].billable_hours`: Billable Hours
- `project.users[].non_billable_hours`: Non Billable Hours
- `project.users[].staff_role`: Staff Role
- `project.users[].staff_status`: Staff Status
- `project.custom_fields`: Custom Fields
- `project.documents`: Documents
- `project.total_amount`: Total Amount (currency)
- `project.billed_amount`: Billed Amount (currency)
- `project.un_billed_amount`: Unbilled Amount (currency)
- `project.billable_amount`: Billable Amount (currency)
- `project.non_billable_amount`: Non Billable Amount (currency)
- `project.rate`: Rate (currency)
- `project.budget_hours`: Budget Hours (number)
- `project.budget_hours_in_time`: Budget Hours In Time

### `zoho_invoice_update_recurring_invoice`

**Update Recurring Invoice.** Changes a recurring invoice profile: name, customer, schedule, reference or line items. Fields left empty keep their current value; Line Items, when given, replace all current lines (pass Line Item ID to keep an existing line). Use List Recurring Invoices to find the ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `recurringInvoiceId` | string | yes |  | Recurring Invoice ID. Recurring invoice ID. Use List Recurring Invoices to find it. |
| `recurrenceName` | string | no |  | Profile Name. New profile name. Empty = unchanged. |
| `customerId` | string | no |  | Customer ID. New customer contact ID. Use List Contacts to find it. Empty = unchanged. |
| `recurrenceFrequency` | string | no |  | Frequency. New unit of the interval between generated invoices. Empty = unchanged. One of `"days"`, `"weeks"`, `"months"`, `"years"`. |
| `repeatEvery` | number | no |  | Repeat Every. New number of frequency units between invoices. Empty = unchanged. |
| `startDate` | string | no |  | Start Date. New start date, as yyyy-mm-dd. Empty = unchanged. |
| `endDate` | string | no |  | End Date. New end date, as yyyy-mm-dd. Empty = unchanged. |
| `referenceNumber` | string | no |  | Reference Number. New reference number. Empty = unchanged. |
| `lineItems` | array | no |  | Line Items. Full new list of lines; replaces the current ones. Include Line Item ID (from Get Recurring Invoice) to update an existing line. Empty = lines unchanged. Each item: { `lineItemId`?, `itemId`?, `name`?, `description`?, `rate`?, `quantity`?, `discount`?, `taxId`? }. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `recurring_invoice`: Recurring Invoice
- `recurring_invoice.recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.recurrence_name`: Recurrence Name
- `recurring_invoice.reference_number`: Reference Number
- `recurring_invoice.status`: Status
- `recurring_invoice.recurrence_frequency`: Recurrence Frequency
- `recurring_invoice.repeat_every`: Repeat Every (number)
- `recurring_invoice.child_entity_type`: Child Entity Type
- `recurring_invoice.start_date`: Start Date (date)
- `recurring_invoice.end_date`: End Date (date)
- `recurring_invoice.last_sent_date`: Last Sent Date (date)
- `recurring_invoice.next_invoice_date`: Next Invoice Date (date)
- `recurring_invoice.subject_content`: Subject Content
- `recurring_invoice.payment_terms`: Payment Terms (number)
- `recurring_invoice.payment_terms_label`: Payment Terms Label
- `recurring_invoice.payment_terms_id`: Payment Terms ID
- `recurring_invoice.contact_category`: Contact Category
- `recurring_invoice.exceptions`: Exceptions
- `recurring_invoice.customer_id`: Customer ID
- `recurring_invoice.customer_name`: Customer Name
- `recurring_invoice.customer_email`: Customer Email (email)
- `recurring_invoice.customer_phone`: Customer Phone
- `recurring_invoice.customer_mobile_phone`: Customer Mobile Phone
- `recurring_invoice.company_name`: Company Name
- `recurring_invoice.contact_persons`: Contact Persons
- `recurring_invoice.contact_persons_associated`: Contact Persons Associated
- `recurring_invoice.currency_id`: Currency ID
- `recurring_invoice.price_precision`: Price Precision (number)
- `recurring_invoice.currency_code`: Currency Code
- `recurring_invoice.currency_symbol`: Currency Symbol
- `recurring_invoice.exchange_rate`: Exchange Rate (number)
- `recurring_invoice.discount`: Discount (number)
- `recurring_invoice.discount_applied_on_amount`: Discount Applied On Amount (number)
- `recurring_invoice.is_discount_before_tax`: Is Discount Before Tax (boolean)
- `recurring_invoice.discount_type`: Discount Type
- `recurring_invoice.tax_rounding`: Tax Rounding
- `recurring_invoice.is_inclusive_tax`: Is Inclusive Tax (boolean)
- `recurring_invoice.paid_invoices_total`: Paid Invoices Total (currency)
- `recurring_invoice.unpaid_invoices_balance`: Unpaid Invoices Balance (currency)
- `recurring_invoice.line_items`: Line Items
- `recurring_invoice.line_items[].line_item_id`: Line Item ID
- `recurring_invoice.line_items[].item_order`: Item Order (number)
- `recurring_invoice.line_items[].description`: Description
- `recurring_invoice.line_items[].tax_id`: Tax ID
- `recurring_invoice.line_items[].tax_name`: Tax Name
- `recurring_invoice.line_items[].tax_type`: Tax Type
- `recurring_invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `recurring_invoice.line_items[].item_total`: Item Total (currency)
- `recurring_invoice.line_items[].line_item_taxes`: Line Item Taxes
- `recurring_invoice.line_items[].item_id`: Item ID
- `recurring_invoice.line_items[].name`: Name
- `recurring_invoice.line_items[].header_id`: Header ID
- `recurring_invoice.line_items[].header_name`: Header Name
- `recurring_invoice.line_items[].project_id`: Project ID
- `recurring_invoice.line_items[].rate`: Rate (currency)
- `recurring_invoice.line_items[].quantity`: Quantity (number)
- `recurring_invoice.line_items[].unit`: Unit
- `recurring_invoice.line_items[].pricebook_id`: Price List ID
- `recurring_invoice.line_items[].discount_amount`: Discount Amount (number)
- `recurring_invoice.line_items[].discount`: Discount (number)
- `recurring_invoice.line_items[].discounts`: Discounts
- `recurring_invoice.line_items[].discounts[].discount_order`: Discount Order (number)
- `recurring_invoice.line_items[].discounts[].discount_amount`: Discount Amount
- `recurring_invoice.line_items[].discounts[].discount_percent`: Discount Percent
- `recurring_invoice.line_items[].discount_account_id`: Discount Account ID
- `recurring_invoice.line_items[].discount_account_name`: Discount Account Name
- `recurring_invoice.line_items[].tds_tax_id`: TDS Tax ID
- `recurring_invoice.line_items[].tds_tax_name`: TDS Tax Name
- `recurring_invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `recurring_invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `recurring_invoice.line_items[].line_item_tds`: Line Item TDS
- `recurring_invoice.line_items[].line_item_category`: Line Item Category
- `recurring_invoice.line_items[].item_code`: Item Code
- `recurring_invoice.line_items[].item_custom_fields`: Item Custom Fields
- `recurring_invoice.line_items[].mapped_items`: Mapped Items
- `recurring_invoice.bcy_shipping_charge`: Shipping Charge (Base Currency) (currency)
- `recurring_invoice.bcy_adjustment`: Adjustment (Base Currency) (currency)
- `recurring_invoice.bcy_sub_total`: Sub Total (Base Currency) (currency)
- `recurring_invoice.bcy_discount_total`: Discount Total (Base Currency) (number)
- `recurring_invoice.bcy_tax_total`: Tax Total (Base Currency) (currency)
- `recurring_invoice.bcy_total`: Total (Base Currency) (currency)
- `recurring_invoice.discount_percent`: Discount Percent (number)
- `recurring_invoice.discount_total`: Discount Total (number)
- `recurring_invoice.adjustment`: Adjustment (currency)
- `recurring_invoice.adjustment_description`: Adjustment Description
- `recurring_invoice.recurrence_preferences`: Recurrence Preferences
- `recurring_invoice.is_general_preference`: Is General Preference (boolean)
- `recurring_invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `recurring_invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `recurring_invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `recurring_invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `recurring_invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `recurring_invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `recurring_invoice.shipping_charge_tax`: Shipping Charge Tax
- `recurring_invoice.bcy_shipping_charge_tax`: Shipping Charge Tax (Base Currency)
- `recurring_invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (currency)
- `recurring_invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `recurring_invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `recurring_invoice.shipping_charge`: Shipping Charge (currency)
- `recurring_invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `recurring_invoice.roundoff_value`: Roundoff Value (number)
- `recurring_invoice.transaction_rounding_type`: Transaction Rounding Type
- `recurring_invoice.rounding_mode`: Rounding Mode
- `recurring_invoice.bcy_rounding_mode`: Rounding Mode (Base Currency)
- `recurring_invoice.late_fee`: Late Fee
- `recurring_invoice.late_fee.name`: Name
- `recurring_invoice.late_fee.type`: Type
- `recurring_invoice.late_fee.rate`: Rate (currency)
- `recurring_invoice.late_fee.frequency_type`: Frequency Type
- `recurring_invoice.sub_total`: Sub Total (currency)
- `recurring_invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (currency)
- `recurring_invoice.total`: Total (currency)
- `recurring_invoice.tds_override_preference`: TDS Override Preference
- `recurring_invoice.tax_total`: Tax Total (currency)
- `recurring_invoice.allow_partial_payments`: Allow Partial Payments (boolean)
- `recurring_invoice.taxes`: Taxes
- `recurring_invoice.tds_summary`: TDS Summary
- `recurring_invoice.tds_calculation_type`: TDS Calculation Type
- `recurring_invoice.custom_fields`: Custom Fields
- `recurring_invoice.comments`: Comments
- `recurring_invoice.comments[].comment_id`: Comment ID
- `recurring_invoice.comments[].description`: Description
- `recurring_invoice.comments[].commented_by_id`: Commented By ID
- `recurring_invoice.comments[].commented_by`: Commented By
- `recurring_invoice.comments[].date`: Date (date)
- `recurring_invoice.comments[].date_description`: Date Description
- `recurring_invoice.comments[].time`: Time
- `recurring_invoice.comments[].recurring_invoice_id`: Recurring Invoice ID
- `recurring_invoice.comments[].comment_type`: Comment Type
- `recurring_invoice.comments[].operation_type`: Operation Type
- `recurring_invoice.comments[].transaction_id`: Transaction ID
- `recurring_invoice.comments[].transaction_type`: Transaction Type
- `recurring_invoice.payment_options`: Payment Options
- `recurring_invoice.payment_options.payment_gateways`: Payment Gateways
- `recurring_invoice.billing_address`: Billing Address
- `recurring_invoice.billing_address.attention`: Attention
- `recurring_invoice.billing_address.address`: Address
- `recurring_invoice.billing_address.street2`: Street2
- `recurring_invoice.billing_address.city`: City
- `recurring_invoice.billing_address.state`: State
- `recurring_invoice.billing_address.country`: Country
- `recurring_invoice.billing_address.phone`: Phone
- `recurring_invoice.billing_address.fax`: Fax
- `recurring_invoice.billing_address.zip`: Zip
- `recurring_invoice.shipping_address`: Shipping Address
- `recurring_invoice.shipping_address.attention`: Attention
- `recurring_invoice.shipping_address.address`: Address
- `recurring_invoice.shipping_address.street2`: Street2
- `recurring_invoice.shipping_address.city`: City
- `recurring_invoice.shipping_address.state`: State
- `recurring_invoice.shipping_address.country`: Country
- `recurring_invoice.shipping_address.phone`: Phone
- `recurring_invoice.shipping_address.fax`: Fax
- `recurring_invoice.shipping_address.zip`: Zip
- `recurring_invoice.dispatch_from_address`: Dispatch From Address
- `recurring_invoice.template_id`: Template ID
- `recurring_invoice.template_name`: Template Name
- `recurring_invoice.notes`: Notes
- `recurring_invoice.terms`: Terms
- `recurring_invoice.actual_child_invoices_count`: Actual Child Invoices Count (number)
- `recurring_invoice.manual_child_invoices_count`: Manual Child Invoices Count (number)
- `recurring_invoice.unpaid_child_invoices_count`: Unpaid Child Invoices Count
- `recurring_invoice.is_autobill_enabled`: Is Autobill Enabled (boolean)
- `recurring_invoice.salesperson_id`: Salesperson ID
- `recurring_invoice.salesperson_name`: Salesperson Name
- `recurring_invoice.created_time`: Created Time (datetime)
- `recurring_invoice.last_modified_time`: Last Modified Time (datetime)
- `recurring_invoice.created_by_id`: Created By ID
- `recurring_invoice.last_modified_by_id`: Last Modified By ID
- `recurring_invoice.project_details`: Project Details
- `recurring_invoice.registration_details`: Registration Details

### `zoho_invoice_update_task`

**Update Task.** Changes a project task's name, description, rate or budget hours. Fields left empty keep their current value. Use List Projects for the project ID and List Tasks for the task ID. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `projectId` | string | yes |  | Project ID. Project ID. Use List Projects to find it. |
| `taskId` | string | yes |  | Task ID. Project task ID. Use List Tasks to find it. |
| `taskName` | string | no |  | Task Name. New task name. Empty = unchanged. |
| `description` | string | no |  | Description. New task description. Empty = unchanged. |
| `rate` | number | no |  | Rate. New hourly rate. Empty = unchanged. |
| `budgetHours` | number | no |  | Budget Hours. New planned hours. Empty = unchanged. |

Output fields:

- `message`: Message
- `task`: Task
- `task.project_id`: Project ID
- `task.project_name`: Project Name
- `task.task_id`: Task ID
- `task.task_name`: Task Name
- `task.description`: Description
- `task.rate`: Rate (currency)
- `task.status`: Status
- `task.is_billable`: Is Billable (boolean)
- `task.task_custom_fields`: Task Custom Fields

### `zoho_invoice_update_tax_group`

**Update Tax Group.** Changes a tax group's name or replaces its list of member taxes. Fields left empty keep their current value. Use List Taxes to find the tax group ID and tax IDs. Needs the Admin role. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxGroupId` | string | yes |  | Tax Group ID. Tax group ID. Use List Taxes to find it. |
| `taxGroupName` | string | no |  | Tax Group Name. New name. Empty = unchanged. |
| `taxes` | string | no |  | Tax IDs. Comma-separated IDs of all taxes the group should contain; replaces the current list. Use List Taxes to find them. Empty = unchanged. |

Output fields:

- `message`: Message
- `tax_group`: Tax Group
- `tax_group.tax_group_id`: Tax Group ID
- `tax_group.tax_type`: Tax Type
- `tax_group.tax_group_name`: Tax Group Name
- `tax_group.tax_group_percentage`: Tax Group Percentage (number)
- `tax_group.taxes`: Taxes
- `tax_group.taxes[].tax_id`: Tax ID
- `tax_group.taxes[].tax_display_name`: Tax Display Name
- `tax_group.taxes[].tax_name`: Tax Name
- `tax_group.taxes[].tax_percentage`: Tax Percentage (number)
- `tax_group.taxes[].tax_type`: Tax Type
- `tax_group.taxes[].tax_specific_type`: Tax Specific Type
- `tax_group.taxes[].start_date`: Start Date (date)
- `tax_group.taxes[].end_date`: End Date (date)
- `tax_group.taxes[].status`: Status
- `tax_group.status`: Status
- `tax_group.start_date`: Start Date (date)
- `tax_group.end_date`: End Date (date)

### `zoho_invoice_update_tax`

**Update Tax.** Changes a tax's name, percentage or type. Fields left empty keep their current value. Use List Taxes to find the ID. Needs the Admin role. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `taxId` | string | yes |  | Tax ID. Tax ID. Use List Taxes to find it. |
| `taxName` | string | no |  | Tax Name. New name. Empty = unchanged. |
| `taxPercentage` | number | no |  | Tax Percentage. New rate in percent. Empty = unchanged. |
| `taxType` | string | no |  | Tax Type. New type: regular tax or compound tax. Empty = unchanged. One of `"tax"`, `"compound_tax"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other fields to send as-is, as a JSON object using the Zoho Invoice API field names. The dedicated inputs above override keys set here. |

Output fields:

- `message`: Message
- `tax`: Tax
- `tax.tax_id`: Tax ID
- `tax.tax_display_name`: Tax Display Name
- `tax.tax_name`: Tax Name
- `tax.tax_percentage`: Tax Percentage (number)
- `tax.tax_type`: Tax Type
- `tax.tax_specific_type`: Tax Specific Type
- `tax.tax_specification`: Tax Specification
- `tax.diff_rate_reason`: Diff Rate Reason
- `tax.start_date`: Start Date (date)
- `tax.end_date`: End Date (date)
- `tax.status`: Status
- `tax.description`: Description
- `tax.reference_id`: Reference ID

### `zoho_invoice_update_time_entry`

**Update Time Entry.** Changes a time entry's project, task, user, date, duration, billable flag or notes. Fields left empty keep their current value. Use List Time Entries to find the ID; an invoiced entry may be locked. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `timeEntryId` | string | yes |  | Time Entry ID. Time entry ID. Use List Time Entries to find it. |
| `projectId` | string | no |  | Project ID. New project ID. Use List Projects to find it. Empty = unchanged. |
| `taskId` | string | no |  | Task ID. New task ID. Use List Tasks to find it. Empty = unchanged. |
| `userId` | string | no |  | User ID. New user ID. Use List Project Users to find it. Empty = unchanged. |
| `logDate` | string | no |  | Date. New day the time was spent, as yyyy-mm-dd. Empty = unchanged. |
| `logTime` | string | no |  | Duration. New time spent, as HH:mm. Empty = unchanged unless Begin Time or End Time is set. |
| `beginTime` | string | no |  | Begin Time. New start time, as HH:mm. Empty = unchanged. |
| `endTime` | string | no |  | End Time. New end time, as HH:mm. Empty = unchanged. |
| `isBillable` | string | no |  | Billable. Whether the time can be billed to the customer. Empty = unchanged. One of `"true"`, `"false"`. |
| `notes` | string | no |  | Notes. New notes. Empty = unchanged. |

Output fields:

- `message`: Message
- `time_entry`: Time Entry
- `time_entry.time_entry_id`: Time Entry ID
- `time_entry.project_id`: Project ID
- `time_entry.project_name`: Project Name
- `time_entry.customer_id`: Customer ID
- `time_entry.customer_name`: Customer Name
- `time_entry.task_id`: Task ID
- `time_entry.task_name`: Task Name
- `time_entry.user_id`: User ID
- `time_entry.user_name`: User Name
- `time_entry.is_current_user`: Is Current User (boolean)
- `time_entry.log_date`: Log Date (date)
- `time_entry.begin_time`: Begin Time
- `time_entry.end_time`: End Time
- `time_entry.log_time`: Log Time (duration)
- `time_entry.logged_day`: Logged Day (number)
- `time_entry.is_billable`: Is Billable (boolean)
- `time_entry.billed_status`: Billed Status
- `time_entry.invoice_id`: Invoice ID
- `time_entry.notes`: Notes
- `time_entry.is_paused`: Is Paused (boolean)
- `time_entry.timer_started_at`: Timer Started At (datetime)
- `time_entry.timer_started_at_utc_time`: Timer Started At UTC Time (datetime)
- `time_entry.timer_duration_in_minutes`: Timer Duration In Minutes (number)
- `time_entry.timer_duration_in_seconds`: Timer Duration In Seconds (number)
- `time_entry.created_time`: Created Time (datetime)
- `time_entry.timesheet_custom_fields`: Timesheet Custom Fields

### `zoho_invoice_update_user`

**Update User.** Changes a user's name, email or role. Fields left empty keep their current value. Use List Users to find the ID. Needs the Admin role. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `userId` | string | yes |  | User ID. User ID. Use List Users to find it. |
| `name` | string | no |  | Name. New full name. Empty = unchanged. |
| `email` | string | no |  | Email. New email address. Empty = unchanged. |
| `userRole` | string | no |  | Role. New role name, e.g. "admin", "staff" or "timesheetstaff". Empty = unchanged. |

Output fields:

- `message`: Message
- `user`: User
- `user.user_id`: User ID
- `user.email`: Email (email)
- `user.user_role`: User Role
- `user.role_id`: Role ID
- `user.name`: Name
- `user.is_super_admin`: Is Super Admin (boolean)
- `user.source`: Source
- `user.email_ids`: Email IDs
- `user.email_ids[].is_selected`: Is Selected (boolean)
- `user.email_ids[].email`: Email (email)
- `user.status`: Status
- `user.iam_contact_email`: Iam Contact Email (email)
- `user.mobile`: Mobile
- `user.iam_contact_mobile`: Iam Contact Mobile
- `user.invitation_status`: Invitation Status
- `user.invitation_type`: Invitation Type
- `user.user_type`: User Type
- `user.custom_fields`: Custom Fields
- `user.created_time`: Created Time (datetime)
- `user.role`: Role
- `user.role.role`: Role
- `user.role.role.role_name`: Role Name
- `user.role.role.permissions`: Permissions
- `user.role.role.permissions[].full_access`: Full Access (boolean)
- `user.role.role.permissions[].entity`: Entity
- `user.role.role.description`: Description
- `user.role.role.display_name`: Display Name
- `user.role.role_id`: Role ID
- `user.role.name`: Name
- `user.role.email`: Email (email)
- `user.role.zuid`: ZUID
- `user.is_claimant`: Is Claimant (boolean)
- `user.is_employee`: Is Employee (boolean)
- `user.billing_rate`: Billing Rate (currency)
- `user.is_customer_segmented`: Is Customer Segmented (boolean)
- `user.is_vendor_segmented`: Is Vendor Segmented (boolean)
- `user.is_accountant`: Is Accountant (boolean)
- `user.roles`: Roles
- `user.roles[].role_name`: Role Name
- `user.roles[].app_source`: App Source (number)
- `user.roles[].access_type`: Access Type
- `user.roles[].role_type`: Role Type
- `user.roles[].role_id`: Role ID
- `user.roles[].description`: Description
- `user.roles[].is_current_role`: Is Current Role (boolean)
- `user.is_associated_for_approval`: Is Associated For Approval (boolean)
- `user.is_associated_with_org_email`: Is Associated With Org Email (boolean)
- `user.associated_clients`: Associated Clients

### `zoho_invoice_void_credit_note`

**Void Credit Note.** Voids a credit note so its credit can no longer be used, keeping it on record. Use List Credit Notes to find the ID. Reverse it with Reopen Credit Note. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `creditNoteId` | string | yes |  | Credit Note ID. Credit note ID. Use List Credit Notes to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_void_invoice`

**Void Invoice.** Voids an invoice so it no longer counts towards receivables; the record is kept and can be returned to draft with Mark Invoice as Draft. Use List Invoices to find the ID. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

### `zoho_invoice_write_off_invoice`

**Write Off Invoice.** Writes off the remaining balance of an unpaid invoice as uncollectible. Reverse it with Cancel Invoice Write Off. Use List Invoices to find the ID. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Zoho Invoice organization ID. Use List Organizations to find it. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID. Use List Invoices to find it. |

Output fields:

- `message`: Message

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
