# Freshsales

Sales CRM software

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-freshsales'
```

Categories: SALES_AND_CRM. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `BASIC_AUTH`: Freshsales Connection

> Connect your Freshsales (Freshworks CRM) account:
>
> 1. Log in to Freshsales and look at the address bar: **https://<alias>.myfreshworks.com**. The part before `.myfreshworks.com` is your alias.
> 2. Click your profile icon in the top-right corner and select **Settings**.
> 3. Open **API Settings** (under Personal settings).
> 4. Copy the API key shown on that page. If no key is shown, ask your Freshsales admin to enable API access for your user.
> 5. Paste the alias (e.g. `acme`, or the full URL) and the API key below.

## Actions

### `freshsales_create_contact`

**Create Contact.** Creates a new contact in Freshsales and returns it with its ID. Email is required; owner, territory, status, lifecycle stage and lead source take IDs from the dropdowns or the List Field Options tool; Sales account id links the contact to an account as primary. Custom Fields is a JSON object keyed by cf_ API names. Not idempotent: each call creates a new contact; use Upsert Contact to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `first_name` | string | no |  | First name. First name of the contact. |
| `last_name` | string | no |  | Last name. Last name of the contact. |
| `job_title` | string | no |  | Job title. Job title of the contact. |
| `email` | string | yes |  | Email. Primary email address of the contact. |
| `work_number` | string | no |  | Work number. Work phone number of the contact. |
| `mobile_number` | string | no |  | Mobile number. Mobile phone number of the contact. |
| `address` | string | no |  | Address. Street address of the contact. |
| `city` | string | no |  | City. City of the contact. |
| `state` | string | no |  | State. State of the contact. |
| `zipcode` | string | no |  | Zip code. Zip code of the contact. |
| `country` | string | no |  | Country. Country of the contact. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `subscription_status` | string | no |  | Subscription status. Email subscription status of the contact. One of `"0"`, `"1"`, `"2"`, `"3"`. |
| `contact_status_id` | string | no |  | Contact Status. The status of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lifecycle_stage_id` | string | no |  | Lifecycle Stage. The lifecycle stage of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_source_id` | string | no |  | Lead Source. Where the record came from. A value the product loads from the provider, such as an id; write the value itself. |
| `sales_account_id` | string | no |  | Sales account id. ID of the primary account of the contact. |
| `medium` | string | no |  | Medium. Medium that led the contact to you. |
| `campaign_id` | string | no |  | Campaign. The campaign that brought the record. A value the product loads from the provider, such as an id; write the value itself. |
| `keyword` | string | no |  | Keyword. Keywords the contact used to find you. |
| `time_zone` | string | no |  | Timezone. Time zone of the contact. |
| `facebook` | string | no |  | Facebook. Facebook username of the contact. |
| `twitter` | string | no |  | Twitter. Twitter username of the contact. |
| `linkedin` | string | no |  | Linkedin. LinkedIn profile of the contact. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `display_name`: Display Name
- `email`: Email (email)
- `emails`: Emails
- `emails[].value`: Email (email)
- `emails[].is_primary`: Is Primary (boolean)
- `mobile_number`: Mobile Number
- `work_number`: Work Number
- `job_title`: Job Title
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `territory_id`: Territory ID
- `contact_status_id`: Contact Status ID
- `lifecycle_stage_id`: Lifecycle Stage ID
- `sales_account_id`: Primary Account ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)
- `contact`: Contact (legacy)
- `contact.id`: Contact ID
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.display_name`: Display Name
- `contact.email`: Email (email)
- `contact.emails`: Emails
- `contact.emails[].value`: Email (email)
- `contact.emails[].is_primary`: Is Primary (boolean)
- `contact.mobile_number`: Mobile Number
- `contact.work_number`: Work Number
- `contact.job_title`: Job Title
- `contact.city`: City
- `contact.country`: Country
- `contact.owner_id`: Owner ID
- `contact.territory_id`: Territory ID
- `contact.contact_status_id`: Contact Status ID
- `contact.lifecycle_stage_id`: Lifecycle Stage ID
- `contact.sales_account_id`: Primary Account ID
- `contact.created_at`: Created At (datetime)
- `contact.updated_at`: Updated At (datetime)
- `contact.custom_field`: Custom Fields (an object whose keys vary)

### `update_contact`

**Update Contact.** Updates an existing Freshsales contact by its numeric ID. Only the fields you provide are changed; empty fields are left as they are. Returns the updated contact. Idempotent: repeating the call with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. ID of the contact to update. |
| `first_name` | string | no |  | First name. First name of the contact. |
| `last_name` | string | no |  | Last name. Last name of the contact. |
| `job_title` | string | no |  | Job title. Job title of the contact. |
| `email` | string | no |  | Email. Primary email address of the contact. |
| `work_number` | string | no |  | Work number. Work phone number of the contact. |
| `mobile_number` | string | no |  | Mobile number. Mobile phone number of the contact. |
| `address` | string | no |  | Address. Street address of the contact. |
| `city` | string | no |  | City. City of the contact. |
| `state` | string | no |  | State. State of the contact. |
| `zipcode` | string | no |  | Zip code. Zip code of the contact. |
| `country` | string | no |  | Country. Country of the contact. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `subscription_status` | string | no |  | Subscription status. Email subscription status of the contact. One of `"0"`, `"1"`, `"2"`, `"3"`. |
| `contact_status_id` | string | no |  | Contact Status. The status of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lifecycle_stage_id` | string | no |  | Lifecycle Stage. The lifecycle stage of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_source_id` | string | no |  | Lead Source. Where the record came from. A value the product loads from the provider, such as an id; write the value itself. |
| `sales_account_id` | string | no |  | Sales account id. Account to make primary; other linked accounts are kept. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `display_name`: Display Name
- `email`: Email (email)
- `emails`: Emails
- `emails[].value`: Email (email)
- `emails[].is_primary`: Is Primary (boolean)
- `mobile_number`: Mobile Number
- `work_number`: Work Number
- `job_title`: Job Title
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `territory_id`: Territory ID
- `contact_status_id`: Contact Status ID
- `lifecycle_stage_id`: Lifecycle Stage ID
- `sales_account_id`: Primary Account ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `upsert_contact`

**Create or Update Contact.** Creates a contact, or updates the existing contact that has the same email address (Freshsales upsert keyed on emails). Use this instead of Create Contact when the contact may already exist. Idempotent: a second call with the same email updates the same contact and does not create a duplicate. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `first_name` | string | no |  | First name. First name of the contact. |
| `last_name` | string | no |  | Last name. Last name of the contact. |
| `job_title` | string | no |  | Job title. Job title of the contact. |
| `email` | string | yes |  | Email. Primary email address of the contact. |
| `work_number` | string | no |  | Work number. Work phone number of the contact. |
| `mobile_number` | string | no |  | Mobile number. Mobile phone number of the contact. |
| `address` | string | no |  | Address. Street address of the contact. |
| `city` | string | no |  | City. City of the contact. |
| `state` | string | no |  | State. State of the contact. |
| `zipcode` | string | no |  | Zip code. Zip code of the contact. |
| `country` | string | no |  | Country. Country of the contact. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `subscription_status` | string | no |  | Subscription status. Email subscription status of the contact. One of `"0"`, `"1"`, `"2"`, `"3"`. |
| `contact_status_id` | string | no |  | Contact Status. The status of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lifecycle_stage_id` | string | no |  | Lifecycle Stage. The lifecycle stage of the contact. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_source_id` | string | no |  | Lead Source. Where the record came from. A value the product loads from the provider, such as an id; write the value itself. |
| `sales_account_id` | string | no |  | Sales account id. ID of the primary account of the contact. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `display_name`: Display Name
- `email`: Email (email)
- `emails`: Emails
- `emails[].value`: Email (email)
- `emails[].is_primary`: Is Primary (boolean)
- `mobile_number`: Mobile Number
- `work_number`: Work Number
- `job_title`: Job Title
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `territory_id`: Territory ID
- `contact_status_id`: Contact Status ID
- `lifecycle_stage_id`: Lifecycle Stage ID
- `sales_account_id`: Primary Account ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `get_contact`

**Get Contact.** Fetches one Freshsales contact by numeric ID, including its linked accounts. Fails with a not-found error if the ID does not exist. Use Find Contact by Email when you only know the email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. ID of the contact to fetch. |

Output fields:

- `id`: Contact ID
- `first_name`: First Name
- `last_name`: Last Name
- `display_name`: Display Name
- `email`: Email (email)
- `emails`: Emails
- `emails[].value`: Email (email)
- `emails[].is_primary`: Is Primary (boolean)
- `mobile_number`: Mobile Number
- `work_number`: Work Number
- `job_title`: Job Title
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `territory_id`: Territory ID
- `contact_status_id`: Contact Status ID
- `lifecycle_stage_id`: Lifecycle Stage ID
- `sales_account_id`: Primary Account ID
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)
- `sales_accounts`: Accounts
- `sales_accounts[].id`: Account ID
- `sales_accounts[].name`: Name
- `sales_accounts[].is_primary`: Is Primary (boolean)

### `find_contact_by_email`

**Find Contact by Email.** Looks up a Freshsales contact by exact email address. Returns found true with the first matching contact, or found false with contact null when nobody has that email. Use it to get a contact ID before Update Contact or Add Note. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. Exact email address to look up. |

Output fields:

- `found`: Found (boolean)
- `contact`: Contact
- `contact.id`: Contact ID
- `contact.first_name`: First Name
- `contact.last_name`: Last Name
- `contact.display_name`: Display Name
- `contact.email`: Email (email)
- `contact.emails`: Emails
- `contact.emails[].value`: Email (email)
- `contact.emails[].is_primary`: Is Primary (boolean)
- `contact.mobile_number`: Mobile Number
- `contact.work_number`: Work Number
- `contact.job_title`: Job Title
- `contact.city`: City
- `contact.country`: Country
- `contact.owner_id`: Owner ID
- `contact.territory_id`: Territory ID
- `contact.contact_status_id`: Contact Status ID
- `contact.lifecycle_stage_id`: Lifecycle Stage ID
- `contact.sales_account_id`: Primary Account ID
- `contact.created_at`: Created At (datetime)
- `contact.updated_at`: Updated At (datetime)
- `contact.custom_field`: Custom Fields (an object whose keys vary)

### `delete_contact`

**Delete Contact.** Permanently deletes a Freshsales contact by numeric ID. A second call for the same ID fails with a not-found error. Confirm the ID with Get Contact first. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. ID of the contact to delete. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `forget_contact`

**Forget Contact (GDPR).** IRREVERSIBLE GDPR erase: hard-deletes a Freshsales contact by numeric ID together with all its associated data (notes, activities, emails); it cannot be restored. Use only when the person asked to be forgotten; for a normal removal use Delete Contact instead. A second call for the same ID fails with a not-found error. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contact_id` | string | yes |  | Contact ID. ID of the contact to erase for good. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `create_account`

**Create Account.** Creates a new Freshsales account (company) and returns it with its ID. Name is required. Not idempotent: each call creates a new account; check with Find Account by Name first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the account. |
| `website` | string | no |  | Website. Website of the account. |
| `phone` | string | no |  | Phone. Phone number of the account. |
| `address` | string | no |  | Address. Street address of the account. |
| `city` | string | no |  | City. City of the account. |
| `state` | string | no |  | State. State of the account. |
| `zipcode` | string | no |  | Zip code. Zip code of the account. |
| `country` | string | no |  | Country. Country of the account. |
| `industry_type_id` | string | no |  | Industry Type. Industry of the account. A value the product loads from the provider, such as an id; write the value itself. |
| `business_type_id` | string | no |  | Business Type. Business type of the account. A value the product loads from the provider, such as an id; write the value itself. |
| `number_of_employees` | number | no |  | Number of Employees. Employee count. |
| `annual_revenue` | number | no |  | Annual Revenue. Yearly revenue of the account. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `parent_sales_account_id` | string | no |  | Parent Account ID. ID of the parent account. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Account ID
- `name`: Name
- `website`: Website (url)
- `phone`: Phone
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `industry_type_id`: Industry Type ID
- `annual_revenue`: Annual Revenue (number)
- `number_of_employees`: Number of Employees (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `update_account`

**Update Account.** Updates an existing Freshsales account by numeric ID. Only the fields you provide are changed. Returns the updated account. Idempotent: repeating the call with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sales_account_id` | string | yes |  | Account ID. ID of the account to update. |
| `name` | string | no |  | Name. Name of the account. |
| `website` | string | no |  | Website. Website of the account. |
| `phone` | string | no |  | Phone. Phone number of the account. |
| `address` | string | no |  | Address. Street address of the account. |
| `city` | string | no |  | City. City of the account. |
| `state` | string | no |  | State. State of the account. |
| `zipcode` | string | no |  | Zip code. Zip code of the account. |
| `country` | string | no |  | Country. Country of the account. |
| `industry_type_id` | string | no |  | Industry Type. Industry of the account. A value the product loads from the provider, such as an id; write the value itself. |
| `business_type_id` | string | no |  | Business Type. Business type of the account. A value the product loads from the provider, such as an id; write the value itself. |
| `number_of_employees` | number | no |  | Number of Employees. Employee count. |
| `annual_revenue` | number | no |  | Annual Revenue. Yearly revenue of the account. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `parent_sales_account_id` | string | no |  | Parent Account ID. ID of the parent account. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Account ID
- `name`: Name
- `website`: Website (url)
- `phone`: Phone
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `industry_type_id`: Industry Type ID
- `annual_revenue`: Annual Revenue (number)
- `number_of_employees`: Number of Employees (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `get_account`

**Get Account.** Fetches one Freshsales account (sales account) by numeric ID. Fails with a not-found error if the ID does not exist. Use Find Account by Name when you only know the name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sales_account_id` | string | yes |  | Account ID. ID of the account to fetch. |

Output fields:

- `id`: Account ID
- `name`: Name
- `website`: Website (url)
- `phone`: Phone
- `city`: City
- `country`: Country
- `owner_id`: Owner ID
- `industry_type_id`: Industry Type ID
- `annual_revenue`: Annual Revenue (number)
- `number_of_employees`: Number of Employees (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `find_account_by_name`

**Find Account by Name.** Looks up Freshsales accounts whose name exactly matches the given text. Returns found and the list of matching accounts (may be empty). Use it to get an account ID before Create Deal or Create Contact. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Account Name. Exact account name to look up. |

Output fields:

- `found`: Found (boolean)
- `accounts`: Accounts
- `accounts[].id`: Account ID
- `accounts[].name`: Name
- `accounts[].website`: Website (url)
- `accounts[].phone`: Phone
- `accounts[].city`: City
- `accounts[].country`: Country
- `accounts[].owner_id`: Owner ID
- `accounts[].industry_type_id`: Industry Type ID
- `accounts[].annual_revenue`: Annual Revenue (number)
- `accounts[].number_of_employees`: Number of Employees (number)
- `accounts[].created_at`: Created At (datetime)
- `accounts[].updated_at`: Updated At (datetime)
- `accounts[].custom_field`: Custom Fields (an object whose keys vary)

### `delete_account`

**Delete Account.** Permanently deletes a Freshsales account (sales account) by numeric ID. With Delete Linked Contacts and Deals on, its contacts and deals are deleted too. A second call for the same ID fails with a not-found error. Confirm the ID with Get Account first. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `account_id` | string | yes |  | Account ID. ID of the account to delete. |
| `delete_associated` | boolean | no | `false` | Delete Linked Contacts and Deals. Also delete the contacts and deals of this account. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `create_deal`

**Create Deal.** Creates a new Freshsales deal and returns it with its ID. Name and Amount are required; pipeline, stage, owner and currency take IDs (see List Pipelines and Stages, List Users). Not idempotent: each call creates a new deal. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Name of the deal. |
| `amount` | number | yes |  | Amount. Deal value. |
| `sales_account_id` | string | no |  | Account ID. ID of the account the deal belongs to. |
| `currency_id` | string | no |  | Currency. Deal currency (defaults to the account currency) A value the product loads from the provider, such as an id; write the value itself. |
| `deal_pipeline_id` | string | no |  | Pipeline. The deal pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `deal_stage_id` | string | no |  | Deal Stage. Stage of the deal; pick a pipeline first to narrow it. A value the product loads from the provider, such as an id; write the value itself. |
| `deal_type_id` | string | no |  | Deal Type. The type of the deal. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_source_id` | string | no |  | Lead Source. Where the record came from. A value the product loads from the provider, such as an id; write the value itself. |
| `expected_close` | ISO date-time string | no |  | Expected Close. Expected close date. |
| `probability` | number | no |  | Probability (%). Win probability from 0 to 100. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Deal ID
- `name`: Name
- `amount`: Amount (number)
- `currency_id`: Currency ID
- `deal_pipeline_id`: Pipeline ID
- `deal_stage_id`: Stage ID
- `sales_account_id`: Account ID
- `owner_id`: Owner ID
- `expected_close`: Expected Close (date)
- `probability`: Probability (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `update_deal`

**Update Deal.** Updates an existing Freshsales deal by numeric ID, including moving it to another stage. Only the fields you provide are changed. Returns the updated deal. Idempotent: repeating the call with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. ID of the deal to update. |
| `name` | string | no |  | Name. Name of the deal. |
| `amount` | number | no |  | Amount. Deal value. |
| `sales_account_id` | string | no |  | Account ID. ID of the account the deal belongs to. |
| `currency_id` | string | no |  | Currency. Deal currency (defaults to the account currency) A value the product loads from the provider, such as an id; write the value itself. |
| `deal_pipeline_id` | string | no |  | Pipeline. The deal pipeline. A value the product loads from the provider, such as an id; write the value itself. |
| `deal_stage_id` | string | no |  | Deal Stage. Stage of the deal; pick a pipeline first to narrow it. A value the product loads from the provider, such as an id; write the value itself. |
| `deal_type_id` | string | no |  | Deal Type. The type of the deal. A value the product loads from the provider, such as an id; write the value itself. |
| `owner_id` | string | no |  | Owner. The Freshsales user who owns the record. A value the product loads from the provider, such as an id; write the value itself. |
| `territory_id` | string | no |  | Territory. The territory the record belongs to. A value the product loads from the provider, such as an id; write the value itself. |
| `lead_source_id` | string | no |  | Lead Source. Where the record came from. A value the product loads from the provider, such as an id; write the value itself. |
| `expected_close` | ISO date-time string | no |  | Expected Close. Expected close date. |
| `probability` | number | no |  | Probability (%). Win probability from 0 to 100. |
| `custom_fields` | JSON | no | `{}` | Custom Fields. Custom field values keyed by API name (cf_...) |

Output fields:

- `id`: Deal ID
- `name`: Name
- `amount`: Amount (number)
- `currency_id`: Currency ID
- `deal_pipeline_id`: Pipeline ID
- `deal_stage_id`: Stage ID
- `sales_account_id`: Account ID
- `owner_id`: Owner ID
- `expected_close`: Expected Close (date)
- `probability`: Probability (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `get_deal`

**Get Deal.** Fetches one Freshsales deal by numeric ID, including amount, pipeline, stage and owner IDs. Fails with a not-found error if the ID does not exist. Use Search Records to find a deal ID by name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. ID of the deal to fetch. |

Output fields:

- `id`: Deal ID
- `name`: Name
- `amount`: Amount (number)
- `currency_id`: Currency ID
- `deal_pipeline_id`: Pipeline ID
- `deal_stage_id`: Stage ID
- `sales_account_id`: Account ID
- `owner_id`: Owner ID
- `expected_close`: Expected Close (date)
- `probability`: Probability (number)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `custom_field`: Custom Fields (an object whose keys vary)

### `delete_deal`

**Delete Deal.** Permanently deletes a Freshsales deal by numeric ID. A second call for the same ID fails with a not-found error. Confirm the ID with Get Deal first. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `deal_id` | string | yes |  | Deal ID. ID of the deal to delete. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `search_records`

**Search Records.** Full-text search across Freshsales contacts, accounts and deals (choose which types). Returns up to Limit matches with id, type, name and email. Use it to find a record ID by partial name; use Get Contact/Account/Deal for full details. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Term. Text to search for. |
| `entities` | array | no |  | Record Types. Types to search; leave empty to search all. One of `"contact"`, `"sales_account"`, `"deal"`. |
| `limit` | number | no | `25` | Limit. Maximum results to return (1-100) |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].type`: Type
- `results[].name`: Name
- `results[].email`: Email (email)
- `count`: Count (number)

### `list_records`

**List Records in View.** Lists one page of contacts, accounts or deals from a saved Freshsales view (the All view when View is empty), newest updated first. Returns records, page, total and has_more; call again with Page + 1 while has_more is true. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Record Type. Which records to list. One of `"contacts"`, `"sales_accounts"`, `"deals"`. |
| `view_id` | string | no |  | View. Saved view to list; leave empty for the "All" view. A value the product loads from the provider, such as an id; write the value itself. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `per_page` | number | no | `25` | Per Page. Records per page (1-100) |

Output fields:

- `records`: Records
- `records[].id`: ID
- `records[].name`: Name
- `records[].display_name`: Display Name
- `records[].email`: Email (email)
- `records[].created_at`: Created At (datetime)
- `records[].updated_at`: Updated At (datetime)
- `page`: Page (number)
- `total`: Total (number)
- `has_more`: Has More (boolean)

### `filtered_search`

**Filtered Search.** Finds contacts, accounts or deals whose fields match ALL given filters (exact value match, not free text). Each filter is attribute (API field name, e.g. first_name, job_title, contact_email.email, name, amount, created_at, or a cf_ custom field from Get Custom Fields), operator (is_in / is_not_in for values, is_after / is_before for dates) and value; comma-separate several values. An unknown attribute may be ignored by Freshsales, so check the names first. Use Search Records for a free-text name/email search and List Records in View for a saved view. Returns records, page, total and has_more; call again with Page + 1 while has_more is true. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Record Type. Which records to search. One of `"contact"`, `"sales_account"`, `"deal"`. |
| `filters` | array | yes |  | Filters. All filters must match. Each item: { `attribute`, `operator`, `value` }. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |
| `per_page` | number | no | `25` | Per Page. Records per page (1-100) |

Output fields:

- `records`: Records
- `records[].id`: ID
- `records[].name`: Name
- `records[].display_name`: Display Name
- `records[].email`: Email (email)
- `records[].created_at`: Created At (datetime)
- `records[].updated_at`: Updated At (datetime)
- `page`: Page (number)
- `total`: Total (number)
- `has_more`: Has More (boolean)

### `create_task`

**Create Task.** Creates a Freshsales task linked to a contact, account or deal (Related To + Related Record ID) with a due date and owner. Returns the task with its ID. Not idempotent: each call creates a new task. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Title of the task. |
| `description` | string | no |  | Description. Details of the task. |
| `due_date` | ISO date-time string | yes |  | Due Date. When the task is due. |
| `owner_id` | string | yes |  | Owner. User the task is assigned to. A value the product loads from the provider, such as an id; write the value itself. |
| `targetable_type` | string | yes |  | Related To. Type of the record this is linked to. One of `"Contact"`, `"SalesAccount"`, `"Deal"`. |
| `targetable_id` | string | yes |  | Related Record ID. ID of the contact, account or deal. |

Output fields:

- `id`: Task ID
- `title`: Title
- `description`: Description
- `due_date`: Due Date (datetime)
- `status`: Status (0 open, 1 done) (number)
- `owner_id`: Owner ID
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID
- `created_at`: Created At (datetime)

### `update_task`

**Update Task.** Updates an existing Freshsales task by numeric ID; set Status to Completed to close it. Only the fields you provide are changed. Idempotent: repeating the call with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. ID of the task to update. |
| `title` | string | no |  | Title. New title of the task. |
| `description` | string | no |  | Description. New details of the task. |
| `due_date` | ISO date-time string | no |  | Due Date. New due date. |
| `owner_id` | string | no |  | Owner. User the task is assigned to. A value the product loads from the provider, such as an id; write the value itself. |
| `status` | string | no |  | Status. Open or completed. One of `"0"`, `"1"`. |

Output fields:

- `id`: Task ID
- `title`: Title
- `description`: Description
- `due_date`: Due Date (datetime)
- `status`: Status (0 open, 1 done) (number)
- `owner_id`: Owner ID
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID
- `created_at`: Created At (datetime)

### `get_task`

**Get Task.** Fetches one Freshsales task by numeric ID, including title, due date, status (0 open, 1 done), owner and the linked record. Fails with a not-found error if the ID does not exist. Use List Tasks to find task IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. ID of the task to fetch. |

Output fields:

- `id`: Task ID
- `title`: Title
- `description`: Description
- `due_date`: Due Date (datetime)
- `status`: Status (0 open, 1 done) (number)
- `owner_id`: Owner ID
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID
- `created_at`: Created At (datetime)

### `delete_task`

**Delete Task.** Permanently deletes a Freshsales task by numeric ID. A second call for the same ID fails with a not-found error. Confirm the ID with Get Task first. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `task_id` | string | yes |  | Task ID. ID of the task to delete. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `list_tasks`

**List Tasks.** Lists one page of Freshsales tasks matching a filter (open, due today, due tomorrow, overdue or completed). Returns tasks, page and has_more; call again with Page + 1 while has_more is true. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `filter` | string | yes | `"open"` | Filter. Which tasks to list. One of `"open"`, `"due today"`, `"due tomorrow"`, `"overdue"`, `"completed"`. |
| `page` | number | no | `1` | Page. Page number, starting at 1. |

Output fields:

- `tasks`: Tasks
- `tasks[].id`: Task ID
- `tasks[].title`: Title
- `tasks[].description`: Description
- `tasks[].due_date`: Due Date (datetime)
- `tasks[].status`: Status (0 open, 1 done) (number)
- `tasks[].owner_id`: Owner ID
- `tasks[].targetable_type`: Related Type
- `tasks[].targetable_id`: Related Record ID
- `tasks[].created_at`: Created At (datetime)
- `page`: Page (number)
- `has_more`: Has More (boolean)

### `add_note`

**Add Note.** Adds a text note to a Freshsales contact, account or deal (Related To + Related Record ID). Returns the note with its ID. Not idempotent: each call adds another note. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `description` | string | yes |  | Note. Text of the note. |
| `targetable_type` | string | yes |  | Related To. Type of the record this is linked to. One of `"Contact"`, `"SalesAccount"`, `"Deal"`. |
| `targetable_id` | string | yes |  | Related Record ID. ID of the contact, account or deal. |

Output fields:

- `id`: Note ID
- `description`: Description
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID
- `created_at`: Created At (datetime)

### `update_note`

**Update Note.** Replaces the text of an existing Freshsales note by numeric note ID (the ID returned by Add Note). Idempotent: repeating the call with the same text gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. ID of the note to update. |
| `description` | string | yes |  | Note. New text of the note. |

Output fields:

- `id`: Note ID
- `description`: Description
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID
- `created_at`: Created At (datetime)

### `delete_note`

**Delete Note.** Permanently deletes a Freshsales note by numeric ID. A second call for the same ID fails with a not-found error. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `note_id` | string | yes |  | Note ID. ID of the note to delete. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `create_appointment`

**Create Appointment.** Creates a Freshsales appointment with a start and end time, optionally linked to a contact, account or deal. Returns the appointment with its ID. Not idempotent: each call creates a new appointment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Title of the appointment. |
| `from_date` | ISO date-time string | yes |  | Start. Start date and time. |
| `end_date` | ISO date-time string | yes |  | End. End date and time. |
| `time_zone` | string | no |  | Time Zone. Time zone of the appointment. |
| `location` | string | no |  | Location. Where it takes place. |
| `description` | string | no |  | Description. Details of the appointment. |
| `is_allday` | boolean | no |  | All Day. Whether it lasts all day. |
| `targetable_type` | string | no |  | Related To. Type of the record this is linked to. One of `"Contact"`, `"SalesAccount"`, `"Deal"`. |
| `targetable_id` | string | no |  | Related Record ID. ID of the contact, account or deal. |

Output fields:

- `id`: Appointment ID
- `title`: Title
- `from_date`: Start (datetime)
- `end_date`: End (datetime)
- `location`: Location
- `is_allday`: All Day (boolean)
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID

### `get_appointment`

**Get Appointment.** Fetches one Freshsales appointment by numeric ID, including title, start and end times, location and the linked record. Fails with a not-found error if the ID does not exist. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appointment_id` | string | yes |  | Appointment ID. ID of the appointment to fetch. |

Output fields:

- `id`: Appointment ID
- `title`: Title
- `from_date`: Start (datetime)
- `end_date`: End (datetime)
- `location`: Location
- `is_allday`: All Day (boolean)
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID

### `update_appointment`

**Update Appointment.** Updates an existing Freshsales appointment by numeric ID (reschedule, rename, move, relink). Only the fields you provide are changed. Idempotent: repeating the call with the same values gives the same result. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appointment_id` | string | yes |  | Appointment ID. ID of the appointment to update. |
| `title` | string | no |  | Title. New title of the appointment. |
| `from_date` | ISO date-time string | no |  | Start. New start date and time. |
| `end_date` | ISO date-time string | no |  | End. New end date and time. |
| `time_zone` | string | no |  | Time Zone. Time zone of the appointment. |
| `location` | string | no |  | Location. Where it takes place. |
| `description` | string | no |  | Description. New details of the appointment. |
| `is_allday` | string | no |  | All Day. Whether it lasts all day; leave empty to keep. One of `"true"`, `"false"`. |
| `targetable_type` | string | no |  | Related To. Type of the record this is linked to. One of `"Contact"`, `"SalesAccount"`, `"Deal"`. |
| `targetable_id` | string | no |  | Related Record ID. ID of the contact, account or deal. |

Output fields:

- `id`: Appointment ID
- `title`: Title
- `from_date`: Start (datetime)
- `end_date`: End (datetime)
- `location`: Location
- `is_allday`: All Day (boolean)
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID

### `delete_appointment`

**Delete Appointment.** Permanently deletes a Freshsales appointment by numeric ID. A second call for the same ID fails with a not-found error. Confirm the ID with Get Appointment first. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `appointment_id` | string | yes |  | Appointment ID. ID of the appointment to delete. |

Output fields:

- `id`: ID
- `deleted`: Deleted (boolean)

### `log_sales_activity`

**Log Sales Activity.** Logs a Freshsales sales activity (type from List Field Options with sales_activity_types) on a contact, account or deal, with start and end time and owner. Returns the activity with its ID. Not idempotent: each call logs another activity. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Title of the activity. |
| `sales_activity_type_id` | string | yes |  | Activity Type. The sales activity type. A value the product loads from the provider, such as an id; write the value itself. |
| `sales_activity_outcome_id` | string | no |  | Outcome. Outcome of the activity (depends on the type) A value the product loads from the provider, such as an id; write the value itself. |
| `start_date` | ISO date-time string | yes |  | Start. Start date and time. |
| `end_date` | ISO date-time string | yes |  | End. End date and time. |
| `owner_id` | string | yes |  | Owner. User who did the activity. A value the product loads from the provider, such as an id; write the value itself. |
| `targetable_type` | string | yes |  | Related To. Type of the record this is linked to. One of `"Contact"`, `"SalesAccount"`, `"Deal"`. |
| `targetable_id` | string | yes |  | Related Record ID. ID of the contact, account or deal. |
| `notes` | string | no |  | Notes. Notes about the activity. |
| `location` | string | no |  | Location. Where it took place. |

Output fields:

- `id`: Activity ID
- `title`: Title
- `sales_activity_type_id`: Activity Type ID
- `start_date`: Start (datetime)
- `end_date`: End (datetime)
- `owner_id`: Owner ID
- `targetable_type`: Related Type
- `targetable_id`: Related Record ID

### `add_contacts_to_list`

**Add Contacts to Marketing List.** Adds one or more existing Freshsales contacts (numeric IDs) to a marketing list picked from the Marketing List options. Contacts already in the list stay there, so repeating the call is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | Marketing List. The marketing list to change. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_ids` | array | yes |  | Contact IDs. IDs of the contacts to add. |

Output fields:

- `list_id`: List ID
- `contact_ids`: Contact IDs
- `message`: Message

### `remove_contacts_from_list`

**Remove Contacts from Marketing List.** Removes one or more Freshsales contacts (numeric IDs) from a marketing list picked from the Marketing List options. The contacts themselves are not deleted. Repeating the call is safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | Marketing List. The marketing list to change. A value the product loads from the provider, such as an id; write the value itself. |
| `contact_ids` | array | yes |  | Contact IDs. IDs of the contacts to remove. |

Output fields:

- `list_id`: List ID
- `contact_ids`: Contact IDs
- `message`: Message

### `list_users`

**List Users.** Lists all Freshsales users who can own records, with id, name and email. Use it to resolve a person name or email to the Owner ID needed by create and update tools. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `users`: Users
- `users[].id`: User ID
- `users[].name`: Name
- `users[].email`: Email (email)

### `list_pipelines`

**List Pipelines and Stages.** Lists every Freshsales deal pipeline with its stages (id, name, position). Use it to resolve a pipeline or stage name to the IDs needed by Create Deal and Update Deal. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `pipelines`: Pipelines
- `pipelines[].id`: Pipeline ID
- `pipelines[].name`: Name
- `pipelines[].stages`: Stages
- `pipelines[].stages[].id`: Stage ID
- `pipelines[].stages[].name`: Name
- `pipelines[].stages[].position`: Position (number)

### `list_field_options`

**List Field Options.** Lists the id and name of every option for one Freshsales picklist (territories, contact statuses, lifecycle stages, lead sources, campaigns, currencies, deal types, deal reasons, industry types, business types, sales activity types). Use it to resolve a name to the ID needed by create and update tools. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `option_type` | string | yes |  | Option Type. Which picklist to list. One of `"territories"`, `"contact_statuses"`, `"lifecycle_stages"`, `"lead_sources"`, `"campaigns"`, `"currencies"`, `"deal_types"`, `"deal_reasons"`, `"industry_types"`, `"business_types"`, `"sales_activity_types"`. |

Output fields:

- `items`: Options
- `items[].id`: ID
- `items[].name`: Name

### `get_custom_fields`

**Get Fields.** Lists the fields of Freshsales contacts, accounts, deals or sales activities with API name, label, type, required flag and choices. Use it to learn custom field API names (cf_...) and allowed values before passing Custom Fields to create or update tools. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entity` | string | yes |  | Record Type. Which record type to describe. One of `"contacts"`, `"sales_accounts"`, `"deals"`, `"sales_activities"`. |

Output fields:

- `fields`: Fields
- `fields[].name`: API Name
- `fields[].label`: Label
- `fields[].type`: Type
- `fields[].required`: Required (boolean)
- `fields[].is_custom`: Is Custom (boolean)
- `fields[].choices`: Choices
- `fields[].choices[].id`: Choice ID
- `fields[].choices[].value`: Value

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
