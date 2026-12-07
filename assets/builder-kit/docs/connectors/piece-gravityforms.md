# Gravity Forms

Build and publish your WordPress forms

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-gravityforms'
```

Categories: FORMS_AND_SURVEYS. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> 1. In WordPress, go to **Forms > Settings > REST API** and tick **Enabled** under "Enable access to the API".
> 2. Under **Authentication (API version 2)**, click **Add Key**, pick an administrator user and set **Permissions** to **Read/Write**.
> 3. Copy the **Consumer Key** and **Consumer Secret**; they are shown only once.
> 4. **Site URL** is your WordPress home address. It must start with https.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteUrl` | string | yes |  | Site URL. Your WordPress site address, e.g. https://example.com. |
| `consumerKey` | string | yes |  | Consumer Key. |
| `consumerSecret` | string | yes |  | Consumer Secret. |

## Actions

### `gravityforms_list_forms`

**List Forms.** Lists all Gravity Forms forms with their id, title and entry count. Use it to find the form id that other actions take; use Get Form for a form's fields. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `forms`: Forms
- `forms[].id`: Form ID
- `forms[].title`: Title
- `forms[].entries`: Entry Count
- `count`: Count (number)

### `gravityforms_get_form`

**Get Form.** Gets one form by id with its fields, notifications and confirmations. Field ids from here are the keys used by Submit Form (input_<id>), Create Entry and List Entries filters. Form ids come from List Forms. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |

Output fields:

- `id`: Form ID (number)
- `title`: Title
- `description`: Description
- `fields`: Fields
- `fields[].id`: Field ID (number)
- `fields[].type`: Type
- `fields[].label`: Label
- `fields[].adminLabel`: Admin Label
- `fields[].description`: Description
- `fields[].isRequired`: Required (boolean)
- `fields[].placeholder`: Placeholder
- `fields[].defaultValue`: Default Value
- `fields[].inputName`: Parameter Name
- `fields[].inputType`: Input Type
- `fields[].visibility`: Visibility
- `fields[].pageNumber`: Page Number (number)
- `fields[].formId`: Form ID (number)
- `fields[].cssClass`: CSS Class
- `fields[].maxLength`: Max Length
- `fields[].noDuplicates`: No Duplicates (boolean)
- `fields[].allowsPrepopulate`: Allows Prepopulate (boolean)
- `fields[].errorMessage`: Error Message
- `fields[].inputs`: Inputs
- `fields[].choices`: Choices
- `fields[].conditionalLogic`: Conditional Logic
- `notifications`: Notifications (an object whose keys vary)
- `confirmations`: Confirmations (an object whose keys vary)
- `confirmations.id`: Confirmation ID
- `confirmations.name`: Name
- `confirmations.isDefault`: Default (boolean)
- `confirmations.type`: Type
- `confirmations.message`: Message (html)
- `confirmations.url`: Redirect URL
- `confirmations.pageId`: Page ID
- `confirmations.queryString`: Query String
- `button`: Submit Button
- `button.type`: Type
- `button.text`: Text
- `labelPlacement`: Label Placement
- `descriptionPlacement`: Description Placement
- `validationPlacement`: Validation Placement
- `subLabelPlacement`: Sub-Label Placement
- `requiredIndicator`: Required Indicator
- `validationSummary`: Validation Summary (boolean)
- `columnLayout`: Column Layout
- `nextFieldId`: Next Field ID (number)
- `is_active`: Active
- `is_trash`: In Trash
- `date_created`: Created At (datetime)
- `version`: Gravity Forms Version
- `markupVersion`: Markup Version (number)

### `gravityforms_create_form`

**Create Form.** Creates a new form. Fields are Gravity Forms Field Objects, e.g. [{"id":1,"type":"text","label":"Name"}]; copy the shape from Get Form on an existing form. Not idempotent: each call creates another form. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Form title, unique on the site. |
| `description` | string | no |  | Description. Form description shown under the title. |
| `fields` | JSON | yes |  | Fields. Array of Field Objects, e.g. [{"id":1,"type":"text","label":"Name","isRequired":true}]. Each field needs a unique numeric id. |
| `additionalProperties` | JSON | no |  | Additional Properties. Other Form Object properties to set, e.g. {"labelPlacement":"top_label","button":{"type":"text","text":"Send"}}. Defaults to none. |

Output fields:

- `id`: Form ID (number)
- `title`: Title
- `description`: Description
- `fields`: Fields
- `fields[].id`: Field ID (number)
- `fields[].type`: Type
- `fields[].label`: Label
- `fields[].adminLabel`: Admin Label
- `fields[].description`: Description
- `fields[].isRequired`: Required (boolean)
- `fields[].placeholder`: Placeholder
- `fields[].defaultValue`: Default Value
- `fields[].inputName`: Parameter Name
- `fields[].inputType`: Input Type
- `fields[].visibility`: Visibility
- `fields[].pageNumber`: Page Number (number)
- `fields[].formId`: Form ID (number)
- `fields[].cssClass`: CSS Class
- `fields[].maxLength`: Max Length
- `fields[].noDuplicates`: No Duplicates (boolean)
- `fields[].allowsPrepopulate`: Allows Prepopulate (boolean)
- `fields[].errorMessage`: Error Message
- `fields[].inputs`: Inputs
- `fields[].choices`: Choices
- `fields[].conditionalLogic`: Conditional Logic
- `notifications`: Notifications (an object whose keys vary)
- `confirmations`: Confirmations (an object whose keys vary)
- `confirmations.id`: Confirmation ID
- `confirmations.name`: Name
- `confirmations.isDefault`: Default (boolean)
- `confirmations.type`: Type
- `confirmations.message`: Message (html)
- `confirmations.url`: Redirect URL
- `confirmations.pageId`: Page ID
- `confirmations.queryString`: Query String
- `button`: Submit Button
- `button.type`: Type
- `button.text`: Text
- `labelPlacement`: Label Placement
- `descriptionPlacement`: Description Placement
- `validationPlacement`: Validation Placement
- `subLabelPlacement`: Sub-Label Placement
- `requiredIndicator`: Required Indicator
- `validationSummary`: Validation Summary (boolean)
- `columnLayout`: Column Layout
- `nextFieldId`: Next Field ID (number)
- `is_active`: Active
- `is_trash`: In Trash
- `date_created`: Created At (datetime)
- `version`: Gravity Forms Version
- `markupVersion`: Markup Version (number)

### `gravityforms_update_form`

**Update Form.** Updates a form by id. Reads the current form, applies only the properties you set, and saves the whole form; Fields, when given, replaces the full field list. Form ids come from List Forms. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `title` | string | no |  | Title. New form title. Leave empty to keep it. |
| `description` | string | no |  | Description. New form description. Leave empty to keep it. |
| `fields` | JSON | no |  | Fields. Full array of Field Objects that replaces the current fields. Get it from Get Form, edit it, and send it back. Leave empty to keep the fields. |
| `additionalProperties` | JSON | no |  | Additional Properties. Other Form Object properties to change, e.g. {"labelPlacement":"left_label"}. Defaults to none. |

Output fields:

- `id`: Form ID (number)
- `title`: Title
- `description`: Description
- `fields`: Fields
- `fields[].id`: Field ID (number)
- `fields[].type`: Type
- `fields[].label`: Label
- `fields[].adminLabel`: Admin Label
- `fields[].description`: Description
- `fields[].isRequired`: Required (boolean)
- `fields[].placeholder`: Placeholder
- `fields[].defaultValue`: Default Value
- `fields[].inputName`: Parameter Name
- `fields[].inputType`: Input Type
- `fields[].visibility`: Visibility
- `fields[].pageNumber`: Page Number (number)
- `fields[].formId`: Form ID (number)
- `fields[].cssClass`: CSS Class
- `fields[].maxLength`: Max Length
- `fields[].noDuplicates`: No Duplicates (boolean)
- `fields[].allowsPrepopulate`: Allows Prepopulate (boolean)
- `fields[].errorMessage`: Error Message
- `fields[].inputs`: Inputs
- `fields[].choices`: Choices
- `fields[].conditionalLogic`: Conditional Logic
- `notifications`: Notifications (an object whose keys vary)
- `confirmations`: Confirmations (an object whose keys vary)
- `confirmations.id`: Confirmation ID
- `confirmations.name`: Name
- `confirmations.isDefault`: Default (boolean)
- `confirmations.type`: Type
- `confirmations.message`: Message (html)
- `confirmations.url`: Redirect URL
- `confirmations.pageId`: Page ID
- `confirmations.queryString`: Query String
- `button`: Submit Button
- `button.type`: Type
- `button.text`: Text
- `labelPlacement`: Label Placement
- `descriptionPlacement`: Description Placement
- `validationPlacement`: Validation Placement
- `subLabelPlacement`: Sub-Label Placement
- `requiredIndicator`: Required Indicator
- `validationSummary`: Validation Summary (boolean)
- `columnLayout`: Column Layout
- `nextFieldId`: Next Field ID (number)
- `is_active`: Active
- `is_trash`: In Trash
- `date_created`: Created At (datetime)
- `version`: Gravity Forms Version
- `markupVersion`: Markup Version (number)

### `gravityforms_delete_form`

**Delete Form.** Moves a form to the trash by default, which can be restored in WordPress; Delete Permanently "true" removes it and all its entries for good. Trashing an already trashed form fails. Form ids come from List Forms. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `force` | string | no |  | Delete Permanently. "true" deletes permanently and cannot be undone. Defaults to "false", which moves it to the trash. One of `"true"`, `"false"`. |

Output fields:

- `deleted`: Permanently Deleted (boolean)
- `previous`: Form
- `previous.id`: Form ID (number)
- `previous.title`: Title
- `previous.description`: Description
- `previous.fields`: Fields
- `previous.fields[].id`: Field ID (number)
- `previous.fields[].type`: Type
- `previous.fields[].label`: Label
- `previous.fields[].adminLabel`: Admin Label
- `previous.fields[].description`: Description
- `previous.fields[].isRequired`: Required (boolean)
- `previous.fields[].placeholder`: Placeholder
- `previous.fields[].defaultValue`: Default Value
- `previous.fields[].inputName`: Parameter Name
- `previous.fields[].inputType`: Input Type
- `previous.fields[].visibility`: Visibility
- `previous.fields[].pageNumber`: Page Number (number)
- `previous.fields[].formId`: Form ID (number)
- `previous.fields[].cssClass`: CSS Class
- `previous.fields[].maxLength`: Max Length
- `previous.fields[].noDuplicates`: No Duplicates (boolean)
- `previous.fields[].allowsPrepopulate`: Allows Prepopulate (boolean)
- `previous.fields[].errorMessage`: Error Message
- `previous.fields[].inputs`: Inputs
- `previous.fields[].choices`: Choices
- `previous.fields[].conditionalLogic`: Conditional Logic
- `previous.notifications`: Notifications (an object whose keys vary)
- `previous.confirmations`: Confirmations (an object whose keys vary)
- `previous.confirmations.id`: Confirmation ID
- `previous.confirmations.name`: Name
- `previous.confirmations.isDefault`: Default (boolean)
- `previous.confirmations.type`: Type
- `previous.confirmations.message`: Message (html)
- `previous.confirmations.url`: Redirect URL
- `previous.confirmations.pageId`: Page ID
- `previous.confirmations.queryString`: Query String
- `previous.button`: Submit Button
- `previous.button.type`: Type
- `previous.button.text`: Text
- `previous.labelPlacement`: Label Placement
- `previous.descriptionPlacement`: Description Placement
- `previous.validationPlacement`: Validation Placement
- `previous.subLabelPlacement`: Sub-Label Placement
- `previous.requiredIndicator`: Required Indicator
- `previous.validationSummary`: Validation Summary (boolean)
- `previous.columnLayout`: Column Layout
- `previous.nextFieldId`: Next Field ID (number)
- `previous.is_active`: Active
- `previous.is_trash`: In Trash
- `previous.date_created`: Created At (datetime)
- `previous.version`: Gravity Forms Version
- `previous.markupVersion`: Markup Version (number)

### `gravityforms_submit_form`

**Submit Form.** Submits values to a form through the full submission process: validation, spam checks, saving the entry, add-on feeds, notification emails and confirmations. Invalid values fail the action. Use Validate Submission to check values and get field validation messages without saving, or Create Entry to save an entry without feeds or emails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `inputValues` | JSON | yes |  | Input Values. Object of input names to values, e.g. {"input_1":"Jane","input_2_3":"Doe","input_5":"jane@example.com"}. Names are input_<field id>, with _<sub id> for sub-inputs like name parts; get field ids from Get Form. |
| `populationValues` | JSON | no |  | Dynamic Population Values. Object of dynamic population parameter names to values, used to evaluate conditional logic, e.g. {"source":"agent"}. Defaults to none. |
| `sourcePage` | number | no |  | Source Page. Multi-page forms only: the page the values were submitted from. Defaults to 1. |
| `targetPage` | number | no |  | Target Page. Multi-page forms only: the page to go to next if this page is valid; 0 submits the form. Defaults to 0. |

Output fields:

- `is_valid`: Valid (boolean)
- `page_number`: Page Number (number)
- `source_page_number`: Source Page Number (number)
- `is_spam`: Spam (boolean)
- `confirmation_type`: Confirmation Type
- `confirmation_message`: Confirmation Message (html)

### `gravityforms_validate_submission`

**Validate Submission.** Runs a form's validation and spam checks on the given values and returns is_valid, validation_messages keyed by field id, and is_spam. Saves no entry and sends no email or feed. Use Submit Form to actually submit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `inputValues` | JSON | yes |  | Input Values. Object of input names to values, e.g. {"input_1":"Jane","input_2_3":"Doe","input_5":"jane@example.com"}. Names are input_<field id>, with _<sub id> for sub-inputs like name parts; get field ids from Get Form. |
| `populationValues` | JSON | no |  | Dynamic Population Values. Object of dynamic population parameter names to values, used to evaluate conditional logic, e.g. {"source":"agent"}. Defaults to none. |
| `sourcePage` | number | no |  | Source Page. Multi-page forms only: the page the values were submitted from. Defaults to 1. |
| `targetPage` | number | no |  | Target Page. Multi-page forms only: the page to go to next if this page is valid; 0 submits the form. Defaults to 0. |

Output fields:

- `is_valid`: Valid (boolean)
- `validation_messages`: Validation Messages (an object whose keys vary)
- `page_number`: Page Number (number)
- `source_page_number`: Source Page Number (number)
- `is_spam`: Spam (boolean)

### `gravityforms_list_field_filters`

**List Field Filters.** Lists every filter key a form supports (field ids, entry properties and meta), with the operators and choice values each accepts. Use it to build Field Filters for List Entries and Get Form Results. Form ids come from List Forms. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |

Output fields:

- `field_filters`: Field Filters
- `field_filters[].key`: Filter Key
- `field_filters[].text`: Label
- `field_filters[].operators`: Operators
- `field_filters[].preventMultiple`: Prevent Multiple (boolean)
- `field_filters[].placeholder`: Placeholder
- `field_filters[].cssClass`: CSS Class
- `field_filters[].values`: Values
- `field_filters[].values[].text`: Label
- `field_filters[].values[].value`: Value
- `count`: Count (number)

### `gravityforms_list_entries`

**List Entries.** Searches entries across all forms, or one form when Form ID is set, newest first by default. Returns total_count for the whole search and one page of entries; use Page to read further. Field values are keyed by field id; use Get Form for labels and List Field Filters for filter keys. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | no |  | Form ID. Only return entries of this form, e.g. "14". Use List Forms to find it. Defaults to all forms. |
| `status` | string | no |  | Entry Status. Which entries to include: "active", "spam" or "trash". Defaults to "active". One of `"active"`, `"spam"`, `"trash"`. |
| `fieldFilters` | JSON | no |  | Field Filters. Array of filters, e.g. [{"key":"1","value":"Jane","operator":"contains"}]. key is a field id, entry property (e.g. "date_created", "is_starred") or meta key; operator is one of =, is, isnot, <>, contains, like, in, notin and defaults to "=". Use List Field Filters to see valid keys. Defaults to no … |
| `filterMode` | string | no |  | Filter Mode. "all" matches entries that pass every filter, "any" entries that pass at least one. Defaults to "all". One of `"all"`, `"any"`. |
| `sortKey` | string | no |  | Sort By. Field id or entry property to sort by, e.g. "date_created" or "3". Defaults to "id". |
| `sortDirection` | string | no |  | Sort Direction. "ASC", "DESC" or "RAND". Defaults to "DESC". One of `"ASC"`, `"DESC"`, `"RAND"`. |
| `limit` | number | no |  | Limit. Entries per page (1-200). Defaults to 20. |
| `page` | number | no |  | Page. Page number, starting at 1. Defaults to 1. |

Output fields:

- `total_count`: Total Matching Entries (number)
- `entries`: Entries
- `entries[].id`: Entry ID
- `entries[].form_id`: Form ID
- `entries[].status`: Status
- `entries[].date_created`: Created At (datetime)
- `entries[].date_updated`: Updated At (datetime)
- `entries[].created_by`: Created By User ID
- `entries[].is_starred`: Starred
- `entries[].is_read`: Read
- `entries[].ip`: IP Address
- `entries[].source_url`: Source URL (url)
- `entries[].user_agent`: User Agent
- `entries[].post_id`: Post ID
- `entries[].currency`: Currency
- `entries[].payment_status`: Payment Status
- `entries[].payment_date`: Payment Date (datetime)
- `entries[].payment_amount`: Payment Amount
- `entries[].payment_method`: Payment Method
- `entries[].transaction_id`: Transaction ID
- `entries[].transaction_type`: Transaction Type
- `entries[].is_fulfilled`: Fulfilled

### `gravityforms_get_entry`

**Get Entry.** Gets one entry by id: its properties (form_id, status, date_created, payment fields) and field values keyed by field id. Entry ids come from List Entries or Create Entry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entryId` | string | yes |  | Entry ID. Numeric entry id, e.g. "159". Use List Entries to find it. |

Output fields:

- `id`: Entry ID
- `form_id`: Form ID
- `status`: Status
- `date_created`: Created At (datetime)
- `date_updated`: Updated At (datetime)
- `created_by`: Created By User ID
- `is_starred`: Starred
- `is_read`: Read
- `ip`: IP Address
- `source_url`: Source URL (url)
- `user_agent`: User Agent
- `post_id`: Post ID
- `currency`: Currency
- `payment_status`: Payment Status
- `payment_date`: Payment Date (datetime)
- `payment_amount`: Payment Amount
- `payment_method`: Payment Method
- `transaction_id`: Transaction ID
- `transaction_type`: Transaction Type
- `is_fulfilled`: Fulfilled

### `gravityforms_create_entry`

**Create Entry.** Saves an entry on a form exactly as given: no validation, add-on feeds, notification emails or confirmations run. Use Submit Form to go through the normal submission process instead. Form ids come from List Forms, field ids from Get Form. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `fieldValues` | JSON | yes |  | Field Values. Object of field ids to values, e.g. {"1":"Jane","2.3":"Doe","5":"jane@example.com"}. Sub-inputs like name parts use <field id>.<sub id>; get ids from Get Form. |
| `entryProperties` | JSON | no |  | Entry Properties. Other Entry Object properties, e.g. {"is_starred":1,"is_read":1,"status":"active","created_by":1,"source_url":"https://example.com/contact"}. Defaults to none. |

Output fields:

- `id`: Entry ID (number)
- `form_id`: Form ID (number)
- `is_starred`: Starred (number)

### `gravityforms_update_entry`

**Update Entry.** Updates an entry by id. Reads the current entry, applies only the field values and properties you set, and saves the whole entry, so other values are kept. Entry ids come from List Entries, field ids from Get Form. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entryId` | string | yes |  | Entry ID. Numeric entry id, e.g. "159". Use List Entries to find it. |
| `fieldValues` | JSON | no |  | Field Values. Object of field ids to new values, e.g. {"1":"Jane","2.3":"Doe"}. Fields not listed keep their value. Defaults to none. |
| `entryProperties` | JSON | no |  | Entry Properties. Other Entry Object properties, e.g. {"is_starred":1,"is_read":1,"status":"active","created_by":1,"source_url":"https://example.com/contact"}. Defaults to none. |

Output fields:

- `id`: Entry ID
- `form_id`: Form ID
- `status`: Status
- `date_created`: Created At (datetime)
- `date_updated`: Updated At (datetime)
- `created_by`: Created By User ID
- `is_starred`: Starred
- `is_read`: Read
- `ip`: IP Address
- `source_url`: Source URL (url)
- `user_agent`: User Agent
- `post_id`: Post ID
- `currency`: Currency
- `payment_status`: Payment Status
- `payment_date`: Payment Date (datetime)
- `payment_amount`: Payment Amount
- `payment_method`: Payment Method
- `transaction_id`: Transaction ID
- `transaction_type`: Transaction Type
- `is_fulfilled`: Fulfilled

### `gravityforms_delete_entry`

**Delete Entry.** Moves an entry to the trash by default (status "trash"), which can be restored in WordPress; Delete Permanently "true" removes it for good. Trashing an already trashed entry fails. Entry ids come from List Entries. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entryId` | string | yes |  | Entry ID. Numeric entry id, e.g. "159". Use List Entries to find it. |
| `force` | string | no |  | Delete Permanently. "true" deletes permanently and cannot be undone. Defaults to "false", which moves it to the trash. One of `"true"`, `"false"`. |

Output fields:

- `deleted`: Permanently Deleted (boolean)
- `previous`: Entry
- `previous.id`: Entry ID
- `previous.form_id`: Form ID
- `previous.status`: Status
- `previous.date_created`: Created At (datetime)
- `previous.date_updated`: Updated At (datetime)
- `previous.created_by`: Created By User ID
- `previous.is_starred`: Starred
- `previous.is_read`: Read
- `previous.ip`: IP Address
- `previous.source_url`: Source URL (url)
- `previous.user_agent`: User Agent
- `previous.post_id`: Post ID
- `previous.currency`: Currency
- `previous.payment_status`: Payment Status
- `previous.payment_date`: Payment Date (datetime)
- `previous.payment_amount`: Payment Amount
- `previous.payment_method`: Payment Method
- `previous.transaction_id`: Transaction ID
- `previous.transaction_type`: Transaction Type
- `previous.is_fulfilled`: Fulfilled

### `gravityforms_send_notifications`

**Send Notifications.** Sends the notifications configured on the entry's form for one entry, e.g. to resend a confirmation email. Sends every notification for the event unless Notification IDs is set; notification ids are the keys of "notifications" in Get Form. Each call sends the emails again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entryId` | string | yes |  | Entry ID. Numeric entry id, e.g. "159". Use List Entries to find it. |
| `notificationIds` | array | no |  | Notification IDs. Only send these notifications, e.g. ["64f23a145de7b"]. Defaults to all notifications for the event. |
| `event` | string | no |  | Event. Notification event to send for, e.g. "form_submission". Defaults to "form_submission". |

Output fields:

- `notification_ids`: Sent Notification IDs
- `count`: Count (number)

### `gravityforms_list_feeds`

**List Feeds.** Lists add-on feeds (e.g. Mailchimp, HubSpot, Webhooks), each with its form_id, addon_slug, is_active and meta settings. Filter by Form ID and/or Add-on Slug. Feed ids from here are used by Get Feed, Update Feed and Delete Feed. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | no |  | Form ID. Only return feeds of this form, e.g. "14". Use List Forms to find it. Defaults to all forms. |
| `addonSlug` | string | no |  | Add-on Slug. Only return feeds of this add-on, e.g. "gravityformsmailchimp" or "gravityformswebhooks". Defaults to all add-ons. |

Output fields:

- `feeds`: Feeds
- `feeds[].id`: Feed ID
- `feeds[].form_id`: Form ID
- `feeds[].addon_slug`: Add-on Slug
- `feeds[].is_active`: Active
- `feeds[].feed_order`: Order
- `feeds[].event_type`: Event Type
- `feeds[].meta`: Settings
- `feeds[].meta.feedName`: Feed Name
- `count`: Count (number)

### `gravityforms_get_feed`

**Get Feed.** Gets one add-on feed by id with its form_id, addon_slug, is_active and meta settings. Feed ids come from List Feeds. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `feedId` | string | yes |  | Feed ID. Numeric add-on feed id, e.g. "3". Use List Feeds to find it. |

Output fields:

- `id`: Feed ID
- `form_id`: Form ID
- `addon_slug`: Add-on Slug
- `is_active`: Active
- `feed_order`: Order
- `event_type`: Event Type
- `meta`: Settings
- `meta.feedName`: Feed Name

### `gravityforms_create_feed`

**Create Feed.** Creates an add-on feed that runs on a form's submissions. Meta holds the add-on's own settings and differs per add-on; copy its shape from Get Feed on an existing feed of the same add-on. The add-on must be installed. Form ids come from List Forms. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `addonSlug` | string | yes |  | Add-on Slug. The add-on that owns the feed, e.g. "gravityformsmailchimp" or "gravityformswebhooks". |
| `meta` | JSON | yes |  | Meta. The add-on's feed settings, e.g. {"feedName":"Send to CRM","requestURL":"https://example.com/hook"} for Webhooks. |

Output fields:

- `id`: Feed ID (number)
- `form_id`: Form ID (number)
- `addon_slug`: Add-on Slug
- `meta`: Settings
- `meta.feedName`: Feed Name

### `gravityforms_update_feed`

**Update Feed.** Updates an add-on feed by id, changing only what you set: Meta keys you send replace those keys and other meta is kept; Active turns the feed on or off. Feed ids come from List Feeds. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `feedId` | string | yes |  | Feed ID. Numeric add-on feed id, e.g. "3". Use List Feeds to find it. |
| `meta` | JSON | no |  | Meta. Feed settings to change, e.g. {"feedName":"Send to CRM v2"}. Keys not sent keep their value. Defaults to none. |
| `isActive` | string | no |  | Active. "true" turns the feed on, "false" turns it off. Defaults to unchanged. One of `"true"`, `"false"`. |
| `feedOrder` | number | no |  | Order. Position of the feed among the form's feeds of the same add-on, starting at 0. Defaults to unchanged. |

Output fields:

- `id`: Feed ID
- `form_id`: Form ID
- `addon_slug`: Add-on Slug
- `is_active`: Active
- `feed_order`: Order
- `event_type`: Event Type
- `meta`: Settings
- `meta.feedName`: Feed Name

### `gravityforms_delete_feed`

**Delete Feed.** Permanently deletes an add-on feed; there is no trash. To stop a feed without losing it, use Update Feed with Active "false". Feed ids come from List Feeds. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `feedId` | string | yes |  | Feed ID. Numeric add-on feed id, e.g. "3". Use List Feeds to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `previous`: Feed
- `previous.id`: Feed ID
- `previous.form_id`: Form ID
- `previous.addon_slug`: Add-on Slug
- `previous.is_active`: Active
- `previous.feed_order`: Order
- `previous.event_type`: Event Type
- `previous.meta`: Settings
- `previous.meta.feedName`: Feed Name

### `gravityforms_get_form_results`

**Get Form Results.** Gets aggregated results of a Quiz, Polls or Survey form: per-field choice totals with their labels, over all entries or the ones matching Field Filters. Needs the Quiz, Polls or Survey add-on. Form ids come from List Forms. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `formId` | string | yes |  | Form ID. Numeric form id, e.g. "14". Use List Forms to find it. |
| `status` | string | no |  | Entry Status. Which entries to include: "active", "spam" or "trash". Defaults to "active". One of `"active"`, `"spam"`, `"trash"`. |
| `fieldFilters` | JSON | no |  | Field Filters. Array of filters, e.g. [{"key":"1","value":"Jane","operator":"contains"}]. key is a field id, entry property (e.g. "date_created", "is_starred") or meta key; operator is one of =, is, isnot, <>, contains, like, in, notin and defaults to "=". Use List Field Filters to see valid keys. Defaults to no … |
| `filterMode` | string | no |  | Filter Mode. "all" matches entries that pass every filter, "any" entries that pass at least one. Defaults to "all". One of `"all"`, `"any"`. |

Output fields:

- `entry_count`: Entry Count (number)
- `status`: Calculation Status
- `timestamp`: Calculated At (Unix Seconds) (number)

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
