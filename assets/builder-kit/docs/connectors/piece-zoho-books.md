# Zoho Books

Comprehensive online accounting software for small businesses.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-zoho-books'
```

Categories: ACCOUNTING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Authentication for Zoho Books

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `location` | string | yes |  | Location. The location of your Zoho Books account. One of `"zoho.eu"`, `"zoho.com"`, `"zoho.com.au"`, `"zoho.jp"`, `"zoho.in"`, `"zohocloud.ca"`. |

## Actions

### `zoho_books_create_contact_person`

**Create Contact Person.** Adds a contact person to an existing contact and returns it with its contact_person_id. Each call creates a new person; use List Contact Persons first to avoid duplicates. Use Mark Contact Person as Primary to make the person primary. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `firstName` | string | yes |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `salutation` | string | no |  | Salutation. e.g. "Mr". |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. e.g. "+1-925-921-9201". |
| `mobile` | string | no |  | Mobile. |
| `skype` | string | no |  | Skype. |
| `designation` | string | no |  | Designation. e.g. "Sales Engineer". |
| `department` | string | no |  | Department. e.g. "Sales". |
| `enablePortal` | string | no |  | Enable Portal. Gives the person access to the client portal. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact person fields, e.g. {"communication_preference": {"is_sms_enabled": true, "is_whatsapp_enabled": false}}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `contact_person.photo_url`: Photo URL (image)
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.mobile_code_formatted`: Mobile Code (Formatted)
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Added In Portal (boolean)
- `contact_person.can_invite`: Can Invite (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contactperson Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact_person.communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)

### `zoho_books_delete_contact_person`

**Delete Contact Person.** Permanently deletes a contact person. It cannot be undone; the contact itself is kept. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_get_contact_person`

**Get Contact Person.** Gets one contact person of a contact by ID, with name, email, phones and primary status. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. ID of the contact the person belongs to, from List Contacts or Create Contact. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |

Output fields:

- `code`: Response Code (number)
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
- `contact_person.photo_url`: Photo URL (image)
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.mobile_code_formatted`: Mobile Code (Formatted)
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Added In Portal (boolean)
- `contact_person.can_invite`: Can Invite (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contactperson Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact_person.communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)

### `zoho_books_list_contact_persons`

**List Contact Persons.** Lists the contact persons of one contact with their contact_person_id and is_primary_contact. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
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
- `contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact_persons[].is_added_in_portal`: Added In Portal (boolean)
- `contact_persons[].can_invite`: Can Invite (boolean)
- `contact_persons[].is_portal_invitation_accepted`: Portal Invitation Accepted (boolean)
- `contact_persons[].photo_url`: Photo URL (image)
- `contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.customer_name`: Customer Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_mark_contact_person_primary`

**Mark Contact Person as Primary.** Makes a contact person the primary contact person of its contact; the previous primary person stays as a regular contact person. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_contact_person`

**Update Contact Person.** Updates a contact person; only the fields given are sent besides the contact ID. Use Get Contact Person to read the current values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. ID of the contact the person belongs to, from List Contacts or Get Contact Person. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `salutation` | string | no |  | Salutation. e.g. "Mr". |
| `email` | string | no |  | Email. |
| `phone` | string | no |  | Phone. e.g. "+1-925-921-9201". |
| `mobile` | string | no |  | Mobile. |
| `skype` | string | no |  | Skype. |
| `designation` | string | no |  | Designation. e.g. "Sales Engineer". |
| `department` | string | no |  | Department. e.g. "Sales". |
| `enablePortal` | string | no |  | Enable Portal. Gives the person access to the client portal. One of `"true"`, `"false"`. |
| `isPrimaryContact` | string | no |  | Is Primary Contact. Makes the person the primary contact person of the contact. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact person fields, e.g. {"communication_preference": {"is_sms_enabled": true, "is_whatsapp_enabled": false}}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `contact_person.photo_url`: Photo URL (image)
- `contact_person.mobile_country_code`: Mobile Country Code
- `contact_person.mobile_code_formatted`: Mobile Code (Formatted)
- `contact_person.department`: Department
- `contact_person.designation`: Designation
- `contact_person.skype`: Skype
- `contact_person.fax`: Fax
- `contact_person.is_primary_contact`: Primary Contact (boolean)
- `contact_person.is_added_in_portal`: Added In Portal (boolean)
- `contact_person.can_invite`: Can Invite (boolean)
- `contact_person.created_time`: Created Time (datetime)
- `contact_person.updated_time`: Updated Time (datetime)
- `contact_person.contactperson_custom_fields`: Contactperson Custom Fields
- `contact_person.communication_preference`: Communication Preference
- `contact_person.communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact_person.communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)

### `zoho_books_add_contact_address`

**Add Contact Address.** Adds an additional address to a contact and returns its address_id. Each call adds a new address, so check List Contact Addresses first; use Update Contact to change the billing or shipping address. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `attention` | string | no |  | Attention. Name of the person the address is directed to, e.g. "Mr. John". |
| `address` | string | no |  | Street. e.g. "4900 Hopyard Rd". |
| `street2` | string | no |  | Street 2. e.g. "Suite 310". |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `zip` | string | no |  | ZIP Code. |
| `country` | string | no |  | Country. |
| `fax` | string | no |  | Fax. |
| `phone` | string | no |  | Phone. |

Output fields:

- `code`: Response Code (number)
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

### `zoho_books_add_contact_attachment`

**Add Contact Attachment.** Uploads a file and attaches it to a contact as a document. Each call adds a new document; Get Contact Document, Update Contact Document and Delete Contact Document take its document_id. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `file` | file | yes |  | File. File to attach, e.g. a signed contract PDF. Files are not supported; an action that needs one fails. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `documents`: Documents
- `documents[].document_id`: Document ID
- `documents[].file_name`: File Name
- `documents[].file_type`: File Type
- `documents[].file_size`: File Size (filesize)
- `documents[].file_size_formatted`: File Size (Formatted)

### `zoho_books_add_contact_comment`

**Add Contact Comment.** Adds a comment to a contact. Each call adds a new comment, so check List Contact Comments first to avoid duplicates; Delete Contact Comment removes one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `description` | string | yes |  | Comment. Text of the comment, e.g. "Followed up on outstanding balance.". |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.comments_html_format`: Comments HTML Format (html)
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.date_description`: Date Description
- `comment.time`: Time
- `comment.transaction_id`: Transaction ID
- `comment.transaction_type`: Transaction Type
- `comment.is_entity_deleted`: Entity Deleted (boolean)
- `comment.operation_type`: Operation Type

### `zoho_books_assign_contact_owner`

**Assign Contact Owner.** Makes a Zoho Books user the owner of one contact, replacing the current owner. Use Assign Owner to Contacts for several contacts at once. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `ownerId` | string | yes |  | Owner ID. User ID of the Zoho Books user to make the owner, e.g. the owner_id of another contact from Get Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_assign_owner_to_contacts`

**Assign Owner to Contacts.** Makes a Zoho Books user the owner of up to 200 contacts in one call, replacing their current owners. Use Assign Contact Owner for a single contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactIds` | array | yes |  | Contact IDs. Up to 200 contact IDs, from List Contacts, e.g. ["460000000026049", "460000000026050"]. |
| `ownerId` | string | yes |  | Owner ID. User ID of the Zoho Books user to make the owner, e.g. the owner_id of another contact from Get Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_create_contact`

**Create Contact.** Creates a customer or vendor and returns it with its contact_id. Each call creates a new contact; use List Contacts first to avoid duplicates, or Upsert Contact by Custom Field. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactName` | string | yes |  | Contact Name. Display name of the contact, e.g. "Bowman and Co". |
| `contactType` | string | no |  | Contact Type. Defaults to customer. One of `"customer"`, `"vendor"`. |
| `customerSubType` | string | no |  | Customer Sub Type. Customers only. One of `"business"`, `"individual"`. |
| `companyName` | string | no |  | Company Name. |
| `email` | string | no |  | Email. Email of the primary contact person. |
| `firstName` | string | no |  | First Name. First name of the primary contact person. |
| `lastName` | string | no |  | Last Name. Last name of the primary contact person. |
| `phone` | string | no |  | Phone. Phone of the primary contact person. |
| `website` | string | no |  | Website. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the contact. Defaults to the organization base currency. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `paymentTermsLabel` | string | no |  | Payment Terms Label. e.g. "Net 15". |
| `notes` | string | no |  | Notes. |
| `billingAddress` | JSON | no |  | Billing Address. e.g. {"attention": "Mr. John", "address": "4900 Hopyard Rd", "street2": "Suite 310", "city": "Pleasanton", "state": "CA", "zip": "94588", "country": "U.S.A", "phone": "+1-925-921-9201"}. |
| `shippingAddress` | JSON | no |  | Shipping Address. Same keys as Billing Address. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact fields, e.g. {"credit_limit": 1000, "contact_persons": [{"first_name": "...", "email": "...", "is_primary_contact": true}], "custom_fields": [{"api_name": "cf_x", "value": "..."}], "tax_id": "...", "pricebook_id": "...", "owner_id": "...", "language_code": "en"}. The props above win o… |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.can_show_integration_outlet_info`: Can Show Integration Outlet Info (boolean)
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.language_code_formatted`: Language Code (Formatted)
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.photo_url`: Photo URL (image)
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source (number)
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Linked With Zoho CRM (boolean)
- `contact.is_deleted_in_crm`: Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.lock_details`: Lock Details
- `contact.lock_details.can_lock`: Can Lock (boolean)
- `contact.locked_actions`: Locked Actions
- `contact.lock_detail`: Lock Detail
- `contact.lock_detail.can_lock`: Can Lock (boolean)
- `contact.lock_detail.custom_locks`: Custom Locks
- `contact.lock_detail.system_locks`: System Locks
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.exchange_rate`: Exchange Rate (number)
- `contact.can_show_customer_ob`: Can Show Customer Opening Balance (boolean)
- `contact.can_show_vendor_ob`: Can Show Vendor Opening Balance (boolean)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.opening_balance_amount_bcy`: Opening Balance Amount (Base Currency) (currency)
- `contact.outstanding_ob_receivable_amount`: Outstanding Opening Balance Receivable Amount (currency)
- `contact.outstanding_ob_payable_amount`: Outstanding Opening Balance Payable Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.outstanding_payable_amount`: Outstanding Payable Amount (currency)
- `contact.outstanding_payable_amount_bcy`: Outstanding Payable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_payable_amount`: Unused Credits Payable Amount (currency)
- `contact.unused_credits_payable_amount_bcy`: Unused Credits Payable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (number)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Sms Enabled (boolean)
- `contact.is_consent_agreed`: Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.custom_field_hash`: Custom Fields (an object whose keys vary)
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: Msme Type
- `contact.is_valid_udyam_no`: Valid Udyam No (boolean)
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.udyam_validated_time_formatted`: Udyam Validated Time (Formatted)
- `contact.account_id`: Account ID
- `contact.account_name`: Account Name
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: Ach Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.opening_balances`: Opening Balances
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.state`: State
- `contact.billing_address.zip`: Zip
- `contact.billing_address.country`: Country
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.state`: State
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.country`: Country
- `contact.shipping_address.county`: County
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].mobile_code_formatted`: Mobile Code (Formatted)
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].photo_url`: Photo URL (image)
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Portal Mfa Enabled (boolean)
- `contact.contact_persons[].is_added_in_portal`: Added In Portal (boolean)
- `contact.contact_persons[].can_invite`: Can Invite (boolean)
- `contact.contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Portal Invitation Accepted (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Sms Enabled For Cp (boolean)
- `contact.contact_persons[].photo_document_url`: Photo Document URL (image)
- `contact.contact_persons[].photo_document_name`: Photo Document Name
- `contact.contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact.contact_persons[].communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Pricebook ID
- `contact.pricebook_name`: Pricebook Name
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
- `contact.default_templates.purchaseorder_template_id`: Purchase Order Template ID
- `contact.default_templates.purchaseorder_template_name`: Purchase Order Template Name
- `contact.default_templates.salesorder_template_id`: Sales Order Template ID
- `contact.default_templates.salesorder_template_name`: Sales Order Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.purchaseorder_email_template_id`: Purchase Order Email Template ID
- `contact.default_templates.purchaseorder_email_template_name`: Purchase Order Email Template Name
- `contact.default_templates.salesorder_email_template_id`: Sales Order Email Template ID
- `contact.default_templates.salesorder_email_template_name`: Sales Order Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: Upi Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: Vpa List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.tags`: Tags
- `contact.zohopeople_client_id`: Zoho People Client ID
- `contact.networking_status`: Networking Status
- `contact.networking_key`: Networking Key
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Base Currency (boolean)
- `contact.customer_currency_summaries[].currency_name_formatted`: Currency Name (Formatted)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email (email)
- `contact.submitted_by_photo_url`: Submitted By Photo URL (image)
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_books_delete_contact_address`

**Delete Contact Address.** Permanently deletes an additional address of a contact. It cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `addressId` | string | yes |  | Address ID. Address ID, from List Contact Addresses or Add Contact Address. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_contact_comment`

**Delete Contact Comment.** Permanently deletes one comment from a contact. It cannot be undone. Comment IDs come from List Contact Comments or Add Contact Comment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `commentId` | string | yes |  | Comment ID. Comment ID, from List Contact Comments or Add Contact Comment. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_contact_document`

**Delete Contact Document.** Deletes one document attached to a contact; Restore Contact Documents can bring deleted documents back. Document IDs come from the documents of Get Contact or from Add Contact Attachment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `documentId` | string | yes |  | Document ID. Document ID, from the documents of Get Contact or from Add Contact Attachment. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_contact`

**Delete Contact.** Permanently deletes one customer or vendor. It cannot be undone; use Mark Contact Inactive to keep the history instead, or Delete Contacts for several at once. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_contacts`

**Delete Contacts.** Permanently deletes several customers or vendors in one call. It cannot be undone; use Delete Contact for a single contact or Mark Contact Inactive to keep the history. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactIds` | array | yes |  | Contact IDs. Contact IDs to delete, from List Contacts, e.g. ["460000000026049", "460000000026050"]. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_disable_contact_payment_reminder`

**Disable Contact Payment Reminder.** Turns off automated payment reminders for a customer. Use Enable Contact Payment Reminder to turn them back on. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_disable_contact_portal`

**Disable Contact Portal.** Turns off customer portal access for a contact; Enable Contact Portal turns it back on. Needs the customer portal enabled in Zoho Books settings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_email_contact_statement`

**Email Contact Statement.** Emails the account statement of a contact for a date range (the current month when no dates are given). Get Contact Statement Email Content returns the default recipients, subject and body to reuse. Each call sends an email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `toMailIds` | array | yes |  | To. Recipient email addresses, e.g. ["willsmith@bowmanfurniture.com"]. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy, e.g. ["peterparker@bowmanfurniture.com"]. |
| `subject` | string | yes |  | Subject. Up to 1000 characters, e.g. "Statement of transactions with Zillium Inc". |
| `body` | string | yes |  | Body. Email body, HTML allowed, up to 5000 characters. |
| `startDate` | string | no |  | Start Date. Statement start date, yyyy-mm-dd. Without both dates the current month is sent. |
| `endDate` | string | no |  | End Date. Statement end date, yyyy-mm-dd. |
| `sendFromOrgEmail` | string | no |  | Send From Organization Email. Yes sends the email from the organization's email address. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_email_contact`

**Email Contact.** Sends an email to a contact, optionally with its customer statement PDF attached. Get Contact Email Content returns the default recipients, subject and body to reuse; use Email Contact Statement to pick the statement period. Each call sends an email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `toMailIds` | array | yes |  | To. Recipient email addresses, e.g. ["willsmith@bowmanfurniture.com"]. |
| `subject` | string | yes |  | Subject. Up to 1000 characters, e.g. "Welcome to Zillium Inc.". |
| `body` | string | yes |  | Body. Email body, HTML allowed, up to 5000 characters. |
| `sendCustomerStatement` | string | no |  | Send Customer Statement. Yes attaches the customer statement PDF. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_enable_contact_payment_reminder`

**Enable Contact Payment Reminder.** Turns on automated payment reminders for a customer. Use Disable Contact Payment Reminder to turn them off. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_enable_contact_portal`

**Enable Contact Portal.** Turns on customer portal access for the given contact persons of one contact. Needs the customer portal enabled in Zoho Books settings. Use Disable Contact Portal to turn it off. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `contactPersonIds` | array | yes |  | Contact Person IDs. Contact person IDs of this contact to give portal access, from List Contact Persons, e.g. ["460000000026051"]. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_get_contact_client_review_email_content`

**Get Contact Client Review Email Content.** Gets the default recipients, subject and body of the client review email for a contact, to check or edit before sending it with Send Contact Client Review Email. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.contact_name`: Contact Name
- `data.from_email`: From Email (email)
- `data.subject`: Subject
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.contact_id`: Contact ID
- `data.body`: Body (html)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)

### `zoho_books_get_contact_document`

**Get Contact Document.** Downloads one document attached to a contact and returns it as a file. Document IDs come from the documents of Get Contact or from Add Contact Attachment. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `documentId` | string | yes |  | Document ID. Document ID, from the documents of Get Contact or from Add Contact Attachment. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_get_contact_email_content`

**Get Contact Email Content.** Gets the default recipients, subject and body Zoho Books would use to email a contact, to reuse in Email Contact. Nothing is sent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.contact_name`: Contact Name
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.signature`: Signature
- `data.file_name`: File Name
- `data.error_list`: Error List
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.contact_id`: Contact ID
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)

### `zoho_books_get_contact_income_and_expense`

**Get Contact Income And Expense.** Gets the income and expense totals recorded for a contact, as shown on its overview. For the profit and loss figures use Get Contact Profit And Loss. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `incomeandexpense`: Incomeandexpense
- `incomeandexpense.total`: Total (currency)
- `incomeandexpense.total.income_total`: Income Total (currency)
- `incomeandexpense.total.receipts_total`: Receipts Total (currency)
- `incomeandexpense.total.expense_total`: Expense Total (currency)
- `incomeandexpense.income_and_expense`: Income And Expense
- `incomeandexpense.income_and_expense[].end_date`: End Date (date)
- `incomeandexpense.income_and_expense[].date`: Date (date)
- `incomeandexpense.income_and_expense[].start_date`: Start Date (date)
- `incomeandexpense.is_data_exists`: Data Exists (boolean)
- `page_context`: Page Context
- `page_context.customer_name`: Customer Name
- `page_context.applied_filter`: Applied Filter
- `page_context.from_date`: From Date (date)
- `page_context.to_date`: To Date (date)

### `zoho_books_get_contact_inventory_summary`

**Get Contact Inventory Summary.** Gets the inventory summary of a contact (the quantities of items sold to or bought from it). Needs inventory tracking enabled in Zoho Books. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `inventory_summary`: Inventory Summary
- `inventory_summary.sales_summary`: Sales Summary
- `inventory_summary.sales_summary.qty_to_be_packed`: Quantity To Be Packed (number)
- `inventory_summary.sales_summary.qty_to_be_shipped`: Quantity To Be Shipped (number)
- `inventory_summary.sales_summary.qty_to_be_invoiced`: Quantity To Be Invoiced (number)
- `inventory_summary.purchase_summary`: Purchase Summary
- `inventory_summary.purchase_summary.total_qty_ordered`: Total Quantity Ordered (number)
- `inventory_summary.purchase_summary.qty_to_be_received`: Quantity To Be Received (number)
- `inventory_summary.purchase_summary.total_cost`: Total Cost (number)

### `zoho_books_get_contact_opening_balances`

**Get Contact Opening Balances.** Gets the opening balances recorded for a contact, such as the receivable or payable balance it started with. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `contactType` | string | yes |  | Contact Type. Whether the contact is a customer or a vendor, from the contact_type of Get Contact. One of `"customer"`, `"vendor"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `opening_balance_details`: Opening Balance Details
- `opening_balance_details.total_outstanding_opening_balances`: Total Outstanding Opening Balances (number)
- `opening_balance_details.opening_balances`: Opening Balances

### `zoho_books_get_contact_profit_and_loss`

**Get Contact Profit And Loss.** Gets the profit and loss summary of a contact. For income and expense totals use Get Contact Income And Expense. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `profitandloss`: Profitandloss
- `profitandloss.total`: Total (currency)
- `profitandloss.total.net_profit_total`: Net Profit Total (currency)
- `profitandloss.total.income_total`: Income Total (currency)
- `profitandloss.total.expense_total`: Expense Total (currency)
- `profitandloss.income_and_expense`: Income And Expense
- `profitandloss.income_and_expense[].end_date`: End Date (date)
- `profitandloss.income_and_expense[].date`: Date (date)
- `profitandloss.income_and_expense[].start_date`: Start Date (date)
- `profitandloss.is_data_exists`: Data Exists (boolean)
- `page_context`: Page Context
- `page_context.report_basis`: Report Basis
- `page_context.customer_name`: Customer Name
- `page_context.applied_filter`: Applied Filter
- `page_context.from_date`: From Date (date)
- `page_context.to_date`: To Date (date)

### `zoho_books_get_contact_statement_email_content`

**Get Contact Statement Email Content.** Gets the default recipients, subject and body Zoho Books would use to email a contact statement for a date range (the current month when no dates are given), to reuse in Email Contact Statement. Nothing is sent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `startDate` | string | no |  | Start Date. Statement start date, yyyy-mm-dd. Without both dates the current month is used. |
| `endDate` | string | no |  | End Date. Statement end date, yyyy-mm-dd. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.to_followers[].user_id`: User ID
- `data.to_followers[].name`: Name
- `data.to_followers[].mobile`: Mobile
- `data.to_followers[].email`: Email (email)
- `data.contact_name`: Contact Name
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.bcc_mails`: BCC Emails
- `data.subject`: Subject
- `data.file_name`: File Name
- `data.filter_by`: Filter By
- `data.contact_id`: Contact ID
- `data.bcc_mails_str`: BCC Emails
- `data.body`: Body (html)
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Emailtemplate Documents
- `data.to_mails_str`: To Emails (email)
- `data.cc_mails_list`: CC Emails List
- `data.error_list`: Error List
- `data.translated_languages`: Translated Languages
- `data.translated_languages[].language_code`: Language Code
- `data.translated_languages[].language_code_formatted`: Language Code (Formatted)
- `data.translated_languages[].is_selected`: Selected (boolean)
- `data.cc_mails_str`: CC Emails (email)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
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
- `data.emailtemplates`: Emailtemplates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address

### `zoho_books_get_contact_statement`

**Get Contact Statement.** Gets the statement of account of a contact (its transactions and balances) for a date range. To email the statement use Email Contact Statement. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `startDate` | string | no |  | Start Date. Statement start date, yyyy-mm-dd. Leave Start Date and End Date empty for the current month. |
| `endDate` | string | no |  | End Date. Statement end date, yyyy-mm-dd. |

### `zoho_books_get_contact_unused_credits`

**Get Contact Unused Credits.** Gets the credits of a customer that are not yet applied, such as open credit notes and excess payments, with their IDs and balances. For unused retainer payments use Get Contact Unused Retainer Payments. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `unused_credits_receivable`: Unused Credits Receivable (currency)

### `zoho_books_get_contact_unused_retainer_payments`

**Get Contact Unused Retainer Payments.** Lists the retainer payments a customer has made that are not yet applied to invoices, optionally for one currency. Needs retainer invoices enabled in Zoho Books. Use Get Contact Unused Credits for other credits. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `currencyId` | string | no |  | Currency ID. Only payments in this currency, e.g. the currency_id from Get Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `unused_credits_receivable`: Unused Credits Receivable (currency)

### `zoho_books_get_contact_vendor_statement_email_content`

**Get Contact Vendor Statement Email Content.** Gets the default recipients, subject and body of the statement email for a vendor, to check or edit before sending it with Send Contact Vendor Statement Email. For customer statements use Get Contact Statement Email Content. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Vendor ID. Contact ID of a vendor, from List Contacts or Create Contact. |
| `startDate` | string | yes |  | Start Date. Statement start date, yyyy-mm-dd, e.g. "2026-10-01". |
| `endDate` | string | yes |  | End Date. Statement end date, yyyy-mm-dd, e.g. "2026-10-31". |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.contact_name`: Contact Name
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.bcc_mails`: BCC Emails
- `data.subject`: Subject
- `data.file_name`: File Name
- `data.filter_by`: Filter By
- `data.contact_id`: Contact ID
- `data.bcc_mails_str`: BCC Emails
- `data.body`: Body (html)
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Emailtemplate Documents
- `data.to_mails_str`: To Emails (email)
- `data.cc_mails_list`: CC Emails List
- `data.error_list`: Error List
- `data.translated_languages`: Translated Languages
- `data.cc_mails_str`: CC Emails (email)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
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
- `data.emailtemplates`: Emailtemplates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address

### `zoho_books_get_contact`

**Get Contact.** Gets one customer or vendor by contact_id, with its addresses, contact persons, balances and custom fields. Use List Contacts to find a contact_id by name or email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.can_show_integration_outlet_info`: Can Show Integration Outlet Info (boolean)
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.language_code_formatted`: Language Code (Formatted)
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.photo_url`: Photo URL (image)
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source (number)
- `contact.documents`: Documents
- `contact.documents[].file_name`: File Name
- `contact.documents[].attachment_order`: Attachment Order (number)
- `contact.documents[].source`: Source (number)
- `contact.documents[].document_id`: Document ID
- `contact.documents[].file_size`: File Size (filesize)
- `contact.documents[].source_formatted`: Source (Formatted)
- `contact.documents[].uploaded_by`: Uploaded By
- `contact.documents[].can_show_in_portal`: Can Show In Portal (boolean)
- `contact.documents[].file_type`: File Type
- `contact.documents[].file_size_formatted`: File Size (Formatted)
- `contact.documents[].uploaded_on`: Uploaded On
- `contact.documents[].uploaded_by_id`: Uploaded By ID
- `contact.documents[].alter_text`: Alter Text
- `contact.documents[].uploaded_on_date_formatted`: Uploaded On Date (Formatted)
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Linked With Zoho CRM (boolean)
- `contact.is_deleted_in_crm`: Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.lock_details`: Lock Details
- `contact.lock_details.can_lock`: Can Lock (boolean)
- `contact.locked_actions`: Locked Actions
- `contact.lock_detail`: Lock Detail
- `contact.lock_detail.can_lock`: Can Lock (boolean)
- `contact.lock_detail.custom_locks`: Custom Locks
- `contact.lock_detail.system_locks`: System Locks
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.exchange_rate`: Exchange Rate (number)
- `contact.can_show_customer_ob`: Can Show Customer Opening Balance (boolean)
- `contact.can_show_vendor_ob`: Can Show Vendor Opening Balance (boolean)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.opening_balance_amount_bcy`: Opening Balance Amount (Base Currency) (currency)
- `contact.outstanding_ob_receivable_amount`: Outstanding Opening Balance Receivable Amount (currency)
- `contact.outstanding_ob_payable_amount`: Outstanding Opening Balance Payable Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.outstanding_payable_amount`: Outstanding Payable Amount (currency)
- `contact.outstanding_payable_amount_bcy`: Outstanding Payable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_payable_amount`: Unused Credits Payable Amount (currency)
- `contact.unused_credits_payable_amount_bcy`: Unused Credits Payable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (number)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Sms Enabled (boolean)
- `contact.is_consent_agreed`: Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.custom_field_hash`: Custom Fields (an object whose keys vary)
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: Msme Type
- `contact.is_valid_udyam_no`: Valid Udyam No (boolean)
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.udyam_validated_time_formatted`: Udyam Validated Time (Formatted)
- `contact.account_id`: Account ID
- `contact.account_name`: Account Name
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: Ach Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.opening_balances`: Opening Balances
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.state`: State
- `contact.billing_address.zip`: Zip
- `contact.billing_address.country`: Country
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.state`: State
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.country`: Country
- `contact.shipping_address.county`: County
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].mobile_code_formatted`: Mobile Code (Formatted)
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].photo_url`: Photo URL (image)
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Portal Mfa Enabled (boolean)
- `contact.contact_persons[].is_added_in_portal`: Added In Portal (boolean)
- `contact.contact_persons[].can_invite`: Can Invite (boolean)
- `contact.contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Portal Invitation Accepted (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Sms Enabled For Cp (boolean)
- `contact.contact_persons[].photo_document_url`: Photo Document URL (image)
- `contact.contact_persons[].photo_document_name`: Photo Document Name
- `contact.contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact.contact_persons[].communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.addresses[].address_id`: Address ID
- `contact.addresses[].attention`: Attention
- `contact.addresses[].address`: Address
- `contact.addresses[].street2`: Street2
- `contact.addresses[].city`: City
- `contact.addresses[].state`: State
- `contact.addresses[].state_code`: State Code
- `contact.addresses[].zip`: Zip
- `contact.addresses[].country`: Country
- `contact.addresses[].country_code`: Country Code
- `contact.addresses[].phone`: Phone
- `contact.addresses[].fax`: Fax
- `contact.pricebook_id`: Pricebook ID
- `contact.pricebook_name`: Pricebook Name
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
- `contact.default_templates.purchaseorder_template_id`: Purchase Order Template ID
- `contact.default_templates.purchaseorder_template_name`: Purchase Order Template Name
- `contact.default_templates.salesorder_template_id`: Sales Order Template ID
- `contact.default_templates.salesorder_template_name`: Sales Order Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.purchaseorder_email_template_id`: Purchase Order Email Template ID
- `contact.default_templates.purchaseorder_email_template_name`: Purchase Order Email Template Name
- `contact.default_templates.salesorder_email_template_id`: Sales Order Email Template ID
- `contact.default_templates.salesorder_email_template_name`: Sales Order Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: Upi Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: Vpa List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.tags`: Tags
- `contact.zohopeople_client_id`: Zoho People Client ID
- `contact.networking_status`: Networking Status
- `contact.networking_key`: Networking Key
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Base Currency (boolean)
- `contact.customer_currency_summaries[].currency_name_formatted`: Currency Name (Formatted)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email (email)
- `contact.submitted_by_photo_url`: Submitted By Photo URL (image)
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_books_invite_contact_person_to_portal`

**Invite Contact Person to Portal.** Emails a customer portal invitation to one contact person. Needs the customer portal enabled in Zoho Books settings. Each call sends an email; use Resend Contact Person Portal Invite for a person already invited. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_list_all_contact_addresses`

**List All Contact Addresses.** Lists the addresses of every contact in the organization with their address_id and contact_id. Use List Contact Addresses for one contact. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `addresses`: Addresses
- `addresses[].addresses`: Addresses
- `addresses[].addresses[].contact_id`: Contact ID
- `addresses[].addresses[].contact_name`: Contact Name
- `addresses[].addresses[].contact_type`: Contact Type
- `addresses[].addresses[].status`: Status
- `addresses[].addresses[].currency_code`: Currency Code
- `addresses[].addresses[].address_type`: Address Type
- `addresses[].addresses[].is_current_address`: Current Address (boolean)
- `addresses[].addresses[].address_id`: Address ID
- `addresses[].addresses[].attention`: Attention
- `addresses[].addresses[].address`: Address
- `addresses[].addresses[].street2`: Street2
- `addresses[].addresses[].city`: City
- `addresses[].addresses[].state`: State
- `addresses[].addresses[].state_code`: State Code
- `addresses[].addresses[].city_code`: City Code
- `addresses[].addresses[].zip`: Zip
- `addresses[].addresses[].country`: Country
- `addresses[].addresses[].country_code`: Country Code
- `addresses[].addresses[].phone`: Phone
- `addresses[].addresses[].fax`: Fax
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.can_show_reports_banner`: Can Show Reports Banner (boolean)
- `page_context.can_schedule`: Can Schedule (boolean)
- `page_context.report_type`: Report Type
- `page_context.applied_filter`: Applied Filter
- `page_context.is_for_date_range`: For Date Range (boolean)
- `page_context.last_accessed_time_formatted`: Last Accessed Time (Formatted)
- `page_context.is_period_basis`: Period Basis (boolean)
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_all_contact_persons`

**List All Contact Persons.** Lists contact persons of every contact in the organization, with their contact_person_id and contact_id. Use List Contact Persons instead for the persons of one contact. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact_persons`: Contact Persons
- `contact_persons[].contact_id`: Contact ID
- `contact_persons[].contact_name`: Contact Name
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
- `contact_persons[].currency_code`: Currency Code
- `contact_persons[].created_time`: Created Time (datetime)
- `contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_contact_addresses`

**List Contact Addresses.** Lists the billing, shipping and additional addresses of one contact with their address_id, which Update Contact Address and Delete Contact Address take. Use List All Contact Addresses for every contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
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

### `zoho_books_list_contact_comments`

**List Contact Comments.** Lists the comments and recent activity of one contact, newest first, with each comment_id. Add Contact Comment adds one. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact_comments`: Contact Comments
- `contact_comments[].comment_id`: Comment ID
- `contact_comments[].contact_id`: Contact ID
- `contact_comments[].contact_name`: Contact Name
- `contact_comments[].comments_html_format`: Comments HTML Format (html)
- `contact_comments[].description`: Description
- `contact_comments[].commented_by_id`: Commented By ID
- `contact_comments[].commented_by`: Commented By
- `contact_comments[].date`: Date (date)
- `contact_comments[].date_description`: Date Description
- `contact_comments[].time`: Time
- `contact_comments[].transaction_id`: Transaction ID
- `contact_comments[].transaction_type`: Transaction Type
- `contact_comments[].is_entity_deleted`: Entity Deleted (boolean)
- `contact_comments[].operation_type`: Operation Type
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.customer_name`: Customer Name
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_contact_credit_note_refunds`

**List Contact Credit Note Refunds.** Lists the credit note refunds issued to one customer. Use List Contact Payment Refunds for refunds of customer payments. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `creditnote_refunds`: Credit Note Refunds
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_contact_payment_refunds`

**List Contact Payment Refunds.** Lists the refunds of customer payments made to a contact. For refunds of credit notes use List Contact Credit Note Refunds. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `payment_refunds`: Payment Refunds
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_contacts`

**List Contacts.** Lists customers and vendors with their contact_id, filtered by type, name, email, phone, status or free text. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactType` | string | no |  | Contact Type. One of `"customer"`, `"vendor"`. |
| `contactName` | string | no |  | Contact Name. Exact contact name. |
| `contactNameContains` | string | no |  | Contact Name Contains. Part of the contact name. |
| `companyName` | string | no |  | Company Name. |
| `email` | string | no |  | Email. Email of the primary contact person. |
| `phone` | string | no |  | Phone. Phone of the primary contact person. |
| `searchText` | string | no |  | Search Text. Searches contact names and notes. |
| `filterBy` | string | no |  | Filter By. Status filter. Defaults to Status.All. One of `"Status.All"`, `"Status.Active"`, `"Status.Inactive"`, `"Status.Duplicate"`, `"Status.PortalEnabled"`, `"Status.PortalDisabled"`, `"Status.CreditLimitExceed"`, `"Status.Crm"`, `"Invoice.OverDue"`, `"Invoice.Unpaid"`. |
| `sortColumn` | string | no |  | Sort Column. One of `"contact_name"`, `"first_name"`, `"last_name"`, `"email"`, `"outstanding_receivable_amount"`, `"created_time"`, `"last_modified_time"`. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contacts`: Contacts
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order
- `page_context.search_criteria`: Search Criteria
- `page_context.search_criteria[].column_name`: Column Name
- `page_context.search_criteria[].search_text`: Search Text
- `page_context.search_criteria[].search_text_formatted`: Search Text (Formatted)
- `page_context.search_criteria[].comparator`: Comparator

### `zoho_books_mark_contact_active`

**Mark Contact Active.** Marks an inactive customer or vendor as active again so it can be used on new transactions. Use Mark Contact Inactive to reverse it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_mark_contact_address_as_billing`

**Mark Contact Address As Billing.** Makes one of the contact addresses its billing address. Address IDs come from List Contact Addresses, List All Contact Addresses or Add Contact Address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `addressId` | string | yes |  | Address ID. Address ID, from List Contact Addresses, List All Contact Addresses or Add Contact Address. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_mark_contact_address_as_shipping`

**Mark Contact Address As Shipping.** Makes one of the contact addresses its shipping address. Address IDs come from List Contact Addresses, List All Contact Addresses or Add Contact Address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `addressId` | string | yes |  | Address ID. Address ID, from List Contact Addresses, List All Contact Addresses or Add Contact Address. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_mark_contact_inactive`

**Mark Contact Inactive.** Marks a customer or vendor as inactive so it is hidden from new transactions while its history is kept. Use Mark Contact Active to reverse it; prefer this over Delete Contact. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_merge_contacts`

**Merge Contacts.** Merges the contacts in Contact IDs To Merge into the contact in Contact ID: their transactions move to it and the merged contacts are removed. It cannot be undone. Contact IDs come from List Contacts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. ID of the contact to keep, from List Contacts. |
| `contactIdsToMerge` | array | yes |  | Contact IDs To Merge. IDs of the duplicate contacts to merge into Contact ID, from List Contacts. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_remove_contact_tag`

**Remove Contact Tag.** Removes one reporting tag from a contact by the ID of its selected option; the tag itself stays in the organization. The tag_option_id comes from the tags of Get Contact; to set tag options use Update Contact Tags. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `tagOptionId` | string | yes |  | Tag Option ID. The tag_option_id of the tag to remove, from the tags of Get Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_resend_contact_person_portal_invite`

**Resend Contact Person Portal Invite.** Emails the customer portal invitation again to a contact person invited with Invite Contact Person to Portal. Needs the customer portal enabled in Zoho Books settings. Each call sends an email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactPersonId` | string | yes |  | Contact Person ID. Contact person ID, from List Contact Persons or Create Contact Person. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_restore_contact_documents`

**Restore Contact Documents.** Restores contact documents removed with Delete Contact Document, by their document IDs. Restoring a document that is already restored changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `documentIds` | array | yes |  | Document IDs. IDs of the deleted documents, as given to Delete Contact Document. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_send_contact_client_review_email`

**Send Contact Client Review Email.** Emails a contact the client review request. Each call sends another email. Get Contact Client Review Email Content gives the default recipients, subject and body. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `toMailIds` | array | yes |  | To. Recipient email addresses, e.g. ["willsmith@bowmanfurniture.com"]. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | yes |  | Subject. Up to 1000 characters. |
| `body` | string | no |  | Body. Email body; HTML is allowed. Up to 5000 characters. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes sends from the organization's email address instead of the user's. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other email fields. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_send_contact_vendor_statement_email`

**Send Contact Vendor Statement Email.** Emails the statement of account for a date range to a vendor. Each call sends another email. Get Contact Vendor Statement Email Content gives the default recipients, subject and body. For customers use Email Contact Statement. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Vendor ID. Contact ID of a vendor, from List Contacts or Create Contact. |
| `startDate` | string | yes |  | Start Date. Statement start date, yyyy-mm-dd, e.g. "2026-10-01". |
| `endDate` | string | yes |  | End Date. Statement end date, yyyy-mm-dd, e.g. "2026-10-31". |
| `toMailIds` | array | yes |  | To. Recipient email addresses, e.g. ["accounts@vendor.com"]. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | yes |  | Subject. Up to 1000 characters. |
| `body` | string | no |  | Body. Email body; HTML is allowed. Up to 5000 characters. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes sends from the organization's email address instead of the user's. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other email fields. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_track_contact_1099`

**Track Contact 1099.** Turns on 1099 tracking for one vendor. Only for organizations in the US edition. Use Track Contacts 1099 for several contacts and Untrack Contact 1099 to stop. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_track_contacts_1099`

**Track Contacts for 1099.** Turns on 1099 tracking for up to 200 vendors in one call. Only for organizations in the US edition. Use Track Contact 1099 for a single contact and Untrack Contact 1099 to stop. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactIds` | array | yes |  | Contact IDs. Up to 200 contact IDs, from List Contacts, e.g. ["460000000026049", "460000000026050"]. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_untrack_contact_1099`

**Untrack Contact 1099.** Turns off 1099 tracking for one vendor. Only for organizations in the US edition. Use Track Contact 1099 to turn it back on. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_contact_address`

**Update Contact Address.** Updates an additional address of a contact; only the fields given are sent. Use Update Contact to change the billing or shipping address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `addressId` | string | yes |  | Address ID. Address ID, from List Contact Addresses or Add Contact Address. |
| `attention` | string | no |  | Attention. Name of the person the address is directed to, e.g. "Mr. John". |
| `address` | string | no |  | Street. e.g. "4900 Hopyard Rd". |
| `street2` | string | no |  | Street 2. e.g. "Suite 310". |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `zip` | string | no |  | ZIP Code. |
| `country` | string | no |  | Country. |
| `fax` | string | no |  | Fax. |
| `phone` | string | no |  | Phone. |

Output fields:

- `code`: Response Code (number)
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

### `zoho_books_update_contact_document`

**Update Contact Document.** Updates a document attached to a contact; only the fields given are sent. Document IDs come from the documents of Get Contact or from Add Contact Attachment. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `documentId` | string | yes |  | Document ID. Document ID, from the documents of Get Contact or from Add Contact Attachment. |
| `fields` | JSON | yes |  | Document Fields. Document fields to change, e.g. {"file_name": "signed-contract.pdf"}. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_contact_tags`

**Update Contact Tags.** Sets reporting tag options on a contact: each tag given gets the option given, and the other tags already on the contact are kept. It reads the contact first, so an edit made in between can be overwritten. Current tags are in Get Contact; to remove a tag use Remove Contact Tag. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `tags` | array | yes |  | Tags. Reporting tags to set, each with its tag ID and the ID of the option to select. Each item: { `tagId`, `tagOptionId` }. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.can_show_integration_outlet_info`: Can Show Integration Outlet Info (boolean)
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.language_code_formatted`: Language Code (Formatted)
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.photo_url`: Photo URL (image)
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source (number)
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Linked With Zoho CRM (boolean)
- `contact.is_deleted_in_crm`: Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.lock_details`: Lock Details
- `contact.lock_details.can_lock`: Can Lock (boolean)
- `contact.locked_actions`: Locked Actions
- `contact.lock_detail`: Lock Detail
- `contact.lock_detail.can_lock`: Can Lock (boolean)
- `contact.lock_detail.custom_locks`: Custom Locks
- `contact.lock_detail.system_locks`: System Locks
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.exchange_rate`: Exchange Rate (number)
- `contact.can_show_customer_ob`: Can Show Customer Opening Balance (boolean)
- `contact.can_show_vendor_ob`: Can Show Vendor Opening Balance (boolean)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.opening_balance_amount_bcy`: Opening Balance Amount (Base Currency) (currency)
- `contact.outstanding_ob_receivable_amount`: Outstanding Opening Balance Receivable Amount (currency)
- `contact.outstanding_ob_payable_amount`: Outstanding Opening Balance Payable Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.outstanding_payable_amount`: Outstanding Payable Amount (currency)
- `contact.outstanding_payable_amount_bcy`: Outstanding Payable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_payable_amount`: Unused Credits Payable Amount (currency)
- `contact.unused_credits_payable_amount_bcy`: Unused Credits Payable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (number)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Sms Enabled (boolean)
- `contact.is_consent_agreed`: Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.custom_field_hash`: Custom Fields (an object whose keys vary)
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: Msme Type
- `contact.is_valid_udyam_no`: Valid Udyam No (boolean)
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.udyam_validated_time_formatted`: Udyam Validated Time (Formatted)
- `contact.account_id`: Account ID
- `contact.account_name`: Account Name
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: Ach Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.opening_balances`: Opening Balances
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.state`: State
- `contact.billing_address.zip`: Zip
- `contact.billing_address.country`: Country
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.state`: State
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.country`: Country
- `contact.shipping_address.county`: County
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].mobile_code_formatted`: Mobile Code (Formatted)
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].photo_url`: Photo URL (image)
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Portal Mfa Enabled (boolean)
- `contact.contact_persons[].is_added_in_portal`: Added In Portal (boolean)
- `contact.contact_persons[].can_invite`: Can Invite (boolean)
- `contact.contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Portal Invitation Accepted (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Sms Enabled For Cp (boolean)
- `contact.contact_persons[].photo_document_url`: Photo Document URL (image)
- `contact.contact_persons[].photo_document_name`: Photo Document Name
- `contact.contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact.contact_persons[].communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Pricebook ID
- `contact.pricebook_name`: Pricebook Name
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
- `contact.default_templates.purchaseorder_template_id`: Purchase Order Template ID
- `contact.default_templates.purchaseorder_template_name`: Purchase Order Template Name
- `contact.default_templates.salesorder_template_id`: Sales Order Template ID
- `contact.default_templates.salesorder_template_name`: Sales Order Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.purchaseorder_email_template_id`: Purchase Order Email Template ID
- `contact.default_templates.purchaseorder_email_template_name`: Purchase Order Email Template Name
- `contact.default_templates.salesorder_email_template_id`: Sales Order Email Template ID
- `contact.default_templates.salesorder_email_template_name`: Sales Order Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: Upi Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: Vpa List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.tags`: Tags
- `contact.tags[].tag_option_id`: Tag Option ID
- `contact.tags[].is_tag_mandatory`: Tag Mandatory (boolean)
- `contact.tags[].tag_name`: Tag Name
- `contact.tags[].tag_id`: Tag ID
- `contact.tags[].tag_option_name`: Tag Option Name
- `contact.zohopeople_client_id`: Zoho People Client ID
- `contact.networking_status`: Networking Status
- `contact.networking_key`: Networking Key
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Base Currency (boolean)
- `contact.customer_currency_summaries[].currency_name_formatted`: Currency Name (Formatted)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email (email)
- `contact.submitted_by_photo_url`: Submitted By Photo URL (image)
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_books_update_contact`

**Update Contact.** Updates a customer or vendor by contact_id; only the fields given are sent. A contact_persons list in Additional Fields replaces the existing persons, so persons left out of it are removed; use Update Contact Person to change one person instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `contactName` | string | no |  | Contact Name. Display name of the contact, e.g. "Bowman and Co". |
| `contactType` | string | no |  | Contact Type. One of `"customer"`, `"vendor"`. |
| `customerSubType` | string | no |  | Customer Sub Type. Customers only. One of `"business"`, `"individual"`. |
| `companyName` | string | no |  | Company Name. |
| `website` | string | no |  | Website. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the contact. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `paymentTermsLabel` | string | no |  | Payment Terms Label. e.g. "Net 15". |
| `creditLimit` | number | no |  | Credit Limit. Customers only. Maximum outstanding receivable allowed, e.g. 1000. |
| `notes` | string | no |  | Notes. |
| `billingAddress` | JSON | no |  | Billing Address. e.g. {"attention": "Mr. John", "address": "4900 Hopyard Rd", "street2": "Suite 310", "city": "Pleasanton", "state": "CA", "zip": "94588", "country": "U.S.A", "phone": "+1-925-921-9201"}. |
| `shippingAddress` | JSON | no |  | Shipping Address. Same keys as Billing Address. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact fields, e.g. {"contact_persons": [{"contact_person_id": "460000000026051", "first_name": "...", "email": "...", "is_primary_contact": true}], "custom_fields": [{"api_name": "cf_x", "value": "..."}], "tags": [{"tag_id": "...", "tag_option_id": "..."}], "tax_id": "...", "pricebook_id": … |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.can_show_integration_outlet_info`: Can Show Integration Outlet Info (boolean)
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.language_code_formatted`: Language Code (Formatted)
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.photo_url`: Photo URL (image)
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source (number)
- `contact.documents`: Documents
- `contact.documents[].file_name`: File Name
- `contact.documents[].attachment_order`: Attachment Order (number)
- `contact.documents[].source`: Source (number)
- `contact.documents[].document_id`: Document ID
- `contact.documents[].file_size`: File Size (filesize)
- `contact.documents[].source_formatted`: Source (Formatted)
- `contact.documents[].uploaded_by`: Uploaded By
- `contact.documents[].can_show_in_portal`: Can Show In Portal (boolean)
- `contact.documents[].file_type`: File Type
- `contact.documents[].file_size_formatted`: File Size (Formatted)
- `contact.documents[].uploaded_on`: Uploaded On
- `contact.documents[].uploaded_by_id`: Uploaded By ID
- `contact.documents[].alter_text`: Alter Text
- `contact.documents[].uploaded_on_date_formatted`: Uploaded On Date (Formatted)
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Linked With Zoho CRM (boolean)
- `contact.is_deleted_in_crm`: Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.lock_details`: Lock Details
- `contact.lock_details.can_lock`: Can Lock (boolean)
- `contact.locked_actions`: Locked Actions
- `contact.lock_detail`: Lock Detail
- `contact.lock_detail.can_lock`: Can Lock (boolean)
- `contact.lock_detail.custom_locks`: Custom Locks
- `contact.lock_detail.system_locks`: System Locks
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.exchange_rate`: Exchange Rate (number)
- `contact.can_show_customer_ob`: Can Show Customer Opening Balance (boolean)
- `contact.can_show_vendor_ob`: Can Show Vendor Opening Balance (boolean)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.opening_balance_amount_bcy`: Opening Balance Amount (Base Currency) (currency)
- `contact.outstanding_ob_receivable_amount`: Outstanding Opening Balance Receivable Amount (currency)
- `contact.outstanding_ob_payable_amount`: Outstanding Opening Balance Payable Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.outstanding_payable_amount`: Outstanding Payable Amount (currency)
- `contact.outstanding_payable_amount_bcy`: Outstanding Payable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_payable_amount`: Unused Credits Payable Amount (currency)
- `contact.unused_credits_payable_amount_bcy`: Unused Credits Payable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (number)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Sms Enabled (boolean)
- `contact.is_consent_agreed`: Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.custom_field_hash`: Custom Fields (an object whose keys vary)
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: Msme Type
- `contact.is_valid_udyam_no`: Valid Udyam No (boolean)
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.udyam_validated_time_formatted`: Udyam Validated Time (Formatted)
- `contact.account_id`: Account ID
- `contact.account_name`: Account Name
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: Ach Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.opening_balances`: Opening Balances
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.state`: State
- `contact.billing_address.zip`: Zip
- `contact.billing_address.country`: Country
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.state`: State
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.country`: Country
- `contact.shipping_address.county`: County
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.contact_persons`: Contact Persons
- `contact.contact_persons[].contact_person_id`: Contact Person ID
- `contact.contact_persons[].salutation`: Salutation
- `contact.contact_persons[].first_name`: First Name
- `contact.contact_persons[].last_name`: Last Name
- `contact.contact_persons[].email`: Email (email)
- `contact.contact_persons[].phone`: Phone
- `contact.contact_persons[].mobile`: Mobile
- `contact.contact_persons[].mobile_country_code`: Mobile Country Code
- `contact.contact_persons[].mobile_code_formatted`: Mobile Code (Formatted)
- `contact.contact_persons[].date_of_birth`: Date Of Birth (date)
- `contact.contact_persons[].gender`: Gender
- `contact.contact_persons[].department`: Department
- `contact.contact_persons[].designation`: Designation
- `contact.contact_persons[].skype`: Skype
- `contact.contact_persons[].fax`: Fax
- `contact.contact_persons[].photo_url`: Photo URL (image)
- `contact.contact_persons[].zcrm_contact_id`: Zoho CRM Contact ID
- `contact.contact_persons[].is_portal_mfa_enabled`: Portal Mfa Enabled (boolean)
- `contact.contact_persons[].is_added_in_portal`: Added In Portal (boolean)
- `contact.contact_persons[].can_invite`: Can Invite (boolean)
- `contact.contact_persons[].is_primary_contact`: Primary Contact (boolean)
- `contact.contact_persons[].is_portal_invitation_accepted`: Portal Invitation Accepted (boolean)
- `contact.contact_persons[].is_sms_enabled_for_cp`: Sms Enabled For Cp (boolean)
- `contact.contact_persons[].photo_document_url`: Photo Document URL (image)
- `contact.contact_persons[].photo_document_name`: Photo Document Name
- `contact.contact_persons[].contactperson_custom_fields`: Contactperson Custom Fields
- `contact.contact_persons[].portal_enabled_via`: Portal Enabled Via
- `contact.contact_persons[].communication_preference`: Communication Preference
- `contact.contact_persons[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `contact.contact_persons[].communication_preference.is_portal_notification_enabled`: Portal Notification Enabled (boolean)
- `contact.addresses`: Addresses
- `contact.addresses[].address_id`: Address ID
- `contact.addresses[].attention`: Attention
- `contact.addresses[].address`: Address
- `contact.addresses[].street2`: Street2
- `contact.addresses[].city`: City
- `contact.addresses[].state`: State
- `contact.addresses[].state_code`: State Code
- `contact.addresses[].zip`: Zip
- `contact.addresses[].country`: Country
- `contact.addresses[].country_code`: Country Code
- `contact.addresses[].phone`: Phone
- `contact.addresses[].fax`: Fax
- `contact.pricebook_id`: Pricebook ID
- `contact.pricebook_name`: Pricebook Name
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
- `contact.default_templates.purchaseorder_template_id`: Purchase Order Template ID
- `contact.default_templates.purchaseorder_template_name`: Purchase Order Template Name
- `contact.default_templates.salesorder_template_id`: Sales Order Template ID
- `contact.default_templates.salesorder_template_name`: Sales Order Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.purchaseorder_email_template_id`: Purchase Order Email Template ID
- `contact.default_templates.purchaseorder_email_template_name`: Purchase Order Email Template Name
- `contact.default_templates.salesorder_email_template_id`: Sales Order Email Template ID
- `contact.default_templates.salesorder_email_template_name`: Sales Order Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: Upi Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: Vpa List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.tags`: Tags
- `contact.zohopeople_client_id`: Zoho People Client ID
- `contact.networking_status`: Networking Status
- `contact.networking_key`: Networking Key
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Base Currency (boolean)
- `contact.customer_currency_summaries[].currency_name_formatted`: Currency Name (Formatted)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email (email)
- `contact.submitted_by_photo_url`: Submitted By Photo URL (image)
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_books_upsert_contact_by_custom_field`

**Upsert Contact by Custom Field.** Finds the contact whose unique custom field equals the given value and updates it; with Create If Missing set to Yes, creates the contact when none matches. The custom field must be set to accept unique values only. Use Update Contact when the contact_id is known. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `uniqueFieldApiName` | string | yes |  | Unique Custom Field API Name. API name of a contact custom field that accepts unique values only, e.g. "cf_customer_code". |
| `uniqueFieldValue` | string | yes |  | Unique Custom Field Value. Value of that custom field identifying the contact, e.g. "CUST-0042". |
| `createIfMissing` | string | no |  | Create If Missing. Yes creates a new contact when no contact has this value. Defaults to No, which fails when none matches. One of `"true"`, `"false"`. |
| `contactName` | string | yes |  | Contact Name. Display name of the contact, e.g. "Bowman and Co". |
| `contactType` | string | yes |  | Contact Type. One of `"customer"`, `"vendor"`. |
| `customerSubType` | string | no |  | Customer Sub Type. Customers only. One of `"business"`, `"individual"`. |
| `companyName` | string | no |  | Company Name. |
| `website` | string | no |  | Website. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the contact. Defaults to the organization base currency on create. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `paymentTermsLabel` | string | no |  | Payment Terms Label. e.g. "Net 15". |
| `notes` | string | no |  | Notes. |
| `billingAddress` | JSON | no |  | Billing Address. e.g. {"attention": "Mr. John", "address": "4900 Hopyard Rd", "street2": "Suite 310", "city": "Pleasanton", "state": "CA", "zip": "94588", "country": "U.S.A", "phone": "+1-925-921-9201"}. |
| `shippingAddress` | JSON | no |  | Shipping Address. Same keys as Billing Address. |
| `additionalFields` | JSON | no |  | Additional Fields. Other contact fields, e.g. {"credit_limit": 1000, "contact_persons": [{"contact_person_id": "460000000026051", "first_name": "...", "email": "...", "is_primary_contact": true}], "custom_fields": [{"api_name": "cf_x", "value": "..."}], "tax_id": "...", "pricebook_id": "...", "owner_id": "..."}. On a… |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `contact`: Contact
- `contact.contact_id`: Contact ID
- `contact.contact_name`: Contact Name
- `contact.company_name`: Company Name
- `contact.can_show_integration_outlet_info`: Can Show Integration Outlet Info (boolean)
- `contact.contact_tax_information`: Contact Tax Information
- `contact.contact_blocks`: Contact Blocks
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.designation`: Designation
- `contact.department`: Department
- `contact.website`: Website (url)
- `contact.is_bcy_only_contact`: Base Currency Only Contact (boolean)
- `contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `contact.language_code`: Language Code
- `contact.language_code_formatted`: Language Code (Formatted)
- `contact.contact_salutation`: Contact Salutation
- `contact.email`: Email (email)
- `contact.phone`: Phone
- `contact.mobile`: Mobile
- `contact.photo_url`: Photo URL (image)
- `contact.invited_by`: Invited By
- `contact.portal_status`: Portal Status
- `contact.is_client_review_asked`: Client Review Asked (boolean)
- `contact.has_transaction`: Has Transaction (boolean)
- `contact.contact_type`: Contact Type
- `contact.customer_sub_type`: Customer Sub Type
- `contact.contact_relation_type`: Contact Relation Type
- `contact.owner_id`: Owner ID
- `contact.owner_name`: Owner Name
- `contact.source`: Source (number)
- `contact.documents`: Documents
- `contact.twitter`: Twitter
- `contact.facebook`: Facebook
- `contact.is_crm_customer`: CRM Customer (boolean)
- `contact.is_linked_with_zohocrm`: Linked With Zoho CRM (boolean)
- `contact.is_deleted_in_crm`: Deleted In CRM (boolean)
- `contact.primary_contact_id`: Primary Contact ID
- `contact.zcrm_account_id`: Zoho CRM Account ID
- `contact.zcrm_contact_id`: Zoho CRM Contact ID
- `contact.crm_owner_id`: CRM Owner ID
- `contact.payment_terms`: Payment Terms (number)
- `contact.payment_terms_label`: Payment Terms Label
- `contact.payment_terms_id`: Payment Terms ID
- `contact.credit_limit_exceeded_amount`: Credit Limit Exceeded Amount (currency)
- `contact.currency_id`: Currency ID
- `contact.lock_details`: Lock Details
- `contact.lock_details.can_lock`: Can Lock (boolean)
- `contact.locked_actions`: Locked Actions
- `contact.lock_detail`: Lock Detail
- `contact.lock_detail.can_lock`: Can Lock (boolean)
- `contact.lock_detail.custom_locks`: Custom Locks
- `contact.lock_detail.system_locks`: System Locks
- `contact.currency_code`: Currency Code
- `contact.currency_symbol`: Currency Symbol
- `contact.price_precision`: Price Precision (number)
- `contact.exchange_rate`: Exchange Rate (number)
- `contact.can_show_customer_ob`: Can Show Customer Opening Balance (boolean)
- `contact.can_show_vendor_ob`: Can Show Vendor Opening Balance (boolean)
- `contact.opening_balance_amount`: Opening Balance Amount (currency)
- `contact.opening_balance_amount_bcy`: Opening Balance Amount (Base Currency) (currency)
- `contact.outstanding_ob_receivable_amount`: Outstanding Opening Balance Receivable Amount (currency)
- `contact.outstanding_ob_payable_amount`: Outstanding Opening Balance Payable Amount (currency)
- `contact.outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.outstanding_receivable_amount_bcy`: Outstanding Receivable Amount (Base Currency) (currency)
- `contact.outstanding_payable_amount`: Outstanding Payable Amount (currency)
- `contact.outstanding_payable_amount_bcy`: Outstanding Payable Amount (Base Currency) (currency)
- `contact.unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.unused_credits_receivable_amount_bcy`: Unused Credits Receivable Amount (Base Currency) (currency)
- `contact.unused_credits_payable_amount`: Unused Credits Payable Amount (currency)
- `contact.unused_credits_payable_amount_bcy`: Unused Credits Payable Amount (Base Currency) (currency)
- `contact.unused_retainer_payments`: Unused Retainer Payments (number)
- `contact.status`: Status
- `contact.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `contact.is_sms_enabled`: Sms Enabled (boolean)
- `contact.is_consent_agreed`: Consent Agreed (boolean)
- `contact.consent_date`: Consent Date (date)
- `contact.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `contact.custom_fields`: Custom Fields
- `contact.custom_field_hash`: Custom Fields (an object whose keys vary)
- `contact.tds_tax_id`: TDS Tax ID
- `contact.pan_no`: PAN No
- `contact.trader_name`: Trader Name
- `contact.legal_name`: Legal Name
- `contact.tax_reg_label`: Tax Reg Label
- `contact.udyam_reg_no`: Udyam Reg No
- `contact.msme_type`: Msme Type
- `contact.is_valid_udyam_no`: Valid Udyam No (boolean)
- `contact.udyam_validated_time`: Udyam Validated Time (datetime)
- `contact.udyam_validated_time_formatted`: Udyam Validated Time (Formatted)
- `contact.account_id`: Account ID
- `contact.account_name`: Account Name
- `contact.contact_category`: Contact Category
- `contact.sales_channel`: Sales Channel
- `contact.ach_supported`: Ach Supported (boolean)
- `contact.portal_receipt_count`: Portal Receipt Count (number)
- `contact.opening_balances`: Opening Balances
- `contact.entity_address_id`: Entity Address ID
- `contact.billing_address`: Billing Address
- `contact.billing_address.address_id`: Address ID
- `contact.billing_address.attention`: Attention
- `contact.billing_address.address`: Address
- `contact.billing_address.street2`: Street2
- `contact.billing_address.city`: City
- `contact.billing_address.state_code`: State Code
- `contact.billing_address.state`: State
- `contact.billing_address.zip`: Zip
- `contact.billing_address.country`: Country
- `contact.billing_address.county`: County
- `contact.billing_address.latitude`: Latitude
- `contact.billing_address.longitude`: Longitude
- `contact.billing_address.country_code`: Country Code
- `contact.billing_address.phone`: Phone
- `contact.billing_address.fax`: Fax
- `contact.shipping_address`: Shipping Address
- `contact.shipping_address.address_id`: Address ID
- `contact.shipping_address.attention`: Attention
- `contact.shipping_address.address`: Address
- `contact.shipping_address.street2`: Street2
- `contact.shipping_address.city`: City
- `contact.shipping_address.state_code`: State Code
- `contact.shipping_address.state`: State
- `contact.shipping_address.zip`: Zip
- `contact.shipping_address.country`: Country
- `contact.shipping_address.county`: County
- `contact.shipping_address.latitude`: Latitude
- `contact.shipping_address.longitude`: Longitude
- `contact.shipping_address.country_code`: Country Code
- `contact.shipping_address.phone`: Phone
- `contact.shipping_address.fax`: Fax
- `contact.contact_persons`: Contact Persons
- `contact.addresses`: Addresses
- `contact.pricebook_id`: Pricebook ID
- `contact.pricebook_name`: Pricebook Name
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
- `contact.default_templates.purchaseorder_template_id`: Purchase Order Template ID
- `contact.default_templates.purchaseorder_template_name`: Purchase Order Template Name
- `contact.default_templates.salesorder_template_id`: Sales Order Template ID
- `contact.default_templates.salesorder_template_name`: Sales Order Template Name
- `contact.default_templates.paymentthankyou_template_id`: Payment Thank You Template ID
- `contact.default_templates.paymentthankyou_template_name`: Payment Thank You Template Name
- `contact.default_templates.invoice_email_template_id`: Invoice Email Template ID
- `contact.default_templates.invoice_email_template_name`: Invoice Email Template Name
- `contact.default_templates.estimate_email_template_id`: Estimate Email Template ID
- `contact.default_templates.estimate_email_template_name`: Estimate Email Template Name
- `contact.default_templates.creditnote_email_template_id`: Credit Note Email Template ID
- `contact.default_templates.creditnote_email_template_name`: Credit Note Email Template Name
- `contact.default_templates.purchaseorder_email_template_id`: Purchase Order Email Template ID
- `contact.default_templates.purchaseorder_email_template_name`: Purchase Order Email Template Name
- `contact.default_templates.salesorder_email_template_id`: Sales Order Email Template ID
- `contact.default_templates.salesorder_email_template_name`: Sales Order Email Template Name
- `contact.default_templates.paymentthankyou_email_template_id`: Payment Thank You Email Template ID
- `contact.default_templates.paymentthankyou_email_template_name`: Payment Thank You Email Template Name
- `contact.default_templates.payment_remittance_email_template_id`: Payment Remittance Email Template ID
- `contact.default_templates.payment_remittance_email_template_name`: Payment Remittance Email Template Name
- `contact.associated_with_square`: Associated With Square (boolean)
- `contact.cards`: Cards
- `contact.checks`: Checks
- `contact.upi_mandates`: Upi Mandates
- `contact.bank_accounts`: Bank Accounts
- `contact.vpa_list`: Vpa List
- `contact.notes`: Notes
- `contact.created_time`: Created Time (datetime)
- `contact.created_date`: Created Date (date)
- `contact.created_by_name`: Created By Name
- `contact.created_by_id`: Created By ID
- `contact.last_modified_by_id`: Last Modified By ID
- `contact.last_modified_time`: Last Modified Time (datetime)
- `contact.tags`: Tags
- `contact.zohopeople_client_id`: Zoho People Client ID
- `contact.networking_status`: Networking Status
- `contact.networking_key`: Networking Key
- `contact.customer_currency_summaries`: Customer Currency Summaries
- `contact.customer_currency_summaries[].currency_id`: Currency ID
- `contact.customer_currency_summaries[].currency_code`: Currency Code
- `contact.customer_currency_summaries[].currency_symbol`: Currency Symbol
- `contact.customer_currency_summaries[].price_precision`: Price Precision (number)
- `contact.customer_currency_summaries[].is_base_currency`: Base Currency (boolean)
- `contact.customer_currency_summaries[].currency_name_formatted`: Currency Name (Formatted)
- `contact.customer_currency_summaries[].outstanding_receivable_amount`: Outstanding Receivable Amount (currency)
- `contact.customer_currency_summaries[].unused_credits_receivable_amount`: Unused Credits Receivable Amount (currency)
- `contact.approvers_list`: Approvers List
- `contact.submitted_date`: Submitted Date (date)
- `contact.submitted_by`: Submitted By
- `contact.submitted_by_name`: Submitted By Name
- `contact.submitted_by_email`: Submitted By Email (email)
- `contact.submitted_by_photo_url`: Submitted By Photo URL (image)
- `contact.submitter_id`: Submitter ID
- `contact.approver_id`: Approver ID
- `contact.is_multi_match_approval`: Multi Match Approval (boolean)
- `contact.approval_name`: Approval Name
- `contact.approval_path`: Approval Path
- `contact.approvers`: Approvers
- `contact.note_to_approver`: Note To Approver
- `contact.integration_references`: Integration References
- `contact.additional_information`: Additional Information
- `contact.registration_details`: Registration Details

### `zoho_books_verify_contact_address`

**Verify Contact Address.** Verifies one saved address of a contact and marks it verified. Address IDs come from List Contact Addresses, List All Contact Addresses or Add Contact Address. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `contactId` | string | yes |  | Contact ID. Contact (customer or vendor) ID, from List Contacts or Create Contact. |
| `addressId` | string | yes |  | Address ID. Address ID, from List Contact Addresses, List All Contact Addresses or Add Contact Address. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_create_customer_payment_refund`

**Create Customer Payment Refund.** Refunds part or all of the unapplied (excess) amount of a customer payment and returns the refund with its payment_refund_id. Each call records a new refund; use List Customer Payment Refunds first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `amount` | number | yes |  | Amount. Amount to refund, e.g. 50. |
| `date` | string | yes |  | Date. Refund date, yyyy-mm-dd, e.g. "2026-06-05". |
| `fromAccountId` | string | yes |  | From Account ID. ID of the cash or bank account the refund is paid from. |
| `refundMode` | string | no |  | Refund Mode. How the refund is paid, e.g. "cash" or "banktransfer". |
| `referenceNumber` | string | no |  | Reference Number. |
| `description` | string | no |  | Description. |
| `exchangeRate` | number | no |  | Exchange Rate. Exchange rate from the payment currency to the base currency, e.g. 1. |
| `additionalFields` | JSON | no |  | Additional Fields. Other refund fields, e.g. {"payment_form": "cash"}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `payment_refund.from_account_id`: From Account ID
- `payment_refund.from_account_name`: From Account Name
- `payment_refund.description`: Description
- `payment_refund.html_string`: HTML String (html)
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_books_create_customer_payment`

**Create Customer Payment.** Records a payment received from a customer and applies it to invoices; returns it with its payment_id. Each call records a new payment; use List Customer Payments first to avoid duplicates, or Upsert Customer Payment by Custom Field. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerId` | string | yes |  | Customer ID. Contact ID of the paying customer, from List Contacts or Create Contact. |
| `paymentMode` | string | yes |  | Payment Mode. How the payment was made: check, cash, creditcard, banktransfer, bankremittance, autotransaction or others, or a payment mode set up in the organization. |
| `amount` | number | yes |  | Amount. Amount received, e.g. 450. |
| `date` | string | yes |  | Date. Payment date, yyyy-mm-dd, e.g. "2026-06-05". |
| `invoices` | array | yes |  | Invoices. Invoices the payment is applied to, e.g. [{"invoice_id": "90300000079426", "amount_applied": 450}]. Invoice IDs come from List Invoices. Each item: { `invoice_id`, `amount_applied`, `tax_amount_withheld`? }. |
| `referenceNumber` | string | no |  | Reference Number. e.g. "INV-384". |
| `description` | string | no |  | Description. |
| `accountId` | string | no |  | Deposit Account ID. ID of the cash or bank account the payment is deposited to. |
| `bankCharges` | number | no |  | Bank Charges. |
| `exchangeRate` | number | no |  | Exchange Rate. Exchange rate from the invoice currency to the base currency, e.g. 1. |
| `additionalFields` | JSON | no |  | Additional Fields. Other payment fields, e.g. {"location_id": "...", "retainerinvoice_id": "...", "contact_persons": ["982000000870911"], "custom_fields": [{"label": "...", "value": "..."}], "tags": [{"tag_id": "...", "tag_option_id": "..."}]}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `payment.lock_details`: Lock Details
- `payment.lock_details.can_lock`: Can Lock (boolean)
- `payment.locked_actions`: Locked Actions
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `payment.is_pre_gst`: Pre GST (boolean)
- `payment.account_id`: Account ID
- `payment.account_name`: Account Name
- `payment.account_type`: Account Type
- `payment.customer_advance_account_id`: Customer Advance Account ID
- `payment.customer_advance_account_name`: Customer Advance Account Name
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Base Currency Amount (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.bank_charges_account_id`: Bank Charges Account ID
- `payment.bank_charges_account_name`: Bank Charges Account Name
- `payment.tax_account_id`: Tax Account ID
- `payment.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `payment.tax_account_name`: Tax Account Name
- `payment.tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.submitter_id`: Submitter ID
- `payment.approver_id`: Approver ID
- `payment.submitted_date`: Submitted Date (date)
- `payment.submitted_by`: Submitted By
- `payment.submitted_by_name`: Submitted By Name
- `payment.submitted_by_email`: Submitted By Email (email)
- `payment.submitted_by_photo_url`: Submitted By Photo URL (image)
- `payment.approvers_list`: Approvers List
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Ondc Channel (boolean)
- `payment.is_paid_via_check`: Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (number)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments (boolean)
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.check_details.clearance_account_id`: Clearance Account ID
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.payment_refunds`: Payment Refunds
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.page_width`: Page Width
- `payment.page_height`: Page Height
- `payment.orientation`: Orientation
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Email (boolean)
- `payment.can_send_payment_sms`: Can Send Payment Sms (boolean)
- `payment.is_payment_details_required`: Payment Details Required (boolean)
- `payment.custom_fields`: Custom Fields
- `payment.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment.imported_transactions`: Imported Transactions
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.tags`: Tags

### `zoho_books_delete_customer_payment_refund`

**Delete Customer Payment Refund.** Permanently deletes a refund of a customer payment; the refunded amount becomes unused on the payment again. It cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `refundId` | string | yes |  | Refund ID. Refund ID (payment_refund_id), from List Customer Payment Refunds or Create Customer Payment Refund. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_customer_payment`

**Delete Customer Payment.** Permanently deletes one customer payment; the invoices it paid become unpaid again. It cannot be undone. Use Delete Customer Payments for several at once. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_customer_payments`

**Delete Customer Payments.** Permanently deletes several customer payments in one call; the invoices they paid become unpaid again. It cannot be undone. Use Delete Customer Payment for a single payment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `paymentIds` | array | yes |  | Customer Payment IDs. IDs of the payments to delete, from List Customer Payments. |

Output fields:

- `customerpayments`: Customerpayments
- `customerpayments[].code`: Response Code (number)
- `customerpayments[].message`: Message
- `customerpayments[].payment_id`: Payment ID

### `zoho_books_get_customer_payment_refund`

**Get Customer Payment Refund.** Gets one refund of a customer payment by ID, with its date, amount, refund mode and account. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `refundId` | string | yes |  | Refund ID. Refund ID (payment_refund_id), from List Customer Payment Refunds or Create Customer Payment Refund. |

Output fields:

- `code`: Response Code (number)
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
- `payment_refund.from_account_id`: From Account ID
- `payment_refund.from_account_name`: From Account Name
- `payment_refund.description`: Description
- `payment_refund.html_string`: HTML String (html)
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_books_get_customer_payment`

**Get Customer Payment.** Gets one customer payment by ID, with the invoices it is applied to, the amount refunded and its custom fields (with their customfield_id). Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |

Output fields:

- `code`: Response Code (number)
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
- `payment.lock_details`: Lock Details
- `payment.lock_details.can_lock`: Can Lock (boolean)
- `payment.locked_actions`: Locked Actions
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `payment.is_pre_gst`: Pre GST (boolean)
- `payment.account_id`: Account ID
- `payment.account_name`: Account Name
- `payment.account_type`: Account Type
- `payment.customer_advance_account_id`: Customer Advance Account ID
- `payment.customer_advance_account_name`: Customer Advance Account Name
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Base Currency Amount (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.bank_charges_account_id`: Bank Charges Account ID
- `payment.bank_charges_account_name`: Bank Charges Account Name
- `payment.tax_account_id`: Tax Account ID
- `payment.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `payment.tax_account_name`: Tax Account Name
- `payment.tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.submitter_id`: Submitter ID
- `payment.approver_id`: Approver ID
- `payment.submitted_date`: Submitted Date (date)
- `payment.submitted_by`: Submitted By
- `payment.submitted_by_name`: Submitted By Name
- `payment.submitted_by_email`: Submitted By Email (email)
- `payment.submitted_by_photo_url`: Submitted By Photo URL (image)
- `payment.approvers_list`: Approvers List
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Ondc Channel (boolean)
- `payment.is_paid_via_check`: Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (number)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments (boolean)
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.check_details.clearance_account_id`: Clearance Account ID
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.payment_refunds`: Payment Refunds
- `payment.payment_refunds[].payment_refund_id`: Payment Refund ID
- `payment.payment_refunds[].date`: Date (date)
- `payment.payment_refunds[].refund_mode`: Refund Mode
- `payment.payment_refunds[].refund_mode_formatted`: Refund Mode (Formatted)
- `payment.payment_refunds[].reference_number`: Reference Number
- `payment.payment_refunds[].description`: Description
- `payment.payment_refunds[].amount_bcy`: Amount (Base Currency) (number)
- `payment.payment_refunds[].amount_fcy`: Amount (Foreign Currency) (number)
- `payment.payment_refunds[].account_id`: Account ID
- `payment.payment_refunds[].account_name`: Account Name
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.page_width`: Page Width
- `payment.page_height`: Page Height
- `payment.orientation`: Orientation
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Email (boolean)
- `payment.can_send_payment_sms`: Can Send Payment Sms (boolean)
- `payment.is_payment_details_required`: Payment Details Required (boolean)
- `payment.custom_fields`: Custom Fields
- `payment.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment.imported_transactions`: Imported Transactions
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.tags`: Tags

### `zoho_books_list_customer_payment_refunds`

**List Customer Payment Refunds.** Lists the refunds made from one customer payment with their payment_refund_id. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `payment_refunds`: Payment Refunds
- `payment_refunds[].payment_refund_id`: Payment Refund ID
- `payment_refunds[].payment_id`: Payment ID
- `payment_refunds[].date`: Date (date)
- `payment_refunds[].refund_mode`: Refund Mode
- `payment_refunds[].reference_number`: Reference Number
- `payment_refunds[].payment_number`: Payment Number
- `payment_refunds[].customer_name`: Customer Name
- `payment_refunds[].description`: Description
- `payment_refunds[].amount_bcy`: Amount (Base Currency) (number)
- `payment_refunds[].amount_fcy`: Amount (Foreign Currency) (number)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order

### `zoho_books_list_customer_payments`

**List Customer Payments.** Lists customer payments with their payment_id, filtered by customer, reference number, date, amount, payment mode or free text. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerId` | string | no |  | Customer ID. Contact ID of the customer, from List Contacts. |
| `customerName` | string | no |  | Customer Name. Exact customer name. |
| `customerNameContains` | string | no |  | Customer Name Contains. Part of the customer name. |
| `referenceNumber` | string | no |  | Reference Number. Exact reference number. |
| `referenceNumberContains` | string | no |  | Reference Number Contains. Part of the reference number. |
| `date` | string | no |  | Date. Payment date, yyyy-mm-dd. |
| `amount` | number | no |  | Amount. Exact payment amount. |
| `amountGreaterThan` | number | no |  | Amount Greater Than. |
| `amountLessThan` | number | no |  | Amount Less Than. |
| `paymentMode` | string | no |  | Payment Mode. Exact payment mode, e.g. "cash". |
| `notesContains` | string | no |  | Notes Contains. Part of the customer notes. |
| `searchText` | string | no |  | Search Text. Searches reference number, customer name and payment description. |
| `filterBy` | string | no |  | Filter By. Payment mode filter. Defaults to PaymentMode.All. One of `"PaymentMode.All"`, `"PaymentMode.Check"`, `"PaymentMode.Cash"`, `"PaymentMode.BankTransfer"`, `"PaymentMode.Paypal"`, `"PaymentMode.CreditCard"`, `"PaymentMode.GoogleCheckout"`, `"PaymentMode.Credit"`, `"PaymentMode.Authorizenet"`, `"PaymentMode.BankRemittance"`, `"PaymentMode.Payflowpro"`, `"PaymentMode.Stripe"`, `"PaymentMode.TwoCheckout"`, `"PaymentMode.Braintree"`, `"PaymentMode.Others"`. |
| `sortColumn` | string | no |  | Sort Column. Column to sort by, e.g. "date" or "created_time". |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `customerpayments`: Customerpayments
- `customerpayments[].payment_id`: Payment ID
- `customerpayments[].payment_number`: Payment Number
- `customerpayments[].invoice_numbers`: Invoice Numbers
- `customerpayments[].date`: Date (date)
- `customerpayments[].payment_mode`: Payment Mode
- `customerpayments[].payment_mode_formatted`: Payment Mode (Formatted)
- `customerpayments[].amount`: Amount (currency)
- `customerpayments[].bcy_amount`: Base Currency Amount (currency)
- `customerpayments[].unused_amount`: Unused Amount (currency)
- `customerpayments[].bcy_unused_amount`: Base Currency Unused Amount (currency)
- `customerpayments[].account_id`: Account ID
- `customerpayments[].account_name`: Account Name
- `customerpayments[].description`: Description
- `customerpayments[].product_description`: Product Description
- `customerpayments[].reference_number`: Reference Number
- `customerpayments[].is_paid_via_check`: Paid Via Check (boolean)
- `customerpayments[].check_details`: Check Details
- `customerpayments[].check_details.check_id`: Check ID
- `customerpayments[].check_details.check_number`: Check Number
- `customerpayments[].check_details.memo`: Memo
- `customerpayments[].check_details.check_status`: Check Status
- `customerpayments[].check_details.expiry_date`: Expiry Date (date)
- `customerpayments[].check_details.clearance_account_id`: Clearance Account ID
- `customerpayments[].customer_id`: Customer ID
- `customerpayments[].customer_name`: Customer Name
- `customerpayments[].created_time`: Created Time (datetime)
- `customerpayments[].last_modified_time`: Last Modified Time (datetime)
- `customerpayments[].last_four_digits`: Last Four Digits
- `customerpayments[].gateway_transaction_id`: Gateway Transaction ID
- `customerpayments[].payment_gateway`: Payment Gateway
- `customerpayments[].bcy_refunded_amount`: Base Currency Refunded Amount (currency)
- `customerpayments[].applied_invoices`: Applied Invoices
- `customerpayments[].has_attachment`: Has Attachment (boolean)
- `customerpayments[].tags`: Tags
- `customerpayments[].documents`: Documents
- `customerpayments[].custom_fields_list`: Custom Fields List
- `customerpayments[].tax_account_id`: Tax Account ID
- `customerpayments[].tax_account_name`: Tax Account Name
- `customerpayments[].tax_amount_withheld`: Tax Amount Withheld (number)
- `customerpayments[].payment_type`: Payment Type
- `customerpayments[].payment_status`: Payment Status
- `customerpayments[].settlement_status`: Settlement Status
- `customerpayments[].networking`: Networking
- `customerpayments[].registration_details`: Registration Details
- `customerpayments[].sales_channel`: Sales Channel
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.applied_filter`: Applied Filter
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order
- `page_context.search_criteria`: Search Criteria
- `page_context.search_criteria[].column_name`: Column Name
- `page_context.search_criteria[].search_text`: Search Text
- `page_context.search_criteria[].search_text_formatted`: Search Text (Formatted)
- `page_context.search_criteria[].comparator`: Comparator

### `zoho_books_update_customer_payment_custom_fields`

**Update Customer Payment Custom Fields.** Sets the given custom field values on a customer payment; other custom fields and payment details are left as they are. Get Customer Payment returns the payment custom fields with their customfield_id. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `customFields` | array | yes |  | Custom Fields. Custom field values to set, e.g. [{"customfield_id": "46000000012845", "value": "Normal"}]. Each item: { `customfield_id`, `value` }. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_customer_payment_refund`

**Update Customer Payment Refund.** Updates a refund of a customer payment; only the fields given are sent. Use Get Customer Payment Refund to read the current values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `refundId` | string | yes |  | Refund ID. Refund ID (payment_refund_id), from List Customer Payment Refunds or Create Customer Payment Refund. |
| `amount` | number | no |  | Amount. Refunded amount, e.g. 50. |
| `date` | string | no |  | Date. Refund date, yyyy-mm-dd, e.g. "2026-06-05". |
| `fromAccountId` | string | no |  | From Account ID. ID of the cash or bank account the refund is paid from. |
| `refundMode` | string | no |  | Refund Mode. How the refund is paid, e.g. "cash" or "banktransfer". |
| `referenceNumber` | string | no |  | Reference Number. |
| `description` | string | no |  | Description. |
| `exchangeRate` | number | no |  | Exchange Rate. Exchange rate from the payment currency to the base currency, e.g. 1. |
| `additionalFields` | JSON | no |  | Additional Fields. Other refund fields, e.g. {"payment_form": "cash"}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `payment_refund.from_account_id`: From Account ID
- `payment_refund.from_account_name`: From Account Name
- `payment_refund.description`: Description
- `payment_refund.html_string`: HTML String (html)
- `payment_refund.product_description`: Product Description
- `payment_refund.custom_fields`: Custom Fields
- `payment_refund.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment_refund.rounding_mode`: Rounding Mode
- `payment_refund.price_precision`: Price Precision (number)

### `zoho_books_update_customer_payment`

**Update Customer Payment.** Updates a customer payment; only the fields given are sent. Invoices, when given, replace the invoices the payment is applied to. Use Get Customer Payment to read the current values. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerPaymentId` | string | yes |  | Customer Payment ID. Customer payment ID, from List Customer Payments or Create Customer Payment. |
| `customerId` | string | no |  | Customer ID. Contact ID of the paying customer, from List Contacts. |
| `paymentMode` | string | no |  | Payment Mode. How the payment was made: check, cash, creditcard, banktransfer, bankremittance, autotransaction or others, or a payment mode set up in the organization. |
| `amount` | number | no |  | Amount. Amount received, e.g. 450. |
| `date` | string | no |  | Date. Payment date, yyyy-mm-dd, e.g. "2026-06-05". |
| `invoices` | array | no |  | Invoices. Invoices the payment is applied to, e.g. [{"invoice_id": "90300000079426", "amount_applied": 450}]. Invoice IDs come from List Invoices. Leave empty to keep the current ones. Each item: { `invoice_id`, `amount_applied`, `tax_amount_withheld`? }. |
| `referenceNumber` | string | no |  | Reference Number. e.g. "INV-384". |
| `description` | string | no |  | Description. |
| `accountId` | string | no |  | Deposit Account ID. ID of the cash or bank account the payment is deposited to. |
| `bankCharges` | number | no |  | Bank Charges. |
| `exchangeRate` | number | no |  | Exchange Rate. Exchange rate from the invoice currency to the base currency, e.g. 1. |
| `additionalFields` | JSON | no |  | Additional Fields. Other payment fields, e.g. {"location_id": "...", "retainerinvoice_id": "...", "custom_fields": [{"label": "...", "value": "..."}], "tags": [{"tag_id": "...", "tag_option_id": "..."}]}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `payment.lock_details`: Lock Details
- `payment.lock_details.can_lock`: Can Lock (boolean)
- `payment.locked_actions`: Locked Actions
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `payment.is_pre_gst`: Pre GST (boolean)
- `payment.account_id`: Account ID
- `payment.account_name`: Account Name
- `payment.account_type`: Account Type
- `payment.customer_advance_account_id`: Customer Advance Account ID
- `payment.customer_advance_account_name`: Customer Advance Account Name
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Base Currency Amount (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.bank_charges_account_id`: Bank Charges Account ID
- `payment.bank_charges_account_name`: Bank Charges Account Name
- `payment.tax_account_id`: Tax Account ID
- `payment.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `payment.tax_account_name`: Tax Account Name
- `payment.tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.submitter_id`: Submitter ID
- `payment.approver_id`: Approver ID
- `payment.submitted_date`: Submitted Date (date)
- `payment.submitted_by`: Submitted By
- `payment.submitted_by_name`: Submitted By Name
- `payment.submitted_by_email`: Submitted By Email (email)
- `payment.submitted_by_photo_url`: Submitted By Photo URL (image)
- `payment.approvers_list`: Approvers List
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Ondc Channel (boolean)
- `payment.is_paid_via_check`: Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (number)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments (boolean)
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.check_details.clearance_account_id`: Clearance Account ID
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.payment_refunds`: Payment Refunds
- `payment.payment_refunds[].payment_refund_id`: Payment Refund ID
- `payment.payment_refunds[].date`: Date (date)
- `payment.payment_refunds[].refund_mode`: Refund Mode
- `payment.payment_refunds[].refund_mode_formatted`: Refund Mode (Formatted)
- `payment.payment_refunds[].reference_number`: Reference Number
- `payment.payment_refunds[].description`: Description
- `payment.payment_refunds[].amount_bcy`: Amount (Base Currency) (number)
- `payment.payment_refunds[].amount_fcy`: Amount (Foreign Currency) (number)
- `payment.payment_refunds[].account_id`: Account ID
- `payment.payment_refunds[].account_name`: Account Name
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.page_width`: Page Width
- `payment.page_height`: Page Height
- `payment.orientation`: Orientation
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Email (boolean)
- `payment.can_send_payment_sms`: Can Send Payment Sms (boolean)
- `payment.is_payment_details_required`: Payment Details Required (boolean)
- `payment.custom_fields`: Custom Fields
- `payment.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment.imported_transactions`: Imported Transactions
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.tags`: Tags

### `zoho_books_upsert_customer_payment_by_custom_field`

**Upsert Customer Payment by Custom Field.** Finds the customer payment whose unique custom field (one that rejects duplicate values) has the given value and updates it; with Create If Missing set to Yes, records a new payment when none matches. Repeating the call with the same key does not create duplicates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `uniqueFieldApiName` | string | yes |  | Unique Custom Field API Name. API name of a customer payment custom field set to reject duplicates, e.g. "cf_external_id". |
| `uniqueFieldValue` | string | yes |  | Unique Custom Field Value. Value of that custom field that identifies the payment. |
| `createIfMissing` | string | no |  | Create If Missing. Yes records a new payment when no payment has the value. Defaults to No. One of `"true"`, `"false"`. |
| `customerId` | string | yes |  | Customer ID. Contact ID of the paying customer, from List Contacts or Create Contact. |
| `paymentMode` | string | yes |  | Payment Mode. How the payment was made: check, cash, creditcard, banktransfer, bankremittance, autotransaction or others, or a payment mode set up in the organization. |
| `amount` | number | yes |  | Amount. Amount received, e.g. 450. |
| `invoices` | array | yes |  | Invoices. Invoices the payment is applied to, e.g. [{"invoice_id": "90300000079426", "amount_applied": 450}]. Invoice IDs come from List Invoices. Each item: { `invoice_id`, `amount_applied`, `tax_amount_withheld`? }. |
| `date` | string | no |  | Date. Payment date, yyyy-mm-dd, e.g. "2026-06-05". |
| `referenceNumber` | string | no |  | Reference Number. e.g. "INV-384". |
| `description` | string | no |  | Description. |
| `accountId` | string | no |  | Deposit Account ID. ID of the cash or bank account the payment is deposited to. |
| `bankCharges` | number | no |  | Bank Charges. |
| `exchangeRate` | number | no |  | Exchange Rate. Exchange rate from the invoice currency to the base currency, e.g. 1. |
| `additionalFields` | JSON | no |  | Additional Fields. Other payment fields, e.g. {"location_id": "...", "retainerinvoice_id": "...", "custom_fields": [{"label": "...", "value": "..."}], "tags": [{"tag_id": "...", "tag_option_id": "..."}]}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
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
- `payment.lock_details`: Lock Details
- `payment.lock_details.can_lock`: Can Lock (boolean)
- `payment.locked_actions`: Locked Actions
- `payment.payment_number_prefix`: Payment Number Prefix
- `payment.payment_number_suffix`: Payment Number Suffix
- `payment.documents`: Documents
- `payment.customer_id`: Customer ID
- `payment.customer_name`: Customer Name
- `payment.payment_mode`: Payment Mode
- `payment.card_type`: Card Type
- `payment.date`: Date (date)
- `payment.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `payment.is_pre_gst`: Pre GST (boolean)
- `payment.account_id`: Account ID
- `payment.account_name`: Account Name
- `payment.account_type`: Account Type
- `payment.customer_advance_account_id`: Customer Advance Account ID
- `payment.customer_advance_account_name`: Customer Advance Account Name
- `payment.currency_id`: Currency ID
- `payment.currency_symbol`: Currency Symbol
- `payment.currency_code`: Currency Code
- `payment.exchange_rate`: Exchange Rate (number)
- `payment.amount`: Amount (currency)
- `payment.bcy_amount`: Base Currency Amount (currency)
- `payment.unused_amount`: Unused Amount (currency)
- `payment.bank_charges`: Bank Charges (currency)
- `payment.bank_charges_account_id`: Bank Charges Account ID
- `payment.bank_charges_account_name`: Bank Charges Account Name
- `payment.tax_account_id`: Tax Account ID
- `payment.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `payment.tax_account_name`: Tax Account Name
- `payment.tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.description`: Description
- `payment.product_description`: Product Description
- `payment.reference_number`: Reference Number
- `payment.submitter_id`: Submitter ID
- `payment.approver_id`: Approver ID
- `payment.submitted_date`: Submitted Date (date)
- `payment.submitted_by`: Submitted By
- `payment.submitted_by_name`: Submitted By Name
- `payment.submitted_by_email`: Submitted By Email (email)
- `payment.submitted_by_photo_url`: Submitted By Photo URL (image)
- `payment.approvers_list`: Approvers List
- `payment.online_transaction_id`: Online Transaction ID
- `payment.payment_gateway`: Payment Gateway
- `payment.settlement_status`: Settlement Status
- `payment.tds_type`: TDS Type
- `payment.tds_tax_id`: TDS Tax ID
- `payment.is_ondc_channel`: Ondc Channel (boolean)
- `payment.is_paid_via_check`: Paid Via Check (boolean)
- `payment.invoices`: Invoices
- `payment.invoices[].invoice_number`: Invoice Number
- `payment.invoices[].invoice_payment_id`: Invoice Payment ID
- `payment.invoices[].invoice_id`: Invoice ID
- `payment.invoices[].invoice_customer_id`: Invoice Customer ID
- `payment.invoices[].invoice_customer_name`: Invoice Customer Name
- `payment.invoices[].amount_applied`: Amount Applied (number)
- `payment.invoices[].tax_amount_withheld`: Tax Amount Withheld (number)
- `payment.invoices[].total`: Total (currency)
- `payment.invoices[].balance`: Balance (currency)
- `payment.invoices[].date`: Date (date)
- `payment.invoices[].due_date`: Due Date (date)
- `payment.invoices[].unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `payment.invoices[].price_precision`: Price Precision (number)
- `payment.invoices[].apply_date`: Apply Date (date)
- `payment.invoices[].allow_partial_payments`: Allow Partial Payments (boolean)
- `payment.invoices[].invoice_installments`: Invoice Installments
- `payment.invoices[].installments`: Installments
- `payment.check_details`: Check Details
- `payment.check_details.check_id`: Check ID
- `payment.check_details.check_number`: Check Number
- `payment.check_details.memo`: Memo
- `payment.check_details.check_status`: Check Status
- `payment.check_details.expiry_date`: Expiry Date (date)
- `payment.check_details.clearance_account_id`: Clearance Account ID
- `payment.registration_details`: Registration Details
- `payment.payment_status`: Payment Status
- `payment.tender_id`: Tender ID
- `payment.payment_refunds`: Payment Refunds
- `payment.deposit_details`: Deposit Details
- `payment.last_four_digits`: Last Four Digits
- `payment.template_id`: Template ID
- `payment.template_name`: Template Name
- `payment.page_width`: Page Width
- `payment.page_height`: Page Height
- `payment.orientation`: Orientation
- `payment.template_type`: Template Type
- `payment.attachment_name`: Attachment Name
- `payment.can_send_in_mail`: Can Send In Email (boolean)
- `payment.can_send_payment_sms`: Can Send Payment Sms (boolean)
- `payment.is_payment_details_required`: Payment Details Required (boolean)
- `payment.custom_fields`: Custom Fields
- `payment.custom_field_hash`: Custom Fields (an object whose keys vary)
- `payment.imported_transactions`: Imported Transactions
- `payment.price_precision`: Price Precision (number)
- `payment.rounding_mode`: Rounding Mode
- `payment.tags`: Tags

### `zoho_books_add_invoice_attachment`

**Add Invoice Attachment.** Attaches a gif, png, jpeg, jpg, bmp or pdf file to an invoice. Each call adds another file. Update Invoice Attachment Preference sets whether it goes out with invoice emails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `file` | file | yes |  | File. File to attach: gif, png, jpeg, jpg, bmp or pdf. Files are not supported; an action that needs one fails. |
| `canSendInMail` | string | no |  | Send With Invoice Email. Yes to include the file when the invoice is emailed. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `documents`: Documents
- `documents[].document_id`: Document ID
- `documents[].file_name`: File Name
- `documents[].file_type`: File Type
- `documents[].file_size`: File Size (filesize)
- `documents[].file_size_formatted`: File Size (Formatted)

### `zoho_books_add_invoice_comment`

**Add Invoice Comment.** Adds a comment to an invoice and returns it with its comment_id. Each call adds a new comment; check List Invoice Comments first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `description` | string | yes |  | Comment. Text of the comment. |
| `paymentExpectedDate` | string | no |  | Payment Expected Date. Date the payment is expected, as yyyy-mm-dd, e.g. "2026-11-30". |
| `showCommentToClients` | string | no |  | Show Comment To Clients. Whether the customer sees the comment in the customer portal. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.invoice_id`: Invoice ID
- `comment.comments_html_format`: Comments HTML Format (html)
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.date_description`: Date Description
- `comment.time`: Time
- `comment.comment_type`: Comment Type

### `zoho_books_apply_credits_to_invoice`

**Apply Credits to Invoice.** Applies the customer's excess payments and/or credit notes to an invoice, reducing its balance; Get Contact Unused Credits lists what is available. Each call applies the amounts again. List Invoice Credits Applied shows the result. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `invoicePayments` | JSON | no |  | Excess Payments. Excess customer payments to apply, e.g. [{"payment_id": "982000000567190", "amount_applied": 12.2}]. payment_id comes from List Customer Payments or Get Contact Unused Credits. |
| `applyCreditnotes` | JSON | no |  | Credit Notes. Credit notes to apply, e.g. [{"creditnote_id": "982000000567134", "amount_applied": 12.2}]. creditnote_id comes from Get Contact Unused Credits. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `use_credits`: Use Credits (currency)
- `use_credits.invoice_payments`: Invoice Payments
- `use_credits.invoice_payments[].invoice_payment_id`: Invoice Payment ID
- `use_credits.invoice_payments[].payment_id`: Payment ID
- `use_credits.invoice_payments[].invoice_id`: Invoice ID
- `use_credits.invoice_payments[].amount_used`: Amount Used (number)
- `use_credits.apply_creditnotes`: Apply Credit Notes
- `use_credits.apply_journals`: Apply Journals

### `zoho_books_apply_pricebook_to_invoice`

**Apply Price Book To Invoice.** Applies a price book (price list) to an invoice so its line items use the price book rates. Needs price lists enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `pricebookId` | string | yes |  | Price Book ID. Price book (price list) ID, from Zoho Books (the pricebook_id of the price list). |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_approve_invoice`

**Approve Invoice.** Approves an invoice that was submitted with Submit Invoice. Needs the invoice approval workflow enabled and a user allowed to approve. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_approve_invoices`

**Approve Invoices.** Approves several invoices pending approval in one call; use Approve Invoice for one. Needs the invoice approval workflow enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_attach_document_to_invoice`

**Attach Document to Invoice.** Attaches an existing Zoho Books document, by document_id, to an invoice. To upload a new file use Add Invoice Attachment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `documentId` | string | yes |  | Document ID. Document ID of a file already in Zoho Books Documents. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_cancel_invoice_write_off`

**Cancel Invoice Write Off.** Cancels a write-off made with Write Off Invoice, restoring the unpaid balance of the invoice. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_create_invoice_from_sales_order`

**Create Invoice from Sales Order.** Creates an invoice for everything on a confirmed sales order and returns it with its invoice_id. Needs sales orders enabled in Zoho Books. Each call creates another invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `salesOrderId` | string | yes |  | Sales Order ID. ID of a confirmed sales order in Zoho Books (the salesorder_id of the sales order). |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
- `invoice.merchant_id`: Merchant ID
- `invoice.merchant_name`: Merchant Name
- `invoice.ecomm_operator_id`: Ecomm Operator ID
- `invoice.ecomm_operator_name`: Ecomm Operator Name
- `invoice.salesorder_id`: Sales Order ID
- `invoice.salesorder_number`: Sales Order Number
- `invoice.salesorders`: Sales Orders
- `invoice.salesorders[].salesorder_id`: Sales Order ID
- `invoice.salesorders[].salesorder_number`: Sales Order Number
- `invoice.salesorders[].reference_number`: Reference Number
- `invoice.salesorders[].salesorder_order_status`: Sales Order Order Status
- `invoice.salesorders[].order_sub_status`: Order Sub Status
- `invoice.salesorders[].order_sub_status_id`: Order Sub Status ID
- `invoice.salesorders[].total`: Total (currency)
- `invoice.salesorders[].sub_total`: Sub Total (currency)
- `invoice.salesorders[].date`: Date (date)
- `invoice.salesorders[].shipment_date`: Shipment Date (date)
- `invoice.packages`: Packages
- `invoice.shipping_bills`: Shipping Bills
- `invoice.contact_persons_details`: Contact Persons Details
- `invoice.contact_persons_details[].contact_person_id`: Contact Person ID
- `invoice.contact_persons_details[].first_name`: First Name
- `invoice.contact_persons_details[].last_name`: Last Name
- `invoice.contact_persons_details[].email`: Email (email)
- `invoice.contact_persons_details[].phone`: Phone
- `invoice.contact_persons_details[].mobile`: Mobile
- `invoice.contact_persons_details[].is_primary_contact`: Primary Contact (boolean)
- `invoice.contact_persons_details[].photo_url`: Photo URL (image)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_create_invoice_payment_link`

**Create Invoice Payment Link.** Generates a shareable payment link for an invoice that expires on the given date. Each call generates a new link. Needs an online payment gateway connected in Zoho Books. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `linkType` | string | yes |  | Link Type. Whether the link is public or private. One of `"public"`, `"private"`. |
| `expiryTime` | string | yes |  | Expiry Date. Date the link expires, as yyyy-MM-dd, e.g. "2026-12-31". |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.share_link`: Share Link (url)

### `zoho_books_create_invoice`

**Create Invoice.** Creates a draft invoice for a customer and returns it with its invoice_id. Each call creates a new invoice; use List Invoices first to avoid duplicates, or Upsert Invoice by Custom Field. Set Send to email it right away. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerId` | string | yes |  | Customer ID. Contact ID of the customer, from List Contacts or Create Contact. |
| `lineItems` | JSON | yes |  | Line Items. Array of line items; item_id or name is needed on each, e.g. [{"item_id": "982000000030049", "name": "Laptop", "description": "15 inch, 16 GB RAM", "rate": 1200, "quantity": 2, "tax_id": "982000000557028", "discount": "10%"}]. tax_id comes from the Zoho Books taxes settings; discount is an amount o… |
| `date` | string | no |  | Date. Invoice date, yyyy-mm-dd. Defaults to today. |
| `dueDate` | string | no |  | Due Date. Due date, yyyy-mm-dd. Defaults to the date plus the payment terms. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `invoiceNumber` | string | no |  | Invoice Number. Custom invoice number, e.g. "INV-00003". Needs Ignore Auto Number Generation set to Yes. |
| `ignoreAutoNumberGeneration` | string | no |  | Ignore Auto Number Generation. Yes to use the Invoice Number given instead of the next automatic number. One of `"true"`, `"false"`. |
| `referenceNumber` | string | no |  | Reference Number. External reference such as a purchase order number. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the invoice. Defaults to the currency of the customer. |
| `discount` | string | no |  | Discount. Invoice-level discount, a flat amount (e.g. "50") or a percentage (e.g. "10%"). |
| `isDiscountBeforeTax` | string | no |  | Discount Before Tax. Yes to apply the discount before tax, No to apply it after tax. One of `"true"`, `"false"`. |
| `salespersonName` | string | no |  | Salesperson Name. |
| `notes` | string | no |  | Notes. Notes shown on the invoice, e.g. a thank-you message. |
| `terms` | string | no |  | Terms. Terms and conditions shown on the invoice. |
| `send` | string | no |  | Send. Yes to email the invoice to the customer contact persons once created. One of `"true"`, `"false"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other invoice fields, e.g. {"payment_terms_label": "Net 15", "template_id": "...", "location_id": "...", "exchange_rate": 1, "is_inclusive_tax": false, "shipping_charge": "25.00", "adjustment": -2, "adjustment_description": "Rounding", "allow_partial_payments": true, "contact_persons_associated": [… |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.is_inventory_valuation_pending`: Inventory Valuation Pending (boolean)
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact_persons_details[].is_primary_contact`: Primary Contact (boolean)
- `invoice.contact_persons_details[].photo_url`: Photo URL (image)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_create_invoices_from_estimates`

**Create Invoices From Estimates.** Converts the given accepted estimates into invoices and returns them with their invoice_id. Each call creates new invoices, so do not repeat it for the same estimates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `estimateIds` | array | yes |  | Estimate IDs. IDs of accepted estimates, from Zoho Books (the estimate_id of each estimate). |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_create_invoices_from_projects`

**Create Invoices From Projects.** Bills the unbilled time and expenses of the given billable projects as new invoices and returns them with their invoice_id. Each call creates new invoices, so do not repeat it for the same projects. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `projectIds` | array | yes |  | Project IDs. IDs of billable projects, from Zoho Books (the project_id of each project). |
| `invoiceNumber` | string | no |  | Invoice Number. Invoice number to give the created invoice, up to 30 characters. Leave empty for auto-numbering. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].project_name`: Project Name
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
- `invoice.customer_default_billing_address`: Customer Default Billing Address
- `invoice.reference_invoice`: Reference Invoice
- `invoice.reference_invoice.reference_invoice_id`: Reference Invoice ID
- `invoice.includes_package_tracking_info`: Includes Package Tracking Info (boolean)
- `invoice.approvers_list`: Approvers List
- `invoice.qr_code`: QR Code
- `invoice.qr_code.qr_source`: QR Source
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_delete_invoice_applied_credit`

**Delete Invoice Applied Credit.** Removes one applied credit note from an invoice, raising its balance and returning the credit to the customer. The creditnotes_invoice_id comes from List Invoice Credits Applied. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `creditnotesInvoiceId` | string | yes |  | Credit Note Invoice ID. The creditnotes_invoice_id of the applied credit, from List Invoice Credits Applied (not the creditnote_id). |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoice_attachment`

**Delete Invoice Attachment.** Permanently deletes the file attached to an invoice (the one added with Add Invoice Attachment); it cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoice_comment`

**Delete Invoice Comment.** Permanently deletes an invoice comment. It cannot be undone. The comment_id comes from List Invoice Comments or Add Invoice Comment. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `commentId` | string | yes |  | Comment ID. Comment ID, from List Invoice Comments or Add Invoice Comment. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoice_document`

**Delete Invoice Document.** Permanently removes one document from an invoice; it cannot be undone. System-generated documents cannot be deleted. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `documentId` | string | yes |  | Document ID. Document ID, from the documents of Get Invoice or from Add Invoice Attachment. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoice_payment`

**Delete Invoice Payment.** Removes one payment from an invoice, raising its balance again; it cannot be undone. The invoice_payment_id comes from List Invoice Payments. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `invoicePaymentId` | string | yes |  | Invoice Payment ID. The invoice_payment_id of the payment, from List Invoice Payments (not the payment_id). |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoice`

**Delete Invoice.** Permanently deletes one invoice; it cannot be undone. Use Void Invoice instead to keep the record, or Delete Invoices for several at once. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_delete_invoices`

**Delete Invoices.** Permanently deletes several invoices in one call; it cannot be undone. Use Delete Invoice for one invoice, or Void Invoice to keep the record. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs to delete, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_disable_invoice_payment_reminder`

**Disable Invoice Payment Reminder.** Stops automated payment reminders for one invoice. Enable Invoice Payment Reminder turns them back on. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_email_invoice`

**Email Invoice.** Emails one invoice to the given recipients; subject and body default to the invoice email template (see Get Invoice Email Content). Each call sends another email. A draft invoice is marked as sent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `toMailIds` | array | yes |  | To. Recipient email addresses, e.g. ["willsmith@bowmanfurniture.com"]. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | no |  | Subject. |
| `body` | string | no |  | Body. Email body; HTML is allowed. |
| `fromAddressId` | string | no |  | From Address ID. ID of a verified sender address in Zoho Books. Defaults to the organization sender. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes to send from the organization email address. One of `"true"`, `"false"`. |
| `sendCustomerStatement` | string | no |  | Attach Customer Statement. Yes to attach the customer statement PDF. One of `"true"`, `"false"`. |
| `sendAttachment` | string | no |  | Attach Invoice Attachment. Yes to attach the file attached to the invoice. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `is_first_email`: First Email (boolean)

### `zoho_books_email_invoices`

**Email Invoices.** Emails up to 10 invoices at once to the contact persons of their customers, with the default email content. Each call sends the emails again. Use Email Invoice to email one invoice with custom recipients, subject or body. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Up to 10 invoice IDs, from List Invoices or Create Invoice. |
| `contacts` | JSON | yes |  | Contacts. Delivery choice for each customer of the invoices, e.g. [{"contact_id": "460000000026049", "email": true, "snail_mail": false}]. contact_id is the customer_id of each invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_enable_invoice_payment_reminder`

**Enable Invoice Payment Reminder.** Resumes automated payment reminders for one invoice after Disable Invoice Payment Reminder. To email a reminder now, use Send Invoice Payment Reminder. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_export_invoices_pdf`

**Export Invoices PDF.** Exports up to 25 invoices into one PDF file and returns the file. Use Print Invoices for the print-ready version. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Up to 25 invoice IDs, from List Invoices. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_finalize_invoice_approval`

**Finalize Invoice Approval.** Gives the final approval for an invoice that needs a final step in a multi-level approval flow; use Approve Invoice for the regular approval. Needs the invoice approval workflow enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_get_invoice_attachment`

**Get Invoice Attachment.** Downloads the file attached to an invoice (the last one added with Add Invoice Attachment) and returns it as a file. Use Get Invoice Document for a specific document by document_id. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `preview` | string | no |  | Thumbnail. Yes to get a thumbnail of the attachment instead of the full file. One of `"true"`, `"false"`. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_get_invoice_custom_fields`

**Get Invoice Custom Fields.** Gets the custom fields configured for an invoice with their customfield_id, which Update Invoice Custom Fields takes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `custom_fields`: Custom Fields
- `custom_fields[].field_id`: Field ID
- `custom_fields[].customfield_id`: Customfield ID
- `custom_fields[].is_active`: Active (boolean)
- `custom_fields[].visibility`: Visibility
- `custom_fields[].precision`: Precision (number)
- `custom_fields[].index`: Index (number)
- `custom_fields[].is_unique`: Unique (boolean)
- `custom_fields[].is_mandatory`: Mandatory (boolean)
- `custom_fields[].label`: Label
- `custom_fields[].show_on_pdf`: Show On PDF (boolean)
- `custom_fields[].is_custom_field`: Custom Field (boolean)
- `custom_fields[].api_name`: API Name
- `custom_fields[].value_formatted`: Value (Formatted)
- `custom_fields[].search_entity`: Search Entity
- `custom_fields[].data_type`: Data Type
- `custom_fields[].placeholder`: Placeholder
- `custom_fields[].value`: Value
- `custom_fields[].is_dependent_field`: Dependent Field (boolean)
- `custom_fields[].is_basecurrency_amount`: Basecurrency Amount (boolean)
- `custom_fields[].max_length`: Max Length (number)
- `custom_fields[].help_text`: Help Text

### `zoho_books_get_invoice_dashboard`

**Get Invoice Dashboard.** Gets the invoice dashboard of the organization with its summary metrics. Use List Invoices for the invoices themselves. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceAgent` | string | no |  | Invoice Agent. Filters the dashboard data by the invoice agent. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.dashboard_details`: Dashboard Details
- `data.dashboard_details.overdue_formatted`: Overdue (Formatted)
- `data.dashboard_details.total_due_formatted`: Total Due (Formatted)
- `data.dashboard_details.due_within_30_days_formatted`: Due Within 30 Days (Formatted)
- `data.dashboard_details.overdue`: Overdue
- `data.dashboard_details.total_due`: Total Due
- `data.dashboard_details.average_days_for_full_pay`: Average Days For Full Pay
- `data.dashboard_details.due_today_formatted`: Due Today (Formatted)
- `data.dashboard_details.due_today`: Due Today
- `data.dashboard_details.due_within_30_days`: Due Within 30 Days
- `data.task_details`: Task Details
- `data.task_details[].task_name`: Task Name
- `data.task_details[].task_name_formatted`: Task Name (Formatted)
- `data.task_details[].is_highlighted`: Highlighted (boolean)
- `data.task_details[].is_completed`: Completed (boolean)
- `data.task_details[].can_show_mark_as_completed`: Can Show Mark As Completed (boolean)

### `zoho_books_get_invoice_delivery_notes`

**Get Invoice Delivery Notes.** Generates the delivery notes of several invoices as one PDF file and returns the file. Use Print Invoice Delivery Note for a single invoice. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |
| `print` | string | no |  | Print Ready. Whether to return the delivery notes in a print-ready format. One of `"true"`, `"false"`. |
| `noOfCopies` | number | no |  | Number Of Copies. Number of copies to generate, e.g. 2. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_get_invoice_document`

**Get Invoice Document.** Downloads one document attached to an invoice by document_id and returns it as a file. The document_id comes from the documents of Get Invoice. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `documentId` | string | yes |  | Document ID. Document ID, from the documents of Get Invoice or from Add Invoice Attachment. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_get_invoice_email_content`

**Get Invoice Email Content.** Gets the email Zoho Books would send for an invoice (recipients, subject, body, sender and email templates), to review or adapt before Email Invoice. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `emailTemplateId` | string | no |  | Email Template ID. Email template to render, from the emailtemplates in this action's response. Defaults to the template of the customer, then the default one. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.documents`: Documents
- `data.bcc_mails`: BCC Emails
- `data.subject`: Subject
- `data.attachment_name`: Attachment Name
- `data.attach_pdf`: Attach PDF (boolean)
- `data.to_salesperson`: To Salesperson
- `data.body`: Body (html)
- `data.to_mails_str`: To Emails (email)
- `data.translated_languages`: Translated Languages
- `data.translated_languages[].language_code`: Language Code
- `data.translated_languages[].language_code_formatted`: Language Code (Formatted)
- `data.translated_languages[].is_selected`: Selected (boolean)
- `data.gateways_configured`: Gateways Configured (boolean)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
- `data.from_emails[].user_name`: User Name
- `data.from_emails[].organization_contact_id`: Organization Contact ID
- `data.from_emails[].email`: Email (email)
- `data.from_emails[].selected`: Selected (boolean)
- `data.can_show_credit_limit_warning`: Can Show Credit Limit Warning (boolean)
- `data.to_contacts`: To Contacts
- `data.to_contacts[].phone`: Phone
- `data.to_contacts[].mobile`: Mobile
- `data.to_contacts[].last_name`: Last Name
- `data.to_contacts[].contact_person_id`: Contact Person ID
- `data.to_contacts[].salutation`: Salutation
- `data.to_contacts[].first_name`: First Name
- `data.to_contacts[].email`: Email (email)
- `data.to_contacts[].selected`: Selected (boolean)
- `data.emailtemplates`: Emailtemplates
- `data.emailtemplates[].email_template_id`: Email Template ID
- `data.emailtemplates[].name`: Name
- `data.emailtemplates[].selected`: Selected (boolean)
- `data.from_address`: From Address
- `data.customer_sub_type`: Customer Sub Type
- `data.file_name`: File Name
- `data.deprecated_placeholders_used`: Deprecated Placeholders Used
- `data.bcc_mails_str`: BCC Emails
- `data.entity_id`: Entity ID
- `data.emailtemplate_documents`: Emailtemplate Documents
- `data.can_show_attach_ewb`: Can Show Attach E-Way Bill (boolean)
- `data.entity_type`: Entity Type
- `data.cc_mails_list`: CC Emails List
- `data.cc_mails_list[].user_name`: User Name
- `data.cc_mails_list[].email`: Email (email)
- `data.error_list`: Error List
- `data.cc_mails_str`: CC Emails (email)
- `data.gateways_associated`: Gateways Associated (boolean)
- `data.customer_name`: Customer Name
- `data.customer_id`: Customer ID
- `data.status`: Status

### `zoho_books_get_invoice_metadata`

**Get Invoice Metadata.** Gets the metadata value stored under a name against an invoice; Update Invoice Metadata sets it. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `metadataName` | string | yes |  | Metadata Name. Name of the metadata key, e.g. "external_status". |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `metadata`: Metadata
- `metadata.data`: Data
- `metadata.data.value`: Value
- `metadata.visibility`: Visibility

### `zoho_books_get_invoice_packing_slips`

**Get Invoice Packing Slips.** Generates the packing slips of several invoices as one PDF file and returns the file. Use Print Invoice Packing Slip for a single invoice. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |
| `print` | string | no |  | Print Ready. Whether to return the packing slips in a print-ready format. One of `"true"`, `"false"`. |
| `noOfCopies` | number | no |  | Number Of Copies. Number of copies to generate, e.g. 2. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_get_invoice_payment_reminder_email_content`

**Get Invoice Payment Reminder Email Content.** Gets the default payment reminder email of an invoice (recipients, subject, body), to review or adapt before Send Invoice Payment Reminder. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.to_followers`: To Followers
- `data.file_name_without_extension`: File Name Without Extension
- `data.from_email`: From Email (email)
- `data.documents`: Documents
- `data.bcc_mails`: BCC Emails
- `data.subject`: Subject
- `data.attachment_name`: Attachment Name
- `data.attach_pdf`: Attach PDF (boolean)
- `data.is_reminder_enabled`: Reminder Enabled (boolean)
- `data.body`: Body (html)
- `data.to_mails_str`: To Emails (email)
- `data.translated_languages`: Translated Languages
- `data.gateways_configured`: Gateways Configured (boolean)
- `data.from_emails`: From Emails
- `data.from_emails[].is_org_email_id`: Organization Email ID (boolean)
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
- `data.deprecated_placeholders_used`: Deprecated Placeholders Used
- `data.bcc_mails_str`: BCC Emails
- `data.entity_id`: Entity ID
- `data.next_reminder_date`: Next Reminder Date (date)
- `data.emailtemplate_documents`: Emailtemplate Documents
- `data.can_show_attach_ewb`: Can Show Attach E-Way Bill (boolean)
- `data.cc_mails_list`: CC Emails List
- `data.error_list`: Error List
- `data.cc_mails_str`: CC Emails (email)
- `data.gateways_associated`: Gateways Associated (boolean)
- `data.customer_name`: Customer Name
- `data.customer_id`: Customer ID

### `zoho_books_get_invoice`

**Get Invoice.** Gets one invoice by invoice_id with its customer, line items, totals, status, balance and attached documents. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.is_inventory_valuation_pending`: Inventory Valuation Pending (boolean)
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].image_document_id`: Image Document ID
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.documents[].can_send_in_mail`: Can Send In Email (boolean)
- `invoice.documents[].file_name`: File Name
- `invoice.documents[].attachment_order`: Attachment Order (number)
- `invoice.documents[].source`: Source (number)
- `invoice.documents[].document_id`: Document ID
- `invoice.documents[].file_size`: File Size (filesize)
- `invoice.documents[].source_formatted`: Source (Formatted)
- `invoice.documents[].uploaded_by`: Uploaded By
- `invoice.documents[].file_type`: File Type
- `invoice.documents[].file_size_formatted`: File Size (Formatted)
- `invoice.documents[].uploaded_on`: Uploaded On
- `invoice.documents[].uploaded_by_id`: Uploaded By ID
- `invoice.documents[].alter_text`: Alter Text
- `invoice.documents[].uploaded_on_date_formatted`: Uploaded On Date (Formatted)
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact_persons_details[].is_primary_contact`: Primary Contact (boolean)
- `invoice.contact_persons_details[].photo_url`: Photo URL (image)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_link_invoices_to_sales_order`

**Link Invoices to Sales Order.** Associates existing invoices with their matching sales orders. Needs sales orders enabled in Zoho Books. Invoices that could not be linked are listed in the errors of the response, with the reason. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs to link, from List Invoices. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data[].code`: Response Code (number)
- `data[].ids`: IDs
- `data[].message`: Message

### `zoho_books_list_invoice_comments`

**List Invoice Comments.** Lists the comments and activity history of an invoice with their comment_id, which Update Invoice Comment and Delete Invoice Comment take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `comments`: Comments
- `comments[].comment_id`: Comment ID
- `comments[].invoice_id`: Invoice ID
- `comments[].comments_html_format`: Comments HTML Format (html)
- `comments[].description`: Description
- `comments[].commented_by_id`: Commented By ID
- `comments[].commented_by`: Commented By
- `comments[].comment_type`: Comment Type
- `comments[].operation_type`: Operation Type
- `comments[].date`: Date (date)
- `comments[].date_description`: Date Description
- `comments[].time`: Time
- `comments[].transaction_id`: Transaction ID
- `comments[].transaction_type`: Transaction Type

### `zoho_books_list_invoice_credits_applied`

**List Invoice Credits Applied.** Lists the credit notes applied to one invoice, each with the creditnotes_invoice_id that Delete Invoice Applied Credit takes. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `credits`: Credits
- `credits[].creditnote_id`: Credit Note ID
- `credits[].creditnotes_invoice_id`: Credit Notes Invoice ID
- `credits[].creditnotes_number`: Credit Notes Number
- `credits[].credited_date`: Credited Date (date)
- `credits[].amount_applied`: Amount Applied (number)

### `zoho_books_list_invoice_payments`

**List Invoice Payments.** Lists the payments applied to one invoice, each with the invoice_payment_id that Delete Invoice Payment takes and the payment_id of the customer payment. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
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
- `payments[].tax_amount_withheld`: Tax Amount Withheld (number)
- `payments[].online_transaction_id`: Online Transaction ID
- `payments[].is_single_invoice_payment`: Single Invoice Payment (boolean)

### `zoho_books_list_invoice_templates`

**List Invoice Templates.** Lists the invoice PDF templates with their template_id, which Update Invoice Template and the template_id field of Create Invoice take. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `templates`: Templates
- `templates[].template_name`: Template Name
- `templates[].template_id`: Template ID
- `templates[].template_type`: Template Type

### `zoho_books_list_invoices`

**List Invoices.** Lists invoices with their invoice_id, filtered by customer, status, number, reference, dates, item or free text. Returns one page; page_context.has_more_page tells whether to fetch the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerId` | string | no |  | Customer ID. Contact ID of the customer, from List Contacts or Create Contact. |
| `customerName` | string | no |  | Customer Name. |
| `email` | string | no |  | Email. Email of the customer or contact person. |
| `status` | string | no |  | Status. One of `"sent"`, `"draft"`, `"overdue"`, `"paid"`, `"void"`, `"unpaid"`, `"partially_paid"`, `"viewed"`. |
| `filterBy` | string | no |  | Filter By. Advanced status or date filter, e.g. "Status.All", "Status.Sent", "Status.Draft", "Status.OverDue", "Status.Paid", "Status.Void", "Status.Unpaid", "Status.PartiallyPaid" or "Date.PaymentExpectedDate". |
| `invoiceNumber` | string | no |  | Invoice Number. Exact invoice number, e.g. "INV-00003". |
| `referenceNumber` | string | no |  | Reference Number. External reference such as a purchase order number. |
| `searchText` | string | no |  | Search Text. Searches invoice number, purchase order and customer name. |
| `itemId` | string | no |  | Item ID. Only invoices with a line item for this item. |
| `itemName` | string | no |  | Item Name. Only invoices with a line item of this name. |
| `date` | string | no |  | Date. Exact invoice date, yyyy-mm-dd. |
| `dateStart` | string | no |  | Date From. Invoice date on or after, yyyy-mm-dd. |
| `dateEnd` | string | no |  | Date To. Invoice date on or before, yyyy-mm-dd. |
| `dueDateStart` | string | no |  | Due Date From. Due date on or after, yyyy-mm-dd. |
| `dueDateEnd` | string | no |  | Due Date To. Due date on or before, yyyy-mm-dd. |
| `lastModifiedTime` | string | no |  | Modified After. Only invoices modified after this time, e.g. "2023-11-18T02:02:51-0800". |
| `sortColumn` | string | no |  | Sort Column. One of `"customer_name"`, `"invoice_number"`, `"date"`, `"due_date"`, `"total"`, `"balance"`, `"created_time"`. |
| `page` | number | no | `1` | Page. Page number, starting at 1. When page_context.has_more_page is true, call again with the next page and the same filters. |
| `perPage` | number | no | `200` | Per Page. Records per page, 1 to 200. Defaults to 200. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoices`: Invoices
- `invoices[].ach_payment_initiated`: Ach Payment Initiated (boolean)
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
- `invoices[].billing_address.address`: Address
- `invoices[].billing_address.street2`: Street2
- `invoices[].billing_address.city`: City
- `invoices[].billing_address.state`: State
- `invoices[].billing_address.zipcode`: Zipcode
- `invoices[].billing_address.country`: Country
- `invoices[].billing_address.phone`: Phone
- `invoices[].billing_address.fax`: Fax
- `invoices[].billing_address.attention`: Attention
- `invoices[].shipping_address`: Shipping Address
- `invoices[].shipping_address.address`: Address
- `invoices[].shipping_address.street2`: Street2
- `invoices[].shipping_address.city`: City
- `invoices[].shipping_address.state`: State
- `invoices[].shipping_address.zipcode`: Zipcode
- `invoices[].shipping_address.country`: Country
- `invoices[].shipping_address.phone`: Phone
- `invoices[].shipping_address.fax`: Fax
- `invoices[].shipping_address.attention`: Attention
- `invoices[].country`: Country
- `invoices[].phone`: Phone
- `invoices[].created_by`: Created By
- `invoices[].total`: Total (currency)
- `invoices[].balance`: Balance (currency)
- `invoices[].payment_expected_date`: Payment Expected Date (date)
- `invoices[].custom_fields`: Custom Fields
- `invoices[].custom_fields[].field_id`: Field ID
- `invoices[].custom_fields[].customfield_id`: Customfield ID
- `invoices[].custom_fields[].show_in_store`: Show In Store (boolean)
- `invoices[].custom_fields[].show_in_portal`: Show In Portal (boolean)
- `invoices[].custom_fields[].is_active`: Active (boolean)
- `invoices[].custom_fields[].index`: Index (number)
- `invoices[].custom_fields[].label`: Label
- `invoices[].custom_fields[].show_on_pdf`: Show On PDF (boolean)
- `invoices[].custom_fields[].is_custom_field`: Custom Field (boolean)
- `invoices[].custom_fields[].edit_on_portal`: Edit On Portal (boolean)
- `invoices[].custom_fields[].edit_on_store`: Edit On Store (boolean)
- `invoices[].custom_fields[].api_name`: API Name
- `invoices[].custom_fields[].show_in_all_pdf`: Show In All PDF (boolean)
- `invoices[].custom_fields[].value_formatted`: Value (Formatted)
- `invoices[].custom_fields[].search_entity`: Search Entity
- `invoices[].custom_fields[].data_type`: Data Type
- `invoices[].custom_fields[].placeholder`: Placeholder
- `invoices[].custom_fields[].value`: Value
- `invoices[].custom_fields[].is_dependent_field`: Dependent Field (boolean)
- `invoices[].custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoices[].tags`: Tags
- `invoices[].salesperson_name`: Salesperson Name
- `invoices[].shipping_charge`: Shipping Charge (currency)
- `invoices[].adjustment`: Adjustment (currency)
- `invoices[].created_time`: Created Time (datetime)
- `invoices[].last_modified_time`: Last Modified Time (datetime)
- `invoices[].updated_time`: Updated Time (datetime)
- `invoices[].is_viewed_by_client`: Viewed By Client (boolean)
- `invoices[].has_attachment`: Has Attachment (boolean)
- `invoices[].client_viewed_time`: Client Viewed Time (datetime)
- `invoices[].is_emailed`: Emailed (boolean)
- `invoices[].color_code`: Color Code
- `invoices[].current_sub_status_id`: Current Sub Status ID
- `invoices[].current_sub_status`: Current Sub Status
- `invoices[].currency_id`: Currency ID
- `invoices[].schedule_time`: Schedule Time (datetime)
- `invoices[].currency_code`: Currency Code
- `invoices[].currency_symbol`: Currency Symbol
- `invoices[].is_pre_gst`: Pre GST (boolean)
- `invoices[].template_type`: Template Type
- `invoices[].no_of_copies`: No Of Copies (number)
- `invoices[].show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoices[].networking`: Networking
- `invoices[].invoice_url`: Invoice URL (url)
- `page_context`: Page Context
- `page_context.page`: Page (number)
- `page_context.per_page`: Per Page (number)
- `page_context.has_more_page`: Has More Page (boolean)
- `page_context.report_name`: Report Name
- `page_context.applied_filter`: Applied Filter
- `page_context.seller_app_sales_channels`: Seller App Sales Channels
- `page_context.sort_column`: Sort Column
- `page_context.sort_order`: Sort Order
- `page_context.search_criteria`: Search Criteria
- `page_context.search_criteria[].column_name`: Column Name
- `page_context.search_criteria[].search_text`: Search Text
- `page_context.search_criteria[].search_text_formatted`: Search Text (Formatted)
- `page_context.search_criteria[].comparator`: Comparator

### `zoho_books_mark_invoice_draft`

**Mark Invoice Draft.** Turns a voided invoice back into a draft, reversing Void Invoice. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_mark_invoice_sent`

**Mark Invoice Sent.** Marks a draft invoice as sent without emailing it. Use Email Invoice to actually email it to the customer. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_mark_invoices_sent`

**Mark Invoices Sent.** Changes the status of several draft invoices to sent without emailing them; use Mark Invoice Sent for one, or Email Invoices to actually send them. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data

### `zoho_books_preview_invoice_coupons`

**Preview Invoice Coupons.** Previews the totals of an invoice with coupons applied, without creating it; use Create Invoice to create it afterwards. Needs coupons configured in Zoho Books. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `customerId` | string | yes |  | Customer ID. Customer contact ID, from List Contacts or Create Contact. |
| `lineItems` | array | yes |  | Line Items. Line items of the invoice, e.g. [{"item_id": "982000000030049", "quantity": 2, "rate": 120, "description": "500GB hard drive"}]. |
| `currencyId` | string | no |  | Currency ID. Currency of the invoice. Defaults to the currency of the customer. |
| `date` | string | no |  | Invoice Date. Invoice date as yyyy-mm-dd, e.g. "2026-11-01". |
| `additionalFields` | JSON | no |  | Additional Fields. Other invoice fields, e.g. {"discount": "10%", "discount_type": "entity_level", "payment_terms": 15, "shipping_charge": "25.00", "custom_fields": [{"customfield_id": "46000000012845", "value": "Normal"}]}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_fields[].field_id`: Field ID
- `invoice.customer_custom_fields[].customfield_id`: Customfield ID
- `invoice.customer_custom_fields[].is_active`: Active (boolean)
- `invoice.customer_custom_fields[].visibility`: Visibility
- `invoice.customer_custom_fields[].precision`: Precision (number)
- `invoice.customer_custom_fields[].index`: Index (number)
- `invoice.customer_custom_fields[].is_unique`: Unique (boolean)
- `invoice.customer_custom_fields[].is_mandatory`: Mandatory (boolean)
- `invoice.customer_custom_fields[].label`: Label
- `invoice.customer_custom_fields[].show_on_pdf`: Show On PDF (boolean)
- `invoice.customer_custom_fields[].is_custom_field`: Custom Field (boolean)
- `invoice.customer_custom_fields[].api_name`: API Name
- `invoice.customer_custom_fields[].value_formatted`: Value (Formatted)
- `invoice.customer_custom_fields[].search_entity`: Search Entity
- `invoice.customer_custom_fields[].data_type`: Data Type
- `invoice.customer_custom_fields[].placeholder`: Placeholder
- `invoice.customer_custom_fields[].value`: Value
- `invoice.customer_custom_fields[].is_dependent_field`: Dependent Field (boolean)
- `invoice.customer_custom_fields[].is_basecurrency_amount`: Basecurrency Amount (boolean)
- `invoice.customer_custom_fields[].max_length`: Max Length (number)
- `invoice.customer_custom_fields[].help_text`: Help Text
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.payment_terms`: Payment Terms (number)
- `invoice.payment_terms_label`: Payment Terms Label
- `invoice.payment_terms_id`: Payment Terms ID
- `invoice.invoice_installments`: Invoice Installments
- `invoice.payment_reminder_enabled`: Payment Reminder Enabled (boolean)
- `invoice.zcrm_potential_id`: Zoho CRM Potential ID
- `invoice.zcrm_potential_name`: Zoho CRM Potential Name
- `invoice.reference_number`: Reference Number
- `invoice.discount_code`: Discount Code
- `invoice.lock_detail`: Lock Detail
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_name_formatted`: Tax Name (Formatted)
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].tax_status`: Tax Status
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].image_name`: Image Name
- `invoice.line_items[].image_type`: Image Type
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].is_reference_project_associated`: Reference Project Associated (boolean)
- `invoice.line_items[].reference_project_name`: Reference Project Name
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.is_item_level_tax_calc`: Item Level Tax Calc (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.tax_on_discount_preference`: Tax On Discount Preference
- `invoice.is_discount_tax_inclusive`: Discount Tax Inclusive (boolean)
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.subject_content`: Subject Content
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
- `invoice.customer_default_billing_address`: Customer Default Billing Address
- `invoice.reference_invoice`: Reference Invoice
- `invoice.reference_invoice.reference_invoice_id`: Reference Invoice ID
- `invoice.includes_package_tracking_info`: Includes Package Tracking Info (boolean)
- `invoice.approvers_list`: Approvers List
- `invoice.qr_code`: QR Code
- `invoice.qr_code.qr_source`: QR Source
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.tags`: Tags
- `invoice.registration_details`: Registration Details

### `zoho_books_print_invoice_delivery_note`

**Print Invoice Delivery Note.** Exports the delivery note of one invoice as a PDF file and returns the file. Use Get Invoice Delivery Notes for several invoices at once. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_print_invoice_packing_slip`

**Print Invoice Packing Slip.** Exports the packing slip of one invoice as a PDF file and returns the file. Use Get Invoice Packing Slips for several invoices at once. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_print_invoices`

**Print Invoices.** Builds a print-ready PDF of up to 25 invoices and returns the file. Use Export Invoices PDF for the plain export. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Up to 25 invoice IDs, from List Invoices. |

Output fields:

- `file`: File (url)
- `contentType`: ContentType

### `zoho_books_reject_invoice`

**Reject Invoice.** Rejects an invoice that is pending approval, with an optional reason; use Approve Invoice to approve it instead. Needs the invoice approval workflow enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `reason` | string | no |  | Reason. Reason for rejecting the invoice, up to 500 characters. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_send_invoice_dunning_notifications`

**Send Invoice Dunning Notifications.** Sends the configured dunning notifications for an overdue invoice to its customer. Each call sends again; use Send Invoice Payment Reminder for a single reminder email. Needs payment reminders configured in Zoho Books. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_send_invoice_payment_reminder`

**Send Invoice Payment Reminder.** Emails a payment reminder for one open or overdue invoice; recipients, subject and body default to the reminder template (see Get Invoice Payment Reminder Email Content). Each call sends another email. Use Send Invoice Payment Reminders for several invoices. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `toMailIds` | array | no |  | To. Recipient email addresses, e.g. ["willsmith@bowmanfurniture.com"]. |
| `ccMailIds` | array | no |  | CC. Email addresses to copy. |
| `subject` | string | yes |  | Subject. |
| `body` | string | no |  | Body. Email body; HTML is allowed. |
| `sendFromOrgEmailId` | string | no |  | Send From Organization Email. Yes to send from the organization email address. One of `"true"`, `"false"`. |
| `sendCustomerStatement` | string | no |  | Attach Customer Statement. Yes to attach the customer statement PDF. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data.is_first_email`: First Email (boolean)

### `zoho_books_send_invoice_payment_reminders`

**Send Invoice Payment Reminders.** Emails a payment reminder with the default content for up to 10 invoices at once; only open or overdue invoices get one. Each call sends the reminders again. Use Send Invoice Payment Reminder to customize one reminder. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Up to 10 invoice IDs, from List Invoices. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `info`: Info
- `info.email_errors_info`: Email Errors Info
- `info.email_errors_info[].code`: Response Code (number)
- `info.email_errors_info[].ids`: IDs
- `info.email_errors_info[].message`: Message
- `info.email_success_info`: Email Success Info
- `info.email_success_info.message`: Message
- `info.email_success_info.sent_count`: Sent Count (number)

### `zoho_books_submit_invoice`

**Submit Invoice.** Submits a draft invoice for approval. Needs the invoice approval workflow enabled in Zoho Books; Approve Invoice then approves it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_submit_invoices`

**Submit Invoices.** Submits several draft invoices for approval in one call; use Submit Invoice for one, then Approve Invoices. Needs the invoice approval workflow enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_unlink_invoices_from_sales_orders`

**Unlink Invoices From Sales Orders.** Removes the link between the given invoices and their sales orders, undoing Link Invoices To Sales Order. Needs sales orders enabled in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `data`: Data
- `data[].code`: Response Code (number)
- `data[].ids`: IDs
- `data[].message`: Message

### `zoho_books_update_invoice_attachment_preference`

**Update Invoice Attachment Preference.** Sets whether the file attached to an invoice (see Add Invoice Attachment) is included when the invoice is emailed. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `canSendInMail` | string | yes |  | Send With Invoice Email. Yes to include the attachment when the invoice is emailed, No to leave it out. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_invoice_billing_address`

**Update Invoice Billing Address.** Changes the billing address printed on one invoice only; the address of the customer stays as it is. Only the fields given are sent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `address` | string | no |  | Address. Street address, e.g. "4900 Hopyard Rd, Suite 310". |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `zip` | string | no |  | ZIP Code. |
| `country` | string | no |  | Country. |
| `fax` | string | no |  | Fax. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `billing_address`: Billing Address
- `billing_address.address`: Address
- `billing_address.street2`: Street2
- `billing_address.city`: City
- `billing_address.state`: State
- `billing_address.zip`: Zip
- `billing_address.country`: Country
- `billing_address.fax`: Fax
- `billing_address.phone`: Phone
- `billing_address.attention`: Attention
- `billing_address.is_one_off_address`: One Off Address (boolean)
- `billing_address.is_update_customer`: Update Customer (boolean)

### `zoho_books_update_invoice_comment`

**Update Invoice Comment.** Updates the text or client visibility of an invoice comment; only the fields given are sent. The comment_id comes from List Invoice Comments or Add Invoice Comment. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `commentId` | string | yes |  | Comment ID. Comment ID, from List Invoice Comments or Add Invoice Comment. |
| `description` | string | no |  | Comment. New text of the comment. |
| `showCommentToClients` | string | no |  | Show Comment To Clients. Whether the customer sees the comment in the customer portal. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `comment`: Comment
- `comment.comment_id`: Comment ID
- `comment.invoice_id`: Invoice ID
- `comment.comments_html_format`: Comments HTML Format (html)
- `comment.description`: Description
- `comment.commented_by_id`: Commented By ID
- `comment.commented_by`: Commented By
- `comment.date`: Date (date)
- `comment.date_description`: Date Description
- `comment.time`: Time
- `comment.comment_type`: Comment Type

### `zoho_books_update_invoice_custom_fields`

**Update Invoice Custom Fields.** Sets the values of the given custom fields on an invoice without touching its other fields. Custom field IDs come from Get Invoice Custom Fields or the custom_fields of Get Invoice. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `customFields` | array | yes |  | Custom Fields. Custom field values to set, e.g. [{"customfield_id": "46000000012845", "value": "Normal"}]. Each item: { `customfield_id`, `value` }. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_invoice_metadata`

**Update Invoice Metadata.** Sets the metadata value stored under a name against an invoice; Get Invoice Metadata reads it back. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `metadataName` | string | yes |  | Metadata Name. Name of the metadata key, e.g. "external_status". |
| `metadata` | JSON | yes |  | Metadata. Request body with the metadata to store, e.g. {"value": "synced"}. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `metadata`: Metadata
- `metadata.data`: Data
- `metadata.data.value`: Value
- `metadata.visibility`: Visibility

### `zoho_books_update_invoice_shipping_address`

**Update Invoice Shipping Address.** Changes the shipping address printed on one invoice only; the address of the customer stays as it is. Only the fields given are sent. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `address` | string | no |  | Address. Street address, e.g. "4900 Hopyard Rd, Suite 310". |
| `street2` | string | no |  | Street 2. Suite, apartment or floor. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `zip` | string | no |  | ZIP Code. |
| `country` | string | no |  | Country. |
| `fax` | string | no |  | Fax. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `shipping_address`: Shipping Address
- `shipping_address.company_name`: Company Name
- `shipping_address.address`: Address
- `shipping_address.street2`: Street2
- `shipping_address.city`: City
- `shipping_address.state`: State
- `shipping_address.zip`: Zip
- `shipping_address.country`: Country
- `shipping_address.fax`: Fax
- `shipping_address.phone`: Phone
- `shipping_address.attention`: Attention
- `shipping_address.is_one_off_address`: One Off Address (boolean)
- `shipping_address.is_update_customer`: Update Customer (boolean)

### `zoho_books_update_invoice_template`

**Update Invoice Template.** Sets the PDF template used for one invoice. The template_id comes from List Invoice Templates. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `templateId` | string | yes |  | Template ID. Invoice template ID, from List Invoice Templates. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_update_invoice`

**Update Invoice.** Updates an invoice; only the fields given are sent. Line Items, when given, replaces every line: include the line_item_id from Get Invoice for each line to keep, and leave out the lines to remove. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |
| `customerId` | string | no |  | Customer ID. Contact ID of the customer, from List Contacts or Create Contact. |
| `lineItems` | JSON | no |  | Line Items. Full list of line items, replacing the current ones, e.g. [{"line_item_id": "982000000567021", "item_id": "982000000030049", "name": "Laptop", "description": "15 inch, 16 GB RAM", "rate": 1200, "quantity": 2, "tax_id": "982000000557028", "discount": "10%"}]. Keep line_item_id (from Get Invoice) on … |
| `date` | string | no |  | Date. Invoice date, yyyy-mm-dd. |
| `dueDate` | string | no |  | Due Date. Due date, yyyy-mm-dd. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `invoiceNumber` | string | no |  | Invoice Number. Custom invoice number, e.g. "INV-00003". Needs Ignore Auto Number Generation set to Yes. |
| `ignoreAutoNumberGeneration` | string | no |  | Ignore Auto Number Generation. Yes to use the Invoice Number given instead of the next automatic number. One of `"true"`, `"false"`. |
| `referenceNumber` | string | no |  | Reference Number. External reference such as a purchase order number. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the invoice. |
| `discount` | string | no |  | Discount. Invoice-level discount, a flat amount (e.g. "50") or a percentage (e.g. "10%"). |
| `isDiscountBeforeTax` | string | no |  | Discount Before Tax. Yes to apply the discount before tax, No to apply it after tax. One of `"true"`, `"false"`. |
| `salespersonName` | string | no |  | Salesperson Name. |
| `notes` | string | no |  | Notes. Notes shown on the invoice, e.g. a thank-you message. |
| `terms` | string | no |  | Terms. Terms and conditions shown on the invoice. |
| `additionalFields` | JSON | no |  | Additional Fields. Other invoice fields to change, e.g. {"payment_terms_label": "Net 15", "template_id": "...", "location_id": "...", "exchange_rate": 1, "is_inclusive_tax": false, "shipping_charge": "25.00", "adjustment": -2, "adjustment_description": "Rounding", "allow_partial_payments": true, "contact_persons_asso… |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.is_inventory_valuation_pending`: Inventory Valuation Pending (boolean)
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.documents[].can_send_in_mail`: Can Send In Email (boolean)
- `invoice.documents[].file_name`: File Name
- `invoice.documents[].attachment_order`: Attachment Order (number)
- `invoice.documents[].source`: Source (number)
- `invoice.documents[].document_id`: Document ID
- `invoice.documents[].file_size`: File Size (filesize)
- `invoice.documents[].source_formatted`: Source (Formatted)
- `invoice.documents[].uploaded_by`: Uploaded By
- `invoice.documents[].file_type`: File Type
- `invoice.documents[].file_size_formatted`: File Size (Formatted)
- `invoice.documents[].uploaded_on`: Uploaded On
- `invoice.documents[].uploaded_by_id`: Uploaded By ID
- `invoice.documents[].alter_text`: Alter Text
- `invoice.documents[].uploaded_on_date_formatted`: Uploaded On Date (Formatted)
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact_persons_details[].is_primary_contact`: Primary Contact (boolean)
- `invoice.contact_persons_details[].photo_url`: Photo URL (image)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_upsert_invoice_by_custom_field`

**Upsert Invoice by Custom Field.** Finds the invoice whose unique custom field (one set to reject duplicate values) has the given value and updates it with the fields given. With Create If Missing set to Yes, creates the invoice when none matches, which then needs Customer ID and Line Items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `uniqueIdentifierKey` | string | yes |  | Unique Custom Field API Name. API name of an invoice custom field that rejects duplicate values, e.g. "cf_order_ref". |
| `uniqueIdentifierValue` | string | yes |  | Unique Custom Field Value. Value of that custom field identifying the invoice. |
| `createIfMissing` | string | no |  | Create If Missing. Yes to create a new invoice when no invoice has this value. Defaults to No (update only). One of `"true"`, `"false"`. |
| `customerId` | string | no |  | Customer ID. Contact ID of the customer, from List Contacts or Create Contact. |
| `lineItems` | JSON | no |  | Line Items. Array of line items, replacing the current ones on an update; needed when creating. item_id or name is needed on each, e.g. [{"item_id": "982000000030049", "name": "Laptop", "description": "15 inch, 16 GB RAM", "rate": 1200, "quantity": 2, "tax_id": "982000000557028", "discount": "10%"}]. tax_id co… |
| `date` | string | no |  | Date. Invoice date, yyyy-mm-dd. Defaults to today on create. |
| `dueDate` | string | no |  | Due Date. Due date, yyyy-mm-dd. Defaults to the date plus the payment terms. |
| `paymentTerms` | number | no |  | Payment Terms. Days allowed for payment after the invoice date, e.g. 15. |
| `invoiceNumber` | string | no |  | Invoice Number. Custom invoice number, e.g. "INV-00003". Leave empty to keep the current number or use the next automatic number. |
| `referenceNumber` | string | no |  | Reference Number. External reference such as a purchase order number. |
| `currencyId` | string | no |  | Currency ID. Currency ID of the invoice. Defaults to the currency of the customer. |
| `discount` | string | no |  | Discount. Invoice-level discount, a flat amount (e.g. "50") or a percentage (e.g. "10%"). |
| `isDiscountBeforeTax` | string | no |  | Discount Before Tax. Yes to apply the discount before tax, No to apply it after tax. One of `"true"`, `"false"`. |
| `salespersonName` | string | no |  | Salesperson Name. |
| `notes` | string | no |  | Notes. Notes shown on the invoice, e.g. a thank-you message. |
| `terms` | string | no |  | Terms. Terms and conditions shown on the invoice. |
| `additionalFields` | JSON | no |  | Additional Fields. Other invoice fields, e.g. {"payment_terms_label": "Net 15", "template_id": "...", "location_id": "...", "exchange_rate": 1, "is_inclusive_tax": false, "shipping_charge": "25.00", "adjustment": -2, "adjustment_description": "Rounding", "allow_partial_payments": true, "contact_persons_associated": [… |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `invoice`: Invoice
- `invoice.invoice_id`: Invoice ID
- `invoice.channel_invoice_id`: Channel Invoice ID
- `invoice.account_identifier`: Account Identifier
- `invoice.invoice_number`: Invoice Number
- `invoice.invoice_number_prefix`: Invoice Number Prefix
- `invoice.invoice_number_suffix`: Invoice Number Suffix
- `invoice.date`: Date (date)
- `invoice.due_date`: Due Date (date)
- `invoice.issued_date`: Issued Date (date)
- `invoice.offline_created_date_with_time`: Offline Created Date With Time (datetime)
- `invoice.customer_id`: Customer ID
- `invoice.customer_name`: Customer Name
- `invoice.customer_custom_fields`: Customer Custom Fields
- `invoice.customer_custom_field_hash`: Customer Custom Fields (an object whose keys vary)
- `invoice.email`: Email (email)
- `invoice.currency_id`: Currency ID
- `invoice.currency_formatter`: Currency Formatter
- `invoice.currency_formatter.decimal_separator`: Decimal Separator
- `invoice.currency_formatter.number_separator`: Number Separator
- `invoice.currency_formatter.secondary_grouping_size`: Secondary Grouping Size (number)
- `invoice.invoice_source`: Invoice Source
- `invoice.currency_code`: Currency Code
- `invoice.currency_symbol`: Currency Symbol
- `invoice.currency_name_formatted`: Currency Name (Formatted)
- `invoice.status`: Status
- `invoice.unprocessed_payment_amount`: Unprocessed Payment Amount (currency)
- `invoice.custom_fields`: Custom Fields
- `invoice.custom_field_hash`: Custom Fields (an object whose keys vary)
- `invoice.recurring_invoice_id`: Recurring Invoice ID
- `invoice.is_last_child_invoice`: Last Child Invoice (boolean)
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
- `invoice.is_inventory_valuation_pending`: Inventory Valuation Pending (boolean)
- `invoice.lock_details`: Lock Details
- `invoice.lock_details.can_lock`: Can Lock (boolean)
- `invoice.locked_actions`: Locked Actions
- `invoice.lock_detail`: Lock Detail
- `invoice.lock_detail.can_lock`: Can Lock (boolean)
- `invoice.lock_detail.custom_locks`: Custom Locks
- `invoice.lock_detail.system_locks`: System Locks
- `invoice.is_progress_invoice`: Progress Invoice (boolean)
- `invoice.can_show_kit_return`: Can Show Kit Return (boolean)
- `invoice.is_kit_partial_return`: Kit Partial Return (boolean)
- `invoice.show_convert_to_package`: Show Convert To Package (boolean)
- `invoice.show_convert_to_shipment`: Show Convert To Shipment (boolean)
- `invoice.line_items`: Line Items
- `invoice.line_items[].line_item_id`: Line Item ID
- `invoice.line_items[].item_id`: Item ID
- `invoice.line_items[].item_order`: Item Order (number)
- `invoice.line_items[].name`: Name
- `invoice.line_items[].internal_name`: Internal Name
- `invoice.line_items[].description`: Description
- `invoice.line_items[].discount_account_id`: Discount Account ID
- `invoice.line_items[].discount_account_name`: Discount Account Name
- `invoice.line_items[].unit`: Unit
- `invoice.line_items[].quantity`: Quantity (number)
- `invoice.line_items[].discount_amount`: Discount Amount (number)
- `invoice.line_items[].discount`: Discount (number)
- `invoice.line_items[].discounts`: Discounts
- `invoice.line_items[].bcy_rate`: Base Currency Rate (currency)
- `invoice.line_items[].rate`: Rate (currency)
- `invoice.line_items[].account_id`: Account ID
- `invoice.line_items[].account_name`: Account Name
- `invoice.line_items[].header_id`: Header ID
- `invoice.line_items[].header_name`: Header Name
- `invoice.line_items[].pricebook_id`: Pricebook ID
- `invoice.line_items[].tax_id`: Tax ID
- `invoice.line_items[].tax_name`: Tax Name
- `invoice.line_items[].tax_type`: Tax Type
- `invoice.line_items[].tax_percentage`: Tax Percentage (number)
- `invoice.line_items[].item_total`: Item Total (currency)
- `invoice.line_items[].item_custom_fields`: Item Custom Fields
- `invoice.line_items[].pricing_scheme`: Pricing Scheme
- `invoice.line_items[].tags`: Tags
- `invoice.line_items[].documents`: Documents
- `invoice.line_items[].tds_tax_id`: TDS Tax ID
- `invoice.line_items[].tds_tax_name`: TDS Tax Name
- `invoice.line_items[].tds_tax_percentage`: TDS Tax Percentage
- `invoice.line_items[].tds_tax_amount`: TDS Tax Amount (currency)
- `invoice.line_items[].line_item_taxes`: Line Item Taxes
- `invoice.line_items[].line_item_tds`: Line Item TDS
- `invoice.line_items[].bill_id`: Bill ID
- `invoice.line_items[].bill_item_id`: Bill Item ID
- `invoice.line_items[].project_id`: Project ID
- `invoice.line_items[].time_entry_ids`: Time Entry IDs
- `invoice.line_items[].expense_id`: Expense ID
- `invoice.line_items[].item_type`: Item Type
- `invoice.line_items[].expense_receipt_name`: Expense Receipt Name
- `invoice.line_items[].sales_rate`: Sales Rate (currency)
- `invoice.line_items[].purchase_rate`: Purchase Rate (currency)
- `invoice.line_items[].salesorder_item_id`: Sales Order Item ID
- `invoice.line_items[].cost_amount`: Cost Amount (currency)
- `invoice.line_items[].markup_percent`: Markup Percent (number)
- `invoice.line_items[].item_code`: Item Code
- `invoice.line_items[].mapped_items`: Mapped Items
- `invoice.line_items[].is_modifier_item`: Modifier Item (boolean)
- `invoice.line_items[].line_item_category`: Line Item Category
- `invoice.total_retention_amount`: Total Retention Amount (currency)
- `invoice.retention_items`: Retention Items
- `invoice.retention_override_preference`: Retention Override Preference
- `invoice.credits_associated`: Credits Associated
- `invoice.exchange_rate`: Exchange Rate (number)
- `invoice.is_autobill_enabled`: Autobill Enabled (boolean)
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
- `invoice.discount_account_id`: Discount Account ID
- `invoice.discount_account_name`: Discount Account Name
- `invoice.account_id`: Account ID
- `invoice.account_name`: Account Name
- `invoice.adjustment_account_id`: Adjustment Account ID
- `invoice.adjustment_account_name`: Adjustment Account Name
- `invoice.tds_override_preference`: TDS Override Preference
- `invoice.is_discount_before_tax`: Discount Before Tax (boolean)
- `invoice.adjustment`: Adjustment (currency)
- `invoice.adjustment_description`: Adjustment Description
- `invoice.shipping_charge_tax_id`: Shipping Charge Tax ID
- `invoice.shipping_charge_tax_name`: Shipping Charge Tax Name
- `invoice.shipping_charge_tax_type`: Shipping Charge Tax Type
- `invoice.shipping_charge_tax_percentage`: Shipping Charge Tax Percentage
- `invoice.shipping_charge_tax_exemption_id`: Shipping Charge Tax Exemption ID
- `invoice.shipping_charge_tax_exemption_code`: Shipping Charge Tax Exemption Code
- `invoice.shipping_charge_tax`: Shipping Charge Tax
- `invoice.bcy_shipping_charge_tax`: Base Currency Shipping Charge Tax
- `invoice.shipping_charge_exclusive_of_tax`: Shipping Charge Exclusive Of Tax (number)
- `invoice.shipping_charge_inclusive_of_tax`: Shipping Charge Inclusive Of Tax (number)
- `invoice.shipping_charge_tax_formatted`: Shipping Charge Tax (Formatted)
- `invoice.shipping_charge_exclusive_of_tax_formatted`: Shipping Charge Exclusive Of Tax (Formatted)
- `invoice.shipping_charge_inclusive_of_tax_formatted`: Shipping Charge Inclusive Of Tax (Formatted)
- `invoice.shipping_charge_account_id`: Shipping Charge Account ID
- `invoice.shipping_charge_account_name`: Shipping Charge Account Name
- `invoice.shipping_charge`: Shipping Charge (currency)
- `invoice.bcy_shipping_charge`: Base Currency Shipping Charge (currency)
- `invoice.bcy_adjustment`: Base Currency Adjustment (currency)
- `invoice.bcy_sub_total`: Base Currency Sub Total (currency)
- `invoice.bcy_discount_total`: Base Currency Discount Total (number)
- `invoice.bcy_tax_total`: Base Currency Tax Total (currency)
- `invoice.bcy_total`: Base Currency Total (currency)
- `invoice.total`: Total (currency)
- `invoice.balance`: Balance (currency)
- `invoice.write_off_amount`: Write Off Amount (currency)
- `invoice.roundoff_value`: Roundoff Value (number)
- `invoice.transaction_rounding_type`: Transaction Rounding Type
- `invoice.rounding_mode`: Rounding Mode
- `invoice.bcy_rounding_mode`: Base Currency Rounding Mode
- `invoice.is_inclusive_tax`: Inclusive Tax (boolean)
- `invoice.sub_total_inclusive_of_tax`: Sub Total Inclusive Of Tax (number)
- `invoice.contact_category`: Contact Category
- `invoice.tax_rounding`: Tax Rounding
- `invoice.taxes`: Taxes
- `invoice.shipping_charge_taxes`: Shipping Charge Taxes
- `invoice.exceptions`: Exceptions
- `invoice.tds_calculation_type`: TDS Calculation Type
- `invoice.can_send_invoice_sms`: Can Send Invoice Sms (boolean)
- `invoice.payment_expected_date`: Payment Expected Date (date)
- `invoice.payment_discount`: Payment Discount (number)
- `invoice.stop_reminder_until_payment_expected_date`: Stop Reminder Until Payment Expected Date (boolean)
- `invoice.last_payment_date`: Last Payment Date (date)
- `invoice.ach_supported`: Ach Supported (boolean)
- `invoice.ach_payment_initiated`: Ach Payment Initiated (boolean)
- `invoice.payment_options`: Payment Options
- `invoice.payment_options.payment_gateways`: Payment Gateways
- `invoice.reader_offline_payment_initiated`: Reader Offline Payment Initiated (boolean)
- `invoice.contact_persons`: Contact Persons
- `invoice.contact_persons_associated`: Contact Persons Associated
- `invoice.attachment_name`: Attachment Name
- `invoice.documents`: Documents
- `invoice.computation_type`: Computation Type
- `invoice.tds_summary`: TDS Summary
- `invoice.debit_notes`: Debit Notes
- `invoice.in_process_payments`: In Process Payments
- `invoice.deliverychallans`: Deliverychallans
- `invoice.ewaybills`: Ewaybills
- `invoice.dispatch_from_address`: Dispatch From Address
- `invoice.is_eway_bill_required`: Eway Bill Required (boolean)
- `invoice.can_generate_ewaybill_using_irn`: Can Generate E-Way Bill Using IRN (boolean)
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
- `invoice.contact_persons_details[].is_primary_contact`: Primary Contact (boolean)
- `invoice.contact_persons_details[].photo_url`: Photo URL (image)
- `invoice.contact_persons_details[].communication_preference`: Communication Preference
- `invoice.contact_persons_details[].communication_preference.is_email_enabled`: Email Enabled (boolean)
- `invoice.contact`: Contact
- `invoice.contact.customer_balance`: Customer Balance (currency)
- `invoice.contact.credit_limit`: Credit Limit (currency)
- `invoice.contact.unused_customer_credits`: Unused Customer Credits (currency)
- `invoice.contact.is_credit_limit_migration_completed`: Credit Limit Migration Completed (boolean)
- `invoice.salesperson_id`: Salesperson ID
- `invoice.salesperson_name`: Salesperson Name
- `invoice.is_emailed`: Emailed (boolean)
- `invoice.reminders_sent`: Reminders Sent (number)
- `invoice.last_reminder_sent_date`: Last Reminder Sent Date (date)
- `invoice.next_reminder_date_formatted`: Next Reminder Date (Formatted)
- `invoice.is_viewed_by_client`: Viewed By Client (boolean)
- `invoice.client_viewed_time`: Client Viewed Time (datetime)
- `invoice.submitter_id`: Submitter ID
- `invoice.approver_id`: Approver ID
- `invoice.submitted_date`: Submitted Date (date)
- `invoice.submitted_by`: Submitted By
- `invoice.submitted_by_name`: Submitted By Name
- `invoice.submitted_by_email`: Submitted By Email (email)
- `invoice.submitted_by_photo_url`: Submitted By Photo URL (image)
- `invoice.template_id`: Template ID
- `invoice.template_name`: Template Name
- `invoice.template_type`: Template Type
- `invoice.notes`: Notes
- `invoice.terms`: Terms
- `invoice.billing_address`: Billing Address
- `invoice.billing_address.street`: Street
- `invoice.billing_address.address`: Address
- `invoice.billing_address.street2`: Street2
- `invoice.billing_address.city`: City
- `invoice.billing_address.state`: State
- `invoice.billing_address.zip`: Zip
- `invoice.billing_address.country`: Country
- `invoice.billing_address.country_code`: Country Code
- `invoice.billing_address.fax`: Fax
- `invoice.billing_address.phone`: Phone
- `invoice.billing_address.attention`: Attention
- `invoice.shipping_address`: Shipping Address
- `invoice.shipping_address.street`: Street
- `invoice.shipping_address.address`: Address
- `invoice.shipping_address.street2`: Street2
- `invoice.shipping_address.city`: City
- `invoice.shipping_address.state`: State
- `invoice.shipping_address.zip`: Zip
- `invoice.shipping_address.country`: Country
- `invoice.shipping_address.country_code`: Country Code
- `invoice.shipping_address.fax`: Fax
- `invoice.shipping_address.phone`: Phone
- `invoice.shipping_address.attention`: Attention
- `invoice.invoice_url`: Invoice URL (url)
- `invoice.subject_content`: Subject Content
- `invoice.can_send_in_mail`: Can Send In Email (boolean)
- `invoice.created_time`: Created Time (datetime)
- `invoice.last_modified_time`: Last Modified Time (datetime)
- `invoice.created_date`: Created Date (date)
- `invoice.created_by_id`: Created By ID
- `invoice.created_by_name`: Created By Name
- `invoice.last_modified_by_id`: Last Modified By ID
- `invoice.page_width`: Page Width
- `invoice.page_height`: Page Height
- `invoice.orientation`: Orientation
- `invoice.is_backorder`: Backorder (boolean)
- `invoice.sales_channel`: Sales Channel
- `invoice.is_pre_gst`: Pre GST (boolean)
- `invoice.type`: Type
- `invoice.color_code`: Color Code
- `invoice.current_sub_status_id`: Current Sub Status ID
- `invoice.current_sub_status`: Current Sub Status
- `invoice.sub_statuses`: Sub Statuses
- `invoice.reason_for_debit_note`: Reason For Debit Note
- `invoice.estimate_id`: Estimate ID
- `invoice.is_client_review_settings_enabled`: Client Review Settings Enabled (boolean)
- `invoice.unused_retainer_payments`: Unused Retainer Payments (number)
- `invoice.credits_applied`: Credits Applied (currency)
- `invoice.tax_amount_withheld`: Tax Amount Withheld (number)
- `invoice.schedule_time`: Schedule Time (datetime)
- `invoice.no_of_copies`: No Of Copies (number)
- `invoice.show_no_of_copies`: Show No Of Copies (boolean)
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
- `invoice.qr_code.is_qr_enabled`: QR Enabled (boolean)
- `invoice.qr_code.qr_value`: QR Value
- `invoice.qr_code.qr_description`: QR Description
- `invoice.networking`: Networking
- `invoice.networking.error_details`: Error Details
- `invoice.networking.rejected_reason`: Rejected Reason
- `invoice.networking.is_push_entity`: Push Entity (boolean)
- `invoice.networking.can_push`: Can Push (boolean)
- `invoice.networking.has_events`: Has Events (boolean)
- `invoice.networking.events`: Events
- `invoice.networking.latest_event`: Latest Event
- `invoice.tags`: Tags
- `invoice.exchange_invoices`: Exchange Invoices
- `invoice.registration_details`: Registration Details

### `zoho_books_void_invoice`

**Void Invoice.** Voids an invoice; its payments and applied credits are unlinked and become customer credits. Mark Invoice Draft reopens a voided invoice. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_void_invoices`

**Void Invoices.** Voids several invoices in one call; voided invoices stay on record but leave receivables. Use Void Invoice for one, and Mark Invoice Draft to reopen a voided invoice. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |
| `canCreateNetworkEntity` | string | no |  | Create Network Entity. Whether to create the corresponding network entity for the voided invoices. One of `"true"`, `"false"`. |
| `unmapSalesorder` | string | no |  | Unlink Sales Orders. Whether to unlink the sales orders associated with the voided invoices. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_write_off_invoice`

**Write Off Invoice.** Writes off the unpaid balance of an invoice, closing it without payment. Cancel Invoice Write Off reverses it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceId` | string | yes |  | Invoice ID. Invoice ID, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_write_off_invoices`

**Write Off Invoices.** Writes off the unpaid balance of several invoices in one call; use Write Off Invoice for one, and Cancel Invoice Write Off to undo one. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `invoiceIds` | array | yes |  | Invoice IDs. Invoice IDs, from List Invoices or Create Invoice. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_create_organization_address`

**Create Organization Address.** Adds an address to the organization and returns it with its address_id. Each call adds another address. Needs the admin role in Zoho Books. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `attention` | string | no |  | Attention. Name of the person the address is directed to. |
| `address1` | string | no |  | Address Line 1. |
| `address2` | string | no |  | Address Line 2. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `stateCode` | string | no |  | State Code. e.g. "NY". |
| `country` | string | no |  | Country. |
| `zip` | string | no |  | ZIP Code. |
| `phone` | string | no |  | Phone. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organization_address`: Organization Address
- `organization_address.organization_address_id`: Organization Address ID
- `organization_address.attention`: Attention
- `organization_address.address`: Address
- `organization_address.address1`: Address1
- `organization_address.address2`: Address2
- `organization_address.city`: City
- `organization_address.state`: State
- `organization_address.country`: Country
- `organization_address.zip`: Zip
- `organization_address.phone`: Phone

### `zoho_books_delete_organization_address`

**Delete Organization Address.** Permanently deletes an organization address. It cannot be undone. Needs the admin role in Zoho Books. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `addressId` | string | yes |  | Address ID. Address ID, from Get Organization Address or Create Organization Address. |

Output fields:

- `code`: Response Code (number)
- `message`: Message

### `zoho_books_get_organization_address`

**Get Organization Address.** Gets the organization addresses with their address_id, which Update Organization Address and Delete Organization Address take. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `addresses`: Addresses
- `addresses[].zip`: Zip
- `addresses[].country`: Country
- `addresses[].address`: Address
- `addresses[].is_verifiable`: Verifiable (boolean)
- `addresses[].is_primary`: Primary (boolean)
- `addresses[].address2`: Address2
- `addresses[].city`: City
- `addresses[].address1`: Address1
- `addresses[].city_code`: City Code
- `addresses[].is_org_primary_address`: Organization Primary Address (boolean)
- `addresses[].is_verified`: Verified (boolean)
- `addresses[].location_id`: Location ID
- `addresses[].organization_address_id`: Organization Address ID
- `addresses[].phone`: Phone
- `addresses[].is_location`: Location (boolean)
- `addresses[].is_valid`: Valid (boolean)
- `addresses[].attention`: Attention
- `addresses[].state`: State
- `addresses[].email`: Email (email)

### `zoho_books_get_organization`

**Get Organization.** Gets one organization by ID: name, base currency, fiscal year, time zone, address and tax settings. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Organization ID, from List Organizations. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organization`: Organization
- `organization.organization_id`: Organization ID
- `organization.name`: Name
- `organization.first_name`: First Name
- `organization.last_name`: Last Name
- `organization.logo_url`: Logo URL (image)
- `organization.store_logo_url`: Store Logo URL (image)
- `organization.is_default_org`: Default Organization (boolean)
- `organization.user_role`: User Role
- `organization.role_id`: Role ID
- `organization.account_created_date`: Account Created Date (date)
- `organization.time_zone`: Time Zone
- `organization.language_code`: Language Code
- `organization.customer_languages`: Customer Languages
- `organization.date_format`: Date Format
- `organization.field_separator`: Field Separator
- `organization.fiscal_year_start_month`: Fiscal Year Start Month (number)
- `organization.primary_domain_name`: Primary Domain Name
- `organization.is_public_domain`: Public Domain (boolean)
- `organization.can_show_authentication_warning`: Can Show Authentication Warning (boolean)
- `organization.fiscal_year_start_date`: Fiscal Year Start Date (number)
- `organization.contact_name`: Contact Name
- `organization.industry_type`: Industry Type
- `organization.industry_size`: Industry Size
- `organization.previous_invoicing_option`: Previous Invoicing Option
- `organization.previous_product_option`: Previous Product Option
- `organization.business_management_type`: Business Management Type
- `organization.company_id_label`: Company ID Label
- `organization.custom_field_type`: Custom Field Type (number)
- `organization.is_trial_period_extended`: Trial Period Extended (boolean)
- `organization.is_sez`: Sez (boolean)
- `organization.is_designated_zone`: Designated Zone (boolean)
- `organization.is_free_zone`: Free Zone (boolean)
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
- `organization.tax_settings.is_tax_registered`: Tax Registered (boolean)
- `organization.tax_settings.tax_reg_no`: Tax Reg No
- `organization.is_registered_for_gst`: Registered For GST (boolean)
- `organization.is_composition_scheme_enabled`: Composition Scheme Enabled (boolean)
- `organization.org_address`: Organization Address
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
- `organization.tax_basis`: Tax Basis
- `organization.custom_fields`: Custom Fields
- `organization.custom_fields[].index`: Index (number)
- `organization.custom_fields[].label`: Label
- `organization.custom_fields[].value`: Value
- `organization.custom_field_hash`: Custom Fields (an object whose keys vary)
- `organization.is_org_active`: Organization Active (boolean)
- `organization.is_new_customer_custom_fields`: New Customer Custom Fields (boolean)
- `organization.is_late_fee_disabled`: Late Fee Disabled (boolean)
- `organization.is_portal_enabled`: Portal Enabled (boolean)
- `organization.org_joined_app_list`: Organization Joined App List
- `organization.company_identification_labels_list`: Company Identification Labels List
- `organization.portal_name`: Portal Name
- `organization.is_estimate_enabled`: Estimate Enabled (boolean)
- `organization.is_project_enabled`: Project Enabled (boolean)
- `organization.is_purchaseorder_enabled`: Purchase Order Enabled (boolean)
- `organization.is_salesorder_enabled`: Sales Order Enabled (boolean)
- `organization.is_retainerinvoice_enabled`: Retainerinvoice Enabled (boolean)
- `organization.mode`: Mode
- `organization.payments_url`: Payments URL (url)

### `zoho_books_list_organizations`

**List Organizations.** Lists every organization the connected user belongs to, with organization_id and is_default_org. Use it to find the Organization ID other actions take; they use the default organization when it is left empty. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organizations`: Organizations
- `organizations[].isOrgNotSupported`: IsOrgNotSupported (boolean)
- `organizations[].organization_id`: Organization ID
- `organizations[].name`: Name
- `organizations[].org_alias_name`: Organization Alias Name
- `organizations[].contact_name`: Contact Name
- `organizations[].email`: Email (email)
- `organizations[].source`: Source (number)
- `organizations[].country`: Country
- `organizations[].country_code`: Country Code
- `organizations[].org_settings`: Organization Settings (boolean)
- `organizations[].is_ziedition`: Ziedition (boolean)
- `organizations[].custom_field_type`: Custom Field Type (number)
- `organizations[].custom_fields`: Custom Fields
- `organizations[].custom_fields[].index`: Index (number)
- `organizations[].custom_fields[].label`: Label
- `organizations[].custom_fields[].value`: Value
- `organizations[].is_sku_enabled`: SKU Enabled (boolean)
- `organizations[].phone`: Phone
- `organizations[].org_type`: Organization Type
- `organizations[].state_code`: State Code
- `organizations[].state`: State
- `organizations[].zoho_one_org`: Zoho One Organization
- `organizations[].zi_zb_edition`: Zi Zb Edition (number)
- `organizations[].org_created_app_source`: Organization Created App Source (number)
- `organizations[].zi_zb_client`: Zi Zb Client (number)
- `organizations[].is_solo_org`: Solo Organization (boolean)
- `organizations[].partners_domain`: Partners Domain
- `organizations[].version`: Version
- `organizations[].version_formatted`: Version (Formatted)
- `organizations[].is_search360_enabled`: Search360 Enabled (boolean)
- `organizations[].is_sales_inclusive_tax_enabled`: Sales Inclusive Tax Enabled (boolean)
- `organizations[].sales_tax_type`: Sales Tax Type
- `organizations[].tax_group_enabled`: Tax Group Enabled (boolean)
- `organizations[].language_code`: Language Code
- `organizations[].fiscal_year_start_month`: Fiscal Year Start Month (number)
- `organizations[].time_zone`: Time Zone
- `organizations[].field_separator`: Field Separator
- `organizations[].time_zone_formatted`: Time Zone (Formatted)
- `organizations[].can_change_timezone`: Can Change Timezone (boolean)
- `organizations[].digital_signature_mode`: Digital Signature Mode
- `organizations[].is_dsign_required`: Dsign Required (boolean)
- `organizations[].can_sign_invoice`: Can Sign Invoice (boolean)
- `organizations[].is_user_dsign_mandatory`: User Dsign Mandatory (boolean)
- `organizations[].currency_id`: Currency ID
- `organizations[].currency_code`: Currency Code
- `organizations[].currency_symbol`: Currency Symbol
- `organizations[].currency_format`: Currency Format
- `organizations[].price_precision`: Price Precision (number)
- `organizations[].org_joined_app_list`: Organization Joined App List
- `organizations[].is_designated_zone`: Designated Zone (boolean)
- `organizations[].is_free_zone`: Free Zone (boolean)
- `organizations[].is_registered_for_composite_scheme`: Registered For Composite Scheme (boolean)
- `organizations[].is_sales_reverse_charge_enabled`: Sales Reverse Charge Enabled (boolean)
- `organizations[].is_export_with_payment_enabled`: Export With Payment Enabled (boolean)
- `organizations[].is_registered_for_tax`: Registered For Tax (boolean)
- `organizations[].is_tax_registered`: Tax Registered (boolean)
- `organizations[].is_international_trade_enabled`: International Trade Enabled (boolean)
- `organizations[].is_gst_india_version`: GST India Version (boolean)
- `organizations[].is_registered_for_gst`: Registered For GST (boolean)
- `organizations[].is_multientity_org`: Multientity Organization (boolean)
- `organizations[].is_multientity_enabled`: Multientity Enabled (boolean)
- `organizations[].isOrgActive`: IsOrgActive (boolean)
- `organizations[].plan_type`: Plan Type (number)
- `organizations[].plan_name`: Plan Name
- `organizations[].plan_period`: Plan Period
- `organizations[].account_created_date`: Account Created Date (date)
- `organizations[].account_created_date_formatted`: Account Created Date (Formatted)
- `organizations[].is_org_active`: Organization Active (boolean)
- `organizations[].is_quick_setup_completed`: Quick Setup Completed (boolean)
- `organizations[].is_trial_period_extended`: Trial Period Extended (boolean)
- `organizations[].is_trial_expired`: Trial Expired (boolean)
- `organizations[].is_invoice_pmt_tds_allowed`: Invoice Pmt TDS Allowed (boolean)
- `organizations[].is_hsn_or_sac_enabled`: HSN Or Sac Enabled (boolean)
- `organizations[].is_location_enabled`: Location Enabled (boolean)
- `organizations[].mode`: Mode
- `organizations[].other_active_services`: Other Active Services
- `organizations[].is_last_active_service`: Last Active Service (boolean)
- `organizations[].support_email`: Support Email (email)
- `organizations[].is_po_enabled`: Po Enabled (boolean)
- `organizations[].is_salesorder_enabled`: Sales Order Enabled (boolean)
- `organizations[].is_inventory_enabled`: Inventory Enabled (boolean)
- `organizations[].is_trial_extended`: Trial Extended (boolean)
- `organizations[].zi_migration_status`: Zi Migration Status (number)
- `organizations[].is_new_customer_custom_fields`: New Customer Custom Fields (boolean)
- `organizations[].is_portal_enabled`: Portal Enabled (boolean)
- `organizations[].portal_name`: Portal Name
- `organizations[].is_retainerinvoice_enabled`: Retainerinvoice Enabled (boolean)
- `organizations[].is_bill_of_supply_enabled`: Bill Of Supply Enabled (boolean)
- `organizations[].can_show_document_tab`: Can Show Document Tab (boolean)
- `organizations[].is_scan_preference_enabled`: Scan Preference Enabled (boolean)
- `organizations[].is_user_accountant`: User Accountant (boolean)
- `organizations[].is_user_last_admin`: User Last Admin (boolean)
- `organizations[].is_user_super_admin`: User Super Admin (boolean)
- `organizations[].user_status`: User Status (number)
- `organizations[].user_status_formatted`: User Status (Formatted)
- `organizations[].org_action`: Organization Action
- `organizations[].AppList`: AppList
- `organizations[].is_zpayroll_grid`: Zpayroll Grid (boolean)
- `organizations[].is_default_org`: Default Organization (boolean)
- `organizations[].is_subscription_paused`: Subscription Paused (boolean)

### `zoho_books_list_user_organizations`

**List User Organizations.** Lists the organizations of a user, filtered to admin-only, active-only or same-currency organizations. Use List Organizations when no filter is needed. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `email` | string | no |  | Email. Email address of the user whose organizations are listed. Leave empty for the connected user. |
| `showAdminOrgsOnly` | string | no |  | Admin Organizations Only. Only organizations where the user is an admin. One of `"true"`, `"false"`. |
| `showActiveOrgsOnly` | string | no |  | Active Organizations Only. Only active organizations. One of `"true"`, `"false"`. |
| `showSameCurrencyOrgsOnly` | string | no |  | Same Currency Only. Only organizations that use the same currency. One of `"true"`, `"false"`. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organizations`: Organizations
- `organizations[].available_in`: Available In
- `organizations[].available_in_formatted`: Available In (Formatted)
- `organizations[].edition`: Edition
- `organizations[].is_super_admin`: Super Admin (boolean)
- `organizations[].admin_services`: Admin Services
- `organizations[].is_active`: Active (boolean)
- `organizations[].base_currency`: Base Currency
- `organizations[].organization_id`: Organization ID
- `organizations[].organization_name`: Organization Name

### `zoho_books_update_organization_address`

**Update Organization Address.** Updates an organization address; only the fields given are sent. Needs the admin role in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | no |  | Organization ID. Zoho Books organization ID, from List Organizations. Leave empty to use the default organization of the connection. |
| `addressId` | string | yes |  | Address ID. Address ID, from Get Organization Address or Create Organization Address. |
| `attention` | string | no |  | Attention. Name of the person the address is directed to. |
| `address1` | string | no |  | Address Line 1. |
| `address2` | string | no |  | Address Line 2. |
| `city` | string | no |  | City. |
| `state` | string | no |  | State. |
| `stateCode` | string | no |  | State Code. e.g. "NY". |
| `country` | string | no |  | Country. |
| `zip` | string | no |  | ZIP Code. |
| `phone` | string | no |  | Phone. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organization_address`: Organization Address
- `organization_address.organization_address_id`: Organization Address ID
- `organization_address.attention`: Attention
- `organization_address.address`: Address
- `organization_address.address1`: Address1
- `organization_address.address2`: Address2
- `organization_address.city`: City
- `organization_address.state`: State
- `organization_address.country`: Country
- `organization_address.zip`: Zip
- `organization_address.phone`: Phone

### `zoho_books_update_organization`

**Update Organization.** Updates an organization; only the fields given are sent. Needs the admin role in Zoho Books. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `organizationId` | string | yes |  | Organization ID. Organization ID, from List Organizations. |
| `name` | string | no |  | Name. Organization name. |
| `contactName` | string | no |  | Contact Name. Name of the organization contact person. |
| `email` | string | no |  | Email. Email of the organization contact person. |
| `phone` | string | no |  | Phone. |
| `website` | string | no |  | Website. |
| `timeZone` | string | no |  | Time Zone. Time zone, e.g. "PST". |
| `dateFormat` | string | no |  | Date Format. Date format, e.g. "dd MMM yyyy". |
| `languageCode` | string | no |  | Language Code. Language code, e.g. "en". |
| `fiscalYearStartMonth` | string | no |  | Fiscal Year Start Month. One of `"january"`, `"february"`, `"march"`, `"april"`, `"may"`, `"june"`, `"july"`, `"august"`, `"september"`, `"october"`, `"november"`, `"december"`. |
| `additionalFields` | JSON | no |  | Additional Fields. Other organization fields, e.g. {"address": {"street_address1": "...", "city": "..."}, "currency_id": "...", "taxid_label": "...", "taxid_value": "...", "custom_fields": [{"index": 1, "value": "..."}]}. The props above win over the same keys here. |

Output fields:

- `code`: Response Code (number)
- `message`: Message
- `organization`: Organization
- `organization.organization_id`: Organization ID
- `organization.name`: Name
- `organization.logo_url`: Logo URL (image)
- `organization.store_logo_url`: Store Logo URL (image)
- `organization.is_default_org`: Default Organization (boolean)
- `organization.user_role`: User Role
- `organization.role_id`: Role ID
- `organization.account_created_date`: Account Created Date (date)
- `organization.time_zone`: Time Zone
- `organization.language_code`: Language Code
- `organization.customer_languages`: Customer Languages
- `organization.date_format`: Date Format
- `organization.field_separator`: Field Separator
- `organization.fiscal_year_start_month`: Fiscal Year Start Month (number)
- `organization.primary_domain_name`: Primary Domain Name
- `organization.is_public_domain`: Public Domain (boolean)
- `organization.can_show_authentication_warning`: Can Show Authentication Warning (boolean)
- `organization.fiscal_year_start_date`: Fiscal Year Start Date (number)
- `organization.contact_name`: Contact Name
- `organization.industry_type`: Industry Type
- `organization.industry_size`: Industry Size
- `organization.previous_invoicing_option`: Previous Invoicing Option
- `organization.previous_product_option`: Previous Product Option
- `organization.business_management_type`: Business Management Type
- `organization.company_id_label`: Company ID Label
- `organization.custom_field_type`: Custom Field Type (number)
- `organization.is_trial_period_extended`: Trial Period Extended (boolean)
- `organization.is_sez`: Sez (boolean)
- `organization.is_designated_zone`: Designated Zone (boolean)
- `organization.is_free_zone`: Free Zone (boolean)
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
- `organization.tax_settings.is_tax_registered`: Tax Registered (boolean)
- `organization.tax_settings.tax_reg_no`: Tax Reg No
- `organization.is_registered_for_gst`: Registered For GST (boolean)
- `organization.is_composition_scheme_enabled`: Composition Scheme Enabled (boolean)
- `organization.org_address`: Organization Address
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
- `organization.tax_basis`: Tax Basis
- `organization.custom_fields`: Custom Fields
- `organization.custom_fields[].index`: Index (number)
- `organization.custom_fields[].label`: Label
- `organization.custom_fields[].value`: Value
- `organization.custom_field_hash`: Custom Fields (an object whose keys vary)
- `organization.is_org_active`: Organization Active (boolean)
- `organization.is_new_customer_custom_fields`: New Customer Custom Fields (boolean)
- `organization.is_late_fee_disabled`: Late Fee Disabled (boolean)
- `organization.is_portal_enabled`: Portal Enabled (boolean)
- `organization.portal_name`: Portal Name
- `organization.is_estimate_enabled`: Estimate Enabled (boolean)
- `organization.is_project_enabled`: Project Enabled (boolean)
- `organization.is_purchaseorder_enabled`: Purchase Order Enabled (boolean)
- `organization.is_salesorder_enabled`: Sales Order Enabled (boolean)
- `organization.is_retainerinvoice_enabled`: Retainerinvoice Enabled (boolean)
- `organization.mode`: Mode
- `organization.payments_url`: Payments URL (url)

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
