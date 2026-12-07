# EmailOctopus

Email marketing platform for list management, campaign sending, tagging & unsubscribes. Automate contact management and campaign engagement tracking.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-emailoctopus'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> To get your API key:
> 1. Log in to your EmailOctopus account.
> 2. Go to your **account settings**.
> 3. Generate a new API key.
> **Note:** If you have a 'legacy' key, you must generate a new one for API v2.

## Actions

### `add_or_update_contact`

**Add / Update Contact.** Upserts a contact into an EmailOctopus list by email address: creates it if absent, otherwise updates its fields, status, and tags. Use to ensure a subscriber exists or to set/refresh their details in one call. Requires the target list id and email; supplied tags are merged in (existing tags are not removed). Idempotent — repeating with the same input converges to the same contact state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email_address` | string | yes |  | Email Address. The contact's email address. |
| `fields` | object | yes |  | Fields. The contact's custom fields. An object whose fields depend on other inputs; the product shows them. |
| `tags` | array | no |  | Tags. Tags to associate with the contact. Existing tags will not be removed. |
| `status` | string | no |  | Status. The status of the contact. One of `"subscribed"`, `"unsubscribed"`, `"pending"`. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `unsubscribe_contact`

**Unsubscribe Contact.** Marks a contact as unsubscribed in a specific EmailOctopus list, looked up by email address. Use to opt a known subscriber out of a list. Requires the list id and the contact email. Idempotent — re-running leaves the contact unsubscribed with no additional effect. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email_address` | string | yes |  | Email Address. The email address of the contact to unsubscribe. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `update_contact_email`

**Update Contact's Email Address.** Changes a contact's email address within an EmailOctopus list, locating the contact by its current email. Use to correct or migrate a subscriber's address. Requires the list id, the current email (used to find the record), and the new email. Not idempotent — once changed, the original email no longer resolves to the contact, so a repeated call with the same inputs will not match. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `current_email_address` | string | yes |  | Current Email Address. The contact's current email address used to find them. |
| `new_email_address` | string | yes |  | New Email Address. The new email address for the contact. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `add_tag_to_contact`

**Add Tag to Contact.** Applies one or more tags to a contact in an EmailOctopus list, located by email address. Use to label or segment a known subscriber. Requires the list id, the contact email, and the tags to add. Idempotent — re-adding tags that are already present leaves the contact unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email_address` | string | yes |  | Email Address. The contact's email address. |
| `tags` | array | yes |  | Tags. The tags to add to the contact. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `remove_tag_from_contact`

**Remove Tag from Contact.** Removes one or more tags from a contact in an EmailOctopus list, located by email address. Use to unlabel or re-segment a known subscriber. Requires the list id, the contact email, and the tags to remove. Idempotent — removing tags the contact no longer has leaves it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email_address` | string | yes |  | Email Address. The email address of the contact to modify. |
| `tags` | array | yes |  | Tags. The tags to remove from the contact. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `create_list`

**Create List.** Creates a new EmailOctopus mailing list with the given name. Use to set up a fresh list before adding contacts. Requires only a list name. Not idempotent — each call creates a separate list even if the name matches an existing one. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | List Name. The name for the new list. |

Output fields:

- `id`: List ID
- `name`: Name
- `double_opt_in`: Double Opt-In (boolean)
- `fields`: Fields
- `fields[].label`: Label
- `fields[].tag`: Tag
- `fields[].type`: Type
- `fields[].fallback`: Fallback
- `tags`: Tags
- `counts`: Contact Counts
- `counts[].pending`: Pending (number)
- `counts[].subscribed`: Subscribed (number)
- `counts[].unsubscribed`: Unsubscribed (number)
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `find_contact`

**Find Contact.** Looks up a single contact by email address within a specific EmailOctopus list and reports whether it was found. Use to check existence or retrieve a contact before acting on it; a missing contact returns a found:false result rather than erroring. Requires the list id and the email. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `list_id` | string | yes |  | List. The mailing list to use. A value the product loads from the provider, such as an id; write the value itself. |
| `email_address` | string | yes |  | Email Address. The email address of the contact to find. |

Output fields:

- `found`: Found (boolean)
- `result`: Contact
- `result.id`: Contact ID
- `result.email_address`: Email Address (email)
- `result.fields`: Custom Fields (an object whose keys vary)
- `result.tags`: Tags
- `result.status`: Status
- `result.created_at`: Created At (datetime)
- `result.last_updated_at`: Last Updated At (datetime)

### `emailoctopus_get_contact`

**Get Contact.** Gets one contact in an EmailOctopus list by contact ID or email address, with its fields, tags and status. Fails with 404 when the contact is not in the list. Use List Contacts to browse or filter instead. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `contact` | string | yes |  | Contact. The contact's ID (UUID) or its email address. Both work; an email address is matched case-insensitively. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_list_contacts`

**List Contacts.** Lists contacts in an EmailOctopus list, one page at a time, optionally filtered by tag, status and created or updated date ranges. Without a status filter EmailOctopus returns only subscribed contacts. Returns `paging.next.starting_after` to fetch the next page with the same filters. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | no |  | Tag. Only contacts with this tag. |
| `status` | string | no |  | Status. Only contacts with this status. Defaults to subscribed. One of `"subscribed"`, `"unsubscribed"`, `"pending"`. |
| `createdAfter` | string | no |  | Created On or After. ISO 8601 date-time, e.g. 2026-01-31T00:00:00Z. |
| `createdBefore` | string | no |  | Created On or Before. ISO 8601 date-time. |
| `updatedAfter` | string | no |  | Updated On or After. ISO 8601 date-time. |
| `updatedBefore` | string | no |  | Updated On or Before. ISO 8601 date-time. |
| `limit` | number | no |  | Limit. Max items to return (1-100). Defaults to 100. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: `paging.next.starting_after` from the previous call with the same filters. Leave empty for the first page. |

Output fields:

- `data`: Contacts
- `data[].id`: Contact ID
- `data[].email_address`: Email Address (email)
- `data[].fields`: Custom Fields (an object whose keys vary)
- `data[].tags`: Tags
- `data[].status`: Status
- `data[].created_at`: Created At (datetime)
- `data[].last_updated_at`: Last Updated At (datetime)
- `paging`: Paging
- `paging.next`: Next Page
- `paging.next.url`: URL (url)
- `paging.next.starting_after`: Starting After Cursor

### `emailoctopus_create_contact`

**Create Contact.** Adds a new contact to an EmailOctopus list. Fails if a contact with that email is already in the list; use Create or Update Contact to upsert instead. Returns the contact with its ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `emailAddress` | string | yes |  | Email Address. The contact's email address. |
| `fields` | JSON | no |  | Fields. Custom field values keyed by field tag, e.g. {"FirstName": "Ada", "Age": 36}. Use Get List to see the list's field tags and types. |
| `tags` | array | no |  | Tags. Tag names to give the contact. |
| `status` | string | no |  | Status. The contact status. Defaults to subscribed. One of `"subscribed"`, `"unsubscribed"`, `"pending"`. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_upsert_contact`

**Create or Update Contact.** Creates a contact in an EmailOctopus list, or updates the existing contact with the same email address. Only the fields, fields to clear, tags and status you pass change. Use Create Contact when a duplicate should fail instead. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `emailAddress` | string | yes |  | Email Address. The contact's email address, used to match an existing contact. |
| `fields` | JSON | no |  | Fields. Custom field values keyed by field tag, e.g. {"FirstName": "Ada", "Age": 36}. Use Get List to see the list's field tags and types. |
| `fieldsToClear` | array | no |  | Fields to Clear. Field tags whose value to remove from the contact, e.g. ["FirstName"]. A tag listed here must not also be in Fields. |
| `tagsToAdd` | array | no |  | Tags to Add. Tag names to add to the contact. Tags not listed are left as they are. |
| `tagsToRemove` | array | no |  | Tags to Remove. Tag names to remove from the contact. Tags not listed are left as they are. |
| `status` | string | no |  | Status. The contact status. One of `"subscribed"`, `"unsubscribed"`, `"pending"`. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_update_contact`

**Update Contact.** Updates an existing contact in an EmailOctopus list, found by contact ID or email address. Only what you pass changes: new email, field values, fields to clear, tags to add or remove, and status (set unsubscribed to opt the contact out, subscribed to opt back in). Not idempotent when the email changes, because the old email no longer finds the contact; pass the contact ID to repeat safely. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `contact` | string | yes |  | Contact. The contact's ID (UUID) or its email address. Both work; an email address is matched case-insensitively. |
| `newEmailAddress` | string | no |  | New Email Address. A new email address for the contact. |
| `fields` | JSON | no |  | Fields. Custom field values keyed by field tag, e.g. {"FirstName": "Ada", "Age": 36}. Use Get List to see the list's field tags and types. |
| `fieldsToClear` | array | no |  | Fields to Clear. Field tags whose value to remove from the contact, e.g. ["FirstName"]. A tag listed here must not also be in Fields. |
| `tagsToAdd` | array | no |  | Tags to Add. Tag names to add to the contact. Tags not listed are left as they are. |
| `tagsToRemove` | array | no |  | Tags to Remove. Tag names to remove from the contact. Tags not listed are left as they are. |
| `status` | string | no |  | Status. The contact status. One of `"subscribed"`, `"unsubscribed"`, `"pending"`. |

Output fields:

- `id`: Contact ID
- `email_address`: Email Address (email)
- `fields`: Custom Fields (an object whose keys vary)
- `tags`: Tags
- `status`: Status
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_delete_contact`

**Delete Contact.** Permanently deletes a contact from an EmailOctopus list, found by contact ID or email address. This is a hard delete and cannot be undone; to stop emailing someone but keep the record, use Update Contact with status unsubscribed. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `contact` | string | yes |  | Contact. The contact's ID (UUID) or its email address. Both work; an email address is matched case-insensitively. |

Output fields:

- `deleted`: Deleted (boolean)
- `list_id`: List ID
- `contact`: Contact

### `emailoctopus_update_contacts_batch`

**Update Contacts in Batch.** Updates up to 100 existing contacts in one EmailOctopus list in a single call. Each item needs the contact `id` (UUID from Get Contact or List Contacts, not an email) plus any of `email_address`, `fields`, `tags` (object of tag name to true/false) and `status`. Items that fail are returned in `failed` while the rest are applied. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `contacts` | array | yes |  | Contacts. 1-100 objects like {"id": "<contact UUID>", "status": "unsubscribed", "tags": {"vip": true}, "fields": {"FirstName": "Ada"}}. |

Output fields:

- `success`: All Succeeded (boolean)
- `updated_count`: Updated Count (number)
- `updated`: Updated Contacts
- `updated[].id`: Contact ID
- `updated[].email_address`: Email Address (email)
- `updated[].fields`: Custom Fields (an object whose keys vary)
- `updated[].tags`: Tags
- `updated[].status`: Status
- `updated[].created_at`: Created At (datetime)
- `updated[].last_updated_at`: Last Updated At (datetime)
- `failed`: Failed
- `failed[].id`: Contact ID
- `failed[].type`: Error Type (url)
- `failed[].title`: Title
- `failed[].detail`: Detail
- `failed[].status`: Status (number)

### `emailoctopus_list_lists`

**List Lists.** Lists EmailOctopus mailing lists one page at a time, with each list's ID, name, fields, tags and contact counts. Use it to find the list ID other actions need. Returns `paging.next.starting_after` for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max items to return (1-100). Defaults to 100. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: `paging.next.starting_after` from the previous call with the same filters. Leave empty for the first page. |

Output fields:

- `data`: Lists
- `data[].id`: List ID
- `data[].name`: Name
- `data[].double_opt_in`: Double Opt-In (boolean)
- `data[].fields`: Fields
- `data[].fields[].label`: Label
- `data[].fields[].tag`: Tag
- `data[].fields[].type`: Type
- `data[].fields[].fallback`: Fallback
- `data[].tags`: Tags
- `data[].counts`: Contact Counts
- `data[].counts[].pending`: Pending (number)
- `data[].counts[].subscribed`: Subscribed (number)
- `data[].counts[].unsubscribed`: Unsubscribed (number)
- `data[].created_at`: Created At (datetime)
- `data[].last_updated_at`: Last Updated At (datetime)
- `paging`: Paging
- `paging.next`: Next Page
- `paging.next.url`: URL (url)
- `paging.next.starting_after`: Starting After Cursor

### `emailoctopus_get_list`

**Get List.** Gets one EmailOctopus list by ID, including its custom fields (tag, label, type, choices), tags and contact counts. Use it before writing contact fields, to learn the field tags and types. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |

Output fields:

- `id`: List ID
- `name`: Name
- `double_opt_in`: Double Opt-In (boolean)
- `fields`: Fields
- `fields[].label`: Label
- `fields[].tag`: Tag
- `fields[].type`: Type
- `fields[].fallback`: Fallback
- `tags`: Tags
- `counts`: Contact Counts
- `counts[].pending`: Pending (number)
- `counts[].subscribed`: Subscribed (number)
- `counts[].unsubscribed`: Unsubscribed (number)
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_create_list`

**Create List.** Creates a new EmailOctopus mailing list and returns it with its ID. Each call makes a new list, even when the name matches an existing one; check List Lists first to avoid duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. The name of the new list. |

Output fields:

- `id`: List ID
- `name`: Name
- `double_opt_in`: Double Opt-In (boolean)
- `fields`: Fields
- `fields[].label`: Label
- `fields[].tag`: Tag
- `fields[].type`: Type
- `fields[].fallback`: Fallback
- `tags`: Tags
- `counts`: Contact Counts
- `counts[].pending`: Pending (number)
- `counts[].subscribed`: Subscribed (number)
- `counts[].unsubscribed`: Unsubscribed (number)
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_update_list`

**Rename List.** Renames an EmailOctopus list. The name is the only list setting the API can change; manage fields and tags with their own actions. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `name` | string | yes |  | Name. The new name for the list. |

Output fields:

- `id`: List ID
- `name`: Name
- `double_opt_in`: Double Opt-In (boolean)
- `fields`: Fields
- `fields[].label`: Label
- `fields[].tag`: Tag
- `fields[].type`: Type
- `fields[].fallback`: Fallback
- `tags`: Tags
- `counts`: Contact Counts
- `counts[].pending`: Pending (number)
- `counts[].subscribed`: Subscribed (number)
- `counts[].unsubscribed`: Unsubscribed (number)
- `created_at`: Created At (datetime)
- `last_updated_at`: Last Updated At (datetime)

### `emailoctopus_delete_list`

**Delete List.** Permanently deletes an EmailOctopus list together with all of its contacts, fields and tags. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `list_id`: List ID

### `emailoctopus_create_field`

**Create Field.** Adds a custom contact field to an EmailOctopus list. Choice fields (choice_single, choice_multiple) need Choices; other types must not have them. The field tag is what contact actions use as the key in Fields. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `label` | string | yes |  | Label. The human-readable label, e.g. "What is your hometown?". |
| `tag` | string | yes |  | Tag. The field key used in contact Fields and in emails, e.g. "Hometown". |
| `type` | string | yes |  | Type. The field type. One of `"text"`, `"number"`, `"date"`, `"choice_single"`, `"choice_multiple"`. |
| `choices` | array | no |  | Choices. The options, for choice_single and choice_multiple fields only. |
| `fallback` | string | no |  | Fallback. Default value shown in campaigns when a contact has no value. |

Output fields:

- `label`: Label
- `tag`: Tag
- `type`: Type
- `fallback`: Fallback
- `choices`: Choices

### `emailoctopus_update_field`

**Update Field.** Changes the label, tag or fallback of a text, number or date custom field on an EmailOctopus list. Only what you pass changes; the rest is kept. The API can't change a field's type or update choice fields. Renaming the tag breaks repeats, since the old tag no longer exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | yes |  | Field Tag. The current tag of the field. Use Get List to see the fields. |
| `newLabel` | string | no |  | New Label. A new label. |
| `newTag` | string | no |  | New Tag. A new tag (key) for the field. |
| `newFallback` | string | no |  | New Fallback. A new default value shown in campaigns when a contact has no value. |

Output fields:

- `label`: Label
- `tag`: Tag
- `type`: Type
- `fallback`: Fallback

### `emailoctopus_delete_field`

**Delete Field.** Permanently deletes a custom field from an EmailOctopus list, along with every contact's value for it. Cannot be undone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | yes |  | Field Tag. The tag of the field to delete. Use Get List to see the fields. |

Output fields:

- `deleted`: Deleted (boolean)
- `list_id`: List ID
- `tag`: Tag

### `emailoctopus_list_tags`

**List Tags.** Lists the tags defined on an EmailOctopus list, one page at a time. Returns `paging.next.starting_after` for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `limit` | number | no |  | Limit. Max items to return (1-100). Defaults to 100. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: `paging.next.starting_after` from the previous call with the same filters. Leave empty for the first page. |

Output fields:

- `data`: Tags
- `data[].tag`: Tag
- `paging`: Paging
- `paging.next`: Next Page
- `paging.next.url`: URL (url)
- `paging.next.starting_after`: Starting After Cursor

### `emailoctopus_create_tag`

**Create Tag.** Creates a tag on an EmailOctopus list. Fails if the tag already exists. Contact actions can also add tags directly, which creates them as needed. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | yes |  | Tag. The tag name. |

Output fields:

- `tag`: Tag

### `emailoctopus_update_tag`

**Rename Tag.** Renames a tag on an EmailOctopus list; contacts with the tag keep it under the new name. A repeat with the old name fails, since that tag no longer exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | yes |  | Tag. The tag name, exactly as it appears on the list. Use List Tags to find it. |
| `newTag` | string | yes |  | New Tag. The new tag name. |

Output fields:

- `tag`: Tag

### `emailoctopus_delete_tag`

**Delete Tag.** Permanently deletes a tag from an EmailOctopus list and removes it from every contact. To untag one contact, use Update Contact with Tags to Remove. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `listId` | string | yes |  | List ID. The list ID (UUID). Use List Lists to find it. |
| `tag` | string | yes |  | Tag. The tag name, exactly as it appears on the list. Use List Tags to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `list_id`: List ID
- `tag`: Tag

### `emailoctopus_list_campaigns`

**List Campaigns.** Lists EmailOctopus campaigns one page at a time, with status, subject, sender and send time. Use it to find the campaign ID the report actions need. Returns `paging.next.starting_after` for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. Max items to return (1-100). Defaults to 100. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: `paging.next.starting_after` from the previous call with the same filters. Leave empty for the first page. |

Output fields:

- `data`: Campaigns
- `data[].id`: Campaign ID
- `data[].status`: Status
- `data[].name`: Name
- `data[].subject`: Subject
- `data[].preview_text`: Preview Text
- `data[].to`: Recipient List IDs
- `data[].from`: From
- `data[].from.name`: Name
- `data[].from.email_address`: Email Address (email)
- `data[].content`: Content
- `data[].content.html`: HTML (html)
- `data[].created_at`: Created At (datetime)
- `data[].sent_at`: Sent At (datetime)
- `paging`: Paging
- `paging.next`: Next Page
- `paging.next.url`: URL (url)
- `paging.next.starting_after`: Starting After Cursor

### `emailoctopus_get_campaign`

**Get Campaign.** Gets one EmailOctopus campaign by ID: status, subject, preview text, sender, target lists, content and send time. For engagement numbers use Get Campaign Summary Report. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. The campaign ID (UUID). Use List Campaigns to find it. |

Output fields:

- `id`: Campaign ID
- `status`: Status
- `name`: Name
- `subject`: Subject
- `preview_text`: Preview Text
- `to`: Recipient List IDs
- `from`: From
- `from.name`: Name
- `from.email_address`: Email Address (email)
- `content`: Content
- `content.html`: HTML (html)
- `created_at`: Created At (datetime)
- `sent_at`: Sent At (datetime)

### `emailoctopus_get_campaign_contact_report`

**Get Campaign Contact Report.** Lists the contacts of a sent EmailOctopus campaign that match one engagement status (sent, opened, clicked, bounced, complained, unsubscribed, not-opened, not-clicked), one page at a time. Returns `paging.next.starting_after` for the next page with the same status. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. The campaign ID (UUID). Use List Campaigns to find it. |
| `status` | string | yes |  | Status. Which contacts to list. One of `"sent"`, `"opened"`, `"clicked"`, `"bounced"`, `"complained"`, `"unsubscribed"`, `"not-opened"`, `"not-clicked"`. |
| `limit` | number | no |  | Limit. Max items to return (1-100). Defaults to 100. |
| `startingAfter` | string | no |  | Starting After. Cursor for the next page: `paging.next.starting_after` from the previous call with the same filters. Leave empty for the first page. |

Output fields:

- `status`: Status
- `data`: Contacts
- `data[].contact_id`: Contact ID
- `data[].contact_email_address`: Contact Email Address (email)
- `data[].occurred_at`: Occurred At (datetime)
- `paging`: Paging
- `paging.next`: Next Page
- `paging.next.url`: URL (url)
- `paging.next.starting_after`: Starting After Cursor

### `emailoctopus_get_campaign_links_report`

**Get Campaign Links Report.** Gets the click counts (total and unique) for every link in a sent EmailOctopus campaign. To see who clicked, use Get Campaign Contact Report with status clicked. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. The campaign ID (UUID). Use List Campaigns to find it. |

Output fields:

- `data`: Links
- `data[].url`: URL (url)
- `data[].clicked_total`: Total Clicks (number)
- `data[].clicked_unique`: Unique Clicks (number)

### `emailoctopus_get_campaign_summary_report`

**Get Campaign Summary Report.** Gets the engagement totals for a sent EmailOctopus campaign: sent, opened, clicked, bounced, complained and unsubscribed. Use Get Campaign Contact Report for the contacts behind a number. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `campaignId` | string | yes |  | Campaign ID. The campaign ID (UUID). Use List Campaigns to find it. |

Output fields:

- `id`: Campaign ID
- `sent`: Sent (number)
- `bounced`: Bounced
- `bounced.soft`: Soft Bounces (number)
- `bounced.hard`: Hard Bounces (number)
- `opened`: Opened
- `opened.total`: Total Opens (number)
- `opened.unique`: Unique Opens (number)
- `clicked`: Clicked
- `clicked.total`: Total Clicks (number)
- `clicked.unique`: Unique Clicks (number)
- `complained`: Complaints (number)
- `unsubscribed`: Unsubscribes (number)

### `emailoctopus_start_automation`

**Start Automation.** Queues one contact into an EmailOctopus automation whose trigger is "started via API". The contact must already be in the automation's list. Fails with 409 if the contact already went through it, unless the automation allows repeats. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `automationId` | string | yes |  | Automation ID. The automation ID (UUID), from the automation's page in EmailOctopus. |
| `contactId` | string | yes |  | Contact ID. The contact ID (UUID), from Get Contact or List Contacts. An email address does not work here. |

Output fields:

- `queued`: Queued (boolean)
- `automation_id`: Automation ID
- `contact_id`: Contact ID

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
