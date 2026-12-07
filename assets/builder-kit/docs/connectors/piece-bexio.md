# Bexio

Swiss business software for accounting, invoicing, and project management

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-bexio'
```

Categories: BUSINESS_INTELLIGENCE. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

## Actions

### `create_manual_entry`

**Create Manual Entry.** Books a manual accounting entry in Bexio in one of three modes: a single debit/credit line, a compound entry distributing a total across several accounts, or a group of multiple complete bookings sharing one reference. Use to post journal entries directly to the ledger; requires a booking date and the entry lines for the chosen mode (account ids resolvable via Find Account). Not idempotent: each call posts new ledger bookings. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes | `"manual_single_entry"` | Entry Type. Choose the type of manual entry. One of `"manual_single_entry"`, `"manual_compound_entry"`, `"manual_group_entry"`. |
| `date` | string | yes |  | Booking Date. Date of the booking (YYYY-MM-DD) |
| `reference_nr` | string | no |  | Reference Number. Reference number for the booking. |
| `entryFields` | object | yes |  | Entry Details. Configure the entry details based on selected type. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `type`: Type
- `date`: Date (date)
- `reference_nr`: Reference Number
- `created_by_user_id`: Created By User ID
- `edited_by_user_id`: Edited By User ID
- `entries`: Entries
- `entries[].id`: ID
- `entries[].date`: Date (date)
- `entries[].debit_account_id`: Debit Account ID
- `entries[].credit_account_id`: Credit Account ID
- `entries[].tax_id`: Tax ID
- `entries[].tax_account_id`: Tax Account ID
- `entries[].description`: Description
- `entries[].amount`: Amount (number)
- `entries[].currency_id`: Currency ID
- `entries[].base_currency_id`: Base Currency ID
- `entries[].currency_factor`: Currency Factor (number)
- `entries[].base_currency_amount`: Base Currency Amount (number)
- `entries[].created_by_user_id`: Created By User ID
- `entries[].edited_by_user_id`: Edited By User ID
- `is_locked`: Is Locked (boolean)
- `locked_info`: Locked Info
- `booking_type`: Booking Type

### `create_company`

**Create Company.** Creates a new organization (company-type) contact in Bexio with name, address, communication, and grouping fields. Use to add a company; pick Create Person for an individual or Update Company to modify an existing one. Requires a company name plus an assigned user and owner. Not idempotent: each call creates a separate contact, so search first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name_1` | string | yes |  | Company Name. The name of the company. |
| `name_2` | string | no |  | Company Addition. Additional company name (e.g., "Ltd.", "Inc.") |
| `nr` | string | no |  | Contact Number. Contact number (leave empty to auto-assign) |
| `salutation_id` | string | no |  | Salutation. Salutation for the company. A value the product loads from the provider, such as an id; write the value itself. |
| `title_id` | string | no |  | Title. Title for the company. A value the product loads from the provider, such as an id; write the value itself. |
| `street_name` | string | no |  | Street Name. Street name. |
| `house_number` | string | no |  | House Number. House number. |
| `address_addition` | string | no |  | Address Addition. Additional address information (e.g., "Building C") |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country. Country. A value the product loads from the provider, such as an id; write the value itself. |
| `mail` | string | no |  | Email. Primary email address. |
| `mail_second` | string | no |  | Secondary Email. Secondary email address. |
| `phone_fixed` | string | no |  | Phone. Fixed phone number. |
| `phone_fixed_second` | string | no |  | Secondary Phone. Secondary fixed phone number. |
| `phone_mobile` | string | no |  | Mobile Phone. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | Website. Company website URL. |
| `skype_name` | string | no |  | Skype Name. Skype username. |
| `remarks` | string | no |  | Remarks. Additional notes about the company. |
| `language_id` | string | no |  | Language. Preferred language. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_group_ids` | array | no |  | Contact Groups. Select contact groups. Values the product loads from the provider, such as ids; write an array of them. |
| `contact_branch_ids` | array | no |  | Contact Sectors. Select contact sectors. Values the product loads from the provider, such as ids; write an array of them. |
| `user_id` | string | yes |  | User. User assigned to this contact. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | yes |  | Owner. Owner of this contact. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `create_person`

**Create Person.** Creates a new individual (person-type) contact in Bexio with name, address, communication, and grouping fields. Use to add an individual; pick Create Company for an organization or Update Person to modify an existing one. Requires a last name plus an assigned user and owner. Not idempotent: each call creates a separate contact, so search first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name_1` | string | yes |  | Last Name. The last name of the person. |
| `name_2` | string | no |  | First Name. The first name of the person. |
| `nr` | string | no |  | Contact Number. Contact number (leave empty to auto-assign) |
| `salutation_id` | string | no |  | Salutation. Salutation for the person. A value the product loads from the provider, such as an id; write the value itself. |
| `salutation_form` | number | no |  | Salutation Form. Salutation form (optional) |
| `title_id` | string | no |  | Title. Title for the person (e.g., Dr., Prof.) A value the product loads from the provider, such as an id; write the value itself. |
| `birthday` | string | no |  | Birthday. Birthday date (YYYY-MM-DD) |
| `street_name` | string | no |  | Street Name. Street name. |
| `house_number` | string | no |  | House Number. House number. |
| `address_addition` | string | no |  | Address Addition. Additional address information (e.g., "Building C") |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country. Country. A value the product loads from the provider, such as an id; write the value itself. |
| `mail` | string | no |  | Email. Primary email address. |
| `mail_second` | string | no |  | Secondary Email. Secondary email address. |
| `phone_fixed` | string | no |  | Phone. Fixed phone number. |
| `phone_fixed_second` | string | no |  | Secondary Phone. Secondary fixed phone number. |
| `phone_mobile` | string | no |  | Mobile Phone. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | Website. Personal website URL. |
| `skype_name` | string | no |  | Skype Name. Skype username. |
| `remarks` | string | no |  | Remarks. Additional notes about the person. |
| `language_id` | string | no |  | Language. Preferred language. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_group_ids` | array | no |  | Contact Groups. Select contact groups. Values the product loads from the provider, such as ids; write an array of them. |
| `contact_branch_ids` | array | no |  | Contact Sectors. Select contact sectors. Values the product loads from the provider, such as ids; write an array of them. |
| `user_id` | string | yes |  | User. User assigned to this contact. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | yes |  | Owner. Owner of this contact. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `update_person`

**Update Person.** Updates fields on an existing person-type contact in Bexio identified by its contact id; only supplied fields change. Use to modify a known individual; pick Create Person to add a new one or Update Company for an organization. Resolve the contact id with Find Company or a contact lookup first. Idempotent: re-sending the same values converges to the same contact state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Person. Select the person to update. A value the product loads from the provider, such as an id; write the value itself. |
| `name_1` | string | no |  | Last Name. The last name of the person. |
| `name_2` | string | no |  | First Name. The first name of the person. |
| `nr` | string | no |  | Contact Number. Contact number (leave empty to keep current or auto-assign) |
| `salutation_id` | string | no |  | Salutation. Salutation for the person. A value the product loads from the provider, such as an id; write the value itself. |
| `salutation_form` | number | no |  | Salutation Form. Salutation form (optional) |
| `title_id` | string | no |  | Title. Title for the person (e.g., Dr., Prof.) A value the product loads from the provider, such as an id; write the value itself. |
| `birthday` | string | no |  | Birthday. Birthday date (YYYY-MM-DD) |
| `street_name` | string | no |  | Street Name. Street name. |
| `house_number` | string | no |  | House Number. House number. |
| `address_addition` | string | no |  | Address Addition. Additional address information. |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country. Country. A value the product loads from the provider, such as an id; write the value itself. |
| `mail` | string | no |  | Email. Primary email address. |
| `mail_second` | string | no |  | Secondary Email. Secondary email address. |
| `phone_fixed` | string | no |  | Phone. Fixed phone number. |
| `phone_fixed_second` | string | no |  | Secondary Phone. Secondary fixed phone number. |
| `phone_mobile` | string | no |  | Mobile Phone. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | Website URL. Personal website URL. |
| `skype_name` | string | no |  | Skype Name. Skype username. |
| `remarks` | string | no |  | Remarks. Additional notes about the person. |
| `language_id` | string | no |  | Language. Preferred language. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_group_ids` | array | no |  | Contact Groups. Select contact groups. Values the product loads from the provider, such as ids; write an array of them. |
| `contact_branch_ids` | array | no |  | Contact Sectors. Select contact sectors. Values the product loads from the provider, such as ids; write an array of them. |
| `user_id` | string | no |  | User. User assigned to this contact. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. Owner of this contact. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `update_company`

**Update Company.** Updates fields on an existing company-type contact in Bexio identified by its contact id; only supplied fields change. Use to modify a known organization; pick Create Company to add a new one or Update Person for an individual. Resolve the contact id with Find Company first. Idempotent: re-sending the same values converges to the same contact state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Company. Select the company to update. A value the product loads from the provider, such as an id; write the value itself. |
| `name_1` | string | no |  | Company Name. The name of the company. |
| `name_2` | string | no |  | Company Addition. Additional company name (e.g., "Ltd.", "Inc.") |
| `nr` | string | no |  | Contact Number. Contact number (leave empty to keep current or auto-assign) |
| `salutation_id` | string | no |  | Salutation. Salutation for the company. A value the product loads from the provider, such as an id; write the value itself. |
| `title_id` | string | no |  | Title. Title for the company. A value the product loads from the provider, such as an id; write the value itself. |
| `street_name` | string | no |  | Street Name. Street name. |
| `house_number` | string | no |  | House Number. House number. |
| `address_addition` | string | no |  | Address Addition. Additional address information. |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country. Country. A value the product loads from the provider, such as an id; write the value itself. |
| `mail` | string | no |  | Email. Primary email address. |
| `mail_second` | string | no |  | Secondary Email. Secondary email address. |
| `phone_fixed` | string | no |  | Phone. Fixed phone number. |
| `phone_fixed_second` | string | no |  | Secondary Phone. Secondary fixed phone number. |
| `phone_mobile` | string | no |  | Mobile Phone. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | Website URL. Company website URL. |
| `skype_name` | string | no |  | Skype Name. Skype username. |
| `remarks` | string | no |  | Remarks. Additional notes about the company. |
| `language_id` | string | no |  | Language. Preferred language. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_group_ids` | array | no |  | Contact Groups. Select contact groups. Values the product loads from the provider, such as ids; write an array of them. |
| `contact_branch_ids` | array | no |  | Contact Sectors. Select contact sectors. Values the product loads from the provider, such as ids; write an array of them. |
| `user_id` | string | no |  | User. User assigned to this contact. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. Owner of this contact. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `find_account`

**Find Account.** Searches the Bexio chart of accounts by number, name, type, or account group with operators such as contains, equals, or comparison, with paging. Use to resolve an account to its id before booking a manual entry or assigning an account on a product/position. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding accounts. Each item: { `field`, `value`, `criteria`? }. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].uuid`: UUID
- `[].account_no`: Account No
- `[].name`: Name
- `[].account_type`: Account Type (number)
- `[].tax_id`: Tax ID
- `[].fibu_account_group_id`: Fibu Account Group ID
- `[].is_active`: Is Active (boolean)
- `[].is_locked`: Is Locked (boolean)

### `find_company`

**Find Company.** Searches Bexio contacts for companies, matching one or more field criteria (name, number, email, city, country, etc.) with operators such as contains, equals, or comparison; results are automatically filtered to company-type contacts. Use to locate a company before referencing or updating it; pick Find Country/Find Product/Find Account for those object types. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding companies. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"nr"`, `"name_1"`, `"updated_at"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |
| `show_archived` | boolean | no | `false` | Show Archived. Show archived contacts only. |

Output fields:

- `[].id`: ID
- `[].nr`: Number
- `[].contact_type_id`: Contact Type ID
- `[].name_1`: Name 1
- `[].name_2`: Name 2
- `[].salutation_id`: Salutation ID
- `[].salutation_form`: Salutation Form (number)
- `[].title_id`: Title ID
- `[].birthday`: Birthday (date)
- `[].address`: Address
- `[].street_name`: Street Name
- `[].house_number`: House Number
- `[].address_addition`: Address Addition
- `[].postcode`: Postcode
- `[].city`: City
- `[].country_id`: Country ID
- `[].mail`: Mail (email)
- `[].mail_second`: Mail Second (email)
- `[].phone_fixed`: Phone Fixed
- `[].phone_fixed_second`: Phone Fixed Second
- `[].phone_mobile`: Phone Mobile
- `[].fax`: Fax
- `[].url`: URL
- `[].skype_name`: Skype Name
- `[].remarks`: Remarks
- `[].language_id`: Language ID
- `[].is_lead`: Is Lead (boolean)
- `[].contact_group_ids`: Contact Group Ids
- `[].contact_branch_ids`: Contact Branch Ids
- `[].user_id`: User ID
- `[].owner_id`: Owner ID
- `[].updated_at`: Updated At (datetime)

### `find_person`

**Find Person.** Search Bexio person contacts (contact_type 2; companies are excluded) by one or more field/operator/value criteria such as name, email, phone, or contact number. Read-only and repeatable; returns matching person records and supports ordering, limit, and offset paging. Use to look up a person before referencing them in another action; for company contacts use the company-oriented lookup instead. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding persons. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to sort the results by. One of `"id"`, `"nr"`, `"name_1"`, `"updated_at"`. |
| `order_direction` | string | no | `"asc"` | Order Direction. Sort order. One of `"asc"`, `"desc"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |
| `show_archived` | boolean | no | `false` | Show Archived. Include archived contacts in the search results. |

Output fields:

- `[].id`: ID
- `[].nr`: Number
- `[].contact_type_id`: Contact Type ID
- `[].name_1`: Name 1
- `[].name_2`: Name 2
- `[].salutation_id`: Salutation ID
- `[].salutation_form`: Salutation Form (number)
- `[].title_id`: Title ID
- `[].birthday`: Birthday (date)
- `[].address`: Address
- `[].street_name`: Street Name
- `[].house_number`: House Number
- `[].address_addition`: Address Addition
- `[].postcode`: Postcode
- `[].city`: City
- `[].country_id`: Country ID
- `[].mail`: Mail (email)
- `[].mail_second`: Mail Second (email)
- `[].phone_fixed`: Phone Fixed
- `[].phone_fixed_second`: Phone Fixed Second
- `[].phone_mobile`: Phone Mobile
- `[].fax`: Fax
- `[].url`: URL
- `[].skype_name`: Skype Name
- `[].remarks`: Remarks
- `[].language_id`: Language ID
- `[].is_lead`: Is Lead (boolean)
- `[].contact_group_ids`: Contact Group Ids
- `[].contact_branch_ids`: Contact Branch Ids
- `[].user_id`: User ID
- `[].owner_id`: Owner ID
- `[].updated_at`: Updated At (datetime)

### `find_product`

**Find Product.** Searches Bexio products/articles by internal name or internal code with operators such as contains or equals, with ordering and paging. Use to resolve a product to its id before referencing it on an invoice/order position or before Update Product. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding products. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"intern_name"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].user_id`: User ID
- `[].article_type_id`: Article Type ID
- `[].contact_id`: Contact ID
- `[].deliverer_code`: Deliverer Code
- `[].deliverer_name`: Deliverer Name
- `[].deliverer_description`: Deliverer Description
- `[].intern_code`: Intern Code
- `[].intern_name`: Intern Name
- `[].intern_description`: Intern Description
- `[].purchase_price`: Purchase Price
- `[].sale_price`: Sale Price
- `[].purchase_total`: Purchase Total (number)
- `[].sale_total`: Sale Total (number)
- `[].currency_id`: Currency ID
- `[].tax_income_id`: Tax Income ID
- `[].tax_id`: Tax ID
- `[].tax_expense_id`: Tax Expense ID
- `[].unit_id`: Unit ID
- `[].is_stock`: Is Stock (boolean)
- `[].stock_id`: Stock ID
- `[].stock_place_id`: Stock Place ID
- `[].stock_nr`: Stock Number (number)
- `[].stock_min_nr`: Stock Min Number (number)
- `[].stock_reserved_nr`: Stock Reserved Number (number)
- `[].stock_available_nr`: Stock Available Number (number)
- `[].stock_picked_nr`: Stock Picked Number (number)
- `[].stock_disposed_nr`: Stock Disposed Number (number)
- `[].stock_ordered_nr`: Stock Ordered Number (number)
- `[].width`: Width (number)
- `[].height`: Height (number)
- `[].weight`: Weight (number)
- `[].volume`: Volume (number)
- `[].html_text`: Html Text
- `[].remarks`: Remarks
- `[].delivery_price`: Delivery Price (number)
- `[].article_group_id`: Article Group ID
- `[].account_id`: Account ID
- `[].expense_account_id`: Expense Account ID

### `find_country`

**Find Country.** Searches the Bexio country list by name or short code with operators such as contains or equals. Use to resolve a country to its id before setting country_id on a contact or other record. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding countries. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"name"`, `"name_short"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].name`: Name
- `[].name_short`: Name Short
- `[].iso_3166_alpha2`: ISO 3166 Alpha2

### `search_invoice`

**Search Invoice.** Searches Bexio sales invoices by one or more field criteria (document number, contact, status, totals, dates, etc.) with operators such as contains, equals, or comparison, with ordering and paging. Use to locate invoices before exporting, sending, or reconciling them; pick Search Order or Search Quote for those document types. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding invoices. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"total"`, `"total_net"`, `"total_gross"`, `"updated_at"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].document_nr`: Document Number
- `[].title`: Title
- `[].contact_id`: Contact ID
- `[].contact_sub_id`: Contact Sub ID
- `[].user_id`: User ID
- `[].project_id`: Project ID
- `[].logopaper_id`: Logopaper ID
- `[].language_id`: Language ID
- `[].bank_account_id`: Bank Account ID
- `[].currency_id`: Currency ID
- `[].payment_type_id`: Payment Type ID
- `[].header`: Header
- `[].footer`: Footer
- `[].total_gross`: Total Gross
- `[].total_net`: Total Net
- `[].total_taxes`: Total Taxes
- `[].total_received_payments`: Total Received Payments
- `[].total_credit_vouchers`: Total Credit Vouchers
- `[].total_remaining_payments`: Total Remaining Payments
- `[].total`: Total
- `[].total_rounding_difference`: Total Rounding Difference (number)
- `[].mwst_type`: Mwst Type (number)
- `[].mwst_is_net`: Mwst Is Net (boolean)
- `[].show_position_taxes`: Show Position Taxes (boolean)
- `[].is_valid_from`: Is Valid From (date)
- `[].is_valid_to`: Is Valid To (date)
- `[].contact_address`: Contact Address
- `[].kb_item_status_id`: Kb Item Status ID
- `[].reference`: Reference
- `[].api_reference`: Api Reference
- `[].viewed_by_client_at`: Viewed By Client At
- `[].updated_at`: Updated At (datetime)
- `[].esr_id`: Esr ID
- `[].qr_invoice_id`: Qr Invoice ID
- `[].template_slug`: Template Slug
- `[].taxs`: Taxs
- `[].taxs[].percentage`: Percentage
- `[].taxs[].value`: Value
- `[].network_link`: Network Link

### `search_order`

**Search Order.** Searches Bexio sales orders by one or more field criteria (document number, contact, status, totals, dates, etc.) with operators such as contains, equals, or comparison, with ordering and paging. Use to locate orders before referencing or processing them; pick Search Invoice or Search Quote for those document types. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding orders. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"total"`, `"total_net"`, `"total_gross"`, `"updated_at"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].document_nr`: Document Number
- `[].title`: Title
- `[].contact_id`: Contact ID
- `[].contact_sub_id`: Contact Sub ID
- `[].user_id`: User ID
- `[].project_id`: Project ID
- `[].logopaper_id`: Logopaper ID
- `[].language_id`: Language ID
- `[].bank_account_id`: Bank Account ID
- `[].currency_id`: Currency ID
- `[].payment_type_id`: Payment Type ID
- `[].header`: Header
- `[].footer`: Footer
- `[].total_gross`: Total Gross
- `[].total_net`: Total Net
- `[].total_taxes`: Total Taxes
- `[].total`: Total
- `[].total_rounding_difference`: Total Rounding Difference (number)
- `[].mwst_type`: Mwst Type (number)
- `[].mwst_is_net`: Mwst Is Net (boolean)
- `[].show_position_taxes`: Show Position Taxes (boolean)
- `[].is_valid_from`: Is Valid From (date)
- `[].contact_address`: Contact Address
- `[].delivery_address_type`: Delivery Address Type (number)
- `[].delivery_address`: Delivery Address
- `[].kb_item_status_id`: Kb Item Status ID
- `[].is_recurring`: Is Recurring (boolean)
- `[].api_reference`: Api Reference
- `[].viewed_by_client_at`: Viewed By Client At
- `[].updated_at`: Updated At (datetime)
- `[].template_slug`: Template Slug
- `[].taxs`: Taxs
- `[].taxs[].percentage`: Percentage
- `[].taxs[].value`: Value
- `[].network_link`: Network Link

### `search_quote`

**Search Quote.** Searches Bexio quotes (offers) by one or more field criteria (document number, contact, status, totals, dates, valid-until, etc.) with operators such as contains, equals, or comparison, with ordering and paging. Use to locate quotes before referencing or following up on them; pick Search Invoice or Search Order for those document types. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_criteria` | array | yes |  | Search Criteria. Search criteria for finding quotes. Each item: { `field`, `value`, `criteria`? }. |
| `order_by` | string | no | `"id"` | Order By. Field to order results by. One of `"id"`, `"total"`, `"total_net"`, `"total_gross"`, `"updated_at"`. |
| `limit` | number | no | `500` | Limit. Maximum number of results to return (max 2000) |
| `offset` | number | no | `0` | Offset. Number of results to skip. |

Output fields:

- `[].id`: ID
- `[].document_nr`: Document Number
- `[].title`: Title
- `[].contact_id`: Contact ID
- `[].contact_sub_id`: Contact Sub ID
- `[].user_id`: User ID
- `[].project_id`: Project ID
- `[].logopaper_id`: Logopaper ID
- `[].language_id`: Language ID
- `[].bank_account_id`: Bank Account ID
- `[].currency_id`: Currency ID
- `[].payment_type_id`: Payment Type ID
- `[].header`: Header
- `[].footer`: Footer
- `[].total_gross`: Total Gross
- `[].total_net`: Total Net
- `[].total_taxes`: Total Taxes
- `[].total`: Total
- `[].total_rounding_difference`: Total Rounding Difference (number)
- `[].mwst_type`: Mwst Type (number)
- `[].mwst_is_net`: Mwst Is Net (boolean)
- `[].show_position_taxes`: Show Position Taxes (boolean)
- `[].is_valid_from`: Is Valid From (date)
- `[].is_valid_until`: Is Valid Until (date)
- `[].contact_address`: Contact Address
- `[].delivery_address_type`: Delivery Address Type (number)
- `[].delivery_address`: Delivery Address
- `[].kb_item_status_id`: Kb Item Status ID
- `[].api_reference`: Api Reference
- `[].viewed_by_client_at`: Viewed By Client At
- `[].kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `[].show_total`: Show Total (boolean)
- `[].updated_at`: Updated At (datetime)
- `[].template_slug`: Template Slug
- `[].taxs`: Taxs
- `[].taxs[].percentage`: Percentage
- `[].taxs[].value`: Value
- `[].network_link`: Network Link

### `create_file`

**Create File.** Uploads a file to the Bexio file manager via multipart form data, returning the stored file metadata. Use to add a document or attachment to Bexio storage; requires the file contents. Not idempotent: each call stores another copy of the file. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. The file to upload. Files are not supported; an action that needs one fails. |

Output fields:

- `[].id`: ID
- `[].uuid`: UUID
- `[].name`: Name
- `[].size_in_bytes`: Size In Bytes (number)
- `[].extension`: Extension
- `[].mime_type`: Mime Type
- `[].uploader_email`: Uploader Email (email)
- `[].user_id`: User ID
- `[].is_archived`: Is Archived (boolean)
- `[].source_id`: Source ID
- `[].source_type`: Source Type
- `[].is_referenced`: Is Referenced (boolean)
- `[].created_at`: Created At (datetime)
- `[].processing_source`: Processing Source
- `[].processing_status`: Processing Status

### `create_sales_invoice`

**Create Sales Invoice.** Creates a new sales invoice in Bexio from one or more line-item positions (custom, article, text, subtotal, discount, or page-break). Use when billing a customer for products or services; requires a user, language, bank account, currency, payment type, tax handling, and at least one position. Not idempotent: each call creates a separate invoice, so guard against duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Invoice number (required if automatic numbering is disabled) |
| `title` | string | no |  | Title. Invoice title. |
| `contact_id` | string | no |  | Contact. The contact for this invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_sub_id` | string | no |  | Contact Sub. Contact sub-address (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `user_id` | string | yes |  | User. User assigned to this invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `pr_project_id` | string | no |  | Project. Project associated with this invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `language_id` | string | yes |  | Language. Language for the invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `bank_account_id` | string | yes |  | Bank Account. Bank account for payment. A value the product loads from the provider, such as an id; write the value itself. |
| `currency_id` | string | yes |  | Currency. A value the product loads from the provider, such as an id; write the value itself. |
| `payment_type_id` | string | yes |  | Payment Type. Payment type for this invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `header` | string | no |  | Header. Header text for the invoice. |
| `footer` | string | no |  | Footer. Footer text for the invoice. |
| `mwst_type` | string | yes | `0` | Tax Type. How taxes are handled. One of `0`, `1`, `2`. |
| `mwst_is_net` | boolean | no | `false` | Tax is Net. If taxes are included, set to true to add taxes to total, false to include in total. |
| `show_position_taxes` | boolean | no | `false` | Show Position Taxes. Show taxes for each position. |
| `is_valid_from` | string | no |  | Valid From. Invoice valid from date (YYYY-MM-DD) |
| `is_valid_to` | string | no |  | Valid To. Invoice valid to date (YYYY-MM-DD) |
| `contact_address_manual` | string | no |  | Manual Contact Address. Override contact address (leave empty to use contact address) |
| `reference` | string | no |  | Reference. Reference number. |
| `api_reference` | string | no |  | API Reference. Reference for API use (can only be edited via API) |
| `template_slug` | string | no |  | Document Template. Document template for the invoice. A value the product loads from the provider, such as an id; write the value itself. |
| `positionFields` | object | yes |  | Invoice Positions. Configure invoice line items. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `export_invoice_pdf`

**Export Invoice to PDF.** Renders an existing Bexio sales invoice as a PDF and returns the downloadable file, keyed by the invoice id. Use when an agent needs the document itself (to attach or store); pick Send Sales Invoice to email it to a recipient instead. Optionally toggle the letterhead. Read-only and idempotent: it generates the file without changing the invoice. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice. Select the invoice to export. A value the product loads from the provider, such as an id; write the value itself. |
| `logopaper` | string | no | `1` | Letterhead. Whether to include letterhead in the PDF. One of `1`, `0`. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `size`: Size (filesize)
- `mimeType`: MIME Type

### `send_sales_invoice`

**Send Sales Invoice.** Emails an existing Bexio sales invoice to a recipient, with subject and message body, optionally marking the invoice as open and attaching the PDF. Use to deliver an invoice to a customer; pick Export Invoice to PDF if you only need the file. Requires the invoice id and a recipient email, and the message must contain a "[Network Link]" placeholder. Not idempotent: each call sends another email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice. Select the invoice to send. A value the product loads from the provider, such as an id; write the value itself. |
| `recipient_email` | string | yes |  | Recipient Email. Email address to send the invoice to. |
| `subject` | string | yes |  | Subject. Email subject line. |
| `message` | string | yes |  | Message. Email message body. Must include "[Network Link]" placeholder. |
| `mark_as_open` | boolean | no | `false` | Mark as Open. Mark the invoice as open. |
| `attach_pdf` | boolean | no | `false` | Attach PDF. Attach PDF directly to the email. |

Output fields:

- `success`: Success (boolean)

### `create_product`

**Create Product.** Create a new Bexio article (a physical product or a service) with internal code and name, plus optional pricing, taxes, unit, currency, supplier, stock, and dimension details. Not idempotent: each call adds a separate article even if the code repeats, so check for an existing product first to avoid duplicates. Stock-item fields require the stock_edit scope. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User. User associated with this product. A value the product loads from the provider, such as an id; write the value itself. |
| `article_type_id` | string | yes | `1` | Product Type. Type of product. One of `1`, `2`. |
| `intern_code` | string | yes |  | Internal Code. Internal product code. |
| `intern_name` | string | yes |  | Internal Name. Internal product name. |
| `intern_description` | string | no |  | Internal Description. Internal product description. |
| `contact_id` | string | no |  | Contact. Contact associated with this product. A value the product loads from the provider, such as an id; write the value itself. |
| `deliverer_code` | string | no |  | Supplier Code. Supplier product code. |
| `deliverer_name` | string | no |  | Supplier Name. Supplier product name. |
| `deliverer_description` | string | no |  | Supplier Description. Supplier product description. |
| `purchase_price` | string | no |  | Purchase Price. Purchase price. |
| `sale_price` | string | no |  | Sale Price. Sale price. |
| `purchase_total` | number | no |  | Purchase Total. Total purchase amount. |
| `sale_total` | number | no |  | Sale Total. Total sale amount. |
| `currency_id` | string | no |  | Currency. A value the product loads from the provider, such as an id; write the value itself. |
| `tax_income_id` | string | no |  | Income Tax. Tax for income/sales. A value the product loads from the provider, such as an id; write the value itself. |
| `tax_expense_id` | string | no |  | Expense Tax. Tax for expenses/purchases. A value the product loads from the provider, such as an id; write the value itself. |
| `unit_id` | string | no |  | Unit. Unit of measurement. A value the product loads from the provider, such as an id; write the value itself. |
| `is_stock` | boolean | no | `false` | Is Stock Item. Whether this is a stock item (requires stock_edit scope) |
| `stock_id` | string | no |  | Stock Location. Stock location. A value the product loads from the provider, such as an id; write the value itself. |
| `stock_place_id` | string | no |  | Stock Area. Stock area/place. A value the product loads from the provider, such as an id; write the value itself. |
| `stock_nr` | number | yes | `0` | Stock Number. Current stock quantity. |
| `stock_min_nr` | number | yes | `0` | Minimum Stock. Minimum stock quantity. |
| `width` | number | no |  | Width. Product width. |
| `height` | number | no |  | Height. Product height. |
| `weight` | number | no |  | Weight. Product weight. |
| `volume` | number | no |  | Volume. Product volume. |
| `remarks` | string | no |  | Remarks. Additional remarks. |
| `delivery_price` | number | no |  | Delivery Price. Delivery price. |
| `article_group_id` | string | no |  | Article Group. Product group/category. A value the product loads from the provider, such as an id; write the value itself. |
| `account_id` | string | no |  | Account. Account for this product. A value the product loads from the provider, such as an id; write the value itself. |
| `expense_account_id` | string | no |  | Expense Account. Expense account for this product. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `article_type_id`: Article Type ID
- `contact_id`: Contact ID
- `deliverer_code`: Deliverer Code
- `deliverer_name`: Deliverer Name
- `deliverer_description`: Deliverer Description
- `intern_code`: Intern Code
- `intern_name`: Intern Name
- `intern_description`: Intern Description
- `purchase_price`: Purchase Price
- `sale_price`: Sale Price
- `purchase_total`: Purchase Total (number)
- `sale_total`: Sale Total (number)
- `currency_id`: Currency ID
- `tax_income_id`: Tax Income ID
- `tax_id`: Tax ID
- `tax_expense_id`: Tax Expense ID
- `unit_id`: Unit ID
- `is_stock`: Is Stock (boolean)
- `stock_id`: Stock ID
- `stock_place_id`: Stock Place ID
- `stock_nr`: Stock Number (number)
- `stock_min_nr`: Stock Min Number (number)
- `stock_reserved_nr`: Stock Reserved Number (number)
- `stock_available_nr`: Stock Available Number (number)
- `stock_picked_nr`: Stock Picked Number (number)
- `stock_disposed_nr`: Stock Disposed Number (number)
- `stock_ordered_nr`: Stock Ordered Number (number)
- `width`: Width (number)
- `height`: Height (number)
- `weight`: Weight (number)
- `volume`: Volume (number)
- `html_text`: Html Text
- `remarks`: Remarks
- `delivery_price`: Delivery Price (number)
- `article_group_id`: Article Group ID
- `account_id`: Account ID
- `expense_account_id`: Expense Account ID

### `update_product`

**Update Product.** Updates fields on an existing Bexio product/article (codes, names, prices, tax, unit, stock, dimensions, accounts) identified by its article id; only supplied fields change. Use to modify a known product; locate the article id with Find Product first. Idempotent: re-sending the same values converges to the same product state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article_id` | string | yes |  | Product. Select the product to update. A value the product loads from the provider, such as an id; write the value itself. |
| `user_id` | string | no |  | User. User associated with this product. A value the product loads from the provider, such as an id; write the value itself. |
| `intern_code` | string | no |  | Internal Code. Internal product code. |
| `intern_name` | string | no |  | Internal Name. Internal product name. |
| `intern_description` | string | no |  | Internal Description. Internal product description. |
| `contact_id` | string | no |  | Contact. Contact associated with this product. A value the product loads from the provider, such as an id; write the value itself. |
| `deliverer_code` | string | no |  | Supplier Code. Supplier product code. |
| `deliverer_name` | string | no |  | Supplier Name. Supplier product name. |
| `deliverer_description` | string | no |  | Supplier Description. Supplier product description. |
| `purchase_price` | string | no |  | Purchase Price. Purchase price. |
| `sale_price` | string | no |  | Sale Price. Sale price. |
| `purchase_total` | number | no |  | Purchase Total. Total purchase amount. |
| `sale_total` | number | no |  | Sale Total. Total sale amount. |
| `currency_id` | string | no |  | Currency. A value the product loads from the provider, such as an id; write the value itself. |
| `tax_income_id` | string | no |  | Income Tax. Tax for income/sales. A value the product loads from the provider, such as an id; write the value itself. |
| `tax_expense_id` | string | no |  | Expense Tax. Tax for expenses/purchases. A value the product loads from the provider, such as an id; write the value itself. |
| `unit_id` | string | no |  | Unit. Unit of measurement. A value the product loads from the provider, such as an id; write the value itself. |
| `is_stock` | boolean | no |  | Is Stock Item. No longer used: Bexio only lets you set this when the product is created, so this action ignores it. |
| `stock_id` | string | no |  | Stock Location. Stock location. A value the product loads from the provider, such as an id; write the value itself. |
| `stock_place_id` | string | no |  | Stock Area. Stock area/place. A value the product loads from the provider, such as an id; write the value itself. |
| `stock_nr` | number | no |  | Stock Number. Current stock quantity (can only be set if no bookings exist) |
| `stock_min_nr` | number | no |  | Minimum Stock. Minimum stock quantity. |
| `width` | number | no |  | Width. Product width. |
| `height` | number | no |  | Height. Product height. |
| `weight` | number | no |  | Weight. Product weight. |
| `volume` | number | no |  | Volume. Product volume. |
| `remarks` | string | no |  | Remarks. Additional remarks. |
| `delivery_price` | number | no |  | Delivery Price. Delivery price. |
| `article_group_id` | string | no |  | Article Group. Product group/category. A value the product loads from the provider, such as an id; write the value itself. |
| `account_id` | string | no |  | Account. Account for this product. A value the product loads from the provider, such as an id; write the value itself. |
| `expense_account_id` | string | no |  | Expense Account. Expense account for this product. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `article_type_id`: Article Type ID
- `contact_id`: Contact ID
- `deliverer_code`: Deliverer Code
- `deliverer_name`: Deliverer Name
- `deliverer_description`: Deliverer Description
- `intern_code`: Intern Code
- `intern_name`: Intern Name
- `intern_description`: Intern Description
- `purchase_price`: Purchase Price
- `sale_price`: Sale Price
- `purchase_total`: Purchase Total (number)
- `sale_total`: Sale Total (number)
- `currency_id`: Currency ID
- `tax_income_id`: Tax Income ID
- `tax_id`: Tax ID
- `tax_expense_id`: Tax Expense ID
- `unit_id`: Unit ID
- `is_stock`: Is Stock (boolean)
- `stock_id`: Stock ID
- `stock_place_id`: Stock Place ID
- `stock_nr`: Stock Number (number)
- `stock_min_nr`: Stock Min Number (number)
- `stock_reserved_nr`: Stock Reserved Number (number)
- `stock_available_nr`: Stock Available Number (number)
- `stock_picked_nr`: Stock Picked Number (number)
- `stock_disposed_nr`: Stock Disposed Number (number)
- `stock_ordered_nr`: Stock Ordered Number (number)
- `width`: Width (number)
- `height`: Height (number)
- `weight`: Weight (number)
- `volume`: Volume (number)
- `html_text`: Html Text
- `remarks`: Remarks
- `delivery_price`: Delivery Price (number)
- `article_group_id`: Article Group ID
- `account_id`: Account ID
- `expense_account_id`: Expense Account ID

### `create_sales_order`

**Create Sales Order.** Creates a new sales order in Bexio from one or more line-item positions (custom, article, text, subtotal, discount, or page-break). Use when confirming an order for products or services; pick Create Sales Invoice to bill instead. Requires a contact, user, language, bank account, currency, payment type, tax handling, a valid-from date, and at least one position; supports a separate delivery address. Not idempotent: each call creates a separate order. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Order number (required if automatic numbering is disabled) |
| `title` | string | no |  | Title. Order title. |
| `contact_id` | string | yes |  | Contact. The contact for this order. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_sub_id` | string | no |  | Contact Sub. Contact sub-address (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `user_id` | string | yes |  | User. User responsible for this order. A value the product loads from the provider, such as an id; write the value itself. |
| `pr_project_id` | string | no |  | Project. Project associated with this order. A value the product loads from the provider, such as an id; write the value itself. |
| `language_id` | string | yes |  | Language. Language for the order. A value the product loads from the provider, such as an id; write the value itself. |
| `bank_account_id` | string | yes |  | Bank Account. Bank account for payment. A value the product loads from the provider, such as an id; write the value itself. |
| `currency_id` | string | yes |  | Currency. Currency for this order. A value the product loads from the provider, such as an id; write the value itself. |
| `payment_type_id` | string | yes |  | Payment Type. Payment type for this order. A value the product loads from the provider, such as an id; write the value itself. |
| `header` | string | no |  | Header. Header text for the order. |
| `footer` | string | no |  | Footer. Footer text for the order. |
| `mwst_type` | string | yes | `0` | Tax Type. How taxes are handled. One of `0`, `1`, `2`. |
| `mwst_is_net` | boolean | no | `false` | Tax is Net. If taxes are included, set to true to add taxes to total, false to include in total. |
| `show_position_taxes` | boolean | no | `false` | Show Position Taxes. Show taxes for each position. |
| `is_valid_from` | string | yes |  | Valid From. Order valid from date (YYYY-MM-DD) |
| `contact_address_manual` | string | no |  | Manual Contact Address. Override contact address (leave empty to use contact address) |
| `delivery_address_type` | string | no | `0` | Delivery Address Type. Type of delivery address. One of `0`, `1`. |
| `delivery_address_manual_text` | string | no |  | Manual Delivery Address. Custom delivery address (only used if delivery address type is set to custom) |
| `api_reference` | string | no |  | API Reference. Reference for API use (can only be edited via API) |
| `template_slug` | string | no |  | Document Template. Document template for the order. A value the product loads from the provider, such as an id; write the value itself. |
| `positionFields` | object | yes |  | Order Positions. Configure order line items. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `is_recurring`: Is Recurring (boolean)
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `create_project`

**Create Project.** Creates a new Bexio project linked to a contact, with status, type, responsible user, optional dates, and optional invoicing/budget settings. Use to set up a project before tracking time or billing against it. Requires a name, project status, project type, contact, and user. Not idempotent: each call creates a separate project. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Project number (required if automatic numbering is disabled) |
| `name` | string | yes |  | Project Name. Name of the project. |
| `start_date` | ISO date-time string | no |  | Start Date. Project start date. |
| `end_date` | ISO date-time string | no |  | End Date. Project end date. |
| `comment` | string | no |  | Comment. Project comment/description. |
| `pr_state_id` | string | yes |  | Project Status. Status of the project. A value the product loads from the provider, such as an id; write the value itself. |
| `pr_project_type_id` | string | yes |  | Project Type. Type of project. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_id` | string | yes |  | Contact. Contact associated with this project. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_sub_id` | string | no |  | Contact Sub. Contact sub-address (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `pr_invoice_type_id` | string | no |  | Invoice Type. Type of invoicing for this project. One of `1`, `2`, `3`, `4`. |
| `pr_invoice_type_amount` | string | no |  | Invoice Type Amount. Amount for invoice type (only for hourly rate project or fix price) |
| `pr_budget_type_id` | string | no |  | Budget Type. Type of budget for this project. One of `1`, `2`, `3`, `4`. |
| `pr_budget_type_amount` | string | no |  | Budget Type Amount. Amount for budget type (only for total budget costs or total budget hours) |
| `user_id` | string | yes |  | User. User responsible for this project. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `nr`: Number
- `name`: Name
- `start_date`: Start Date (datetime)
- `end_date`: End Date (datetime)
- `comment`: Comment
- `pr_state_id`: Pr State ID
- `pr_project_type_id`: Pr Project Type ID
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `pr_invoice_type_id`: Pr Invoice Type ID
- `pr_invoice_type_amount`: Pr Invoice Type Amount
- `pr_budget_type_id`: Pr Budget Type ID
- `pr_budget_type_amount`: Pr Budget Type Amount
- `user_id`: User ID

### `create_sales_quote`

**Create Sales Quote.** Create a new Bexio sales quote (kb_offer) with required user, language, currency, payment type, bank account, tax handling, validity dates, and at least one line-item position (custom, article, text, subtotal, discount, or page-break). Not idempotent: each call creates a separate quote, so guard against duplicates. Requires resolved IDs for contact, currency, taxes, units, and accounts; look these up first if not known. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Quote number (required if automatic numbering is disabled) |
| `title` | string | no |  | Title. Quote title. |
| `contact_id` | string | no |  | Contact. The contact for this quote. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_sub_id` | string | no |  | Contact Sub. Contact sub-address (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `user_id` | string | yes |  | User. User responsible for this quote. A value the product loads from the provider, such as an id; write the value itself. |
| `pr_project_id` | string | no |  | Project. Project associated with this quote. A value the product loads from the provider, such as an id; write the value itself. |
| `language_id` | string | yes |  | Language. Language for the quote. A value the product loads from the provider, such as an id; write the value itself. |
| `bank_account_id` | string | yes |  | Bank Account. Bank account for payment. A value the product loads from the provider, such as an id; write the value itself. |
| `currency_id` | string | yes |  | Currency. Currency for this quote. A value the product loads from the provider, such as an id; write the value itself. |
| `payment_type_id` | string | yes |  | Payment Type. Payment type for this quote. A value the product loads from the provider, such as an id; write the value itself. |
| `header` | string | no |  | Header. Header text for the quote. |
| `footer` | string | no |  | Footer. Footer text for the quote. |
| `mwst_type` | string | yes | `0` | Tax Type. How taxes are handled. One of `0`, `1`, `2`. |
| `mwst_is_net` | boolean | no | `false` | Tax is Net. If taxes are included, set to true to add taxes to total, false to include in total. |
| `show_position_taxes` | boolean | no | `false` | Show Position Taxes. Show taxes for each position. |
| `is_valid_from` | string | yes |  | Valid From. Quote valid from date (YYYY-MM-DD) |
| `is_valid_until` | string | yes |  | Valid Until. Quote valid until date (YYYY-MM-DD) |
| `contact_address_manual` | string | no |  | Manual Contact Address. Override contact address (leave empty to use contact address) |
| `delivery_address_type` | string | no | `0` | Delivery Address Type. Type of delivery address. One of `0`, `1`. |
| `delivery_address_manual_text` | string | no |  | Manual Delivery Address. Custom delivery address (only used if delivery address type is set to custom) |
| `api_reference` | string | no |  | API Reference. Reference for API use (can only be edited via API) |
| `viewed_by_client_at` | ISO date-time string | no |  | Viewed By Client At. Date when the quote was viewed by the client. |
| `kb_terms_of_payment_template_id` | number | no |  | Terms of Payment Template ID. Terms of payment template ID. |
| `template_slug` | string | no |  | Document Template. Document template for the quote. A value the product loads from the provider, such as an id; write the value itself. |
| `positionFields` | object | yes |  | Quote Positions. Configure quote line items. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_until`: Is Valid Until (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `show_total`: Show Total (boolean)
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `create_time_tracking`

**Create Time Tracking.** Logs a new timesheet entry in Bexio for a user against a client service/business activity, recording time either as a duration on a date or as a from/to range. Use to record worked or billable hours, optionally tying it to a contact, project, or milestone. Requires a user, client service, billable flag, and the tracking details for the chosen mode. Not idempotent: each call creates a separate entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User. User for this timesheet entry. A value the product loads from the provider, such as an id; write the value itself. |
| `status_id` | string | no |  | Status. Timesheet status. A value the product loads from the provider, such as an id; write the value itself. |
| `client_service_id` | string | yes |  | Client Service. Business activity/client service. A value the product loads from the provider, such as an id; write the value itself. |
| `text` | string | no |  | Description. Description of the work performed. |
| `allowable_bill` | boolean | yes | `true` | Allowable Bill. Whether this time is billable. |
| `charge` | string | no |  | Charge. Charge amount. |
| `contact_id` | string | no |  | Contact. Contact associated with this timesheet. A value the product loads from the provider, such as an id; write the value itself. |
| `sub_contact_id` | string | no |  | Sub Contact. Sub contact (optional) A value the product loads from the provider, such as an id; write the value itself. |
| `pr_project_id` | string | no |  | Project. Project associated with this timesheet. A value the product loads from the provider, such as an id; write the value itself. |
| `pr_package_id` | number | no |  | Package ID. Project package ID. |
| `pr_milestone_id` | number | no |  | Milestone ID. Project milestone ID. |
| `estimated_time` | string | no |  | Estimated Time. Estimated time (format: HH:MM) |
| `tracking_type` | string | yes | `"duration"` | Tracking Type. Type of time tracking. One of `"duration"`, `"range"`. |
| `tracking_details` | object | yes |  | Tracking Details. Time tracking details. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `status_id`: Status ID
- `client_service_id`: Client Service ID
- `text`: Text
- `allowable_bill`: Allowable Bill (boolean)
- `charge`: Charge
- `contact_id`: Contact ID
- `sub_contact_id`: Sub Contact ID
- `pr_project_id`: Pr Project ID
- `pr_package_id`: Pr Package ID
- `pr_milestone_id`: Pr Milestone ID
- `travel_time`: Travel Time
- `travel_charge`: Travel Charge
- `travel_distance`: Travel Distance (number)
- `estimated_time`: Estimated Time
- `date`: Date (date)
- `duration`: Duration
- `running`: Running (boolean)
- `task_id`: Task ID
- `tracking`: Tracking
- `tracking.type`: Type
- `tracking.date`: Date (date)
- `tracking.duration`: Duration
- `tracking.start`: Start (datetime)
- `tracking.end`: End (datetime)

### `bexio_list_contacts`

**List Contacts.** Lists contacts (companies and persons) in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |
| `show_archived` | string | no |  | Show Archived. Set to yes to return ONLY archived contacts instead of active ones. Leave empty for active contacts. One of `"yes"`, `"no"`. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].nr`: Number
- `items[].contact_type_id`: Contact Type ID
- `items[].name_1`: Name 1
- `items[].name_2`: Name 2
- `items[].salutation_id`: Salutation ID
- `items[].salutation_form`: Salutation Form (number)
- `items[].title_id`: Title ID
- `items[].birthday`: Birthday (date)
- `items[].address`: Address
- `items[].street_name`: Street Name
- `items[].house_number`: House Number
- `items[].address_addition`: Address Addition
- `items[].postcode`: Postcode
- `items[].city`: City
- `items[].country_id`: Country ID
- `items[].mail`: Mail (email)
- `items[].mail_second`: Mail Second (email)
- `items[].phone_fixed`: Phone Fixed
- `items[].phone_fixed_second`: Phone Fixed Second
- `items[].phone_mobile`: Phone Mobile
- `items[].fax`: Fax
- `items[].url`: URL
- `items[].skype_name`: Skype Name
- `items[].remarks`: Remarks
- `items[].language_id`: Language ID
- `items[].is_lead`: Is Lead (boolean)
- `items[].contact_group_ids`: Contact Group Ids
- `items[].contact_branch_ids`: Contact Branch Ids
- `items[].user_id`: User ID
- `items[].owner_id`: Owner ID
- `items[].updated_at`: Updated At (datetime)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_contacts`

**Search Contacts.** Finds contacts matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: id, name_1, name_2, nr, address, mail, mail_second, postcode, city, country_id, contact_group_ids, contact_type_id (1 company, 2 person), updated_at, user_id, phone_fixed, phone_mobile, fax. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].nr`: Number
- `items[].contact_type_id`: Contact Type ID
- `items[].name_1`: Name 1
- `items[].name_2`: Name 2
- `items[].salutation_id`: Salutation ID
- `items[].salutation_form`: Salutation Form (number)
- `items[].title_id`: Title ID
- `items[].birthday`: Birthday (date)
- `items[].address`: Address
- `items[].street_name`: Street Name
- `items[].house_number`: House Number
- `items[].address_addition`: Address Addition
- `items[].postcode`: Postcode
- `items[].city`: City
- `items[].country_id`: Country ID
- `items[].mail`: Mail (email)
- `items[].mail_second`: Mail Second (email)
- `items[].phone_fixed`: Phone Fixed
- `items[].phone_fixed_second`: Phone Fixed Second
- `items[].phone_mobile`: Phone Mobile
- `items[].fax`: Fax
- `items[].url`: URL
- `items[].skype_name`: Skype Name
- `items[].remarks`: Remarks
- `items[].language_id`: Language ID
- `items[].is_lead`: Is Lead (boolean)
- `items[].contact_group_ids`: Contact Group Ids
- `items[].contact_branch_ids`: Contact Branch Ids
- `items[].user_id`: User ID
- `items[].owner_id`: Owner ID
- `items[].updated_at`: Updated At (datetime)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_contact`

**Get Contact.** Fetches one contact by its numeric ID with all fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Numeric contact ID. Find it with bexio_search_contacts or bexio_list_contacts. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `bexio_create_contact`

**Create Contact.** Creates a company (contact type 1) or person (contact type 2) contact. Needs the responsible user_id and owner_id from bexio_get_current_user. Search first with bexio_search_contacts to avoid duplicates; each call creates a new contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `nr` | string | no |  | Number. Contact number, digits only (e.g. 1042). Leave empty to have Bexio assign the next number automatically. |
| `contact_type_id` | string | yes |  | Contact Type. Company or person. One of `"1"`, `"2"`. |
| `name_1` | string | yes |  | Name 1. Company name, or the last name of a person. |
| `name_2` | string | no |  | Name 2. Company addition, or the first name of a person. |
| `salutation_id` | string | no |  | Salutation ID. Salutation ID from bexio_list_salutations. |
| `salutation_form` | number | no |  | Salutation Form. Salutation form ID (letter greeting style). |
| `title_id` | string | no |  | Title ID. Title ID from bexio_list_titles. |
| `birthday` | string | no |  | Birthday. Format YYYY-MM-DD. |
| `street_name` | string | no |  | Street Name. Is required if house_number or address_addition are not NULL. |
| `house_number` | string | no |  | House Number. Requires street_name if the value is not NULL. |
| `address_addition` | string | no |  | Address Addition. Requires street_name if the value is not NULL. |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country ID. Country ID from bexio_list_countries or bexio_search_countries. |
| `mail` | string | no |  | Mail. Main email address. |
| `mail_second` | string | no |  | Mail Second. Second email address. |
| `phone_fixed` | string | no |  | Phone Fixed. Landline phone number. |
| `phone_fixed_second` | string | no |  | Phone Fixed Second. Second landline phone number. |
| `phone_mobile` | string | no |  | Phone Mobile. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | URL. Website address. |
| `skype_name` | string | no |  | Skype Name. Skype name. |
| `remarks` | string | no |  | Remarks. Internal remarks. |
| `language_id` | string | no |  | Language ID. Language ID from bexio_list_languages. |
| `contact_group_ids` | string | no |  | Contact Group IDs. Contact group IDs from bexio_list_contact_groups. Comma-separated numeric IDs, e.g. 1,2. |
| `contact_branch_ids` | string | no |  | Contact Branch IDs. Contact sector IDs from bexio_list_contact_sectors. Comma-separated numeric IDs, e.g. 1,2. |
| `user_id` | string | yes |  | User ID. Bexio user responsible for the record. Get it from bexio_get_current_user or bexio_list_users. |
| `owner_id` | string | yes |  | Owner ID. Bexio user who owns the record. Get it from bexio_get_current_user or bexio_list_users. |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `bexio_update_contact`

**Update Contact.** Changes only the given fields on an existing contact (company or person); omitted fields keep their value. To empty a field, name it in clear_fields. nr must be numeric and cannot be cleared; automatic numbering only applies when nr is left empty on create. Required fields Bexio needs on edit are read from the current contact. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Numeric contact ID. Find it with bexio_search_contacts or bexio_list_contacts. |
| `nr` | string | no |  | Number. New contact number, digits only (e.g. 1042). Leave empty to keep the current one. It cannot be cleared. |
| `contact_type_id` | string | no |  | Contact Type. Change between company and person. Leave empty to keep it. One of `"1"`, `"2"`. |
| `name_1` | string | no |  | Name 1. Company name, or the last name of a person. |
| `name_2` | string | no |  | Name 2. Company addition, or the first name of a person. |
| `salutation_id` | string | no |  | Salutation ID. Salutation ID from bexio_list_salutations. |
| `salutation_form` | number | no |  | Salutation Form. Salutation form ID (letter greeting style). |
| `title_id` | string | no |  | Title ID. Title ID from bexio_list_titles. |
| `birthday` | string | no |  | Birthday. Format YYYY-MM-DD. |
| `street_name` | string | no |  | Street Name. Is required if house_number or address_addition are not NULL. |
| `house_number` | string | no |  | House Number. Requires street_name if the value is not NULL. |
| `address_addition` | string | no |  | Address Addition. Requires street_name if the value is not NULL. |
| `postcode` | string | no |  | Postcode. Postal code. |
| `city` | string | no |  | City. City. |
| `country_id` | string | no |  | Country ID. Country ID from bexio_list_countries or bexio_search_countries. |
| `mail` | string | no |  | Mail. Main email address. |
| `mail_second` | string | no |  | Mail Second. Second email address. |
| `phone_fixed` | string | no |  | Phone Fixed. Landline phone number. |
| `phone_fixed_second` | string | no |  | Phone Fixed Second. Second landline phone number. |
| `phone_mobile` | string | no |  | Phone Mobile. Mobile phone number. |
| `fax` | string | no |  | Fax. Fax number. |
| `url` | string | no |  | URL. Website address. |
| `skype_name` | string | no |  | Skype Name. Skype name. |
| `remarks` | string | no |  | Remarks. Internal remarks. |
| `language_id` | string | no |  | Language ID. Language ID from bexio_list_languages. |
| `contact_group_ids` | string | no |  | Contact Group IDs. Contact group IDs from bexio_list_contact_groups. Comma-separated numeric IDs, e.g. 1,2. |
| `contact_branch_ids` | string | no |  | Contact Branch IDs. Contact sector IDs from bexio_list_contact_sectors. Comma-separated numeric IDs, e.g. 1,2. |
| `user_id` | string | no |  | User ID. Bexio user responsible for the record. Get it from bexio_get_current_user or bexio_list_users. |
| `owner_id` | string | no |  | Owner ID. Bexio user who owns the record. Get it from bexio_get_current_user or bexio_list_users. |
| `clear_fields` | string | no |  | Fields to Clear. Comma-separated field names to empty on the record, e.g. mail_second,fax. They are sent as null. Fields not listed and left blank keep their current value. Allowed: name_2, salutation_id, salutation_form, title_id, birthday, street_name, house_number, address_addition, postcode, city, country_id, m… |

Output fields:

- `id`: ID
- `nr`: Number
- `contact_type_id`: Contact Type ID
- `name_1`: Name 1
- `name_2`: Name 2
- `salutation_id`: Salutation ID
- `salutation_form`: Salutation Form (number)
- `title_id`: Title ID
- `birthday`: Birthday (date)
- `address`: Address
- `street_name`: Street Name
- `house_number`: House Number
- `address_addition`: Address Addition
- `postcode`: Postcode
- `city`: City
- `country_id`: Country ID
- `mail`: Mail (email)
- `mail_second`: Mail Second (email)
- `phone_fixed`: Phone Fixed
- `phone_fixed_second`: Phone Fixed Second
- `phone_mobile`: Phone Mobile
- `fax`: Fax
- `url`: URL
- `skype_name`: Skype Name
- `remarks`: Remarks
- `language_id`: Language ID
- `is_lead`: Is Lead (boolean)
- `contact_group_ids`: Contact Group Ids
- `contact_branch_ids`: Contact Branch Ids
- `user_id`: User ID
- `owner_id`: Owner ID
- `updated_at`: Updated At (datetime)
- `profile_image`: Profile Image

### `bexio_delete_contact`

**Delete Contact.** Marks a contact as deleted in Bexio. It disappears from lists and searches; bexio_restore_contact brings it back. A second call on the same contact fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Numeric contact ID. Find it with bexio_search_contacts or bexio_list_contacts. |

Output fields:

- `success`: Success (boolean)

### `bexio_restore_contact`

**Restore Contact.** Restores a contact previously deleted with bexio_delete_contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Numeric contact ID. Find it with bexio_search_contacts or bexio_list_contacts. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_contact_groups`

**List Contact Groups.** Lists contact groups in Bexio; pass order_by=id_desc for newest first. Use the IDs in contact_group_ids on contacts. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].uuid`: UUID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_contact_sectors`

**List Contact Sectors.** Lists contact sectors (branches) in Bexio; pass order_by=id_desc for newest first. Use the IDs in contact_branch_ids on contacts. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_salutations`

**List Salutations.** Lists salutations in Bexio. Use the IDs as salutation_id on persons. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_titles`

**List Titles.** Lists titles in Bexio; pass order_by=id_desc for newest first. Use the IDs as title_id on persons. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_contact_relations`

**List Contact Relations.** Lists contact relations (links between a company and its persons) in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].description`: Description
- `items[].updated_at`: Updated At (datetime)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_create_contact_relation`

**Create Contact Relation.** Links two contacts, typically a person (contact_sub_id) to a company (contact_id). Each call creates another relation. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. Main contact ID (usually the company). Find it with bexio_search_contacts. |
| `contact_sub_id` | string | yes |  | Contact Sub ID. Related contact ID (usually the person). Find it with bexio_search_contacts. |
| `description` | string | no |  | Description. Free-text description. |

Output fields:

- `id`: ID
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `description`: Description
- `updated_at`: Updated At (datetime)

### `bexio_list_items`

**List Items.** Lists items (products and services) in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].user_id`: User ID
- `items[].article_type_id`: Article Type ID
- `items[].contact_id`: Contact ID
- `items[].deliverer_code`: Deliverer Code
- `items[].deliverer_name`: Deliverer Name
- `items[].deliverer_description`: Deliverer Description
- `items[].intern_code`: Intern Code
- `items[].intern_name`: Intern Name
- `items[].intern_description`: Intern Description
- `items[].purchase_price`: Purchase Price
- `items[].sale_price`: Sale Price
- `items[].purchase_total`: Purchase Total (number)
- `items[].sale_total`: Sale Total (number)
- `items[].currency_id`: Currency ID
- `items[].tax_income_id`: Tax Income ID
- `items[].tax_id`: Tax ID
- `items[].tax_expense_id`: Tax Expense ID
- `items[].unit_id`: Unit ID
- `items[].is_stock`: Is Stock (boolean)
- `items[].stock_id`: Stock ID
- `items[].stock_place_id`: Stock Place ID
- `items[].stock_nr`: Stock Number (number)
- `items[].stock_min_nr`: Stock Min Number (number)
- `items[].stock_reserved_nr`: Stock Reserved Number (number)
- `items[].stock_available_nr`: Stock Available Number (number)
- `items[].stock_picked_nr`: Stock Picked Number (number)
- `items[].stock_disposed_nr`: Stock Disposed Number (number)
- `items[].stock_ordered_nr`: Stock Ordered Number (number)
- `items[].width`: Width (number)
- `items[].height`: Height (number)
- `items[].weight`: Weight (number)
- `items[].volume`: Volume (number)
- `items[].html_text`: Html Text
- `items[].remarks`: Remarks
- `items[].delivery_price`: Delivery Price (number)
- `items[].article_group_id`: Article Group ID
- `items[].account_id`: Account ID
- `items[].expense_account_id`: Expense Account ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_items`

**Search Items.** Finds items (products and services) matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: intern_name, intern_code. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].user_id`: User ID
- `items[].article_type_id`: Article Type ID
- `items[].contact_id`: Contact ID
- `items[].deliverer_code`: Deliverer Code
- `items[].deliverer_name`: Deliverer Name
- `items[].deliverer_description`: Deliverer Description
- `items[].intern_code`: Intern Code
- `items[].intern_name`: Intern Name
- `items[].intern_description`: Intern Description
- `items[].purchase_price`: Purchase Price
- `items[].sale_price`: Sale Price
- `items[].purchase_total`: Purchase Total (number)
- `items[].sale_total`: Sale Total (number)
- `items[].currency_id`: Currency ID
- `items[].tax_income_id`: Tax Income ID
- `items[].tax_id`: Tax ID
- `items[].tax_expense_id`: Tax Expense ID
- `items[].unit_id`: Unit ID
- `items[].is_stock`: Is Stock (boolean)
- `items[].stock_id`: Stock ID
- `items[].stock_place_id`: Stock Place ID
- `items[].stock_nr`: Stock Number (number)
- `items[].stock_min_nr`: Stock Min Number (number)
- `items[].stock_reserved_nr`: Stock Reserved Number (number)
- `items[].stock_available_nr`: Stock Available Number (number)
- `items[].stock_picked_nr`: Stock Picked Number (number)
- `items[].stock_disposed_nr`: Stock Disposed Number (number)
- `items[].stock_ordered_nr`: Stock Ordered Number (number)
- `items[].width`: Width (number)
- `items[].height`: Height (number)
- `items[].weight`: Weight (number)
- `items[].volume`: Volume (number)
- `items[].html_text`: Html Text
- `items[].remarks`: Remarks
- `items[].delivery_price`: Delivery Price (number)
- `items[].article_group_id`: Article Group ID
- `items[].account_id`: Account ID
- `items[].expense_account_id`: Expense Account ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_item`

**Get Item.** Fetches one item by its numeric ID with all fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article_id` | string | yes |  | Item ID. Numeric item (article) ID. Find it with bexio_search_items or bexio_list_items. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `article_type_id`: Article Type ID
- `contact_id`: Contact ID
- `deliverer_code`: Deliverer Code
- `deliverer_name`: Deliverer Name
- `deliverer_description`: Deliverer Description
- `intern_code`: Intern Code
- `intern_name`: Intern Name
- `intern_description`: Intern Description
- `purchase_price`: Purchase Price
- `sale_price`: Sale Price
- `purchase_total`: Purchase Total (number)
- `sale_total`: Sale Total (number)
- `currency_id`: Currency ID
- `tax_income_id`: Tax Income ID
- `tax_id`: Tax ID
- `tax_expense_id`: Tax Expense ID
- `unit_id`: Unit ID
- `is_stock`: Is Stock (boolean)
- `stock_id`: Stock ID
- `stock_place_id`: Stock Place ID
- `stock_nr`: Stock Number (number)
- `stock_min_nr`: Stock Min Number (number)
- `stock_reserved_nr`: Stock Reserved Number (number)
- `stock_available_nr`: Stock Available Number (number)
- `stock_picked_nr`: Stock Picked Number (number)
- `stock_disposed_nr`: Stock Disposed Number (number)
- `stock_ordered_nr`: Stock Ordered Number (number)
- `width`: Width (number)
- `height`: Height (number)
- `weight`: Weight (number)
- `volume`: Volume (number)
- `html_text`: Html Text
- `remarks`: Remarks
- `delivery_price`: Delivery Price (number)
- `article_group_id`: Article Group ID
- `account_id`: Account ID
- `expense_account_id`: Expense Account ID

### `bexio_create_item`

**Create Item.** Creates a product or service item. Check bexio_search_items first; each call creates a new item. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |
| `article_type_id` | string | yes |  | Article Type ID. Item type: 1 = physical product, 2 = service. |
| `contact_id` | string | no |  | Contact ID. Supplier contact ID from bexio_search_contacts. |
| `deliverer_code` | string | no |  | Deliverer Code. Supplier item code. |
| `deliverer_name` | string | no |  | Deliverer Name. Supplier item name. |
| `deliverer_description` | string | no |  | Deliverer Description. Supplier item description. |
| `intern_code` | string | no |  | Intern Code. Item code (SKU), unique per item. |
| `intern_name` | string | yes |  | Intern Name. Item name used inside Bexio and on documents. |
| `intern_description` | string | no |  | Intern Description. Item description used on documents. |
| `purchase_price` | string | no |  | Purchase Price. Purchase price as a decimal string, e.g. 12.50. |
| `sale_price` | string | no |  | Sale Price. Sale price as a decimal string, e.g. 19.90. |
| `purchase_total` | number | no |  | Purchase Total. Purchase price total as a number. |
| `sale_total` | number | no |  | Sale Total. Sale price total as a number. |
| `currency_id` | string | no |  | Currency ID. Currency ID from bexio_list_currencies. |
| `tax_income_id` | string | no |  | Tax Income ID. Sales tax ID from bexio_list_taxes. |
| `tax_expense_id` | string | no |  | Tax Expense ID. Purchase tax ID from bexio_list_taxes. |
| `unit_id` | string | no |  | Unit ID. Unit ID from bexio_list_units. |
| `is_stock` | string | no |  | Is Stock. Whether the item is stock-managed. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `stock_id` | string | no |  | Stock ID. References a stock location object. |
| `stock_place_id` | string | no |  | Stock Place ID. References a stock area object. |
| `stock_nr` | number | no |  | Stock Number. Please note that the stock number can only be set if no bookings for this product have been made. |
| `stock_min_nr` | number | no |  | Stock Min Number. Minimum stock level. |
| `width` | number | no |  | Width. Width as a whole number. |
| `height` | number | no |  | Height. Height as a whole number. |
| `weight` | number | no |  | Weight. Weight as a whole number. |
| `volume` | number | no |  | Volume. Volume as a whole number. |
| `html_text` | string | no |  | Html Text. Long item description as HTML. |
| `remarks` | string | no |  | Remarks. Internal remarks. |
| `delivery_price` | number | no |  | Delivery Price. Delivery price as a number. |
| `article_group_id` | string | no |  | Article Group ID. Numeric Bexio Article Group ID. |
| `account_id` | string | no |  | Account ID. Revenue account ID from bexio_search_accounts. |
| `expense_account_id` | string | no |  | Expense Account ID. Expense account ID from bexio_search_accounts. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `article_type_id`: Article Type ID
- `contact_id`: Contact ID
- `deliverer_code`: Deliverer Code
- `deliverer_name`: Deliverer Name
- `deliverer_description`: Deliverer Description
- `intern_code`: Intern Code
- `intern_name`: Intern Name
- `intern_description`: Intern Description
- `purchase_price`: Purchase Price
- `sale_price`: Sale Price
- `purchase_total`: Purchase Total (number)
- `sale_total`: Sale Total (number)
- `currency_id`: Currency ID
- `tax_income_id`: Tax Income ID
- `tax_id`: Tax ID
- `tax_expense_id`: Tax Expense ID
- `unit_id`: Unit ID
- `is_stock`: Is Stock (boolean)
- `stock_id`: Stock ID
- `stock_place_id`: Stock Place ID
- `stock_nr`: Stock Number (number)
- `stock_min_nr`: Stock Min Number (number)
- `stock_reserved_nr`: Stock Reserved Number (number)
- `stock_available_nr`: Stock Available Number (number)
- `stock_picked_nr`: Stock Picked Number (number)
- `stock_disposed_nr`: Stock Disposed Number (number)
- `stock_ordered_nr`: Stock Ordered Number (number)
- `width`: Width (number)
- `height`: Height (number)
- `weight`: Weight (number)
- `volume`: Volume (number)
- `html_text`: Html Text
- `remarks`: Remarks
- `delivery_price`: Delivery Price (number)
- `article_group_id`: Article Group ID
- `account_id`: Account ID
- `expense_account_id`: Expense Account ID

### `bexio_update_item`

**Update Item.** Changes only the given fields of an existing item; omitted fields keep their value. Numbers can be set to 0. Stock management (is_stock) can only be set at creation. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article_id` | string | yes |  | Item ID. Numeric item (article) ID. Find it with bexio_search_items or bexio_list_items. |
| `user_id` | string | no |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |
| `contact_id` | string | no |  | Contact ID. Supplier contact ID from bexio_search_contacts. |
| `deliverer_code` | string | no |  | Deliverer Code. Supplier item code. |
| `deliverer_name` | string | no |  | Deliverer Name. Supplier item name. |
| `deliverer_description` | string | no |  | Deliverer Description. Supplier item description. |
| `intern_code` | string | no |  | Intern Code. Item code (SKU), unique per item. |
| `intern_name` | string | no |  | Intern Name. Item name used inside Bexio and on documents. |
| `intern_description` | string | no |  | Intern Description. Item description used on documents. |
| `purchase_price` | string | no |  | Purchase Price. Purchase price as a decimal string, e.g. 12.50. |
| `sale_price` | string | no |  | Sale Price. Sale price as a decimal string, e.g. 19.90. |
| `purchase_total` | number | no |  | Purchase Total. Purchase price total as a number. |
| `sale_total` | number | no |  | Sale Total. Sale price total as a number. |
| `currency_id` | string | no |  | Currency ID. Currency ID from bexio_list_currencies. |
| `tax_income_id` | string | no |  | Tax Income ID. Sales tax ID from bexio_list_taxes. |
| `tax_expense_id` | string | no |  | Tax Expense ID. Purchase tax ID from bexio_list_taxes. |
| `unit_id` | string | no |  | Unit ID. Unit ID from bexio_list_units. |
| `stock_id` | string | no |  | Stock ID. References a stock location object. |
| `stock_place_id` | string | no |  | Stock Place ID. References a stock area object. |
| `stock_nr` | number | no |  | Stock Number. Please note that the stock number can only be set if no bookings for this product have been made. |
| `stock_min_nr` | number | no |  | Stock Min Number. Minimum stock level. |
| `width` | number | no |  | Width. Width as a whole number. |
| `height` | number | no |  | Height. Height as a whole number. |
| `weight` | number | no |  | Weight. Weight as a whole number. |
| `volume` | number | no |  | Volume. Volume as a whole number. |
| `html_text` | string | no |  | Html Text. Long item description as HTML. |
| `remarks` | string | no |  | Remarks. Internal remarks. |
| `delivery_price` | number | no |  | Delivery Price. Delivery price as a number. |
| `article_group_id` | string | no |  | Article Group ID. Numeric Bexio Article Group ID. |
| `account_id` | string | no |  | Account ID. Revenue account ID from bexio_search_accounts. |
| `expense_account_id` | string | no |  | Expense Account ID. Expense account ID from bexio_search_accounts. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `article_type_id`: Article Type ID
- `contact_id`: Contact ID
- `deliverer_code`: Deliverer Code
- `deliverer_name`: Deliverer Name
- `deliverer_description`: Deliverer Description
- `intern_code`: Intern Code
- `intern_name`: Intern Name
- `intern_description`: Intern Description
- `purchase_price`: Purchase Price
- `sale_price`: Sale Price
- `purchase_total`: Purchase Total (number)
- `sale_total`: Sale Total (number)
- `currency_id`: Currency ID
- `tax_income_id`: Tax Income ID
- `tax_id`: Tax ID
- `tax_expense_id`: Tax Expense ID
- `unit_id`: Unit ID
- `is_stock`: Is Stock (boolean)
- `stock_id`: Stock ID
- `stock_place_id`: Stock Place ID
- `stock_nr`: Stock Number (number)
- `stock_min_nr`: Stock Min Number (number)
- `stock_reserved_nr`: Stock Reserved Number (number)
- `stock_available_nr`: Stock Available Number (number)
- `stock_picked_nr`: Stock Picked Number (number)
- `stock_disposed_nr`: Stock Disposed Number (number)
- `stock_ordered_nr`: Stock Ordered Number (number)
- `width`: Width (number)
- `height`: Height (number)
- `weight`: Weight (number)
- `volume`: Volume (number)
- `html_text`: Html Text
- `remarks`: Remarks
- `delivery_price`: Delivery Price (number)
- `article_group_id`: Article Group ID
- `account_id`: Account ID
- `expense_account_id`: Expense Account ID

### `bexio_delete_item`

**Delete Item.** Permanently deletes an item. A second call fails because the item is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `article_id` | string | yes |  | Item ID. Numeric item (article) ID. Find it with bexio_search_items or bexio_list_items. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_units`

**List Units.** Lists units of measure in Bexio. Use the IDs as unit_id on items and positions. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_invoices`

**List Invoices.** Lists sales invoices in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total_received_payments`: Total Received Payments
- `items[].total_credit_vouchers`: Total Credit Vouchers
- `items[].total_remaining_payments`: Total Remaining Payments
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].is_valid_to`: Is Valid To (date)
- `items[].contact_address`: Contact Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].reference`: Reference
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].updated_at`: Updated At (datetime)
- `items[].esr_id`: Esr ID
- `items[].qr_invoice_id`: Qr Invoice ID
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_invoices`

**Search Invoices.** Finds sales invoices matching one or two field criteria (operators like, =, >, in, is_null, ...). kb_item_status_id: 7 draft, 8 pending, 9 paid, 16 partial, 19 cancelled. Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: id, kb_item_status_id, document_nr, title, contact_id, contact_sub_id, user_id, currency_id, total_gross, total_net, total, is_valid_from, is_valid_to, updated_at. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total_received_payments`: Total Received Payments
- `items[].total_credit_vouchers`: Total Credit Vouchers
- `items[].total_remaining_payments`: Total Remaining Payments
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].is_valid_to`: Is Valid To (date)
- `items[].contact_address`: Contact Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].reference`: Reference
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].updated_at`: Updated At (datetime)
- `items[].esr_id`: Esr ID
- `items[].qr_invoice_id`: Qr Invoice ID
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_invoice`

**Get Invoice.** Fetches one sales invoice by its numeric ID with all fields. Includes positions and totals. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_create_invoice`

**Create Invoice.** Creates a draft sales invoice for a customer, with optional positions given as a JSON array. Issue it with bexio_issue_invoice, then email it with bexio_send_invoice. Each call creates a new invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Can not be used if “automatic numbering” is activated in frontend-settings. Required if “automatic numbering” deactivated. https://help.bexio.com/s/article/000001784. |
| `title` | string | no |  | Title. Document title shown on the PDF. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. Optional contact person ID at the customer. |
| `user_id` | string | yes |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |
| `pr_project_id` | string | no |  | Pr Project ID. Project ID from bexio_search_projects. |
| `logopaper_id` | string | no |  | Logopaper ID. Numeric Bexio Logopaper ID. |
| `language_id` | string | no |  | Language ID. Language ID from bexio_list_languages. |
| `bank_account_id` | string | no |  | Bank Account ID. References a bank account object. |
| `currency_id` | string | no |  | Currency ID. Currency ID from bexio_list_currencies. |
| `payment_type_id` | string | no |  | Payment Type ID. Payment type ID from bexio_list_payment_types. |
| `header` | string | no |  | Header. Text printed above the positions. |
| `footer` | string | no |  | Footer. Text printed below the positions. |
| `mwst_is_net` | string | no |  | Mwst Is Net. Only applies when mwst_type is 0. No: taxes are included in the total. Yes: taxes are added to the total. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `show_position_taxes` | string | no |  | Show Position Taxes. Show Position Taxes. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `is_valid_from` | string | no |  | Is Valid From. Document date. Format YYYY-MM-DD. |
| `is_valid_to` | string | no |  | Is Valid To. Format YYYY-MM-DD. |
| `contact_address_manual` | string | no |  | Contact Address Manual. This field can be used to set a contact address manually. If not in use or null the invoice address of the contact will be taken. |
| `reference` | string | no |  | Reference. Customer reference shown on the document. |
| `api_reference` | string | no |  | Api Reference. This field can only be read and edited by the api. It can be used to save references to other systems. |
| `template_slug` | string | no |  | Template Slug. References a document template slug. |
| `mwst_type` | string | no |  | VAT Mode. How position prices treat VAT: 0 = prices include VAT, 1 = VAT is added on top of the prices, 2 = VAT exempt (no VAT). Bexio defaults to 2 (exempt) when omitted, so set this for taxable documents. One of `"0"`, `"1"`, `"2"`. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions. Example custom line: [{"type":"KbPositionCustom","amount":"1","unit_price":"100.00","tax_id":3,"text":"Consulting"}]. Article line: {"type":"KbPositionArticle","article_id":1,"amount":"2"}. Tax IDs come from bexio_list_taxes (types=sales_tax, scope=active). |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_issue_invoice`

**Issue Invoice.** Issues a draft invoice so it becomes pending and can be sent or paid. bexio_revert_invoice_to_draft undoes it. Fails if the invoice is not a draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `success`: Success (boolean)

### `bexio_revert_invoice_to_draft`

**Revert Invoice to Draft.** Reverts an issued invoice without payments back to draft so it can be edited. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `success`: Success (boolean)

### `bexio_mark_invoice_sent`

**Mark Invoice as Sent.** Marks an issued invoice as sent without emailing it, e.g. after it was delivered by post. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `success`: Success (boolean)

### `bexio_send_invoice`

**Send Invoice.** Emails the invoice to a recipient through Bexio. The message must contain the placeholder [Network Link]. Each call sends another email, so do not retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `recipient_email` | string | yes |  | Recipient Email. Recipient email address. |
| `subject` | string | yes |  | Subject. Email subject line. |
| `message` | string | yes |  | Message. Email body. Must contain the placeholder [Network Link]. |
| `mark_as_open` | string | no |  | Mark As Open. Set to yes to mark the document as open (issued) when sending. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `attach_pdf` | string | no |  | Attach PDF. Set to yes to attach the PDF. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)

### `bexio_cancel_invoice`

**Cancel Invoice.** Cancels an issued invoice. The invoice stays on record as cancelled and cannot be reopened. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `success`: Success (boolean)

### `bexio_delete_invoice`

**Delete Invoice.** Permanently deletes an invoice (normally only drafts). A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `success`: Success (boolean)

### `bexio_copy_invoice`

**Copy Invoice.** Creates a new draft invoice copied from an existing one, for the given customer. Each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. Optional contact person ID at the customer. |
| `is_valid_from` | string | no |  | Is Valid From. Document date. Format YYYY-MM-DD. |
| `title` | string | no |  | Title. Document title shown on the PDF. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_get_invoice_pdf`

**Get Invoice PDF.** Renders the invoice as a PDF and returns it as a file. Use bexio_send_invoice instead to email it. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)
- `mime_type`: MIME Type

### `bexio_list_invoice_payments`

**List Invoice Payments.** Lists payments recorded on an invoice in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].date`: Date (date)
- `items[].value`: Value
- `items[].bank_account_id`: Bank Account ID
- `items[].title`: Title (number)
- `items[].payment_service_id`: Payment Service ID
- `items[].is_client_account_redemption`: Is Client Account Redemption (boolean)
- `items[].is_cash_discount`: Is Cash Discount (boolean)
- `items[].kb_invoice_id`: Kb Invoice ID
- `items[].kb_credit_voucher_id`: Kb Credit Voucher ID
- `items[].kb_bill_id`: Kb Bill ID
- `items[].kb_credit_voucher_text`: Kb Credit Voucher Text
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_create_invoice_payment`

**Record Invoice Payment.** Records a received payment against an issued invoice. This books the payment in Bexio; it does not move money. Each call records another payment, so check bexio_list_invoice_payments before retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `date` | string | yes |  | Date. Payment date. Format YYYY-MM-DD. |
| `value` | string | yes |  | Value. Amount received as a decimal string, e.g. 100.00. |
| `bank_account_id` | string | no |  | Bank Account ID. Bank account ID the payment was received on. Leave empty to use the default. |

Output fields:

- `id`: ID
- `date`: Date (date)
- `value`: Value
- `bank_account_id`: Bank Account ID
- `title`: Title (number)
- `payment_service_id`: Payment Service ID
- `is_client_account_redemption`: Is Client Account Redemption (boolean)
- `is_cash_discount`: Is Cash Discount (boolean)
- `kb_invoice_id`: Kb Invoice ID
- `kb_credit_voucher_id`: Kb Credit Voucher ID
- `kb_bill_id`: Kb Bill ID
- `kb_credit_voucher_text`: Kb Credit Voucher Text

### `bexio_delete_invoice_payment`

**Delete Invoice Payment.** Deletes a payment recorded on an invoice, reopening the amount. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `payment_id` | string | yes |  | Payment ID. Numeric payment ID. Find it with bexio_list_invoice_payments. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_invoice_reminders`

**List Invoice Reminders.** Lists all payment reminders of an invoice in one call (no paging). Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].kb_invoice_id`: Kb Invoice ID
- `items[].title`: Title
- `items[].is_valid_from`: Is Valid From (date)
- `items[].is_valid_to`: Is Valid To (date)
- `items[].reminder_period_in_days`: Reminder Period In Days (number)
- `items[].reminder_level`: Reminder Level (number)
- `items[].show_positions`: Show Positions (boolean)
- `items[].remaining_price`: Remaining Price
- `items[].received_total`: Received Total
- `items[].is_sent`: Is Sent (boolean)
- `items[].header`: Header
- `items[].footer`: Footer
- `count`: Count (number)

### `bexio_create_invoice_reminder`

**Create Invoice Reminder.** Creates the next payment reminder level for an overdue invoice. Each call creates another reminder. Send it with bexio_send_invoice_reminder. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |

Output fields:

- `id`: ID
- `kb_invoice_id`: Kb Invoice ID
- `title`: Title
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `reminder_period_in_days`: Reminder Period In Days (number)
- `reminder_level`: Reminder Level (number)
- `show_positions`: Show Positions (boolean)
- `remaining_price`: Remaining Price
- `received_total`: Received Total
- `is_sent`: Is Sent (boolean)
- `header`: Header
- `footer`: Footer

### `bexio_send_invoice_reminder`

**Send Invoice Reminder.** Emails the payment reminder to a recipient through Bexio. The message must contain the placeholder [Network Link]. Each call sends another email, so do not retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `invoice_id` | string | yes |  | Invoice ID. Numeric invoice ID. Find it with bexio_search_invoices or bexio_list_invoices. |
| `reminder_id` | string | yes |  | Reminder ID. Numeric reminder ID. Find it with bexio_list_invoice_reminders. |
| `recipient_email` | string | yes |  | Recipient Email. Recipient email address. |
| `subject` | string | yes |  | Subject. Email subject line. |
| `message` | string | yes |  | Message. Email body. Must contain the placeholder [Network Link]. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_quotes`

**List Quotes.** Lists quotes (offers) in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].is_valid_until`: Is Valid Until (date)
- `items[].contact_address`: Contact Address
- `items[].delivery_address_type`: Delivery Address Type (number)
- `items[].delivery_address`: Delivery Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `items[].show_total`: Show Total (boolean)
- `items[].updated_at`: Updated At (datetime)
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_quotes`

**Search Quotes.** Finds quotes (offers) matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: id, kb_item_status_id, document_nr, title, contact_id, contact_sub_id, user_id, currency_id, total_gross, total_net, total, is_valid_from, is_valid_to, is_valid_until, updated_at. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].is_valid_until`: Is Valid Until (date)
- `items[].contact_address`: Contact Address
- `items[].delivery_address_type`: Delivery Address Type (number)
- `items[].delivery_address`: Delivery Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `items[].show_total`: Show Total (boolean)
- `items[].updated_at`: Updated At (datetime)
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_quote`

**Get Quote.** Fetches one quote by its numeric ID with all fields. Includes positions and totals. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_until`: Is Valid Until (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `show_total`: Show Total (boolean)
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_create_quote`

**Create Quote.** Creates a draft quote (offer) for a customer, with optional positions given as a JSON array. Issue it with bexio_issue_quote and email it with bexio_send_quote. Each call creates a new quote. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Can not be used if “automatic numbering” is activated in frontend-settings. Required if “automatic numbering” deactivated. https://help.bexio.com/s/article/000001784. |
| `title` | string | no |  | Title. Document title shown on the PDF. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. Optional contact person ID at the customer. |
| `user_id` | string | yes |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |
| `pr_project_id` | string | no |  | Pr Project ID. Project ID from bexio_search_projects. |
| `logopaper_id` | string | no |  | Logopaper ID. Numeric Bexio Logopaper ID. |
| `language_id` | string | no |  | Language ID. Language ID from bexio_list_languages. |
| `bank_account_id` | string | no |  | Bank Account ID. References a bank account object. |
| `currency_id` | string | no |  | Currency ID. Currency ID from bexio_list_currencies. |
| `payment_type_id` | string | no |  | Payment Type ID. Payment type ID from bexio_list_payment_types. |
| `header` | string | no |  | Header. Text printed above the positions. |
| `footer` | string | no |  | Footer. Text printed below the positions. |
| `mwst_is_net` | string | no |  | Mwst Is Net. Only applies when mwst_type is 0. No: taxes are included in the total. Yes: taxes are added to the total. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `show_position_taxes` | string | no |  | Show Position Taxes. Show Position Taxes. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `is_valid_from` | string | no |  | Is Valid From. Document date. Format YYYY-MM-DD. |
| `is_valid_until` | string | no |  | Is Valid Until. Format YYYY-MM-DD. |
| `contact_address_manual` | string | no |  | Contact Address Manual. This field can be used to set a contact address manually. If not in use or null the invoice address of the contact will be taken. |
| `delivery_address_type` | number | no |  | Delivery Address Type. \| value \| description \| \|-------\|-------------\| \| 0 \| use invoice address \| \| 1 \| use custom address \|. |
| `delivery_address_manual` | string | no |  | Delivery Address Manual. This field can be used to set a delivery address manually if delivery_address_type is set to 1. If not in use or null the invoice address will be taken. |
| `api_reference` | string | no |  | Api Reference. This field can only be read and edited by the api. It can be used to save references to other systems. |
| `kb_terms_of_payment_template_id` | string | no |  | Kb Terms Of Payment Template ID. Numeric Bexio Kb Terms Of Payment Template ID. |
| `template_slug` | string | no |  | Template Slug. References a document template slug. |
| `mwst_type` | string | no |  | VAT Mode. How position prices treat VAT: 0 = prices include VAT, 1 = VAT is added on top of the prices, 2 = VAT exempt (no VAT). Bexio defaults to 2 (exempt) when omitted, so set this for taxable documents. One of `"0"`, `"1"`, `"2"`. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions. Example custom line: [{"type":"KbPositionCustom","amount":"1","unit_price":"100.00","tax_id":3,"text":"Consulting"}]. Article line: {"type":"KbPositionArticle","article_id":1,"amount":"2"}. Tax IDs come from bexio_list_taxes (types=sales_tax, scope=active). |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_until`: Is Valid Until (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `show_total`: Show Total (boolean)
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_issue_quote`

**Issue Quote.** Issues a draft quote so it can be sent and accepted. Fails if the quote is not a draft. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_revert_quote_issue`

**Revert Quote to Draft.** Reverts an issued quote back to draft so it can be edited. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_accept_quote`

**Accept Quote.** Marks an issued quote as accepted by the customer. Then use bexio_create_order_from_quote or bexio_create_invoice_from_quote. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_decline_quote`

**Decline Quote.** Marks an issued quote as declined by the customer. This is a status marker; the quote is kept. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_mark_quote_sent`

**Mark Quote as Sent.** Marks an issued quote as sent without emailing it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_send_quote`

**Send Quote.** Emails the quote to a recipient through Bexio. The message must contain the placeholder [Network Link]. Each call sends another email, so do not retry blindly. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |
| `recipient_email` | string | yes |  | Recipient Email. Recipient email address. |
| `subject` | string | yes |  | Subject. Email subject line. |
| `message` | string | yes |  | Message. Email body. Must contain the placeholder [Network Link]. |
| `mark_as_open` | string | no |  | Mark As Open. Set to yes to mark the document as open (issued) when sending. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `attach_pdf` | string | no |  | Attach PDF. Set to yes to attach the PDF. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)

### `bexio_copy_quote`

**Copy Quote.** Creates a new draft quote copied from an existing one, for the given customer. Each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. Optional contact person ID at the customer. |
| `is_valid_from` | string | no |  | Is Valid From. Document date. Format YYYY-MM-DD. |
| `title` | string | no |  | Title. Document title shown on the PDF. |
| `pr_project_id` | string | no |  | Pr Project ID. Project ID from bexio_search_projects. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_until`: Is Valid Until (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `kb_terms_of_payment_template_id`: Kb Terms Of Payment Template ID
- `show_total`: Show Total (boolean)
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_get_quote_pdf`

**Get Quote PDF.** Renders the quote as a PDF and returns it as a file. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)
- `mime_type`: MIME Type

### `bexio_create_order_from_quote`

**Create Order from Quote.** Creates a new order from the quote. The quote must be accepted first (bexio_accept_quote); Bexio rejects other quotes with 422. Without positions, every position of the quote is carried over; pass positions to take only some. Each call creates another order. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions to carry over, each {"id": <position id>, "type": "KbPositionArticle" \| "KbPositionCustom" \| ..., "amount": <quantity>}. Leave empty to carry over all positions of the source document. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `is_recurring`: Is Recurring (boolean)
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_create_invoice_from_quote`

**Create Invoice from Quote.** Creates a new invoice from the quote. The quote must be accepted first (bexio_accept_quote); Bexio rejects other quotes with 422. Without positions, every position of the quote is carried over; pass positions to take only some. Each call creates another invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions to carry over, each {"id": <position id>, "type": "KbPositionArticle" \| "KbPositionCustom" \| ..., "amount": <quantity>}. Leave empty to carry over all positions of the source document. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_delete_quote`

**Delete Quote.** Permanently deletes a quote. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `quote_id` | string | yes |  | Quote ID. Numeric quote ID. Find it with bexio_search_quotes or bexio_list_quotes. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_orders`

**List Orders.** Lists sales orders in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].contact_address`: Contact Address
- `items[].delivery_address_type`: Delivery Address Type (number)
- `items[].delivery_address`: Delivery Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].is_recurring`: Is Recurring (boolean)
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].updated_at`: Updated At (datetime)
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_orders`

**Search Orders.** Finds sales orders matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: id, kb_item_status_id, document_nr, title, contact_id, contact_sub_id, user_id, currency_id, total_gross, total_net, total, is_valid_from, is_valid_to, updated_at. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].document_nr`: Document Number
- `items[].title`: Title
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].user_id`: User ID
- `items[].project_id`: Project ID
- `items[].logopaper_id`: Logopaper ID
- `items[].language_id`: Language ID
- `items[].bank_account_id`: Bank Account ID
- `items[].currency_id`: Currency ID
- `items[].payment_type_id`: Payment Type ID
- `items[].header`: Header
- `items[].footer`: Footer
- `items[].total_gross`: Total Gross
- `items[].total_net`: Total Net
- `items[].total_taxes`: Total Taxes
- `items[].total`: Total
- `items[].total_rounding_difference`: Total Rounding Difference (number)
- `items[].mwst_type`: Mwst Type (number)
- `items[].mwst_is_net`: Mwst Is Net (boolean)
- `items[].show_position_taxes`: Show Position Taxes (boolean)
- `items[].is_valid_from`: Is Valid From (date)
- `items[].contact_address`: Contact Address
- `items[].delivery_address_type`: Delivery Address Type (number)
- `items[].delivery_address`: Delivery Address
- `items[].kb_item_status_id`: Kb Item Status ID
- `items[].is_recurring`: Is Recurring (boolean)
- `items[].api_reference`: Api Reference
- `items[].viewed_by_client_at`: Viewed By Client At
- `items[].updated_at`: Updated At (datetime)
- `items[].template_slug`: Template Slug
- `items[].taxs`: Taxs
- `items[].taxs[].percentage`: Percentage
- `items[].taxs[].value`: Value
- `items[].network_link`: Network Link
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_order`

**Get Order.** Fetches one sales order by its numeric ID with all fields. Includes positions and totals. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order_id` | string | yes |  | Order ID. Numeric order ID. Find it with bexio_search_orders or bexio_list_orders. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `is_recurring`: Is Recurring (boolean)
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_create_order`

**Create Order.** Creates a sales order for a customer, with optional positions given as a JSON array. Use bexio_create_order_from_quote when a quote exists. Each call creates a new order. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Can not be used if “automatic numbering” is activated in frontend-settings. Required if “automatic numbering” deactivated. https://help.bexio.com/s/article/000001784. |
| `title` | string | no |  | Title. Document title shown on the PDF. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. Optional contact person ID at the customer. |
| `user_id` | string | yes |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |
| `pr_project_id` | string | no |  | Pr Project ID. Project ID from bexio_search_projects. |
| `logopaper_id` | string | no |  | Logopaper ID. Numeric Bexio Logopaper ID. |
| `language_id` | string | no |  | Language ID. Language ID from bexio_list_languages. |
| `bank_account_id` | string | no |  | Bank Account ID. References a bank account object. |
| `currency_id` | string | no |  | Currency ID. Currency ID from bexio_list_currencies. |
| `payment_type_id` | string | no |  | Payment Type ID. Payment type ID from bexio_list_payment_types. |
| `header` | string | no |  | Header. Text printed above the positions. |
| `footer` | string | no |  | Footer. Text printed below the positions. |
| `mwst_is_net` | string | no |  | Mwst Is Net. Only applies when mwst_type is 0. No: taxes are included in the total. Yes: taxes are added to the total. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `show_position_taxes` | string | no |  | Show Position Taxes. Show Position Taxes. Leave empty for Bexio's default. One of `"yes"`, `"no"`. |
| `is_valid_from` | string | no |  | Is Valid From. Document date. Format YYYY-MM-DD. |
| `contact_address_manual` | string | no |  | Contact Address Manual. This field can be used to set a contact address manually. If not in use or null the invoice address of the contact will be taken. |
| `delivery_address_type` | number | no |  | Delivery Address Type. \| value \| description \| \|-------\|-------------\| \| 0 \| use invoice address \| \| 1 \| use custom address \|. |
| `delivery_address_manual` | string | no |  | Delivery Address Manual. This field can be used to set a delivery address manually if delivery_address_type is set to 1. If not in use or null the invoice address will be taken. |
| `api_reference` | string | no |  | Api Reference. This field can only be read and edited by the api. It can be used to save references to other systems. |
| `template_slug` | string | no |  | Template Slug. References a document template slug. |
| `mwst_type` | string | no |  | VAT Mode. How position prices treat VAT: 0 = prices include VAT, 1 = VAT is added on top of the prices, 2 = VAT exempt (no VAT). Bexio defaults to 2 (exempt) when omitted, so set this for taxable documents. One of `"0"`, `"1"`, `"2"`. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions. Example custom line: [{"type":"KbPositionCustom","amount":"1","unit_price":"100.00","tax_id":3,"text":"Consulting"}]. Article line: {"type":"KbPositionArticle","article_id":1,"amount":"2"}. Tax IDs come from bexio_list_taxes (types=sales_tax, scope=active). |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `contact_address`: Contact Address
- `delivery_address_type`: Delivery Address Type (number)
- `delivery_address`: Delivery Address
- `kb_item_status_id`: Kb Item Status ID
- `is_recurring`: Is Recurring (boolean)
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_get_order_pdf`

**Get Order PDF.** Renders the sales order as a PDF and returns it as a file. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order_id` | string | yes |  | Order ID. Numeric order ID. Find it with bexio_search_orders or bexio_list_orders. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)
- `mime_type`: MIME Type

### `bexio_create_invoice_from_order`

**Create Invoice from Order.** Creates a new invoice from the order. Without positions, every position of the order is carried over; pass positions to take only some. Each call creates another invoice. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order_id` | string | yes |  | Order ID. Numeric order ID. Find it with bexio_search_orders or bexio_list_orders. |
| `positions` | JSON | no |  | Positions. Optional JSON array of positions to carry over, each {"id": <position id>, "type": "KbPositionArticle" \| "KbPositionCustom" \| ..., "amount": <quantity>}. Leave empty to carry over all positions of the source document. |

Output fields:

- `id`: ID
- `document_nr`: Document Number
- `title`: Title
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `user_id`: User ID
- `project_id`: Project ID
- `logopaper_id`: Logopaper ID
- `language_id`: Language ID
- `bank_account_id`: Bank Account ID
- `currency_id`: Currency ID
- `payment_type_id`: Payment Type ID
- `header`: Header
- `footer`: Footer
- `total_gross`: Total Gross
- `total_net`: Total Net
- `total_taxes`: Total Taxes
- `total_received_payments`: Total Received Payments
- `total_credit_vouchers`: Total Credit Vouchers
- `total_remaining_payments`: Total Remaining Payments
- `total`: Total
- `total_rounding_difference`: Total Rounding Difference (number)
- `mwst_type`: Mwst Type (number)
- `mwst_is_net`: Mwst Is Net (boolean)
- `show_position_taxes`: Show Position Taxes (boolean)
- `is_valid_from`: Is Valid From (date)
- `is_valid_to`: Is Valid To (date)
- `contact_address`: Contact Address
- `kb_item_status_id`: Kb Item Status ID
- `reference`: Reference
- `api_reference`: Api Reference
- `viewed_by_client_at`: Viewed By Client At
- `updated_at`: Updated At (datetime)
- `esr_id`: Esr ID
- `qr_invoice_id`: Qr Invoice ID
- `template_slug`: Template Slug
- `taxs`: Taxs
- `taxs[].percentage`: Percentage
- `taxs[].value`: Value
- `network_link`: Network Link
- `positions`: Positions
- `positions[].id`: ID
- `positions[].amount`: Amount
- `positions[].amount_reserved`: Amount Reserved
- `positions[].amount_open`: Amount Open
- `positions[].amount_completed`: Amount Completed
- `positions[].unit_id`: Unit ID
- `positions[].account_id`: Account ID
- `positions[].unit_name`: Unit Name
- `positions[].tax_id`: Tax ID
- `positions[].tax_value`: Tax Value
- `positions[].text`: Text
- `positions[].unit_price`: Unit Price
- `positions[].discount_in_percent`: Discount In Percent
- `positions[].position_total`: Position Total
- `positions[].pos`: Pos
- `positions[].internal_pos`: Internal Pos (number)
- `positions[].is_optional`: Is Optional
- `positions[].type`: Type
- `positions[].parent_id`: Parent ID
- `positions[].article_id`: Article ID
- `positions[].show_pos_nr`: Show Pos Number (boolean)

### `bexio_delete_order`

**Delete Order.** Permanently deletes a sales order. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `order_id` | string | yes |  | Order ID. Numeric order ID. Find it with bexio_search_orders or bexio_list_orders. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_projects`

**List Projects.** Lists projects in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].nr`: Number
- `items[].name`: Name
- `items[].start_date`: Start Date (datetime)
- `items[].end_date`: End Date (datetime)
- `items[].comment`: Comment
- `items[].pr_state_id`: Pr State ID
- `items[].pr_project_type_id`: Pr Project Type ID
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].pr_invoice_type_id`: Pr Invoice Type ID
- `items[].pr_invoice_type_amount`: Pr Invoice Type Amount
- `items[].pr_budget_type_id`: Pr Budget Type ID
- `items[].pr_budget_type_amount`: Pr Budget Type Amount
- `items[].user_id`: User ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_projects`

**Search Projects.** Finds projects matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: name, contact_id, pr_state_id. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].nr`: Number
- `items[].name`: Name
- `items[].start_date`: Start Date (datetime)
- `items[].end_date`: End Date (datetime)
- `items[].comment`: Comment
- `items[].pr_state_id`: Pr State ID
- `items[].pr_project_type_id`: Pr Project Type ID
- `items[].contact_id`: Contact ID
- `items[].contact_sub_id`: Contact Sub ID
- `items[].pr_invoice_type_id`: Pr Invoice Type ID
- `items[].pr_invoice_type_amount`: Pr Invoice Type Amount
- `items[].pr_budget_type_id`: Pr Budget Type ID
- `items[].pr_budget_type_amount`: Pr Budget Type Amount
- `items[].user_id`: User ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_project`

**Get Project.** Fetches one project by its numeric ID with all fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `nr`: Number
- `name`: Name
- `start_date`: Start Date (datetime)
- `end_date`: End Date (datetime)
- `comment`: Comment
- `pr_state_id`: Pr State ID
- `pr_project_type_id`: Pr Project Type ID
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `pr_invoice_type_id`: Pr Invoice Type ID
- `pr_invoice_type_amount`: Pr Invoice Type Amount
- `pr_budget_type_id`: Pr Budget Type ID
- `pr_budget_type_amount`: Pr Budget Type Amount
- `user_id`: User ID

### `bexio_create_project`

**Create Project.** Creates a project for a customer. Needs a status from bexio_list_project_statuses and a type from bexio_list_project_types. Each call creates a new project. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `document_nr` | string | no |  | Document Number. Can not be used if “automatic numbering” is activated in frontend-settings. Required if “automatic numbering” deactivated. https://help.bexio.com/s/article/000001721. |
| `name` | string | yes |  | Name. Name. |
| `start_date` | string | no |  | Start Date. Start date. Format YYYY-MM-DD HH:MM:SS. |
| `end_date` | string | no |  | End Date. End date. Format YYYY-MM-DD HH:MM:SS. |
| `comment` | string | no |  | Comment. Free-text comment. |
| `pr_state_id` | string | yes |  | Pr State ID. Project status ID from bexio_list_project_statuses. |
| `pr_project_type_id` | string | yes |  | Pr Project Type ID. Project type ID from bexio_list_project_types. |
| `contact_id` | string | yes |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. References a contact object. |
| `pr_invoice_type_id` | string | no |  | Pr Invoice Type ID. Billing type: 1 hourly rate of service, 2 hourly rate of employee, 3 hourly rate of project, 4 fixed price. |
| `pr_invoice_type_amount` | string | no |  | Pr Invoice Type Amount. This field can only be edited if the pr_invoice_type is set. (Only supported for invoice types: type_hourly_rate_project and type_fix) |
| `pr_budget_type_id` | number | no |  | Pr Budget Type ID. Budget type: 1 budgeted costs, 2 budgeted hours, 3 service budget, 4 service employees. |
| `pr_budget_type_amount` | string | no |  | Pr Budget Type Amount. This field can only be edited if the pr_budget_type is set. (Only supported for budget types: type_budgeted_costs and type_budgeted_hours) |
| `user_id` | string | yes |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `nr`: Number
- `name`: Name
- `start_date`: Start Date (datetime)
- `end_date`: End Date (datetime)
- `comment`: Comment
- `pr_state_id`: Pr State ID
- `pr_project_type_id`: Pr Project Type ID
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `pr_invoice_type_id`: Pr Invoice Type ID
- `pr_invoice_type_amount`: Pr Invoice Type Amount
- `pr_budget_type_id`: Pr Budget Type ID
- `pr_budget_type_amount`: Pr Budget Type Amount
- `user_id`: User ID

### `bexio_update_project`

**Update Project.** Changes only the given fields on a project; omitted fields keep their value (required fields are read from the current project). Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |
| `document_nr` | string | no |  | Document Number. Can not be used if “automatic numbering” is activated in frontend-settings. Required if “automatic numbering” deactivated. https://help.bexio.com/s/article/000001721. |
| `name` | string | no |  | Name. Name. |
| `start_date` | string | no |  | Start Date. Start date. Format YYYY-MM-DD HH:MM:SS. |
| `end_date` | string | no |  | End Date. End date. Format YYYY-MM-DD HH:MM:SS. |
| `comment` | string | no |  | Comment. Free-text comment. |
| `pr_state_id` | string | no |  | Pr State ID. Project status ID from bexio_list_project_statuses. |
| `pr_project_type_id` | string | no |  | Pr Project Type ID. Project type ID from bexio_list_project_types. |
| `contact_id` | string | no |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `contact_sub_id` | string | no |  | Contact Sub ID. References a contact object. |
| `pr_invoice_type_id` | string | no |  | Pr Invoice Type ID. Billing type: 1 hourly rate of service, 2 hourly rate of employee, 3 hourly rate of project, 4 fixed price. |
| `pr_invoice_type_amount` | string | no |  | Pr Invoice Type Amount. This field can only be edited if the pr_invoice_type is set. (Only supported for invoice types: type_hourly_rate_project and type_fix) |
| `pr_budget_type_id` | number | no |  | Pr Budget Type ID. Budget type: 1 budgeted costs, 2 budgeted hours, 3 service budget, 4 service employees. |
| `pr_budget_type_amount` | string | no |  | Pr Budget Type Amount. This field can only be edited if the pr_budget_type is set. (Only supported for budget types: type_budgeted_costs and type_budgeted_hours) |
| `user_id` | string | no |  | User ID. Responsible Bexio user ID from bexio_get_current_user. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `nr`: Number
- `name`: Name
- `start_date`: Start Date (datetime)
- `end_date`: End Date (datetime)
- `comment`: Comment
- `pr_state_id`: Pr State ID
- `pr_project_type_id`: Pr Project Type ID
- `contact_id`: Contact ID
- `contact_sub_id`: Contact Sub ID
- `pr_invoice_type_id`: Pr Invoice Type ID
- `pr_invoice_type_amount`: Pr Invoice Type Amount
- `pr_budget_type_id`: Pr Budget Type ID
- `pr_budget_type_amount`: Pr Budget Type Amount
- `user_id`: User ID

### `bexio_archive_project`

**Archive Project.** Archives a project, taking it out of active use. bexio_unarchive_project reactivates it. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |

Output fields:

- `success`: Success (boolean)

### `bexio_unarchive_project`

**Unarchive Project.** Reactivates an archived project. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |

Output fields:

- `success`: Success (boolean)

### `bexio_delete_project`

**Delete Project.** Permanently deletes a project. Prefer bexio_archive_project to keep history. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_project_statuses`

**List Project Statuses.** Lists all project statuses in one call (no paging). Use the IDs as pr_state_id. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)

### `bexio_list_project_types`

**List Project Types.** Lists all project types in one call (no paging). Use the IDs as pr_project_type_id. Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)

### `bexio_list_milestones`

**List Milestones.** Lists milestones of a project in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].end_date`: End Date (date)
- `items[].comment`: Comment
- `items[].parent_milestone_id`: Parent Milestone ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_create_milestone`

**Create Milestone.** Adds a milestone to a project. Each call creates another milestone. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |
| `name` | string | yes |  | Name. The name of the milestone. |
| `end_date` | string | no |  | End Date. The end date for the milestone Format YYYY-MM-DD. |
| `comment` | string | no |  | Comment. Description for milestone. |
| `parent_milestone_id` | string | no |  | Parent Milestone ID. Optional parent milestone ID from bexio_list_milestones. |

Output fields:

- `id`: ID
- `name`: Name
- `end_date`: End Date (date)
- `comment`: Comment
- `parent_milestone_id`: Parent Milestone ID

### `bexio_list_work_packages`

**List Work Packages.** Lists work packages of a project in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].spent_time_in_hours`: Spent Time In Hours (number)
- `items[].estimated_time_in_hours`: Estimated Time In Hours (number)
- `items[].comment`: Comment
- `items[].milestone_id`: Milestone ID
- `items[].milestone`: Milestone
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_create_work_package`

**Create Work Package.** Adds a work package to a project, optionally under a milestone. Each call creates another work package. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `project_id` | string | yes |  | Project ID. Numeric project ID. Find it with bexio_search_projects or bexio_list_projects. |
| `name` | string | yes |  | Name. The name of the work package. |
| `spent_time_in_hours` | number | no |  | Spent Time In Hours. time spent on work package. |
| `estimated_time_in_hours` | number | no |  | Estimated Time In Hours. estimated time on work package. |
| `comment` | string | no |  | Comment. Description for work package. |
| `milestone_id` | string | no |  | Milestone ID. Optional milestone ID from bexio_list_milestones. |

Output fields:

- `id`: ID
- `name`: Name
- `spent_time_in_hours`: Spent Time In Hours (number)
- `estimated_time_in_hours`: Estimated Time In Hours (number)
- `comment`: Comment
- `milestone_id`: Milestone ID
- `milestone`: Milestone

### `bexio_create_timesheet`

**Create Timesheet.** Records a timesheet entry, either as a duration on a date or as a start/end range, optionally against a customer, project, work package or milestone. Each call records another entry. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `user_id` | string | yes |  | User ID. Bexio user who worked the time. Get it from bexio_get_current_user. |
| `client_service_id` | string | yes |  | Business Activity ID. Business activity ID from bexio_list_business_activities. |
| `allowable_bill` | string | yes |  | Billable. Whether the time can be billed. One of `"yes"`, `"no"`. |
| `tracking_type` | string | yes |  | Tracking Type. duration = date plus hours:minutes; range = start and end timestamps. One of `"duration"`, `"range"`. |
| `date` | string | no |  | Date. Work date for type duration. Format YYYY-MM-DD. |
| `duration` | string | no |  | Duration. Time worked for type duration, as HH:MM, e.g. 01:30. |
| `start` | string | no |  | Start. Start for type range. Format YYYY-MM-DD HH:MM:SS. |
| `end` | string | no |  | End. End for type range. Format YYYY-MM-DD HH:MM:SS. |
| `text` | string | no |  | Description. What was done. |
| `status_id` | string | no |  | Status ID. Timesheet status ID from bexio_list_timesheet_statuses. |
| `contact_id` | string | no |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `pr_project_id` | string | no |  | Project ID. Project ID from bexio_search_projects. |
| `pr_package_id` | string | no |  | Work Package ID. Work package ID from bexio_list_work_packages. |
| `pr_milestone_id` | string | no |  | Milestone ID. Milestone ID from bexio_list_milestones. |
| `charge` | string | no |  | Charge. Hourly charge as a decimal string, e.g. 120.00. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `status_id`: Status ID
- `client_service_id`: Client Service ID
- `text`: Text
- `allowable_bill`: Allowable Bill (boolean)
- `charge`: Charge
- `contact_id`: Contact ID
- `sub_contact_id`: Sub Contact ID
- `pr_project_id`: Pr Project ID
- `pr_package_id`: Pr Package ID
- `pr_milestone_id`: Pr Milestone ID
- `travel_time`: Travel Time
- `travel_charge`: Travel Charge
- `travel_distance`: Travel Distance (number)
- `estimated_time`: Estimated Time
- `date`: Date (date)
- `duration`: Duration
- `running`: Running (boolean)
- `task_id`: Task ID
- `tracking`: Tracking
- `tracking.type`: Type
- `tracking.date`: Date (date)
- `tracking.duration`: Duration
- `tracking.start`: Start (datetime)
- `tracking.end`: End (datetime)

### `bexio_update_timesheet`

**Update Timesheet.** Overwrites a timesheet entry with the given values. User, business activity, billable flag and tracked time are required every time because the connection cannot read timesheets back. Safe to retry. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timesheet_id` | string | yes |  | Timesheet ID. Numeric timesheet ID, as returned by bexio_create_timesheet. |
| `user_id` | string | yes |  | User ID. Bexio user who worked the time. Get it from bexio_get_current_user. |
| `client_service_id` | string | yes |  | Business Activity ID. Business activity ID from bexio_list_business_activities. |
| `allowable_bill` | string | yes |  | Billable. Whether the time can be billed. One of `"yes"`, `"no"`. |
| `tracking_type` | string | yes |  | Tracking Type. duration = date plus hours:minutes; range = start and end timestamps. One of `"duration"`, `"range"`. |
| `date` | string | no |  | Date. Work date for type duration. Format YYYY-MM-DD. |
| `duration` | string | no |  | Duration. Time worked for type duration, as HH:MM, e.g. 01:30. |
| `start` | string | no |  | Start. Start for type range. Format YYYY-MM-DD HH:MM:SS. |
| `end` | string | no |  | End. End for type range. Format YYYY-MM-DD HH:MM:SS. |
| `text` | string | no |  | Description. What was done. |
| `status_id` | string | no |  | Status ID. Timesheet status ID from bexio_list_timesheet_statuses. |
| `contact_id` | string | no |  | Contact ID. Customer contact ID from bexio_search_contacts. |
| `pr_project_id` | string | no |  | Project ID. Project ID from bexio_search_projects. |
| `pr_package_id` | string | no |  | Work Package ID. Work package ID from bexio_list_work_packages. |
| `pr_milestone_id` | string | no |  | Milestone ID. Milestone ID from bexio_list_milestones. |
| `charge` | string | no |  | Charge. Hourly charge as a decimal string, e.g. 120.00. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `status_id`: Status ID
- `client_service_id`: Client Service ID
- `text`: Text
- `allowable_bill`: Allowable Bill (boolean)
- `charge`: Charge
- `contact_id`: Contact ID
- `sub_contact_id`: Sub Contact ID
- `pr_project_id`: Pr Project ID
- `pr_package_id`: Pr Package ID
- `pr_milestone_id`: Pr Milestone ID
- `travel_time`: Travel Time
- `travel_charge`: Travel Charge
- `travel_distance`: Travel Distance (number)
- `estimated_time`: Estimated Time
- `date`: Date (date)
- `duration`: Duration
- `running`: Running (boolean)
- `task_id`: Task ID
- `tracking`: Tracking
- `tracking.type`: Type
- `tracking.date`: Date (date)
- `tracking.duration`: Duration
- `tracking.start`: Start (datetime)
- `tracking.end`: End (datetime)

### `bexio_delete_timesheet`

**Delete Timesheet.** Permanently deletes a timesheet entry. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `timesheet_id` | string | yes |  | Timesheet ID. Numeric timesheet ID, as returned by bexio_create_timesheet. |

Output fields:

- `success`: Success (boolean)

### `bexio_list_timesheet_statuses`

**List Timesheet Statuses.** Lists timesheet statuses in Bexio; pass order_by=id_desc for newest first. Use the IDs as status_id. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_business_activities`

**List Business Activities.** Lists business activities (services billed on timesheets) in Bexio; pass order_by=id_desc for newest first. Use the IDs as client_service_id on timesheets. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].default_is_billable`: Default Is Billable (boolean)
- `items[].default_price_per_hour`: Default Price Per Hour (number)
- `items[].account_id`: Account ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_tasks`

**List Tasks.** Lists tasks in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].user_id`: User ID
- `items[].finish_date`: Finish Date (datetime)
- `items[].subject`: Subject
- `items[].place`: Place (number)
- `items[].info`: Info
- `items[].contact_id`: Contact ID
- `items[].sub_contact_id`: Sub Contact ID
- `items[].project_id`: Project ID
- `items[].entry_id`: Entry ID
- `items[].module_id`: Module ID
- `items[].todo_status_id`: Todo Status ID
- `items[].todo_priority_id`: Todo Priority ID
- `items[].has_reminder`: Has Reminder (boolean)
- `items[].remember_type_id`: Remember Type ID
- `items[].remember_time_id`: Remember Time ID
- `items[].communication_kind_id`: Communication Kind ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_tasks`

**Search Tasks.** Finds tasks matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: subject, updated_at, user_id, contact_id, todo_status_id, module_id, entry_id. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].user_id`: User ID
- `items[].finish_date`: Finish Date (datetime)
- `items[].subject`: Subject
- `items[].place`: Place (number)
- `items[].info`: Info
- `items[].contact_id`: Contact ID
- `items[].sub_contact_id`: Sub Contact ID
- `items[].project_id`: Project ID
- `items[].entry_id`: Entry ID
- `items[].module_id`: Module ID
- `items[].todo_status_id`: Todo Status ID
- `items[].todo_priority_id`: Todo Priority ID
- `items[].has_reminder`: Has Reminder (boolean)
- `items[].remember_type_id`: Remember Type ID
- `items[].remember_time_id`: Remember Time ID
- `items[].communication_kind_id`: Communication Kind ID
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_task`

**Get Task.** Fetches one task by its numeric ID with all fields. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. Numeric task ID. Find it with bexio_search_tasks or bexio_list_tasks. |

Output fields:

- `id`: ID
- `user_id`: User ID
- `finish_date`: Finish Date (datetime)
- `subject`: Subject
- `place`: Place (number)
- `info`: Info
- `contact_id`: Contact ID
- `sub_contact_id`: Sub Contact ID
- `project_id`: Project ID
- `entry_id`: Entry ID
- `module_id`: Module ID
- `todo_status_id`: Todo Status ID
- `todo_priority_id`: Todo Priority ID
- `has_reminder`: Has Reminder (boolean)
- `remember_type_id`: Remember Type ID
- `remember_time_id`: Remember Time ID
- `communication_kind_id`: Communication Kind ID

### `bexio_list_accounts`

**List Accounts.** Lists chart-of-accounts entries in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].account_no`: Account No
- `items[].name`: Name
- `items[].account_type`: Account Type (number)
- `items[].tax_id`: Tax ID
- `items[].fibu_account_group_id`: Fibu Account Group ID
- `items[].is_active`: Is Active (boolean)
- `items[].is_locked`: Is Locked (boolean)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_accounts`

**Search Accounts.** Finds chart-of-accounts entries matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: account_no, name, account_type, fibu_account_group_id. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].account_no`: Account No
- `items[].name`: Name
- `items[].account_type`: Account Type (number)
- `items[].tax_id`: Tax ID
- `items[].fibu_account_group_id`: Fibu Account Group ID
- `items[].is_active`: Is Active (boolean)
- `items[].is_locked`: Is Locked (boolean)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_taxes`

**List Taxes.** Lists tax rates in Bexio. Filter types=sales_tax and scope=active for taxes valid on invoices. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `scope` | string | no |  | Scope. Only active or only inactive taxes. One of `"active"`, `"inactive"`. |
| `types` | string | no |  | Type. Sales tax or input (pre) tax. One of `"sales_tax"`, `"pre_tax"`. |
| `date` | string | no |  | Valid On. Only taxes valid on this date. Format YYYY-MM-DD. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].name`: Name
- `items[].code`: Code
- `items[].digit`: Digit
- `items[].type`: Type
- `items[].account_id`: Account ID
- `items[].tax_settlement_type`: Tax Settlement Type
- `items[].value`: Value (number)
- `items[].net_tax_value`: Net Tax Value
- `items[].start_year`: Start Year (number)
- `items[].end_year`: End Year (number)
- `items[].is_active`: Is Active (boolean)
- `items[].display_name`: Display Name
- `items[].start_month`: Start Month (number)
- `items[].end_month`: End Month (number)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_currencies`

**List Currencies.** Lists currencies in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].round_factor`: Round Factor (number)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_manual_entries`

**List Manual Entries.** Lists manual journal entries in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].type`: Type
- `items[].date`: Date (date)
- `items[].reference_nr`: Reference Number
- `items[].created_by_user_id`: Created By User ID
- `items[].edited_by_user_id`: Edited By User ID
- `items[].entries`: Entries
- `items[].entries[].id`: ID
- `items[].entries[].date`: Date (date)
- `items[].entries[].debit_account_id`: Debit Account ID
- `items[].entries[].credit_account_id`: Credit Account ID
- `items[].entries[].tax_id`: Tax ID
- `items[].entries[].tax_account_id`: Tax Account ID
- `items[].entries[].description`: Description
- `items[].entries[].amount`: Amount (number)
- `items[].entries[].currency_id`: Currency ID
- `items[].entries[].base_currency_id`: Base Currency ID
- `items[].entries[].currency_factor`: Currency Factor (number)
- `items[].entries[].base_currency_amount`: Base Currency Amount (number)
- `items[].entries[].created_by_user_id`: Created By User ID
- `items[].entries[].edited_by_user_id`: Edited By User ID
- `items[].is_locked`: Is Locked (boolean)
- `items[].locked_info`: Locked Info
- `items[].booking_type`: Booking Type
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_create_manual_entry`

**Create Manual Entry.** Books a manual journal entry (single, compound or group) with debit/credit account lines. This writes to the ledger; each call books another entry, so check bexio_list_manual_entries before retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes |  | Type. single = one debit/credit line; compound = several lines with one side shared; group = several independent lines. One of `"manual_single_entry"`, `"manual_compound_entry"`, `"manual_group_entry"`. |
| `date` | string | yes |  | Date. Booking date. Format YYYY-MM-DD. |
| `reference_nr` | string | no |  | Reference Number. Optional reference number. |
| `entries` | JSON | yes |  | Entries. JSON array of lines, each {"debit_account_id":1,"credit_account_id":2,"amount":100,"description":"...","tax_id":null,"currency_id":1,"currency_factor":1}. Account IDs from bexio_search_accounts. |

Output fields:

- `id`: ID
- `type`: Type
- `date`: Date (date)
- `reference_nr`: Reference Number
- `created_by_user_id`: Created By User ID
- `edited_by_user_id`: Edited By User ID
- `entries`: Entries
- `entries[].id`: ID
- `entries[].date`: Date (date)
- `entries[].debit_account_id`: Debit Account ID
- `entries[].credit_account_id`: Credit Account ID
- `entries[].tax_id`: Tax ID
- `entries[].tax_account_id`: Tax Account ID
- `entries[].description`: Description
- `entries[].amount`: Amount (number)
- `entries[].currency_id`: Currency ID
- `entries[].base_currency_id`: Base Currency ID
- `entries[].currency_factor`: Currency Factor (number)
- `entries[].base_currency_amount`: Base Currency Amount (number)
- `entries[].created_by_user_id`: Created By User ID
- `entries[].edited_by_user_id`: Edited By User ID
- `is_locked`: Is Locked (boolean)
- `locked_info`: Locked Info
- `booking_type`: Booking Type

### `bexio_list_business_years`

**List Business Years.** Lists business (fiscal) years in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].start`: Start (date)
- `items[].end`: End (date)
- `items[].status`: Status
- `items[].closed_at`: Closed At (date)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_vat_periods`

**List VAT Periods.** Lists VAT periods in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].start`: Start (date)
- `items[].end`: End (date)
- `items[].type`: Type
- `items[].status`: Status
- `items[].closed_at`: Closed At (date)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_files`

**List Files.** Lists files in the Bexio inbox and file manager in Bexio; pass order_by=id_desc for newest first. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort by id, created_at, source_id, uuid, name or size_in_bytes, with optional _asc/_desc. |
| `archived_state` | string | no |  | Archived State. Which files to include. Defaults to all. One of `"all"`, `"archived"`, `"not_archived"`. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].name`: Name
- `items[].size_in_bytes`: Size In Bytes (number)
- `items[].extension`: Extension
- `items[].mime_type`: Mime Type
- `items[].uploader_email`: Uploader Email (email)
- `items[].user_id`: User ID
- `items[].is_archived`: Is Archived (boolean)
- `items[].source_id`: Source ID
- `items[].source_type`: Source Type
- `items[].is_referenced`: Is Referenced (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].processing_source`: Processing Source
- `items[].processing_status`: Processing Status
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_files`

**Search Files.** Finds files matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: id, uuid, created_at, name, extension, size_in_bytes, mime_type, user_id, is_archived, source_id. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].uuid`: UUID
- `items[].name`: Name
- `items[].size_in_bytes`: Size In Bytes (number)
- `items[].extension`: Extension
- `items[].mime_type`: Mime Type
- `items[].uploader_email`: Uploader Email (email)
- `items[].user_id`: User ID
- `items[].is_archived`: Is Archived (boolean)
- `items[].source_id`: Source ID
- `items[].source_type`: Source Type
- `items[].is_referenced`: Is Referenced (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].processing_source`: Processing Source
- `items[].processing_status`: Processing Status
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_file`

**Get File.** Fetches one file (metadata only) by its numeric ID with all fields. Use bexio_download_file for the content. Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_id` | string | yes |  | File ID. Numeric file ID. Find it with bexio_search_files or bexio_list_files. |

Output fields:

- `id`: ID
- `uuid`: UUID
- `name`: Name
- `size_in_bytes`: Size In Bytes (number)
- `extension`: Extension
- `mime_type`: Mime Type
- `uploader_email`: Uploader Email (email)
- `user_id`: User ID
- `is_archived`: Is Archived (boolean)
- `source_id`: Source ID
- `source_type`: Source Type
- `is_referenced`: Is Referenced (boolean)
- `created_at`: Created At (datetime)
- `processing_source`: Processing Source
- `processing_status`: Processing Status

### `bexio_download_file`

**Download File.** Downloads a file stored in Bexio and returns it as a file (up to 50 MB). Read-only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_id` | string | yes |  | File ID. Numeric file ID. Find it with bexio_search_files or bexio_list_files. |

Output fields:

- `file`: File (url)
- `file_name`: File Name
- `size`: Size (filesize)

### `bexio_upload_file`

**Upload File.** Uploads a file to the Bexio inbox and returns the stored file record. Each call stores another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file` | file | yes |  | File. File to upload. Files are not supported; an action that needs one fails. |

Output fields:

- `[].id`: ID
- `[].uuid`: UUID
- `[].name`: Name
- `[].size_in_bytes`: Size In Bytes (number)
- `[].extension`: Extension
- `[].mime_type`: Mime Type
- `[].uploader_email`: Uploader Email (email)
- `[].user_id`: User ID
- `[].is_archived`: Is Archived (boolean)
- `[].source_id`: Source ID
- `[].source_type`: Source Type
- `[].is_referenced`: Is Referenced (boolean)
- `[].created_at`: Created At (datetime)
- `[].processing_source`: Processing Source
- `[].processing_status`: Processing Status

### `bexio_delete_file`

**Delete File.** Permanently deletes a stored file. A second call fails. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `file_id` | string | yes |  | File ID. Numeric file ID. Find it with bexio_search_files or bexio_list_files. |

Output fields:

- `success`: Success (boolean)

### `bexio_get_current_user`

**Get Current User.** Returns the Bexio user behind this connection. Use its id as user_id or owner_id when creating contacts, items, documents, projects and timesheets. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: ID
- `salutation_type`: Salutation Type
- `firstname`: Firstname
- `lastname`: Lastname
- `email`: Email (email)
- `is_superadmin`: Is Superadmin (boolean)
- `is_accountant`: Is Accountant (boolean)

### `bexio_list_users`

**List Users.** Lists users of the Bexio company in Bexio. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].salutation_type`: Salutation Type
- `items[].firstname`: Firstname
- `items[].lastname`: Lastname
- `items[].email`: Email (email)
- `items[].is_superadmin`: Is Superadmin (boolean)
- `items[].is_accountant`: Is Accountant (boolean)
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_countries`

**List Countries.** Lists countries in Bexio; pass order_by=id_desc for newest first. Use the IDs as country_id on contacts. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].name_short`: Name Short
- `items[].iso_3166_alpha2`: ISO 3166 Alpha2
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_search_countries`

**Search Countries.** Finds countries matching one or two field criteria (operators like, =, >, in, is_null, ...). Use this to resolve an ID by name or number. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `field` | string | yes |  | Field. Field to filter on. Supported: name, name_short. |
| `criteria` | string | no |  | Criteria. Comparison operator. Defaults to "like" (contains). For "in"/"not_in" pass comma-separated values. One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value` | string | no |  | Value. Value to compare with. Not needed for is_null/not_null. |
| `field_2` | string | no |  | Second Field. Optional second field; both criteria must match. |
| `criteria_2` | string | no |  | Second Criteria. Operator for the second field. Defaults to "like". One of `"like"`, `"not_like"`, `"="`, `"!="`, `">"`, `">="`, `"<"`, `"<="`, `"is_null"`, `"not_null"`, `"in"`, `"not_in"`. |
| `value_2` | string | no |  | Second Value. Value for the second field. |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].name_short`: Name Short
- `items[].iso_3166_alpha2`: ISO 3166 Alpha2
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_languages`

**List Languages.** Lists languages in Bexio; pass order_by=id_desc for newest first. Use the IDs as language_id. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `items[].decimal_point`: Decimal Point
- `items[].thousands_separator`: Thousands Separator
- `items[].date_format_id`: Date Format ID
- `items[].date_format`: Date Format
- `items[].iso_639_1`: ISO 639 1
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_list_payment_types`

**List Payment Types.** Lists payment types in Bexio; pass order_by=id_desc for newest first. Use the IDs as payment_type_id on documents. Returns one page plus has_more and next_offset; call again with next_offset to continue. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Maximum number of records to return, 1 to 2000. Defaults to 100. |
| `offset` | number | no |  | Offset. Number of records to skip. Use next_offset from the previous page to continue. |
| `order_by` | string | no |  | Order By. Sort field with optional _asc/_desc suffix, e.g. id_desc or updated_at_desc. |

Output fields:

- `items`: Items
- `items[].id`: ID
- `items[].name`: Name
- `count`: Count (number)
- `offset`: Offset (number)
- `has_more`: Has More (boolean)
- `next_offset`: Next Offset (number)

### `bexio_get_permissions`

**Get Permissions.** Returns the activated Bexio modules and the permissions of the connected user. Use it to check whether a feature is available before calling it. Read-only. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `components`: Activated Components
- `permissions`: Permissions (an object whose keys vary)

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
